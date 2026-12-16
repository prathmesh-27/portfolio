import React from "react";
import { Element } from "react-scroll";
import { motion } from "framer-motion";
import { aboutInfo, heroInfo } from "../../data/info";
import TitleComponent from "../helper_components/title_component";

const About = () => {
  return (
    <Element
      name="about"
      id="about"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Top-Left Bleeding Vermilion Circle (Slide 5) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-56 w-56 rounded-full bg-vermilion opacity-90 sm:h-64 sm:w-64"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="mb-16">
          <TitleComponent
            number="01"
            title="ABOUT ME"
            subtitle={aboutInfo.intro}
          />
        </div>

        {/* Main Editorial Split: Bio + Slide 21 Circular Monochrome Portrait */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Column: Narrative + Values (Slide 7) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 border-l-[4px] border-vermilion pl-5">
              {aboutInfo.introParagraphs.map((paraItem, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-ink"
                  dangerouslySetInnerHTML={{ __html: paraItem.text }}
                />
              ))}
              <p
                className="text-base leading-relaxed text-charcoal"
                dangerouslySetInnerHTML={{ __html: heroInfo.bio[1] }}
              />
            </div>

            {/* Values Block (Slide 7 Inspiration) */}
            <div className="pt-4">
              <h3 className="mb-5 font-display text-xl uppercase tracking-wide text-ink">
                CORE PRINCIPLES
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {aboutInfo.values.map((val) => (
                  <div
                    key={val.title}
                    className="editorial-frame p-4"
                  >
                    <h4 className="font-display text-sm uppercase tracking-wide text-vermilion">
                      {val.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-charcoal">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Slide 21 Circular High-Contrast Portrait + Wireframe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center lg:col-span-5"
          >
            <div className="relative">
              {/* Small Vermilion Sun above portrait (Slide 21) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-8 -top-8 z-0 h-24 w-24 rounded-full bg-vermilion"
              />

              {/* Circular Monochrome Portrait (snaps to color on hover) */}
              <div className="group relative z-10 h-64 w-64 overflow-hidden rounded-full border-[3.5px] border-ink bg-charcoal shadow-editorial sm:h-72 sm:w-72">
                <img
                  src={aboutInfo.imageUrl}
                  alt="Prathmesh Vairale"
                  loading="lazy"
                  className="h-full w-full object-cover grayscale contrast-125 transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 group-hover:contrast-100"
                />
              </div>

              {/* Intersecting Hollow Black Wireframe (Slide 21) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -left-6 z-20 h-32 w-28 border-[3px] border-ink"
              />
            </div>

            <p className="mt-10 font-mono text-[11px] font-bold uppercase tracking-widest text-charcoal">
              HOVER FOR COLOR · INDORE, IN
            </p>
          </motion.div>
        </div>

        {/* === PERSONALIZED STUDIO NOTES BAR (Oil Palette + Retro Vinyl + Hobbies) === */}
        <div className="mt-20 grid grid-cols-1 gap-6 border-[3px] border-ink bg-surface p-6 shadow-editorial sm:p-8 lg:grid-cols-12">
          {/* Hobbies List */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-vermilion">
              {aboutInfo.hobbiesTitle}
            </span>
            <ul className="mt-4 space-y-2.5 text-sm text-ink">
              {aboutInfo.hobbies.map((hobby, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-vermilion" />
                  <span>{hobby}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Oil Paint Palette Swatches */}
          <div className="border-t-[2px] border-ink pt-5 lg:col-span-4 lg:border-l-[2px] lg:border-t-0 lg:pl-6 lg:pt-0">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-charcoal">
              STUDIO OIL PALETTE
            </span>
            <div className="mt-4 flex flex-wrap gap-3">
              {aboutInfo.studioPalette.map((swatch) => (
                <div
                  key={swatch.name}
                  className="flex items-center gap-2 border-[1.5px] border-ink bg-paper px-2.5 py-1.5"
                >
                  <span
                    className="h-4 w-4 border border-ink"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="font-mono text-[11px] font-bold text-ink">
                    {swatch.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Retro Vinyl Studio Loop */}
          <div className="flex items-center gap-4 border-t-[2px] border-ink pt-5 lg:col-span-3 lg:border-l-[2px] lg:border-t-0 lg:pl-6 lg:pt-0">
            <div className="animate-vinyl flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[2.5px] border-ink bg-ink">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-vermilion">
                <div className="h-1.5 w-1.5 rounded-full bg-paper" />
              </div>
            </div>
            <div>
              <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-vermilion">
                NOW SPINNING
              </span>
              <p className="font-display text-sm uppercase text-ink">
                {aboutInfo.nowSpinning.artist}
              </p>
              <p className="font-mono text-[11px] text-charcoal">
                {aboutInfo.nowSpinning.track}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Element>
  );
};

export default About;
