import { isAllowedOrigin } from "@/lib/http";

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return Response.json({ code: "invalid_origin" }, { status: 403 });
  }
  let body: unknown;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    body = await request.json();
  } catch {
    return Response.json({ code: "invalid_request" }, { status: 400 });
  }

  if (!body || typeof body !== "object" || !("prompt" in body)) {
    return Response.json({ code: "invalid_prompt" }, { status: 400 });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt || prompt.length > 8000) {
    return Response.json({ code: "invalid_prompt" }, { status: 400 });
  }

  const apiKey = process.env.AI_API_KEY?.trim();
  const apiUrl = process.env.AI_API_URL?.trim();
  if (!apiKey || !apiUrl) {
    return Response.json({
      code: "demo_mode",
      text: "Demo response: configure AI_API_KEY and AI_API_URL on the server to enable live AI generation.",
    });
  }

  try {
    const providerUrl = new URL(apiUrl);
    if (providerUrl.protocol !== "https:" && process.env.NODE_ENV === "production") {
      return Response.json({ code: "invalid_provider" }, { status: 503 });
    }
    const controller = new AbortController();
    timeout = setTimeout(() => controller.abort(), 20_000);
    const response = await fetch(apiUrl, {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL?.trim() || "gpt-4o-mini",
        messages: [
          { role: "system", content: "You support a professional German career consultancy. Use professional, realistic language. Do not invent qualifications, achievements or personal experience." },
          { role: "user", content: prompt },
        ],
        temperature: 0.5,
      }),
    });
    clearTimeout(timeout);
    if (!response.ok) {
      console.error("VOCATIO AI provider failed", { status: response.status });
      return Response.json({ code: "provider_error" }, { status: 502 });
    }
    const payload = await response.json() as { choices?: { message?: { content?: string } }[] };
    return Response.json({ code: "generated", text: payload.choices?.[0]?.message?.content ?? "" });
  } catch (error) {
    if (timeout) clearTimeout(timeout);
    console.error("VOCATIO AI provider error", error);
    return Response.json({ code: "provider_error" }, { status: 502 });
  }
}
