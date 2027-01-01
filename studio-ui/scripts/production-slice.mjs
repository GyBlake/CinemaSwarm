// Local proof runner; deliberately does not execute paid media generation.
// Run from anywhere: node studio-ui/scripts/production-slice.mjs [--inspect]
import "fake-indexeddb/auto";
import { initializeDatabase } from "../src/db.js";
import { compileEstate, buildProductionGraph, dispatchReady, evaluateGraph, resolveCanonDecision, hashValue } from "../src/production-engine.js";
import { DUAT_PACKET_MODULES, DUAT_SOURCE_INVENTORY } from "../src/seeds/duat-production-registry.generated.js";
import { readFile, writeFile, mkdir, mkdtemp, rm } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import os from "node:os";
import path from "node:path";

const root=fileURLToPath(new URL("../../",import.meta.url));
const out="production/through-the-dust/ep001";
const preview="studio-ui/public/production/through-the-dust/ep001-timing-preview.mp4";
const receiptPath=out+"/receipts.json";
const abs=p=>path.join(root,p);
const bytesHash=async p=>createHash("sha256").update(await readFile(abs(p))).digest("hex");
const writeJSON=async(p,v)=>{await mkdir(path.dirname(abs(p)),{recursive:true});await writeFile(abs(p),JSON.stringify(v,null,2)+"\n");};
const data=await initializeDatabase();
const estate=compileEstate(data,"world-through-the-dust-duat",{sourceInventory:DUAT_SOURCE_INVENTORY,packetModules:DUAT_PACKET_MODULES});
const m=estate.manifests.find(x=>x.number===1);
if(estate.manifests.length!==150 || [1,2,3].some(n=>estate.manifests.filter(x=>x.season===n).length!==50))throw Error("Scope violation");
const decisionPath="studio-ui/src/seeds/duat-ep001-canon-decision.json";
const decision=await readFile(abs(decisionPath),"utf8").then(JSON.parse).catch(e=>{if(e.code==="ENOENT")return null;throw e;});
const canonDecision=await resolveCanonDecision(m,decision);
const graph=buildProductionGraph(m,{canonDecision});
const planStages=new Set(["source","world","season","script","storyboard","packet"]);
const previewNode=graph.find(n=>n.stage==="timing-preview");
const receiptFile=stage=>out+"/evidence/"+stage+".json";
let receipts=await readFile(abs(receiptPath),"utf8").then(JSON.parse).catch(e=>{if(e.code==="ENOENT")return [];throw e;});

