# Prathmesh Vairale — Vite Editorial Portfolio + Project Watch + AI Assistant

Fast **Vite + React 18 + Tailwind CSS** portfolio featuring a manga-editorial visual system, centralized design tokens (`src/config/theme.config.js`), an interactive **Project Watch** dial for top projects, a **RAG-ready AI Chatbot**, and production static-site security headers.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy env template and fill in your EmailJS + Chatbot keys
cp .env.example .env

# 3. Start Vite dev server (instant HMR)
npm run dev

# 4. Build for production (outputs to dist/)
npm run build
```

## Environment Variables (`.env`)

- **EmailJS** (your existing `REACT_APP_*` names work directly via `vite.config.js`):
  - `REACT_APP_SERVICE_ID`
  - `REACT_APP_TEMPLATE_ID`
  - `REACT_APP_PUBLIC_KEY`
- **Chatbot** (OpenAI-compatible API — works with Groq, OpenRouter, Gemini OpenAI-compat, or local Ollama):
  - `VITE_CHATBOT_API_URL`
  - `VITE_CHATBOT_API_KEY`
  - `VITE_CHATBOT_MODEL`
  - `VITE_CHATBOT_PROXY_URL` *(recommended for public production — see `SECURITY.md` & `api-proxy-example/chat.js`)*

## Future RAG Upgrade

Open `src/services/chatbotService.js` and replace or extend `retrieveContext(query)` to query your vector store / RAG backend. The chat UI and system prompt pipeline stay unchanged.

## Security & DDoS Protection

See **`SECURITY.md`** for the included CSP/HSTS headers (`netlify.toml`, `vercel.json`), anti-spam honeypot, serverless proxy setup, and Cloudflare free-tier DDoS/WAF steps.
