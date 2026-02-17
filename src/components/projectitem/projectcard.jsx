import React from "react";
import { FaGithub, FaRegFolder } from "react-icons/fa";

const styles = {
    card:
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl backdrop-blur-md transition hover:bg-white/10 hover:-translate-y-1",

    glow:
        "pointer-events-none absolute -inset-10 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100 bg-gradient-to-r from-teal-500/20 to-cyan-500/20",

    iconLink: "text-gray-200 text-xl transition hover:text-teal-300",

    title:
        "relative font-bold text-lg text-white leading-snug transition group-hover:text-teal-200",

    desc: "relative mt-2 text-sm text-gray-300 leading-relaxed line-clamp-3",

    tagPill:
        "rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[11px] font-medium text-gray-200",

    button:
        "inline-flex items-center justify-center w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-gray-100 transition hover:bg-white/10",
};

export const ProjectCard = ({ item }) => {
    return (
        <li className={styles.card}>
            {/* subtle glow */}
            <div className={styles.glow} />

            {/* Top row */}
            <div className="relative mb-4 flex items-center justify-between">
                <span className="text-2xl text-teal-300">
                    <FaRegFolder />
                </span>

                {item?.glink && (
                    <a
                        href={item.glink}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.iconLink}
                        aria-label={`${item.title} GitHub`}
                    >
                        <FaGithub />
                    </a>
                )}
            </div>

            {/* Title */}
            <h3 className={styles.title}>{item?.title}</h3>

            {/* Description */}
            <p className={styles.desc}>{item?.description}</p>

            {/* Tags */}
            {item?.tags?.length > 0 && (
                <ul className="relative mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                        <li key={tag} className={styles.tagPill}>
                            {tag}
                        </li>
                    ))}
                </ul>
            )}

            {/* Button */}
            {item?.glink && (
                <div className="relative mt-6">
                    <a
                        href={item.glink}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.button}
                        aria-label={`View ${item.title}`}
                    >
                        View Project
                    </a>
                </div>
            )}
        </li>
    );
};
