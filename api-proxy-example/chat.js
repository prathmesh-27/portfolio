/**
 * Production-Ready Serverless Chat Proxy (Cloudflare Worker / Edge Runtime)
 * ------------------------------------------------------------------------
 * Why use this in production?
 * Any VITE_* variable in a static Vite app is bundled into public JS.
 * Deploy this tiny Worker (free tier on Cloudflare) with server-side secrets:
 *   CHATBOT_API_URL, CHATBOT_API_KEY, CHATBOT_MODEL, ALLOWED_ORIGIN
 * Then set VITE_CHATBOT_PROXY_URL=https://your-worker.workers.dev in .env
 * and leave VITE_CHATBOT_API_KEY blank in production!
 */

const ipWindow = new Map();
const WINDOW_MS = 60_000;
const MAX_REQ_PER_IP = 12;

function isRateLimited(ip) {
  const now = Date.now();
  const hits = (ipWindow.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_REQ_PER_IP) return true;
  hits.push(now);
  ipWindow.set(ip, hits);
  return false;
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "*";
    const corsHeaders = {
      "Access-Control-Allow-Origin": allowedOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
    if (isRateLimited(clientIp)) {
      return new Response(JSON.stringify({ error: "Too many requests" }), {
        status: 429,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    try {
      const body = await request.json();
      const messages = Array.isArray(body?.messages) ? body.messages.slice(-10) : [];

      const upstream = await fetch(env.CHATBOT_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.CHATBOT_API_KEY}`,
        },
        body: JSON.stringify({
          model: env.CHATBOT_MODEL,
          temperature: 0.4,
          max_tokens: 260,
          messages,
        }),
      });

      const data = await upstream.json();
      return new Response(JSON.stringify(data), {
        status: upstream.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    } catch {
      return new Response(JSON.stringify({ error: "Proxy error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  },
};
