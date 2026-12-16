import React from "react";
import { Element } from "react-scroll";
import { techStack, skillAndServicesData } from "../../data/info";
import TitleComponent from "../helper_components/title_component";

/* Crisp SVG Sector Chart inspired directly by Slide 24 */
function FocusSector({ percent }) {
  const radius = 32;
  const cx = 44;
  const cy = 44;
  const angle = (percent / 100) * 360;
  const rad = ((angle - 90) * Math.PI) / 180;
  const x = cx + (radius + 6) * Math.cos(rad);
  const y = cy + (radius + 6) * Math.sin(rad);
  const largeArc = percent > 50 ? 1 : 0;

  return (
    <svg viewBox="0 0 88 88" className="mx-auto h-24 w-24" aria-hidden="true">
      {/* Base hollow black ring */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke="var(--ink-primary)"
        strokeWidth="3.5"
      />
      {/* Vermilion wedge protruding slightly like Slide 24 */}
      <path
        d={`M ${cx} ${cy} L ${cx} ${cy - (radius + 6)} A ${radius + 6} ${
          radius + 6
        } 0 ${largeArc} 1 ${x} ${y} Z`}
        fill="#BE4032"
      />
    </svg>
  );
}

const Skills = () => {
  const {
    processSteps,
    skillRatings,
    focusAreas,
    timeline,
    resumeEducation,
    resumeHighlights,
  } = skillAndServicesData;

  return (
    <Element
      name="skills"
      id="skills"
      className="relative overflow-hidden border-t-[3px] border-ink bg-surface/50 py-24 sm:py-32"
    >
      {/* Left Bleeding Vermilion Circle (Slide 8 & 24) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-28 h-52 w-52 rounded-full bg-vermilion opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="mb-16">
          <TitleComponent
            number="02"
            title="WHAT I DO"
            subtitle="From blank sketchpad to deployed AI systems — structured craft across full-stack engineering and machine learning."
          />
        </div>

        {/* === 1. PROCESS TABLE (Slide 22 Bordered Grid) === */}
        <section aria-labelledby="process-heading" className="mb-20">
          <div className="mb-5 flex items-baseline justify-between">
            <h3
              id="process-heading"
              className="font-display text-2xl uppercase text-ink"
            >
              DEVELOPMENT PROCESS
            </h3>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-vermilion">
              01 → 04
            </span>
          </div>

          <div className="grid grid-cols-1 border-[3px] border-ink bg-surface shadow-editorial sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <article
                key={step.number}
                className={`flex flex-col justify-between p-6 transition-colors hover:bg-paper ${
                  idx !== processSteps.length - 1
                    ? "border-b-[2.5px] border-ink lg:border-b-0 lg:border-r-[2.5px]"
                    : ""
                } ${
                  idx === 0 || idx === 2 ? "sm:border-r-[2.5px] lg:border-r-[2.5px]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl text-vermilion">
                      {step.number}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center border-[2px] border-ink bg-paper text-ink">
                      {step.icon ? <step.icon className="w-5 h-5" /> : null}
                    </div>
                  </div>
                  <h4 className="mt-4 font-display text-xl uppercase text-ink">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* === 2. MY RESUME + 5-DOT SKILL MATRIX (Slide 10 Tribute) === */}
        <section className="mb-20">
          <h3 className="mb-8 text-center font-display text-3xl uppercase text-ink">
            MY RESUME & SKILLS
          </h3>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Experience Table */}
            <div>
              <h4 className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-charcoal">
                EXPERIENCE & FOCUS
              </h4>
              <div className="border-[3px] border-ink bg-surface">
                {resumeHighlights.map((row, idx) => (
                  <div
                    key={row.title}
                    className={`grid grid-cols-12 ${
                      idx !== resumeHighlights.length - 1
                        ? "border-b-[2.5px] border-ink"
                        : ""
                    }`}
                  >
                    <div className="col-span-4 border-r-[2.5px] border-ink p-4 font-display text-sm text-vermilion sm:text-base">
                      {row.period}
                    </div>
                    <div className="col-span-8 p-4">
                      <p className="font-bold text-ink">{row.title}</p>
                      <p className="mt-1 text-xs text-charcoal">{row.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Table */}
            <div>
              <h4 className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-charcoal">
                EDUCATION & CREDENTIALS
              </h4>
              <div className="border-[3px] border-ink bg-surface">
                {resumeEducation.map((row, idx) => (
                  <div
                    key={row.title}
                    className={`grid grid-cols-12 ${
                      idx !== resumeEducation.length - 1
                        ? "border-b-[2.5px] border-ink"
                        : ""
                    }`}
                  >
                    <div className="col-span-4 border-r-[2.5px] border-ink p-4 font-display text-sm text-vermilion sm:text-base">
                      {row.period}
                    </div>
                    <div className="col-span-8 p-4">
                      <p className="font-bold text-ink">{row.title}</p>
                      <p className="mt-1 text-xs text-charcoal">{row.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5-Dot Skill Rating Matrix (Slide 10 Signature) */}
          <div className="mt-10 grid grid-cols-1 gap-6 border-[3px] border-ink bg-paper p-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillRatings.map((skill) => (
              <div key={skill.label} className="text-center">
                <div className="flex items-center justify-center gap-2">
                  <span className="font-mono text-xs font-bold text-ink">
                    {skill.score}/{skill.max}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: skill.max }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-4 w-4 rounded-full border-[2.5px] border-vermilion ${
                          i < skill.score ? "bg-vermilion" : "bg-transparent"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  {skill.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* === 3. WORK AREAS SECTOR BREAKDOWN (Slide 24 Tribute) === */}
        <section className="mb-20">
          <h3 className="mb-10 text-center font-display text-3xl uppercase text-ink">
            WORK AREAS
          </h3>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {focusAreas.map((area, index) => (
              <div
                key={area.title}
                className={`p-6 text-center ${
                  index === 0
                    ? "border-[3px] border-ink bg-surface shadow-editorial-sm"
                    : "border-[2px] border-ink/20 bg-paper"
                }`}
              >
                <div className="font-display text-5xl leading-none text-vermilion">
                  {area.percent}%
                </div>
                <div className="my-4">
                  <FocusSector percent={area.percent} />
                </div>
                <h4 className="font-display text-xl uppercase text-ink">
                  {area.title}
                </h4>
                <p className="mx-auto mt-2 max-w-xs text-sm text-charcoal">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* === 4. FRAMED HORIZONTAL TIMELINE (Slide 23 Tribute) === */}
        <section className="mb-20">
          <h3 className="mb-8 text-center font-display text-3xl uppercase text-ink">
            JOURNEY TIMELINE
          </h3>

          <div className="border-[3px] border-ink bg-surface px-6 py-5 shadow-editorial-sm">
            <div className="grid grid-cols-2 items-center gap-4 text-center md:grid-cols-4">
              {timeline.map((item, idx) => (
                <div
                  key={item.year}
                  className="relative flex items-center justify-center"
                >
                  <span className="font-display text-2xl text-vermilion sm:text-3xl">
                    {item.year}
                  </span>
                  {idx < timeline.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-[3px] w-10 bg-ink md:absolute md:-right-5 md:block"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
            {timeline.map((item) => (
              <div key={item.year} className="text-center md:text-left">
                <h4 className="font-display text-base uppercase text-ink">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* === 5. TECH STACK SPECIMEN GRID === */}
        <section aria-labelledby="stack-heading">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3
              id="stack-heading"
              className="font-display text-2xl uppercase text-ink"
            >
              TECH STACK SPECIMEN
            </h3>
            <span className="font-mono text-xs uppercase tracking-widest text-charcoal">
              TOOLS IN DAILY ROTATION
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {techStack.map((tech) => (
              <article
                key={tech.name}
                className="editorial-frame editorial-frame-red group flex flex-col items-center justify-center p-5 text-center"
              >
                <i
                  className={`${tech.icon} text-3xl text-ink transition-colors group-hover:text-vermilion`}
                  aria-hidden="true"
                />
                <h4 className="mt-3 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  {tech.name}
                </h4>
                <span className="mt-1 font-mono text-[10px] uppercase text-charcoal">
                  {tech.category}
                </span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </Element>
  );
};

export default Skills;
