import {
  aboutInfo,
  archieveData,
  info,
  projectsOld,
  socialprofils,
  techStack,
  topWatchProjects,
} from "../data/info";

const MAX_MESSAGE_LENGTH = 500;
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;
const COOLDOWN_MS = 2_000;

const requestTimestamps = [];

/**
 * Reads chatbot config from Vite environment variables (.env).
 * Prefer VITE_CHATBOT_PROXY_URL in production so API keys stay server-side.
 */
export function getChatbotConfig() {
  const proxyUrl = (import.meta.env.VITE_CHATBOT_PROXY_URL || "").trim();
  const apiUrl = (import.meta.env.VITE_CHATBOT_API_URL || "").trim();
  const apiKey = (import.meta.env.VITE_CHATBOT_API_KEY || "").trim();
  const model = (import.meta.env.VITE_CHATBOT_MODEL || "").trim();

  return {
    proxyUrl,
    apiUrl,
    apiKey,
    model,
    isLiveConfigured: Boolean(proxyUrl || (apiUrl && model)),
    mode: proxyUrl ? "proxy" : apiUrl && model ? "direct" : "local",
  };
}

/**
 * RAG Extension Hook:
 * Currently builds grounded context from src/data/info.js.
 * Later, replace or augment this function to fetch top-K chunks from your
 * vector store / RAG backend without changing any UI component.
 */
export async function retrieveContext(_query) {
  const projectsSummary = [...topWatchProjects, ...projectsOld.slice(2)]
    .map((p) => `- ${p.title}: ${p.description} (Tech: ${(p.technologies || p.tags || []).join(", ")})`)
    .join("\n");

  const stack = techStack.map((t) => t.name).join(", ");
  const archive = archieveData.map((a) => `- ${a.title} (${a.date}): ${a.description}`).join("\n");

  return [
    `Name: ${info.name}`,
    `Bio: ${aboutInfo.intro}`,
    `Focus: Full-Stack Engineering, Generative AI, Agentic AI & LLMs.`,
    `Tech Stack: ${stack}`,
    `Top Projects:\n${projectsSummary}`,
    `Archive:\n${archive}`,
    `Hobbies: ${aboutInfo.hobbies.join("; ")}`,
    `Contact Email: ${socialprofils.mail} | GitHub: ${socialprofils.github} | LinkedIn: ${socialprofils.linkedin}`,
  ].join("\n\n");
}

function checkRateLimit() {
  const now = Date.now();
  while (requestTimestamps.length && now - requestTimestamps[0] > RATE_LIMIT_WINDOW_MS) {
    requestTimestamps.shift();
  }
  if (
    requestTimestamps.length > 0 &&
    now - requestTimestamps[requestTimestamps.length - 1] < COOLDOWN_MS
  ) {
    return "Please wait a couple of seconds before sending another message.";
  }
  if (requestTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return "Rate limit reached (8 messages/min). Please pause a moment before asking again.";
  }
  requestTimestamps.push(now);
  return null;
}

/**
 * Local fallback responder when .env LLM keys are not configured yet.
 */
function answerLocally(question) {
  const q = question.toLowerCase();

  if (q.includes("project") || q.includes("work") || q.includes("built")) {
    const names = topWatchProjects.map((p) => `${p.title} (${p.subtitle})`).join(", ");
    return `Top projects include ${names}. You can spin the Project Watch dial in Section 03 to inspect each one or check GitHub at ${socialprofils.github}.`;
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    return `Core stack: ${techStack.map((t) => t.name).join(", ")}, with a strong focus on Generative AI, Agentic AI, RAG pipelines, and Full-Stack React/Python apps.`;
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("resume")) {
    return `You can reach ${info.name} directly at ${socialprofils.mail}, use the Contact form in Section 04, or grab the resume from the top navigation bar.`;
  }
  if (q.includes("hobby") || q.includes("art") || q.includes("sketch") || q.includes("music")) {
    return `Outside of engineering, ${info.name} enjoys hand-drawn sketching, oil painting (PO Red, Brilliant White, Raw Umber), gardening, and listening to classic Kishore Kumar tracks.`;
  }
  return `Hi! I'm ${info.name}'s portfolio assistant (currently running in local mode — add VITE_CHATBOT_API_URL, VITE_CHATBOT_API_KEY & VITE_CHATBOT_MODEL in .env for live AI replies). Ask me about projects, tech stack, hobbies, or how to get in touch!`;
}

/**
 * Sends a user prompt to the configured LLM endpoint (or local fallback).
 */
export async function sendChatMessage(userMessage, history = []) {
  const cleanMessage = String(userMessage || "").trim().slice(0, MAX_MESSAGE_LENGTH);
  if (!cleanMessage) {
    throw new Error("Please enter a question first.");
  }

  const rateLimitError = checkRateLimit();
  if (rateLimitError) {
    throw new Error(rateLimitError);
  }

  const config = getChatbotConfig();
  if (!config.isLiveConfigured) {
    return {
      reply: answerLocally(cleanMessage),
      source: "local",
    };
  }

  const context = await retrieveContext(cleanMessage);
  const systemPrompt = [
    `You are a concise, helpful portfolio assistant for ${info.name}.`,
    `Answer strictly using the grounded portfolio context below. If a detail is not in the context, say you don't have that info and suggest using the Contact form.`,
    `Keep answers friendly, clear, and under 120 words.`,
    `\n--- PORTFOLIO CONTEXT ---\n${context}`,
  ].join("\n");

  const recentHistory = history
    .slice(-8)
    .map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content }));

  const endpoint = config.proxyUrl || config.apiUrl;
  const headers = { "Content-Type": "application/json" };

  // Only attach Bearer key when calling a direct OpenAI-compatible URL (not needed for server proxy)
  if (!config.proxyUrl && config.apiKey) {
    headers.Authorization = `Bearer ${config.apiKey}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20_000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        model: config.model || undefined,
        temperature: 0.4,
        max_tokens: 260,
        messages: [
          { role: "system", content: systemPrompt },
          ...recentHistory,
          { role: "user", content: cleanMessage },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`LLM request failed (${response.status}). Check your .env URL, model, or key.`);
    }

    const data = await response.json();
    const reply =
      data?.choices?.[0]?.message?.content?.trim() ||
      data?.reply?.trim() ||
      "I received an empty response. Please try asking again.";

    return {
      reply,
      source: config.mode,
    };
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error("The request timed out. Please try again.");
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}
