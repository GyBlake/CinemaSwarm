// Provider-neutral production planning. A draft plan is never evidence of approved media.
const nonempty = value => typeof value === "string" && value.trim().length > 0;
const unique = (rows, key, label) => {
  const map = new Map();
  for (const row of rows) {
    const id = row[key];
    if (!nonempty(id) || map.has(id)) throw new Error("Invalid or duplicate " + label + ": " + id);
    map.set(id, row);
  }
  return map;
};

export function compileEstate(workspace, worldId, { sourceInventory = [], packetModules = [] } = {}) {
  const world = workspace.worlds.find(w => w.id === worldId);
  if (!world) throw new Error("Unknown world " + worldId);
  const episodes = workspace.episodes.filter(e => e.worldId === worldId).sort((a,b) => a.number-b.number);
  const episodeMap = unique(episodes, "id", "episode");
  const panels = unique(workspace.panels.filter(p => episodeMap.has(p.episodeId)), "id", "panel");
  const packetMap = unique(packetModules.filter(p => p.worldId === worldId), "episodeId", "packet");
  const sourceMap = unique(sourceInventory, "episodeId", "source inventory");
  const manifests = episodes.map(e => {
    const packet = e.productionPacket || packetMap.get(e.id) || null;
    const shots = [...panels.values()].filter(p => p.episodeId === e.id).sort((a,b) => a.number-b.number);
    const notes = e.scriptSourceAnnotation;
    const continuity = workspace.characterStates.filter(s => s.episodeId === e.id && (!s.worldId || s.worldId === worldId));
    const cues = workspace.cues.filter(c => c.episodeId === e.id && (!c.worldId || c.worldId === worldId));
    const inventory = sourceMap.get(e.id) || null;
    const issues = [];
    if (!nonempty(e.canonicalScriptDraft || e.scriptDraft)) issues.push("missing-script");
    if (!notes || notes.episodeId !== e.id || notes.worldId !== worldId) issues.push("missing-or-foreign-source-annotation");
    if (!shots.length) issues.push("missing-storyboard");
    if (!continuity.length) issues.push("missing-continuity");
    if (!cues.length) issues.push("missing-cues");
    if (!packet) issues.push("missing-structured-packet");
    if (packet) {
      if (packet.worldId !== worldId || packet.episodeId !== e.id) throw new Error("Foreign packet " + packet.id);
      if (packet.sourceAnnotationId !== notes?.id) issues.push("packet-source-mismatch");
      for (const id of packet.visualDirection?.storyboardPanelIds || []) {
        if (panels.get(id)?.episodeId !== e.id) issues.push("packet-panel-mismatch:" + id);
      }
    }
    if (inventory?.alternateScript) issues.push("alternate-script-requires-reconciliation");
    return {
      schemaVersion: 1, worldId, episodeId: e.id, number: e.number, season: e.season, title: e.title,
      runtimeTarget: e.scriptRuntimeTarget || e.targetRuntime || null,
      worldContract:{id:world.id,name:world.name,canon:world.canon,canonRules:world.canonRules},
      seasonContract:episodes.filter(x=>x.season===e.season).map(x=>({id:x.id,number:x.number,title:x.title})),
      script: { text: e.canonicalScriptDraft || e.scriptDraft || null, sourcePath: e.scriptSourcePath || null, status: e.scriptStatus || "unmeasured" },
      source: notes || null, inventory, packet: packet || null,
      shots: shots.map(({id,number,timeRange,shot,beat,audio,status}) => ({id,number,timeRange,shot,beat,audio,status})),
      continuity, cues, assetDependencies: packet?.assetDependencies || e.assetDependencies || [],
      issues, status: "planning-only-not-approved",
    };
  });
  return { schemaVersion:1, worldId, worldName:world.name, manifests,
    coverage: { episodes:manifests.length, scripts:manifests.filter(m=>m.script.text).length,
      textualPanels:manifests.reduce((n,m)=>n+m.shots.length,0), sourceAnnotations:manifests.filter(m=>m.source).length,
      continuityRecords:manifests.reduce((n,m)=>n+m.continuity.length,0), cuePlans:manifests.reduce((n,m)=>n+m.cues.length,0),
      structuredPackets:manifests.filter(m=>m.packet).length, sourcePacketDocuments:manifests.filter(m=>m.inventory?.packetDocument).length,
      verifiedPlayableMasters:0, verifiedPublishedEpisodes:0 } };
}

