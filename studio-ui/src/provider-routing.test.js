import test from "node:test";
import assert from "node:assert/strict";
import { buildMediaBrief, formatHiggsfieldHandoff } from "./media-engine.js";
import { routeRequest, evaluateProviderRoutes, parseCandidateEvidence, evidenceTemplate } from "./provider-routing.js";
const now = Date.parse("2026-12-31T20:00:00Z");
const checkedAt = "2026-12-30T15:00:00Z";
const expiresAt = "2027-01-01T15:00:00Z";
const brief = buildMediaBrief({ task:"video", prompt:"A synthetic continuity test shot.", durationSeconds:8 }, { episodes:[], panels:[], characters:[], assets:[] });
function row(provider, qualityScore, totalUsdCents, p50LatencyMs) {
  return { provider, model:"fixture-model-v1", request:routeRequest(brief),
    capability:{ supported:true, source:"synthetic fixture", checkedAt },
    quote:{ totalUsdCents, source:"synthetic fixture", observedAt:checkedAt, expiresAt },
    benchmark:{ suite:"cinemaswarm-video-v1", request:routeRequest(brief), source:"synthetic fixture", measuredAt:checkedAt, samples:5, qualityScore, p50LatencyMs } };
}
const evaluate = (candidates, priority="quality", testBrief=brief) => evaluateProviderRoutes(testBrief,candidates,{now,priority});
test("no evidence fails closed without altering the current handoff", () => {
  const result=evaluate([]);
  assert.equal(result.status,"needs-evidence"); assert.equal(result.recommendation,null);
  assert.equal(result.executionAuthorized,false);
  assert.equal(result.primaryHandoff,"Higgsfield");
  assert.match(formatHiggsfieldHandoff(brief), /HIGGSFIELD PRODUCTION HANDOFF/);
});
test("ranks comparable evidence by explicit priority and deterministic ties",()=>{
  const a=row("Fixture A",95,120,5000), b=row("Fixture B",80,40,8000), c=row("Fixture C",90,100,2000);
  for (const [priority,provider] of [["quality","Fixture A"],["cost","Fixture B"],["latency","Fixture C"]]) {
    assert.equal(evaluate([a,b,c],priority).recommendation.provider, provider);
    assert.equal(evaluate([c,b,a],priority).recommendation.provider, provider);
  }
  assert.equal(evaluate([row("Z",90,50,100),row("A",90,50,100)]).recommendation.provider,"A");
  assert.equal(evaluate([a]).executionAuthorized,false);
});
test("rejects outdated capability, expired quote, missing or mismatched benchmark, and incompatible requests",()=>{
  const a=row("A",95,0,100); a.capability.checkedAt="2026-01-01T00:00:00Z";
  const b=row("B",95,0,100); b.quote.expiresAt=checkedAt;
  const c=row("C",95,0,100); c.benchmark.suite="different";
  const d=row("D",95,0,100); d.request.durationSeconds=7;
  const e=row("E",95,0,100); e.benchmark.samples=2;
  const f=row("F",95,0,100); f.quote.totalUsdCents="10 credits";
  const x=evaluate([a,b,c,d,e,f]);
  assert.equal(x.status,"needs-evidence"); assert.ok(x.candidates.every(x=>!x.eligible));
  assert.ok(x.candidates.every(x=>x.reasons.length));
});
test("prevents duplicate claims, future evidence and approval-bypassing references",()=>{
  const a=row("A",90,50,100), b=row("a",99,0,10);
  assert.ok(evaluate([a,b]).candidates.every(c=>!c.eligible));
  a.benchmark.measuredAt="2027-01-02T00:00:00Z";
  assert.equal(evaluate([a]).recommendation,null);
  const modified={...brief,references:[{kind:"Image",approval:"Pending review"}]};
  const c=row("C",90,50,100); c.request=routeRequest(modified); c.benchmark.request=routeRequest(modified);
  const result=evaluate([c],"quality",modified);
  assert.equal(result.status,"blocked"); assert.equal(result.recommendation,null);
});
test("template is bound to current request, not a fabricated capability or quote",()=>{
  const template=evidenceTemplate(brief);
  assert.deepEqual(template[0].request,routeRequest(brief));
  assert.equal(template[0].capability.supported,false);
  assert.equal(evaluate(template).recommendation,null);
  assert.deepEqual(parseCandidateEvidence(JSON.stringify(template)),template);
  assert.throws(()=>parseCandidateEvidence("{}"),/array/);
  assert.throws(()=>parseCandidateEvidence("not JSON"),/JSON/);
  assert.throws(()=>parseCandidateEvidence("[null]"),/objects/);
});
test("does not mutate brief or candidate data and strips arbitrary fields",()=>{
  const a=row("A",90,50,100); a.extra="not decision metadata";
  const before=structuredClone(a), previous=structuredClone(brief);
  const result=evaluate([a]);
  assert.deepEqual(a,before); assert.deepEqual(brief,previous);
  assert.equal(result.candidates[0].extra,undefined);
  assert.equal(result.evidenceOrigin,"operator-supplied; not independently verified by Studio");
});

test("does not promote a benchmark measured on different production settings",()=>{
  const a=row("A",95,40,100);
  a.benchmark.request.durationSeconds=5;
  assert.equal(evaluate([a]).recommendation,null);
  a.benchmark.request=routeRequest(brief);
  assert.equal(evaluate([a]).recommendation.provider,"A");
  delete a.benchmark.request;
  assert.equal(evaluate([a]).recommendation,null);
});
