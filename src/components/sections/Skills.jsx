import { Element } from "react-scroll";
import TitleComponent from "../helper_components/title_component";
import { techStack, skillAndServicesData } from "../../data/info";
import { ChevronRight } from "../helper_components/icons";
import { theme } from "../../data/theme";

const cardBase = "rounded-2xl border border-white/10 bg-white/5 shadow-lg backdrop-blur-md transition";
const cardHover = "hover:-translate-y-1 hover:bg-white/10";

const Skills = () => {
    const { processSteps } = skillAndServicesData;

    return (
        <Element
            name="skills"
            id="skills"
            className="relative flex min-h-screen scroll-mt-24 items-center pb-28 mx-2 sm:mx-6 md:mx-10"
        >
            <section className="mx-auto w-full max-w-6xl px-4">
                {/* Header */}
                <header className="mb-10 text-center">
                    <TitleComponent
                        title={
                            <>
                                Skills &{" "}
                                <span className={theme.gradients.primaryText}>Services</span>
                            </>
                        }
                    />

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 md:text-base">
                        Combining technical expertise with creative problem-solving to deliver
                        exceptional digital solutions.
                    </p>
                </header>

                {/* Process */}
                <section className="mt-14" aria-labelledby="process-heading">
                    <h2
                        id="process-heading"
                        className="text-center text-xl font-semibold text-white md:text-2xl"
                    >
                        My Development Process
                    </h2>

                    {/* Mobile: horizontal scroll */}
                    <div className="mt-10 md:hidden" aria-label="Process steps carousel">
                        <div className="flex gap-4 overflow-x-auto pb-4 px-1 snap-x snap-mandatory scrollbar-hide">
                            {processSteps.map((step) => (
                                <article
                                    key={step.number}
                                    className={`w-[85%] shrink-0 snap-center p-4 ${cardBase}`}
                                >
                                    <div className="flex justify-center">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-teal-500/30 to-emerald-500/30 text-white">
                                            {step.icon}
                                        </div>
                                    </div>

                                    <p className="mt-4 text-center text-2xl font-bold text-teal-300">
                                        {step.number}
                                    </p>

                                    <h3 className="mt-2 text-center text-base font-semibold text-white">
                                        {step.title}
                                    </h3>

                                    <p className="mt-2 text-center text-sm leading-relaxed text-gray-400">
                                        {step.description}
                                    </p>
                                </article>
                            ))}
                        </div>

                        <p className="mt-3 text-center text-xs text-gray-500">
                            Swipe to explore →
                        </p>
                    </div>

                    {/* Desktop grid */}
                    <div className="relative mt-10 hidden md:block">
                        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                            {processSteps.map((step, index) => (
                                <div key={step.number} className="relative">
                                    <article className={`h-full p-6 ${cardBase} ${cardHover}`}>
                                        <div className="flex justify-center">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-teal-500/50 to-emerald-500/50 text-white">
                                                {step.icon}
                                            </div>
                                        </div>

                                        <p className="mt-4 text-center text-2xl font-bold text-teal-300">
                                            {step.number}
                                        </p>

                                        <h3 className="mt-2 text-center text-base font-semibold text-white">
                                            {step.title}
                                        </h3>

                                        <p className="mt-2 text-center text-sm leading-relaxed text-gray-400">
                                            {step.description}
                                        </p>
                                    </article>

                                    {/* Arrow between cards */}
                                    {index < processSteps.length - 1 && (
                                        <div
                                            aria-hidden="true"
                                            className="absolute right-[-22px] top-1/2 hidden -translate-y-1/2 lg:block"
                                        >
                                            <ChevronRight className="h-10 w-10 text-emerald-300/60" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Tech Stack */}
                <section className="mt-20" aria-labelledby="stack-heading">
                    <h2
                        id="stack-heading"
                        className="text-center text-xl font-semibold text-white md:text-2xl"
                    >
                        Tech Stack
                    </h2>

                    <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-gray-400 md:text-base">
                        The tools I use to build modern and scalable applications.
                    </p>

                    {/* Mobile: swipe cards */}
                    <div className="mt-10 md:hidden" aria-label="Tech stack carousel">
                        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
                            {techStack.map((tech) => (
                                <article
                                    key={tech.name}
                                    className={`w-[60%] shrink-0 snap-center p-6 ${cardBase}`}
                                >
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="hex flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-teal-500/25 to-emerald-500/25">
                                            <i className={`${tech.icon} text-xl`} aria-hidden="true" />
                                        </div>

                                        <h3 className="text-sm font-semibold text-white md:text-lg">
                                            {tech.name}
                                        </h3>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <p className="mt-3 text-center text-xs text-gray-500">
                            Swipe → to explore my stack
                        </p>
                    </div>

                    {/* Desktop: honeycomb */}
                    <div className="mt-14 hidden md:block">
                        <div className="flex flex-col items-center justify-center gap-7">
                            {/* Row 1 */}
                            <div className="flex gap-5">
                                {techStack.slice(0, 3).map((tech) => (
                                    <article
                                        key={tech.name}
                                        className={`hex group flex h-28 w-28 flex-col items-center justify-center ${cardBase} hover:border-teal-400/40 hover:bg-teal-500/10`}
                                    >
                                        <i className={`${tech.icon} ${theme.text.primary} text-3xl `} aria-hidden="true" />
                                        <p className="mt-2 text-sm text-gray-200">
                                            {tech.name}
                                        </p>
                                    </article>
                                ))}
                            </div>

                            {/* Row 2 */}
                            <div className="flex gap-5">
                                {techStack.slice(3, 9).map((tech) => (
                                    <article
                                        key={tech.name}
                                        className={`hex group flex h-28 w-28 flex-col items-center justify-center ${cardBase} hover:border-teal-400/40 hover:bg-teal-500/10`}
                                    >
                                        <i className={`${tech.icon} ${theme.text.primary} text-3xl`} aria-hidden="true" />
                                        <p className="mt-2 text-sm text-gray-200">
                                            {tech.name}
                                        </p>
                                    </article>
                                ))}
                            </div>

                            {/* Row 3 */}
                            <div className="flex gap-5">
                                {techStack.slice(9, 13).map((tech) => (
                                    <article
                                        key={tech.name}
                                        className={`hex group flex h-28 w-28 flex-col items-center justify-center ${cardBase} hover:border-teal-400/40 hover:bg-teal-500/10`}
                                    >
                                        <i className={`${tech.icon} ${theme.text.primary} text-3xl`} aria-hidden="true" />
                                        <p className="mt-2 text-sm text-gray-200">
                                            {tech.name}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Divider */}
                <div className="mx-auto my-10 h-[1px] w-full max-w-6xl bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </section>
        </Element>
    );
};

export default Skills;
