import React from "react";
import Mylogo from "./myLogo";

export default function Loader({ size = 110 }) {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-paper text-ink">
      {/* Bleeding Vermilion Sun */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-vermilion opacity-90"
      />

      {/* Wireframe accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-12 top-12 h-32 w-48 border-[3px] border-ink"
      />

      <div className="relative z-10 flex flex-col items-center gap-5 border-[3px] border-ink bg-surface px-10 py-8 shadow-editorial">
        <div
          style={{ width: size, height: size }}
          className="text-ink animate-pulse"
        >
          <Mylogo className="h-full w-full" />
        </div>
        <div className="flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.25em] text-ink">
          <span className="h-2.5 w-2.5 rounded-full bg-vermilion" />
          <span>LOADING ISSUE 01</span>
        </div>
      </div>
    </div>
  );
}
