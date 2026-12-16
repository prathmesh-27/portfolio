import React from "react";
import { Element, Link } from "react-scroll";
import { motion } from "framer-motion";
import { heroInfo, info, tocItems } from "../../data/info";
import { theme } from "../../data/theme";

const Home = () => {
  return (
    <Element name="home" id="home" className="relative overflow-hidden pt-20">
      {/* === HERO SPREAD (Slide 1 Tribute) === */}
      <section className="relative mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-7xl items-center px-4 py-12 sm:px-6 lg:px-10">
        {/* Bleeding Vermilion Sun on Left Edge (Slide 1) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-20 h-60 w-60 rounded-full bg-vermilion sm:-left-24 sm:h-72 sm:w-72 lg:-left-20 lg:h-80 lg:w-80"
        />

        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* LEFT: Monumental Stacked Typography + Framed Subtitle */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="mb-4 inline-flex items-center gap-2.5 border-[2px] border-ink bg-surface px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink">
              <span className="h-2 w-2 rounded-full bg-vermilion" />
              <span>{heroInfo.greeting}</span>
            </div>

            <h1 className="font-display text-5xl uppercase leading-[0.94] tracking-tight text-ink sm:text-6xl xl:text-[4.4rem]">
              {heroInfo.headlineLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>

            {/* Framed Subtitle Box (Slide 1 Signature) */}
            <div className="mt-7 max-w-lg border-[3px] border-ink bg-surface px-5 py-4 shadow-editorial-sm">
              <p className="font-body text-base font-medium leading-snug text-ink sm:text-lg">
                {heroInfo.subtitle}
              </p>
              <p className="mt-2 font-mono text-xs text-charcoal">
                NOW BUILDING:{" "}
                <span className="font-bold text-vermilion">
                  {heroInfo.currentWork}
                </span>
              </p>
            </div>

            {/* Action Buttons */}
            <nav
              className="mt-8 flex flex-wrap items-center gap-4"
              aria-label="Primary actions"
            >
              <Link
                to="projects"
                smooth={true}
                duration={450}
                offset={-80}
                className={`cursor-pointer ${theme.buttons.primary}`}
              >
                Explore Work ↓
              </Link>

              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-80}
                className={`cursor-pointer ${theme.buttons.outline}`}
              >
                {heroInfo.contactText}
              </Link>
            </nav>

            {/* Availability Micro-strip */}
            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-charcoal">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-vermilion align-middle" />
              {heroInfo.availability} — {info.issueTag}
            </p>
          </motion.header>

          {/* RIGHT: 3-Panel Manga Triptych + Intersecting Black Wireframe (Slide 1) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative lg:col-span-6"
          >
            {/* Overlapping Hollow Architectural Wireframe Rectangle (Slide 1) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-6 -top-10 z-20 hidden h-40 w-44 border-[3.5px] border-ink sm:block"
            />

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {/* Top Wide Panel */}
              <div className="group col-span-2 overflow-hidden border-[3px] border-ink bg-charcoal shadow-editorial-sm">
                <img
                  src={heroInfo.artPanels.top}
                  alt="Editorial manga panel — engineer and illustrator"
                  className="h-48 w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] sm:h-60"
                />
              </div>

              {/* Bottom Left Vertical Panel */}
              <div className="group overflow-hidden border-[3px] border-ink bg-charcoal shadow-editorial-sm">
                <img
                  src={heroInfo.artPanels.left}
                  alt="Editorial manga panel — ink pen sketching neural architecture"
                  className="h-52 w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] sm:h-64"
                />
              </div>

              {/* Bottom Right Vertical Panel */}
              <div className="group overflow-hidden border-[3px] border-ink bg-charcoal shadow-editorial-sm">
                <img
                  src={heroInfo.artPanels.right}
                  alt="Editorial manga panel — vinyl record and oil paint brush"
                  className="h-52 w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] sm:h-64"
                />
              </div>
            </div>

            {/* Caption Strip */}
            <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-charcoal">
              <span>FIG. 01 — CODE × INK × VINYL</span>
              <span className="font-bold text-vermilion">EDITION 2026</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* === TABLE OF CONTENTS STRIP (Slide 3 Tribute) === */}
      <section className="relative border-y-[3px] border-ink bg-surface/60 py-16 sm:py-20">
        {/* Bleeding Vermilion Sun on Left Edge (Slide 3) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 top-1/2 hidden h-52 w-52 -translate-y-1/2 rounded-full bg-vermilion md:block"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
          <h2 className="mb-12 text-center font-display text-3xl uppercase tracking-tight text-ink sm:text-4xl md:text-5xl">
            TABLE OF CONTENTS
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-0">
            {/* Left Framed Column (01 & 03) — Exact Slide 3 Wireframe Box */}
            <div className="border-[3px] border-ink bg-paper p-8 shadow-editorial-sm sm:p-10">
              <div className="space-y-10">
                {[tocItems[0], tocItems[2]].map((item) => (
                  <Link
                    key={item.number}
                    to={item.target}
                    smooth={true}
                    duration={400}
                    offset={-80}
                    className="group block cursor-pointer text-center"
                  >
                    <span className="block font-display text-5xl leading-none text-vermilion transition-transform duration-200 group-hover:scale-105">
                      {item.number}
                    </span>
                    <h3 className="mt-2 font-display text-2xl uppercase text-ink group-hover:text-vermilion">
                      {item.title}
                    </h3>
                    <p className="mx-auto mt-2 max-w-xs text-sm text-charcoal">
                      {item.subtitle}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Open Column (02 & 04) */}
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <div className="space-y-10">
                {[tocItems[1], tocItems[3]].map((item) => (
                  <Link
                    key={item.number}
                    to={item.target}
                    smooth={true}
                    duration={400}
                    offset={-80}
                    className="group block cursor-pointer text-center"
                  >
                    <span className="block font-display text-5xl leading-none text-vermilion transition-transform duration-200 group-hover:scale-105">
                      {item.number}
                    </span>
                    <h3 className="mt-2 font-display text-2xl uppercase text-ink group-hover:text-vermilion">
                      {item.title}
                    </h3>
                    <p className="mx-auto mt-2 max-w-xs text-sm text-charcoal">
                      {item.subtitle}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Element>
  );
};

export default Home;
