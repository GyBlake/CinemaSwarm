import test from "node:test";
import assert from "node:assert/strict";
import { compileEstate, attachDraftPacket, evaluateGraph, dispatchReady, buildProductionGraph } from "./production-engine.js";

const episode={id:"ep",worldId:"w",number:1,season:1,canonicalScriptDraft:"Draft",scriptSourceAnnotation:{id:"src",episodeId:"ep",worldId:"w"}};
const packet={id:"packet",worldId:"w",episodeId:"ep",sourceAnnotationId:"src",visualDirection:{storyboardPanelIds:["p"]}};
const workspace={worlds:[{id:"w",name:"World"},{id:"other"}],episodes:[episode,{id:"other-episode",worldId:"other",number:1}],panels:[{id:"p",episodeId:"ep",number:1},{id:"foreign",episodeId:"other-episode"}],characterStates:[{id:"c",episodeId:"ep",worldId:"w"}],cues:[{id:"a",episodeId:"ep",worldId:"w"}]};
const inventory=[{episodeId:"ep",alternateScript:{path:"alt.md"},packetDocument:{path:"p.md"}}];
test("world scope, draft-only coverage, and alternate canon gate",()=>{
  const result=compileEstate(workspace,"w",{sourceInventory:inventory,packetModules:[packet]});
  assert.equal(result.coverage.episodes,1);
  assert.equal(result.coverage.textualPanels,1);
  assert.equal(result.coverage.verifiedPlayableMasters,0);
  assert.equal(result.manifests[0].status,"planning-only-not-approved");
  assert.deepEqual(result.manifests[0].issues,["alternate-script-requires-reconciliation"]);
  assert.ok(buildProductionGraph(result.manifests[0]).find(x=>x.stage==="canon-approval").blocker);
});
test("cross-episode references fail import and produce planning gaps",()=>{
  const bad={...packet,visualDirection:{storyboardPanelIds:["foreign"]}};
  assert.throws(()=>attachDraftPacket(episode,bad,new Set(["p"])),/dependency validation/);
  const result=compileEstate(workspace,"w",{sourceInventory:inventory,packetModules:[bad]});
  assert.ok(result.manifests[0].issues.includes("packet-panel-mismatch:foreign"));
  assert.ok(buildProductionGraph(result.manifests[0]).find(x=>x.stage==="packet").blocker);
  const existing={...episode,productionPacket:{...packet,custom:"local edit"}};
  assert.equal(attachDraftPacket(existing,packet,new Set()),existing);
});
const node=(stage,dependencies=[],input={version:1})=>({id:stage,stage,dependencies,kind:"test-artifact",input});
const nodes=[node("A"),node("B",["A"]),node("C",["A"]),node("D",["B","C"])];
const receipt=n=>({nodeId:n.id,inputHash:n.inputHash,kind:n.kind,status:"verified",artifact:n.id+".json",sha256:"a".repeat(64),verifier:"test"});
const verify=async r=>r.sha256==="a".repeat(64);
test("checkpoint, failure isolation, retry, and downstream receipt invalidation",async()=>{
  const checkpoints=[];
  let first=await dispatchReady(nodes,[],{A:receipt,B:()=>{throw Error("fail");},C:receipt,D:receipt},verify,x=>checkpoints.push(x.map(r=>r.nodeId)));
  assert.deepEqual(checkpoints,[["A"],["A","C"]]);
  assert.equal(first.failures.length,1);
  assert.equal(first.state.find(x=>x.id==="D").status,"waiting");
  const next=await dispatchReady(nodes,first.receipts,{B:receipt,D:receipt},verify);
  assert.ok(next.state.every(x=>x.status==="verified"));
  const changed=await evaluateGraph([{...nodes[0],input:{version:2}},...nodes.slice(1)],next.receipts,verify);
  assert.equal(changed[0].status,"stale");
  assert.ok(changed.slice(1).every(x=>x.status==="waiting"));
});
test("untrusted evidence and wrong receipt kind never unlock dependents",async()=>{
  const a=(await evaluateGraph(nodes,[],verify))[0];
  for(const forged of [{...receipt(a),kind:"wrong"},{...receipt(a),sha256:"b".repeat(64)}]){
    const state=await evaluateGraph(nodes,[forged],verify);
    assert.equal(state[0].status,"stale");
    assert.equal(state[1].status,"waiting");
  }
  const result=await dispatchReady(nodes,[],{A:n=>({...receipt(n),sha256:"b".repeat(64)}),B:receipt},verify);
  assert.equal(result.receipts.length,0);
  assert.equal(result.failures.length,1);
});
test("cycles, missing nodes, duplicate IDs fail closed",async()=>{
  await assert.rejects(evaluateGraph([node("A",["B"]),node("B",["A"])]),/cycle/);
  await assert.rejects(evaluateGraph([node("A",["X"])]),/Missing dependency/);
  await assert.rejects(evaluateGraph([node("A"),node("A")]),/duplicate/);
});

test("creator authorization matches only its exact narrative revision and world", async()=>{
  const {resolveCanonDecision,canonRevisionPayload,hashValue}=await import("./production-engine.js");
  const m=compileEstate(workspace,"w",{sourceInventory:inventory,packetModules:[packet]}).manifests[0];
  const decision={schemaVersion:1,status:"creator-authorized",worldId:"w",episodeId:"ep",
    selection:"native-studio",alternateDisposition:"retained-noncanonical-draft",
    recordedAt:"2026-12-31T00:00:00Z",authority:"Creator",revisionSha256:await hashValue(canonRevisionPayload(m))};
  assert.equal(await resolveCanonDecision(m,decision),decision);
  assert.equal(buildProductionGraph(m,{canonDecision:decision}).find(n=>n.stage==="canon-approval").blocker,null);
  for(const revised of [{...m,episodeId:"other"},{...m,script:{...m.script,text:"Changed"}},
    {...m,shots:[{...m.shots[0],shot:"Revised"}]},{...m,inventory:{...m.inventory,alternateScript:{path:"new"}}}]){
    assert.equal(await resolveCanonDecision(revised,decision),null);
    assert.ok(buildProductionGraph(revised).find(n=>n.stage==="canon-approval").blocker);
  }
  assert.equal(await resolveCanonDecision(m,{...decision,status:"pending"}),null);
});
