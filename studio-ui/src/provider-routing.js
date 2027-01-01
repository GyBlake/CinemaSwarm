// Local decision support only: claims supplied by an operator are not live API verification.
// Never submits a job, changes the primary handoff, or authorizes expenditure.
const DAY = 86_400_000;
const MAX_CANDIDATES = 30;
const MAX_EVIDENCE_AGE = 30 * DAY;
const MIN_BENCHMARK_SAMPLES = 3;
export const ROUTE_PRIORITIES = ["quality", "cost", "latency"];
const clean = (v) => typeof v === "string" ? v.trim() : "";
const finite = (v) => typeof v === "number" && Number.isFinite(v);
const object = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const date = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(v)
  ? Date.parse(v) : NaN;
const fresh = (v, now) => Number.isFinite(date(v)) && date(v) <= now && now - date(v) <= MAX_EVIDENCE_AGE;
const source = (v) => clean(v).length >= 8 && clean(v).length <= 1000;
const nonnegativeInt = (v) => Number.isSafeInteger(v) && v >= 0;

export function routeRequest(brief) {
  const referenceKinds = Object.create(null);
  for (const item of brief.references || []) {
    const kind = clean(item.kind).toLowerCase() || "unknown";
    referenceKinds[kind] = (referenceKinds[kind] || 0) + 1;
  }
  return {
    task: brief.task,
    outputType: brief.outputType,
    aspectRatio: brief.constraints.aspectRatio,
    durationSeconds: brief.constraints.durationSeconds ?? null,
    resolution: brief.constraints.resolution,
    referenceKinds: Object.fromEntries(Object.entries(referenceKinds).sort(([a], [b]) => a.localeCompare(b)))
  };
}

function exactRequest(a, b) {
  if (!object(a) || !object(a.referenceKinds)) return false;
  const keys = ["task", "outputType", "aspectRatio", "durationSeconds", "resolution"];
  return keys.every(k => a[k] === b[k]) &&
    JSON.stringify(Object.entries(a.referenceKinds).sort(([x], [y]) => x.localeCompare(y))) ===
    JSON.stringify(Object.entries(b.referenceKinds));
}

export function parseCandidateEvidence(raw) {
  if (!clean(raw)) return [];
  if (raw.length > 150_000) throw new Error("Candidate evidence is too large.");
  let parsed;
  try { parsed = JSON.parse(raw); } catch { throw new Error("Candidate evidence must be a valid JSON array."); }
  if (!Array.isArray(parsed) || parsed.length > MAX_CANDIDATES || parsed.some(x => !object(x)))
    throw new Error("Enter up to 30 candidate evidence objects in a JSON array.");
  return parsed;
}

export function evidenceTemplate(brief) {
  return [{
    provider: "", model: "",
    request: routeRequest(brief),
    capability: { supported: false, source: "", checkedAt: "" },
    quote: { totalUsdCents: null, source: "", observedAt: "", expiresAt: "" },
    benchmark: { suite: "cinemaswarm-" + brief.task + "-v1", request: routeRequest(brief), source: "", measuredAt: "",
      samples: null, qualityScore: null, p50LatencyMs: null }
  }];
}

