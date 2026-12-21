const json = (res, status, payload) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
};

export default async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "Use POST to generate a character avatar." });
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
