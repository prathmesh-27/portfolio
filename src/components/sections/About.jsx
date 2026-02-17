import React from "react";
import { aboutInfo, heroInfo } from "../../data/info";
import { Element } from "react-scroll";
import TitleComponent from "../helper_components/title_component";
import { theme } from "../../data/theme";

const About = () => {
    // repeated styles
    const sectionWrap =
        "relative min-h-screen scroll-mt-24 pb-28 flex items-center mx-2 sm:mx-6 md:mx-10";

    const container = "mx-auto w-full max-w-4xl px-4 space-y-12";

    const divider = "border-t border-white/10";

    const para =
        "leading-relaxed text-sm md:text-base text-gray-300";

    return (
        <Element name="about" id="about" className={sectionWrap}>
            <div className={container}>
                {/* Heading */}
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="text-center md:text-left">
                        <TitleComponent
                            title={
                                <>
                                    Namaste{" "}
                                    <span className={theme.gradients?.primaryText}>!</span>
                                </>
                            }
                        />
                    </div>

                    {/* Avatar */}
                    <div className="relative">
                        {/* glow */}
                        <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-teal-500/30 to-cyan-400/30 blur-xl" />

                        <div className="relative h-28 w-28 overflow-hidden rounded-full border border-white/10 bg-white/5 shadow-xl md:h-32 md:w-32">
                            <img
                                src={aboutInfo.imageUrl}
                                alt="Profile"
                                className="h-full w-full object-cover"
                                loading="lazy"
                            />
                        </div>
                    </div>
                </div>

                {/* Intro */}
                <p className="text-sm text-gray-300 md:text-lg">
                    {aboutInfo.intro}
                </p>

                <hr className={divider} />

                {/* Intro Paragraphs */}
                <div className="space-y-4">
                    {aboutInfo.introParagraphs.map((paraItem, index) => (
                        <p
                            key={index}
                            className={para}
                            dangerouslySetInnerHTML={{ __html: paraItem.text }}
                        />
                    ))}
                </div>

                <hr className={divider} />

                {/* Extra bio */}
                <div>
                    <p
                        className={para}
                        dangerouslySetInnerHTML={{ __html: heroInfo.bio[1] }}
                    />
                </div>

                <hr className={divider} />

                {/* Hobbies */}
                <div>
                    <h3 className="mb-4 text-base font-semibold text-white md:text-2xl">
                        {aboutInfo.hobbiesTitle}
                    </h3>

                    <ul className="list-disc space-y-2 pl-5 text-sm text-gray-300 md:text-base">
                        {aboutInfo.hobbies.map((hobby, index) => (
                            <li key={index}>{hobby}</li>
                        ))}
                    </ul>
                </div>

                {/* bottom soft divider */}
                <div className="mx-auto h-[1px] w-full max-w-6xl bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </div>
        </Element>
    );
};

export default About;
