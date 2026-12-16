import React, { useEffect, useRef, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { FaPaperPlane, FaRobot } from "react-icons/fa";
import { getChatbotConfig, sendChatMessage } from "../../services/chatbotService";
import { Badge } from "../ui/Primitives";
import { info } from "../../data/info";

const QUICK_PROMPTS = [
  "What are your top projects?",
  "What is your tech stack?",
  "How can I contact you?",
];

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      content: `Hi! Ask me anything about ${info.name}'s projects, tech stack, or background.`,
    },
  ]);

  const config = getChatbotConfig();
  const listEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleSend = async (textToSend) => {
    const text = (textToSend ?? input).trim();
    if (!text || loading) return;

    setError("");
    const userMsg = { id: `u-${Date.now()}`, role: "user", content: text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const { reply } = await sendChatMessage(text, nextHistory);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: reply },
      ]);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-16 right-4 z-50 xl:bottom-6 xl:right-6">
      {/* Chat Drawer */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Portfolio assistant chat"
          className="mb-3 flex h-[440px] w-[calc(100vw-2rem)] max-w-sm flex-col border-[3px] border-border bg-surface shadow-editorial"
        >
          {/* Header */}
          <header className="flex items-center justify-between border-b-[2.5px] border-border bg-page px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center border-[2px] border-border bg-primary text-white">
                <FaRobot size={15} />
              </span>
              <div>
                <h2 className="font-display text-xs uppercase tracking-wider text-text">
                  ASK ABOUT {info.shortName}
                </h2>
                <Badge
                  tone={config.isLiveConfigured ? "success" : "neutral"}
                  dot
                  className="mt-0.5 px-1.5 py-0 text-[9px]"
                >
                  {config.mode === "proxy"
                    ? "SECURE PROXY"
                    : config.mode === "direct"
                    ? config.model || "LIVE LLM"
                    : "LOCAL MODE"}
                </Badge>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="flex min-h-[40px] min-w-[40px] items-center justify-center border-[2px] border-border bg-surface text-text transition hover:bg-primary hover:border-primary hover:text-white"
            >
              <IoMdClose size={18} />
            </button>
          </header>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-page p-4 text-left">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <p
                  className={`max-w-[85%] whitespace-pre-wrap break-words border-[2px] px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                    msg.role === "user"
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-surface text-text"
                  }`}
                >
                  {msg.content}
                </p>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <p className="border-[2px] border-border bg-surface px-3.5 py-2 font-mono text-xs text-text-muted">
                  Thinking...
                </p>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="border-[2px] border-status-error bg-status-error-soft px-3 py-2 font-mono text-[11px] text-status-error-strong"
              >
                {error}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Starter Prompts */}
          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-border-subtle bg-surface px-3 py-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  disabled={loading}
                  className="border-[1.5px] border-border bg-page px-2.5 py-1 font-mono text-[10px] font-bold text-text transition hover:border-primary hover:text-primary"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 border-t-[2.5px] border-border bg-surface p-2.5"
          >
            <label htmlFor="portfolio-chat-input" className="sr-only">
              Ask a question about {info.name}
            </label>
            <input
              ref={inputRef}
              id="portfolio-chat-input"
              type="text"
              maxLength={500}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="min-h-[44px] flex-1 border-[2px] border-border bg-page px-3 text-sm text-text placeholder:text-text-muted/60 outline-none focus:border-focus"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center border-[2px] border-border bg-primary text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FaPaperPlane size={14} />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Button (>=44px touch target) */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        className="ml-auto flex min-h-[48px] items-center gap-2.5 border-[2.5px] border-border bg-text px-4 font-mono text-xs font-bold uppercase tracking-wider text-page shadow-editorial-sm transition hover:-translate-y-0.5 hover:bg-primary hover:border-primary hover:text-white active:scale-[0.98]"
      >
        <FaRobot size={16} />
        <span>{isOpen ? "Close" : "Ask AI"}</span>
      </button>
    </div>
  );
}
