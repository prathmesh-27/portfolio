import { useMemo, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Element } from "react-scroll";

import { ProjectItem } from "../projectitem/projectitem";
import { ProjectCard } from "../projectitem/projectcard";

import { dataportfolio, projectsOld } from "../../data/info";
import { theme } from "../../data/theme";
import TitleComponent from "../helper_components/title_component";

const Projects = () => {
    const projectsSection = useMemo(
        () => dataportfolio.find((section) => section.section === "Projects"),
        []
    );

    const [visible, setVisible] = useState(3);

    const showMore = () => setVisible((prev) => prev + 3);

    const featuredProjects = projectsSection?.items?.slice(0, 2) || [];
    const moreProjects = projectsOld.slice(0, visible);

    return (
        <Element
            name="projects"
            id="projects"
            className="relative min-h-screen scroll-mt-24 pb-28 flex items-center mx-2 sm:mx-6 md:mx-10"
        >
            <div className="mx-auto w-full max-w-6xl">
                {/* Title */}
                <header className="mb-10 text-center">
                    <TitleComponent
                        title={
                            <>
                                Things I've{" "}
                                <span className={theme.gradients.primaryText}>Built</span>
                            </>
                        }
                    />

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 md:text-base">
                        From curious ideas to crafted solutions — here’s what I’ve brought
                        to life.
                    </p>
                </header>

                {/* Featured */}
                <section className="mb-14">
                    <ul className="mx-3 flex flex-col items-start gap-6 md:flex-row">
                        {featuredProjects.map((project) => (
                            <ProjectItem
                                key={project?.id || project?.title}
                                project={project}
                            />
                        ))}
                    </ul>
                </section>

                {/* Divider */}
                <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />

                {/* Archive Title */}
                <section className="mt-5 text-center">
                    <h2 className="text-lg font-semibold text-white md:text-2xl">
                        More Projects | Certifications | Achievements
                    </h2>

                    <RouterLink
                        to="/archives"
                        className="mt-4 inline-block text-base font-semibold text-teal-300 hover:text-cyan-200 transition"
                    >
                        View Archive →
                    </RouterLink>
                </section>

                {/* Old Projects Grid (Desktop only) */}
                <section className="mt-6 hidden md:block">
                    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {moreProjects.map((item) => (
                            <ProjectCard key={item?.id || item?.title} item={item} />
                        ))}
                    </ul>

                    {/* Show More Button */}
                    {visible < projectsOld.length && (
                        <div className="mt-6 text-center">
                            <button
                                onClick={showMore}
                                className="rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-semibold text-gray-100 shadow-lg backdrop-blur-md transition hover:bg-white/10 hover:text-teal-200"
                            >
                                Show More
                            </button>
                        </div>
                    )}
                </section>
            </div>
        </Element>
    );
};

export default Projects;
