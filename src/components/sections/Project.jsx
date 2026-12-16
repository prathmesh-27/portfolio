import React, { useState } from "react";
import { Element } from "react-scroll";
import { FaGithub } from "react-icons/fa";
import { ProjectCard } from "../projectitem/projectcard";
import ProjectWatch from "../projectwatch/ProjectWatch";
import { Badge, Button } from "../ui/Primitives";
import { projectsOld, topWatchProjects } from "../../data/info";
import TitleComponent from "../helper_components/title_component";

const Projects = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeProject = topWatchProjects[selectedIndex] || topWatchProjects[0];

  // Remaining projects not already featured in the 4-slot ProjectWatch
  const additionalProjects = projectsOld.slice(2);

  return (
    <Element
      name="projects"
      id="projects"
      className="relative overflow-hidden border-t-[3px] border-border py-20 sm:py-28"
    >
      {/* Architectural corner wireframe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-8 hidden h-40 w-52 border-[3px] border-border lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="mb-12 sm:mb-16">
          <TitleComponent
            number="03"
            title="MY WORK"
            subtitle="Spin the dial or tap an index to inspect my top projects — from healthcare platforms and computer vision to agentic AI."
          />
        </div>

        {/* === INTERACTIVE WATCH + SYNCHRONIZED PROJECT DOSSIER === */}
        <section
          aria-label="Top Projects Watch Showcase"
          className="mb-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left: Interactive Rotary ProjectWatch */}
          <div className="flex justify-center lg:col-span-5">
            <ProjectWatch
              projects={topWatchProjects}
              activeIndex={selectedIndex}
              brand="TOP WORK"
              onProjectChange={(_, idx) => setSelectedIndex(idx)}
            />
          </div>

          {/* Right: Synchronized Full-Detail Project Dossier (No squint-text, zero nested card clutter) */}
          {activeProject && (
            <div className="border-[3px] border-border bg-surface p-6 shadow-editorial sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-[2px] border-border pb-4">
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl leading-none text-primary sm:text-4xl">
                    {activeProject.index}
                  </span>
                  <Badge
                    tone={
                      activeProject.status === "Active Build"
                        ? "warning"
                        : "success"
                    }
                    dot
                  >
                    {activeProject.status}
                  </Badge>
                </div>

                {activeProject.duration && (
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-text-muted">
                    {activeProject.duration}
                  </span>
                )}
              </div>

              {/* Optional Preview Image */}
              {activeProject.image && (
                <div className="mt-5 overflow-hidden border-[2.5px] border-border bg-surface-muted">
                  <img
                    src={activeProject.image}
                    alt={`${activeProject.title} interface preview`}
                    className="h-44 w-full object-cover transition-transform duration-300 hover:scale-[1.02] sm:h-56"
                  />
                </div>
              )}

              <div className="mt-5">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  {activeProject.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl uppercase leading-tight text-text sm:text-3xl">
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                  {activeProject.description}
                </p>
              </div>

              {/* Tech Tags */}
              {!!activeProject.technologies?.length && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <li key={tech}>
                      <Badge tone="neutral">{tech}</Badge>
                    </li>
                  ))}
                </ul>
              )}

              {/* Primary & Secondary Actions */}
              <div className="mt-7 flex flex-col gap-3 border-t-[2px] border-border-subtle pt-5 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  variant="accent"
                  href={activeProject.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto"
                >
                  <FaGithub size={16} />
                  Inspect Repository ↗
                </Button>

                <span className="text-center font-mono text-xs font-bold uppercase tracking-widest text-text-muted sm:text-right">
                  SLOT {String(selectedIndex + 1).padStart(2, "0")} OF{" "}
                  {String(topWatchProjects.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          )}
        </section>

        {/* === ADDITIONAL BUILDS (Clean 2-Column Grid) === */}
        {additionalProjects.length > 0 && (
          <section className="mb-14">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b-[2.5px] border-border pb-3">
              <h3 className="font-display text-xl uppercase text-text sm:text-2xl">
                MORE BUILDS & EXPERIMENTS
              </h3>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
                ML & WEB
              </span>
            </div>

            <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {additionalProjects.map((item, idx) => (
                <ProjectCard key={item.id || item.title} item={item} idx={idx + 2} />
              ))}
            </ul>
          </section>
        )}

        {/* Full Archive Callout */}
        <div className="flex flex-col items-start justify-between gap-5 border-[3px] border-border bg-surface p-6 shadow-editorial sm:flex-row sm:items-center sm:p-8">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary">
              COMPLETE CATALOG
            </span>
            <h3 className="mt-1 font-display text-xl uppercase text-text sm:text-2xl">
              PROJECTS, CERTIFICATIONS & ARCHIVE
            </h3>
            <p className="mt-1 text-sm text-text-muted">
              Explore Gemini SQL Query Writer, MP-FIITD Computer Vision, and earlier full-stack work.
            </p>
          </div>

          <Button
            variant="primary"
            to="/archives"
            className="w-full shrink-0 sm:w-auto"
          >
            Open Archive →
          </Button>
        </div>
      </div>
    </Element>
  );
};

export default Projects;