// Safe future packet imports: never overwrite an existing locally edited packet or
// grant a continuity, historical, art, audio or publication approval.
export function attachDraftPacket(episode, packet, panelIds) {
  if (episode.productionPacket) return episode;
  if (packet.worldId !== episode.worldId || packet.episodeId !== episode.id ||
      packet.sourceAnnotationId !== episode.scriptSourceAnnotation?.id ||
      !(packet.visualDirection?.storyboardPanelIds?.length) ||
      packet.visualDirection.storyboardPanelIds.some(id => !panelIds.has(id))) {
    throw new Error("Packet dependency validation failed: " + packet.id);
  }
  return { ...episode, productionPacket:packet,
    gameMechanic:episode.gameMechanic || packet.gameMechanic,
    visualDirection:episode.visualDirection || packet.visualDirection,
    assetDependencies:episode.assetDependencies || packet.assetDependencies,
    scriptAudit:{...episode.scriptAudit, productionPacketStatus:"draft", gameMechanicPacketStatus:"draft-not-playtested",
      visualDirectionPacketStatus:"draft-not-art-approved", crossEpisodeContinuityStatus:"UNMEASURED"} };
}

const stable = x => Array.isArray(x) ? x.map(stable) : x && typeof x === "object" ?
  Object.fromEntries(Object.keys(x).sort().filter(k=>x[k]!==undefined).map(k=>[k,stable(x[k])])) : x;
export async function hashValue(value) {
  const bytes = new TextEncoder().encode(JSON.stringify(stable(value)));
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),b=>b.toString(16).padStart(2,"0")).join("");
}
const sha = /^[a-f0-9]{64}$/;
export const STAGES = [
  ["source", [], "source-inventory"],
  ["world", ["source"], "world-contract"],
  ["season", ["world"], "season-contract"],
  ["script", ["season"], "script-draft"],
  ["storyboard", ["script"], "textual-storyboard"],
  ["packet", ["storyboard"], "production-packet"],
  ["timing-preview", ["packet"], "draft-preview"],
  ["canon-approval", ["packet"], "human-approval"],
  ["historical-qa", ["canon-approval"], "specialist-approval"],
  ["asset-generation", ["historical-qa"], "approved-visual-assets"],
  ["audio-generation", ["historical-qa"], "approved-audio-stems"],
  ["shot-rendering", ["asset-generation"], "rendered-shots"],
  ["assembly", ["shot-rendering","audio-generation"], "episode-master"],
  ["master-qa", ["assembly"], "master-qa"],
  ["archive", ["master-qa"], "archive-manifest"],
  ["delivery", ["archive"], "publication-receipt"],
  ["game-adaptation", ["canon-approval"], "interactive-build"]
];
// The creator's selection applies only to the exact native narrative revision.
export const canonRevisionPayload = m => ({
  worldId:m.worldId, episodeId:m.episodeId, world:m.worldContract, season:m.seasonContract,
  inventory:m.inventory, script:m.script, shots:m.shots, packet:m.packet, continuity:m.continuity
});
export async function resolveCanonDecision(manifest, decision) {
  if (!decision || decision.schemaVersion!==1 || decision.status!=="creator-authorized" ||
      decision.worldId!==manifest.worldId || decision.episodeId!==manifest.episodeId ||
      decision.selection!=="native-studio" || decision.alternateDisposition!=="retained-noncanonical-draft" ||
      !nonempty(decision.recordedAt) || !nonempty(decision.authority) ||
      !sha.test(decision.revisionSha256) || decision.revisionSha256!==await hashValue(canonRevisionPayload(manifest))) return null;
  return decision;
}
export function buildProductionGraph(manifest, {canonDecision = null} = {}) {
  // All stage inputs are scoped to this exact episode. Upstream receipt hashes
  // make downstream receipts stale when their approved inputs change.
  const id = stage => manifest.worldId + "/" + manifest.episodeId + "/" + stage;
  return STAGES.map(([stage,deps,kind]) => ({
    id:id(stage), stage, dependencies:deps.map(id), kind,
    input:stage==="source"?manifest.inventory:stage==="world"?manifest.worldContract:stage==="season"?manifest.seasonContract:stage==="script"?manifest.script:
      stage==="storyboard"?manifest.shots:stage==="packet"?{packet:manifest.packet,continuity:manifest.continuity,source:manifest.source,cues:manifest.cues,assets:manifest.assetDependencies}:
      stage==="canon-approval"?{issues:manifest.issues,source:manifest.inventory,decision:canonDecision}: {worldId:manifest.worldId,episodeId:manifest.episodeId,number:manifest.number,season:manifest.season,runtime:manifest.runtimeTarget},
    blocker:stage==="source" && !manifest.inventory ? "Source inventory is missing" :
      stage==="packet" && manifest.issues.some(x=>x!=="alternate-script-requires-reconciliation") ? manifest.issues.join("; ") :
      stage==="canon-approval" && !canonDecision ? (manifest.issues.includes("alternate-script-requires-reconciliation") ? "Reconcile alternate screenplay with Studio draft before canon lock" : "Creator canon approval required") : null
  }));
}

