import { randomUUID } from "node:crypto";
import { COMPLETE_WORLD_OUTPUT_SCHEMA, validateCompleteWorldSeed } from "../../src/world-generation.js";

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
  const supabaseUrl = String(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "").replace(/\/$/, "");
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !publishableKey) return process.env.CINEMASWARM_GENESIS_ALLOW_PUBLIC === "true" ? true : null;
  const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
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

function extractText(response) {
  const parts = [];
  for (const item of response?.output || []) {
    if (item.type !== "message") continue;
    for (const content of item.content || []) {
      if (content.type === "refusal") throw new Error("The world brief could not be generated from that request.");
      if (content.type === "output_text" && typeof content.text === "string") parts.push(content.text);
    }
  }
  return parts.join("\n").trim();
}

export default async function handler(req, res) {
  if (!guardRequest(req, res, 4, 30 * 60 * 1000)) return;
  if (req.method !== "POST") return json(res, 405, { error: "Use POST to generate a world." });
  const authorized = await authorizeRequest(req);
  if (authorized === null) return json(res, 503, { error: "Configure Supabase authentication or explicitly enable public generation on a protected deployment." });
  if (!authorized) return json(res, 401, { error: "Sign in to the CinemaSwarm workspace before using AI generation." });
  if (!process.env.OPENAI_API_KEY) return json(res, 503, { error: "World generation is not configured. Add OPENAI_API_KEY to the server environment; never place it in browser code." });

  const prompt = typeof req.body?.prompt === "string" ? req.body.prompt.trim() : "";
  const episodeCount = Number(req.body?.episodeCount || 6);
  if (prompt.length < 20 || prompt.length > 12000) return json(res, 400, { error: "Describe the world in 20–12,000 characters." });
  if (!Number.isInteger(episodeCount) || episodeCount < 3 || episodeCount > 12) return json(res, 400, { error: "Choose between 3 and 12 episodes for this genesis pass." });

  const instructions = [
    "You are the CinemaSwarm World Genesis engine. Turn the user's idea into a complete, internally coherent, editable production world.",
    "Return only the requested structured object. Never use blank strings, TODOs, placeholders, 'TBD', 'not specified', internal IDs as character names, or generic director-review notes.",
    "Create 4–16 named characters including at least one protagonist, one antagonist, one explicitly typed npc, and supporting characters. Every character must have a specific identity, biography, motivation, conflict, detailed physical appearance, wardrobe, equipment, voice/performance profile, abilities, explicit relationships, character arc, and a precise image-generation avatarPrompt.",
    "Create at least three named locations with distinctive atmosphere, visual detail, and usable image prompts. Create at least two named factions with purpose, structure, resources, relationships and visual identity.",
    "Create exactly " + episodeCount + " episodes in one coherent season. Each episode must have at least three fully written scenes. The sum of each episode’s scene durationSeconds must be within 20% of that episode’s runtimeSeconds. Keep each scene between 5 and 180 seconds. Every scene must include named participants from the cast, a specific locationId from the location list, story purpose, detailed action, dialogue (write 'No spoken dialogue; ...' if intentionally silent), performance, camera, composition, lighting, visualPrompt, videoPrompt, negativePrompt, soundDesign, musicDirection, continuityIn, continuityOut, and durationSeconds.",
    "The videoPrompt must be at least 180 characters and directly usable by a video-generation model: describe subject identity, physical action, environment, shot size, lens character, camera movement, blocking, motion over time, lighting, atmosphere, composition, duration, and continuity constraints. Avoid shorthand and vague phrases. Each scene must be visually distinct and narratively necessary.",
    "Keep all names stable across episodes. Participants must match character names exactly. Scene locationId must match a location id exactly. Maintain cause and effect, character knowledge, injuries, props, wardrobe and relationship changes across episodes.",
    "Respect the user's cultural, historical, genre and representation constraints. Do not flatten cultures into generic fantasy. Distinguish documented history from fictional invention in historicalAndCulturalFrame. Do not invent real-world citations.",
    "The world bible must be rich enough to guide future generation: premise, themes, tone, visual style, historical/cultural frame, history, geography, cosmology, technology or magic rules, social systems, at least five canon rules, narrative engine, and a key-art image prompt.",
    "If the user prompt is underspecified, make thoughtful coherent creative choices and record them in the generated bible. Do not ask follow-up questions and do not leave gaps.",
    "Use descriptive natural-language text in every production field. The finished result must be editable rather than canon-locked. No generated content is considered creator-approved."
  ].join("\n\n");

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { Authorization: "Bearer " + process.env.OPENAI_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.CINEMASWARM_WORLD_MODEL || "gpt-6.3-astra",
        input: [
          { role: "system", content: [{ type: "input_text", text: instructions }] },
          { role: "user", content: [{ type: "input_text", text: "WORLD BRIEF\n\n" + prompt + "\n\nGenerate exactly " + episodeCount + " episodes." }] }
        ],
        text: { format: { type: "json_schema", name: "cinemaswarm_complete_world", strict: true, schema: COMPLETE_WORLD_OUTPUT_SCHEMA } },
        store: false
      })
    });
    const response = await upstream.json();
    if (!upstream.ok) {
      const message = response?.error?.message || "The world-generation provider returned an error.";
      return json(res, upstream.status >= 500 ? 502 : upstream.status, { error: message });
    }
    if (response.status && response.status !== "completed") return json(res, 502, { error: "World generation did not complete. No partial world was imported." });
    const text = extractText(response);
    if (!text) return json(res, 502, { error: "The provider returned no complete world package." });
    let generated;
    try { generated = JSON.parse(text); } catch { return json(res, 502, { error: "The provider response was not valid structured world data." }); }
    const seed = {
      schema: "cinemaswarm.complete-world.v1",
      worldId: "world-" + randomUUID(),
      revision: 1,
      generatedAt: new Date().toISOString(),
      ...generated
    };
    const audit = validateCompleteWorldSeed(seed, { expectedEpisodes: episodeCount });
    return json(res, 200, { seed, audit, provider: process.env.CINEMASWARM_WORLD_MODEL || "gpt-6.3-astra" });
  } catch (error) {
    return json(res, 502, { error: error.message || "World generation failed. No partial world was imported." });
  }
}