export function evaluateProviderRoutes(brief, candidates = [], { priority = "quality", now = Date.now() } = {}) {
  if (!ROUTE_PRIORITIES.includes(priority)) throw new Error("Unknown route priority.");
  if (!finite(now)) throw new Error("Invalid review clock.");
  if (!Array.isArray(candidates) || candidates.length > MAX_CANDIDATES || candidates.some(x => !object(x)))
    throw new Error("Invalid candidate evidence.");
  const request = routeRequest(brief);
  const benchmarkSuite = "cinemaswarm-" + brief.task + "-v1";
  const blockers = [];
  if (brief.constraints.durationSeconds !== null && brief.constraints.durationSeconds !== undefined &&
      (!finite(brief.constraints.durationSeconds) || brief.constraints.durationSeconds <= 0))
    blockers.push("Requested duration is invalid.");
  if ((brief.references || []).some(ref => clean(ref.kind).toLowerCase() === "image" && ref.approval !== "Approved"))
    blockers.push("Review non-approved image references before using them for generation.");

  // Duplicate IDs would allow cherry-picking evidence. Reject every duplicate.
  const IDs = candidates.map(c => JSON.stringify([clean(c.provider).toLowerCase(), clean(c.model).toLowerCase()]));
  const counts = new Map();
  for (const id of IDs) counts.set(id, (counts.get(id) || 0) + 1);

  const evaluated = candidates.map((candidate, i) => {
    const provider = clean(candidate.provider);
    const model = clean(candidate.model);
    const { capability, quote, benchmark } = candidate;
    const reasons = [];
    if (!provider || !model || provider.length > 100 || model.length > 180) reasons.push("Provider and exact model/version are required.");
    if (counts.get(IDs[i]) > 1) reasons.push("Duplicate provider/model evidence.");
    if (!exactRequest(candidate.request, request)) reasons.push("Evidence does not match this brief's task, output, format, duration and references.");
    if (capability?.supported !== true || !source(capability?.source) || !fresh(capability?.checkedAt, now))
      reasons.push("Current, explicitly supported capability evidence is missing.");
    if (!nonnegativeInt(quote?.totalUsdCents) || !source(quote?.source) ||
        !fresh(quote?.observedAt, now) || !(date(quote?.expiresAt) > now) ||
        date(quote?.expiresAt) <= date(quote?.observedAt))
      reasons.push("A current comparable total-job USD quote is missing or expired.");
    if (benchmark?.suite !== benchmarkSuite || !exactRequest(benchmark?.request, request) || !source(benchmark?.source) || !fresh(benchmark?.measuredAt, now) ||
        !Number.isSafeInteger(benchmark?.samples) || benchmark.samples < MIN_BENCHMARK_SAMPLES ||
        !finite(benchmark?.qualityScore) || benchmark.qualityScore < 0 || benchmark.qualityScore > 100 ||
        !finite(benchmark?.p50LatencyMs) || benchmark.p50LatencyMs <= 0)
      reasons.push("A current comparable benchmark (same suite and request, at least 3 samples, quality and latency) is missing.");
    // Only retain decision metadata; do not carry credentials or arbitrary imported fields.
    return {
      provider, model, eligible: reasons.length === 0, reasons,
      capability: { supported: capability?.supported === true, source: clean(capability?.source).slice(0,1000), checkedAt: clean(capability?.checkedAt) },
      quote: { totalUsdCents: nonnegativeInt(quote?.totalUsdCents) ? quote.totalUsdCents : null, source: clean(quote?.source).slice(0,1000), observedAt: clean(quote?.observedAt), expiresAt: clean(quote?.expiresAt) },
      benchmark: { suite: clean(benchmark?.suite), request: exactRequest(benchmark?.request, request) ? request : null, source: clean(benchmark?.source).slice(0,1000), measuredAt: clean(benchmark?.measuredAt), samples: nonnegativeInt(benchmark?.samples) ? benchmark.samples : null, qualityScore: finite(benchmark?.qualityScore) ? benchmark.qualityScore : null, p50LatencyMs: finite(benchmark?.p50LatencyMs) ? benchmark.p50LatencyMs : null }
    };
  });
  const metrics = {
    quality: (a,b) => b.benchmark.qualityScore - a.benchmark.qualityScore,
    cost: (a,b) => a.quote.totalUsdCents - b.quote.totalUsdCents,
    latency: (a,b) => a.benchmark.p50LatencyMs - b.benchmark.p50LatencyMs
  };
  const order = [priority, ...ROUTE_PRIORITIES.filter(p => p !== priority)];
  const ranked = evaluated.filter(c => c.eligible).sort((a,b) => {
    for (const metric of order) { const diff = metrics[metric](a,b); if (diff) return diff; }
    return a.provider.localeCompare(b.provider) || a.model.localeCompare(b.model);
  });
  const recommendation = blockers.length === 0 ? ranked[0] || null : null;
  return {
    format: "cinemaswarm-provider-review-v1",
    evaluatedAt: new Date(now).toISOString(),
    request, priority, benchmarkSuite, blockers,
    status: blockers.length ? "blocked" : recommendation ? "recommendation-only" : "needs-evidence",
    evidenceOrigin: "operator-supplied; not independently verified by Studio",
    primaryHandoff: brief.provider,
    candidates: [...ranked, ...evaluated.filter(c => !c.eligible)],
    recommendation: recommendation ? { provider: recommendation.provider, model: recommendation.model } : null,
    executionAuthorized: false,
    nextAction: recommendation
      ? "Confirm current availability and quote in the provider; obtain explicit approval before any submission."
      : "Resolve blockers and gather comparable, current capability, quote and benchmark evidence."
  };
}