// Evidence must be fetched and verified independently by the host. Merely
// setting status='pass' in a JSON file never unlocks downstream work.
export async function evaluateGraph(nodes, receipts = [], verifyEvidence = async () => false) {
  const map = unique(nodes,"id","graph node");
  const byReceipt = unique(receipts,"nodeId","receipt");
  const results = new Map(), visiting = new Set();
  async function visit(id) {
    if (results.has(id)) return results.get(id);
    if (visiting.has(id)) throw new Error("Dependency cycle at " + id);
    const n = map.get(id);
    if (!n) throw new Error("Missing dependency " + id);
    visiting.add(id);
    const deps = [];
    for (const dep of n.dependencies) deps.push(await visit(dep));
    const inputHash = await hashValue({id:n.id,kind:n.kind,input:n.input,dependencies:deps.map(d=>[d.id,d.receiptHash||null])});
    const receipt = byReceipt.get(id);
    let status = "ready", reason = null, receiptHash = null;
    if (deps.some(d=>d.status!=="verified")) {status="waiting";reason="Dependency not verified";}
    else if(n.blocker) {status="blocked";reason=n.blocker;}
    else if(receipt) {
      if(receipt.inputHash!==inputHash || receipt.kind!==n.kind || receipt.status!=="verified" ||
        !nonempty(receipt.artifact) || !sha.test(receipt.sha256) || !nonempty(receipt.verifier)) {
        status="stale";reason="Receipt contract or input revision mismatch";
      } else if (!await verifyEvidence(receipt,n)) {status="stale";reason="Artifact evidence could not be verified";}
      else {status="verified";receiptHash=await hashValue(receipt);}
    }
    const result={id,stage:n.stage,kind:n.kind,status,reason,inputHash,receiptHash};
    visiting.delete(id);results.set(id,result);return result;
  }
  for(const n of nodes) await visit(n.id);
  return nodes.map(n=>results.get(n.id));
}

// Bounded dispatcher. No hidden paid/provider work: only explicit handlers
// are executed and only independently verified receipts unlock children.
export async function dispatchReady(nodes, receipts, handlers, verifyEvidence, onCheckpoint = async () => {}) {
  const next = [...receipts];
  const attempted = new Set(), failures = [];
  while(true) {
    const state=await evaluateGraph(nodes,next,verifyEvidence);
    const eligible=state.filter(n=>["ready","stale"].includes(n.status)&&handlers[n.stage]&&!attempted.has(n.id));
    if(!eligible.length) return {receipts:next,state,failures};
    for(const n of eligible) {
      attempted.add(n.id);
      try {
        const r=await handlers[n.stage](n);
        if(r?.nodeId!==n.id || r?.inputHash!==n.inputHash) throw new Error("Handler returned wrong receipt");
        const i=next.findIndex(x=>x.nodeId===n.id);
        const candidate = [...next];
        if(i>=0) candidate[i]=r; else candidate.push(r);
        const verified = (await evaluateGraph(nodes,candidate,verifyEvidence)).find(x=>x.id===n.id);
        if(verified.status!=="verified") throw new Error("Handler evidence refused: " + verified.reason);
        await onCheckpoint(candidate);
        next.splice(0,next.length,...candidate);
      } catch (error) { failures.push({nodeId:n.id,error:String(error)}); }
    }
  }
}