function probe(file){
  const p=JSON.parse(execFileSync("ffprobe",["-v","error","-show_streams","-show_format","-of","json",file],{encoding:"utf8"}));
  return {duration:Number(p.format.duration),video:p.streams.some(s=>s.codec_type==="video"),audio:p.streams.some(s=>s.codec_type==="audio"),width:p.streams[0]?.width,height:p.streams[0]?.height};
}
const expectedPreviewDuration=85;
async function verifyEvidence(r,node){
  try{
    // This runner verifies draft planning, the timing preview and the recorded creator selection.
    // Specialist sign-off and media-provider receipts require separate trusted adapters.
    if(r.verifier!=="local-production-slice-v1")return false;
    if(planStages.has(node.stage)){
      if(r.artifact!==receiptFile(node.stage))return false;
      if(node.stage==="source")await validateSource();
      const v=JSON.parse(await readFile(abs(r.artifact),"utf8"));
      if(v.nodeId!==r.nodeId || v.inputHash!==r.inputHash || v.kind!==r.kind || v.status!=="draft-evidence-only")return false;
    }else if(node.stage==="canon-approval"){
      if(r.artifact!==decisionPath || !canonDecision)return false;
      const recorded=JSON.parse(await readFile(abs(decisionPath),"utf8"));
      const matched=await resolveCanonDecision(m,recorded);
      if(!matched || await hashValue(matched)!==await hashValue(node.input.decision))return false;
      await validateSource();
    }else if(node.id===previewNode.id){
      if(r.artifact!==preview)return false;
      const p=probe(abs(preview));
      if(!p.video || p.audio || Math.abs(p.duration-expectedPreviewDuration)>0.05)return false;
    }else return false;
    return await bytesHash(r.artifact)===r.sha256;
  }catch{return false;}
}
const proof=async(n,artifact)=>({nodeId:n.id,inputHash:n.inputHash,kind:n.kind,status:"verified",artifact,sha256:await bytesHash(artifact),verifier:"local-production-slice-v1"});
const summary=()=>({coverage:estate.coverage,episode:m.episodeId,issues:m.issues.filter(x=>!(canonDecision&&x==="alternate-script-requires-reconciliation")),scriptVariants:{studio:"duat-script-seed-v1.js#EP001",alternate:m.inventory.alternateScript.path},canonDecision:canonDecision?{selection:canonDecision.selection,revisionSha256:canonDecision.revisionSha256,recordedAt:canonDecision.recordedAt}:null, historicalReview:{status:"research-prepared-specialist-signoff-pending",dossier:out+"/historical-review-dossier.md",mediaPreflight:out+"/media-preflight.md"},note:"Creator selection and draft coverage only; no final media."});
async function validateSource(){
  for(const [p,hash] of [[m.inventory.consolidatedScript,m.inventory.consolidatedSha256],[m.inventory.alternateScript.path,m.inventory.alternateScript.sha256],[m.inventory.packetDocument.path,m.inventory.packetDocument.sha256]]){
    if(await bytesHash(p)!==hash)throw Error("Source revision mismatch: "+p);
  }
}
const wrap=(s,n=72)=>{const lines=[];let line="";for(const w of s.split(/\s+/)){if((line+" "+w).trim().length>n){lines.push(line);line=w;}else line=(line+" "+w).trim();}if(line)lines.push(line);return lines.join("\n");};
async function renderPreview(){
  // Text cards, not fabricated historical art or scored cinema. Exact six
  // storyboard time ranges and beat/camera/audio directions survive into file.
  const tmp=await mkdtemp(path.join(os.tmpdir(),"cinemaswarm-"));
  let end=0;
  try{
    const files=[];
    for(const shot of m.shots){
      const match=shot.timeRange.match(/^(\d+)\s*[–-]\s*(\d+)s$/);
      if(!match || Number(match[1])!==end || Number(match[2])<=end)throw Error("Non-contiguous storyboard timing "+shot.id);
      const start=end;end=Number(match[2]);const duration=end-start;
      const txt=path.join(tmp,"shot-"+shot.number+".txt"), clip=path.join(tmp,"shot-"+shot.number+".mp4");
      const content=["EP001  /  THE LAST BREATH","SHOT "+String(shot.number).padStart(2,"0")+"   ·   "+shot.timeRange,"",
        wrap(shot.shot,66),"",wrap(shot.beat,66),"","AUDIO PLAN (NOT RECORDED)",wrap(shot.audio,66)].join("\n");
      await writeFile(txt,content);
      const header="drawtext=text='CINEMASWARM   /   THROUGH THE DUST':fontcolor=0xD7BC82:fontsize=26:x=48:y=32";
      const footer="drawtext=text='DRAFT TIMING PREVIEW   |   TEXTUAL STORYBOARD   |   NO APPROVED MEDIA':fontcolor=0xD7BC82:fontsize=20:x=48:y=674";
      const vf=["drawbox=x=48:y=85:w=1184:h=2:color=0xD7BC82:t=fill",header,footer,"drawtext=textfile="+txt+":expansion=none:fontcolor=0xF1ECE0:fontsize=26:line_spacing=8:x=48:y=112"].join(",");
      execFileSync("ffmpeg",["-hide_banner","-loglevel","error","-y","-f","lavfi","-i","color=c=0x151B20:s=1280x720:r=24","-t",String(duration),"-vf",vf,"-an","-c:v","libx264","-preset","medium","-crf","25","-pix_fmt","yuv420p",clip]);
      files.push("file '"+clip+"'");
    }
    if(end!==expectedPreviewDuration || end<60 || end>120)throw Error("Invalid preview duration");
    const list=path.join(tmp,"concat.txt");await writeFile(list,files.join("\n")+"\n");
    await mkdir(path.dirname(abs(preview)),{recursive:true});
    execFileSync("ffmpeg",["-hide_banner","-loglevel","error","-y","-f","concat","-safe","0","-i",list,"-c","copy","-movflags","+faststart",abs(preview)]);
    execFileSync("ffmpeg",["-hide_banner","-v","error","-i",abs(preview),"-f","null","-"]);
    const p=probe(abs(preview));
    if(!p.video||p.audio||Math.abs(p.duration-end)>0.05)throw Error("Preview verification failed");
    await writeJSON(out+"/preview-probe.json",{...p,shots:m.shots.map(({id,timeRange})=>({id,timeRange})),classification:"silent textual timing proof, not illustrated art, scored film or final master"});
  }finally{await rm(tmp,{recursive:true,force:true});}
}
if(process.argv.includes("--inspect")){
  console.log(JSON.stringify({...summary(),gateState:await evaluateGraph(graph,receipts,verifyEvidence)},null,2));
}else{
  const handlers={};
  for(const stage of planStages)handlers[stage]=async n=>{
    if(stage==="source")await validateSource();
    await writeJSON(receiptFile(stage),{nodeId:n.id,inputHash:n.inputHash,kind:n.kind,status:"draft-evidence-only",input:graph.find(g=>g.stage===stage).input});
    return proof(n,receiptFile(stage));
  };
  handlers["timing-preview"]=async n=>{await renderPreview();return proof(n,preview);};
  if(canonDecision)handlers["canon-approval"]=async n=>proof(n,decisionPath);
  const result=await dispatchReady(graph,receipts,handlers,verifyEvidence, async checkpoint=>writeJSON(receiptPath,checkpoint));
  await writeJSON(receiptPath,result.receipts);
  await writeJSON(out+"/status.json",{...summary(),gateState:result.state,failures:result.failures});
  console.log(JSON.stringify({coverage:estate.coverage,states:result.state.map(x=>[x.stage,x.status]),failures:result.failures},null,2));
  if(result.failures.length || result.state.find(x=>x.stage==="timing-preview").status!=="verified")process.exitCode=1;
}
