# Security & DDoS Protection Guide

A static Vite site is already much smaller in attack surface than a traditional server (no SQL database, no PHP/Node server to RCE), **but volumetric DDoS protection and secret protection require edge + deployment configuration**.

## What Is Already Hardened in This Repo
1. **Strict HTTP Security Headers (`netlify.toml` & `vercel.json`)**
   - `Content-Security-Policy` (CSP) blocks unauthorized inline/third-party scripts (XSS mitigation).
   - `X-Frame-Options: DENY` + `frame-ancestors 'none'` blocks clickjacking.
   - `Strict-Transport-Security` (HSTS) enforces HTTPS.
   - `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
2. **Production Source Maps Disabled (`vite.config.js`)**
   - `build.sourcemap: false` keeps original source structure out of production builds.
3. **Contact Form Anti-Spam (`src/components/sections/Contact.jsx`)**
   - Hidden honeypot field (`website`), input length limits, and a 15-second cooldown to prevent bots draining your EmailJS quota.
4. **Chatbot Abuse & XSS Guardrails (`src/services/chatbotService.js`, `PortfolioChatbot.jsx`)**
   - Plain-text rendering only (zero `dangerouslySetInnerHTML`), 500-char input cap, 20-second request timeout, and client-side sliding-window rate limit (8 messages/minute).
5. **Secret Hygiene (`.gitignore`)**
   - All `.env` files are git-ignored; only `.env.example` is tracked.

## Mandatory Production Deployment Steps (Free Tier)
1. **Put Cloudflare in Front of Your Domain (DDoS + WAF)**
   - Host static `dist/` on **Cloudflare Pages**, **Netlify**, or **Vercel** (all include automatic edge CDN caching and L3/L4 DDoS absorption).
   - If using a custom domain, proxy DNS through **Cloudflare (orange cloud ON)** and enable:
     - **Bot Fight Mode** (free)
     - **SSL/TLS → Full (Strict)**
     - **WAF Rate Limiting Rule** on any API/proxy route (e.g., max 20 requests/min per IP).
2. **Never Ship Paid LLM Keys in `VITE_*` on a Public Site**
   - `VITE_CHATBOT_API_KEY` is convenient for local development (`npm run dev`), **but anything prefixed `VITE_` is embedded in browser JS**.
   - Before deploying publicly, deploy `api-proxy-example/chat.js` to **Cloudflare Workers** (free tier), set your LLM key as a Worker Secret, set `ALLOWED_ORIGIN=https://yourdomain.com`, and point `VITE_CHATBOT_PROXY_URL` to that Worker URL while leaving `VITE_CHATBOT_API_KEY` empty.
3. **Lock Down EmailJS Dashboard**
   - In EmailJS → Account → Security, enable **Allowed Origins** with your exact production domain so third-party sites cannot reuse your public key.
4. **Update CSP `connect-src` If You Add a New API Domain**
   - If you deploy a custom proxy URL or RAG backend, add its origin to `connect-src` in `netlify.toml` and `vercel.json`.
