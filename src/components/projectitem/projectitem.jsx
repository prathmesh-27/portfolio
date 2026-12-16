import React from "react";
import { FaGithub, FaYoutube } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { theme } from "../../data/theme";

export const ProjectItem = ({ project, idx = 0 }) => {
  const num = project.index || `0${idx + 1}`;

  return (
    <li className="editorial-frame editorial-frame-hover group flex flex-col overflow-hidden">
      {/* Editorial Top Bar */}
      <div className="flex items-center justify-between border-b-[2.5px] border-ink bg-paper px-5 py-3">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-vermilion">
          PROJECT {num}
        </span>
        {project.duration && (
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-charcoal">
            {project.duration}
          </span>
        )}
      </div>

      {/* Preview Image Frame */}
      <a
        href={project.glink}
        target="_blank"
        rel="noreferrer"
        className="relative block overflow-hidden border-b-[2.5px] border-ink bg-charcoal"
        aria-label={`Preview ${project.title}`}
      >
        <img
          src={project.img}
          alt={project.title}
          className="h-60 w-full object-cover grayscale contrast-110 transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0 group-hover:contrast-100 sm:h-64"
        />
        <span className="absolute bottom-3 right-3 border-[2px] border-ink bg-surface px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink transition group-hover:bg-vermilion group-hover:text-white">
          OPEN REPO ↗
        </span>
      </a>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-2xl uppercase leading-tight text-ink">
            <a
              href={project.glink}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-vermilion"
            >
              {project.title}
            </a>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-charcoal">
            {project.description}
          </p>
        </div>

        <div className="mt-6">
          {/* Tech Tags */}
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className={theme.tag}>
                {tech}
              </li>
            ))}
          </ul>

          {/* Links Row */}
          <div className="mt-5 flex items-center gap-3 border-t-[2px] border-ink/15 pt-4">
            {project.glink && (
              <a
                href={project.glink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:text-vermilion"
                aria-label="GitHub repository"
              >
                <FaGithub size={16} />
                Source Code
              </a>
            )}

            {project.ylink && (
              <a
                href={project.ylink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:text-vermilion"
                aria-label="YouTube demo"
              >
                <FaYoutube size={16} />
                Demo
              </a>
            )}

            {project.llink && (
              <a
                href={project.llink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink transition hover:text-vermilion"
                aria-label="Live project"
              >
                <FiExternalLink size={16} />
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
};
