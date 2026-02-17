import React from "react";
import { FaGithub, FaYoutube } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const pill =
    "rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] md:text-xs font-medium text-gray-300";

const iconLinkBase = "text-gray-200 transition";

export const ProjectItem = ({ project }) => {
    return (
        <li className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg backdrop-blur-md transition hover:bg-white/10">
            {/* Top */}
            <div className="p-4 md:p-6">
                <p className="text-[10px] md:text-xs uppercase tracking-widest text-emerald-400">
                    Featured Project
                </p>

                <h3 className="mt-2 text-lg md:text-2xl font-bold text-white leading-snug">
                    <a
                        href={project.glink}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-teal-300 transition"
                        aria-label={`Open ${project.title} project`}
                    >
                        {project.title}
                    </a>
                </h3>
            </div>

            {/* Image */}
            <a
                href={project.glink}
                target="_blank"
                rel="noreferrer"
                className="block"
                aria-label={`Preview ${project.title}`}
            >
                <div className="relative group overflow-hidden">
                    <img
                        src={project.img}
                        alt={project.title}
                        className="w-full h-56 md:h-64 object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-teal-500/60 transition-opacity duration-300 group-hover:opacity-0" />

                    {/* Text on overlay */}
                    {project.description && (
                        <div className="absolute inset-0 flex items-end p-4 transition-opacity duration-300 group-hover:opacity-0">
                            <p className="text-[10px] md:text-sm text-white/95 leading-snug drop-shadow-md">
                                {project.description}
                            </p>
                        </div>
                    )}
                </div>
            </a>

            {/* Bottom */}
            <div className="p-4 md:p-6">
                {/* Tech */}
                <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                        <li key={tech} className={pill}>
                            {tech}
                        </li>
                    ))}
                </ul>

                {/* Links */}
                <div className="mt-4 flex items-center gap-4">
                    {project.glink && (
                        <a
                            href={project.glink}
                            target="_blank"
                            rel="noreferrer"
                            className={`${iconLinkBase} hover:text-teal-300`}
                            aria-label="GitHub repository"
                        >
                            <FaGithub size={18} />
                        </a>
                    )}

                    {project.ylink && (
                        <a
                            href={project.ylink}
                            target="_blank"
                            rel="noreferrer"
                            className={`${iconLinkBase} hover:text-red-400`}
                            aria-label="YouTube demo"
                        >
                            <FaYoutube size={18} />
                        </a>
                    )}

                    {project.llink && (
                        <a
                            href={project.llink}
                            target="_blank"
                            rel="noreferrer"
                            className={`${iconLinkBase} hover:text-emerald-300`}
                            aria-label="Live project"
                        >
                            <FiExternalLink size={18} />
                        </a>
                    )}
                </div>
            </div>
        </li>
    );
};
