import React from "react";

export default function TitleComponent({
  number,
  title,
  subtitle,
  align = "left",
}) {
  const isRight = align === "right";
  const isCenter = align === "center";

  return (
    <div
      className={`relative ${
        isCenter ? "text-center" : isRight ? "text-right" : "text-left"
      }`}
    >
      {number && (
        <div className="font-display text-6xl leading-none tracking-tight text-vermilion md:text-8xl">
          {number}
        </div>
      )}

      <h2 className="mt-1 font-display text-3xl uppercase leading-[1.05] tracking-tight text-ink sm:text-4xl md:text-6xl">
        {title}
      </h2>

      {subtitle && (
        <div
          className={`mt-5 inline-block border-[2.5px] border-ink bg-surface px-5 py-3 shadow-editorial-sm ${
            isCenter ? "mx-auto" : ""
          }`}
        >
          <p className="font-body text-sm leading-relaxed text-charcoal md:text-base">
            {subtitle}
          </p>
        </div>
      )}
    </div>
  );
}
