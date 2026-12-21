function guardRequest(req, res, limit, windowMs) {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try { if (new URL(origin).host !== host) { res.statusCode = 403; res.end(JSON.stringify({ error: "Cross-origin generation requests are not allowed." })); return false; } }
    catch { res.statusCode = 403; res.end(JSON.stringify({ error: "Invalid request origin." })); return false; }
  }
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const key = forwarded || String(req.socket?.remoteAddress || "unknown");
  const now = Date.now();
  const store = globalThis.__cinemaSwarmGenerationLimits || (globalThis.__cinemaSwarmGenerationLimits = new Map());
  const current = store.get(key);
  const entry = !current || now - current.startedAt >= windowMs ? { startedAt: now, count: 0 } : current;
  entry.count += 1;
  store.set(key, entry);
  if (entry.count > limit) { res.statusCode = 429; res.setHeader("Content-Type", "application/json; charset=utf-8"); res.setHeader("Retry-After", String(Math.ceil((windowMs - (now - entry.startedAt)) / 1000))); res.end(JSON.stringify({ error: "Generation limit reached. Try again after the cooldown." })); return false; }
  return true;
}

async function authorizeRequest(req) {
  const supabaseUrl = String(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "").replace(/\\/$/, "");
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !publishableKey) return process.env.CINEMASWARM_GENESIS_ALLOW_PUBLIC === "true" ? true : null;
  const token = String(req.headers.authorization || "").replace(/^Bearer\\s+/i, "").trim();
  if (!token) return false;
  try {
    const response = await fetch(supabaseUrl + "/auth/v1/user", {
      headers: { apikey: publishableKey, Authorization: "Bearer " + token }
    });
    return response.ok;
  } catch { return false; }
}

const json = (res, status, payload) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
};

export default async function handler(req, res) {
  if (!guardRequest(req, res, 24, 60 * 60 * 1000)) return;
  if (req.method !== "POST") return json(res, 405, { error: "Use POST to generate a character avatar." });
  const authorized = await authorizeRequest(req);
  if (authorized === null) return json(res, 503, { error: "Configure Supabase authentication or explicitly enable public generation on a protected deployment." });
  if (!authorized) return json(res, 401, { error: "Sign in to the CinemaSwarm workspace before using AI generation." });
  if (!process.env.OPENAI_API_KEY) return json(res, 503, { error: "Avatar generation is not configured. Add OPENAI_API_KEY to the server environment." });
  const prompt = typeof req.body?.prompt === "string" ? req.body.prompt.trim() : "";
  if (prompt.length < 30 || prompt.length > 6000) return json(res, 400, { error: "Avatar prompt must contain 30–6,000 characters." });
  try {
    const upstream = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { Authorization: "Bearer " + process.env.OPENAI_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.CINEMASWARM_IMAGE_MODEL || "gpt-image-2.6-flare",
        prompt,
        n: 1,
        size: "1024x1024",
        quality: "medium",
        output_format: "png"
      })
    });
    const payload = await upstream.json();
    if (!upstream.ok) return json(res, upstream.status >= 500 ? 502 : upstream.status, { error: payload?.error?.message || "The image provider could not generate this avatar." });
    const base64 = payload?.data?.[0]?.b64_json;
    if (typeof base64 !== "string" || !base64.length) return json(res, 502, { error: "The image provider returned no image. The world was not imported." });
    return json(res, 200, { mime: "image/png", dataUrl: "data:image/png;base64," + base64 });
  } catch (error) {
    return json(res, 502, { error: error.message || "Avatar generation failed." });
  }
}
