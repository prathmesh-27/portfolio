/**
 * Semantic class presets backed exclusively by centralized CSS variables
 * (configured in src/config/theme.config.js & tailwind.config.js).
 */
export const theme = {
  buttons: {
    primary:
      "inline-flex min-h-[44px] items-center justify-center gap-2 border-[2.5px] border-border bg-text text-page font-mono text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-primary hover:border-primary hover:text-white hover:shadow-editorial-sm active:scale-[0.98] active:translate-x-0 active:translate-y-0",
    outline:
      "inline-flex min-h-[44px] items-center justify-center gap-2 border-[2.5px] border-border bg-surface text-text font-mono text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-editorial-sm active:scale-[0.98] active:translate-x-0 active:translate-y-0",
    accent:
      "inline-flex min-h-[44px] items-center justify-center gap-2 border-[2.5px] border-border bg-primary text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-editorial-sm active:scale-[0.98] active:translate-x-0 active:translate-y-0",
  },

  inputFields: {
    primary:
      "w-full min-h-[44px] border-[2.5px] border-border bg-surface px-4 py-3 text-sm text-text placeholder:text-text-muted/60 font-body outline-none transition focus:border-focus focus:shadow-editorial-sm",
  },

  tag: "inline-flex items-center gap-1.5 border-[1.5px] border-border bg-page px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-text",
};
