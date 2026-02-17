import React, { useMemo, useState } from "react";
import { FaFolder, FaGithub } from "react-icons/fa";
import { MdDateRange } from "react-icons/md";
import { ExternalLink } from "../components/helper_components/icons";
import { archieveData } from "../data/info";
import { theme } from "../data/theme";

const Archives = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");

    const uniqueCategories = useMemo(
        () => [...new Set(archieveData.map((item) => item.category))],
        []
    );

    const filteredData = useMemo(
        () =>
            archieveData.filter((item) => {
                const matchesSearch =
                    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.description.toLowerCase().includes(searchQuery.toLowerCase());

                const matchesCategory =
                    selectedCategory === "" || item.category === selectedCategory;

                return matchesSearch && matchesCategory;
            }),
        [searchQuery, selectedCategory]
    );

    // repeated styles
    const inputStyle =
        "w-full bg-transparent text-sm text-white placeholder:text-gray-500 outline-none";
    const cardStyle =
        "group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20";
    const tagStyle =
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-gray-300";

    return (
        <div className="relative min-h-screen scroll-mt-24 pt-24 mb-24 flex items-center mx-2 sm:mx-6 md:mx-20">
            <div className="mx-auto max-w-6xl px-4">
                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="text-3xl font-bold text-white md:text-4xl">
                        Projects, Certifications &{" "}
                        <span className={theme.gradients.primaryText}>
                            Achievements
                        </span>
                    </h1>
                    <p className="mx-auto mt-4 max-w-2xl text-gray-400">
                        A complete archive of my learning milestones, certifications, and
                        notable work.
                    </p>
                </div>

                {/* Search + Filter */}
                <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-12">
                    {/* Search */}
                    <div className="md:col-span-8">
                        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                            <input
                                type="text"
                                placeholder="Search by title or description..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={inputStyle}
                            />
                        </div>
                    </div>

                    {/* Filter */}
                    <div className="md:col-span-4">
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-200 outline-none transition hover:border-white/20"
                        >
                            <option value="" className="bg-[#070A12]">
                                All Categories
                            </option>
                            {uniqueCategories.map((cat, index) => (
                                <option key={index} value={cat} className="bg-[#070A12]">
                                    {cat}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Result Count */}
                <p className="mb-6 text-sm text-gray-400">
                    Showing <span className="text-gray-200">{filteredData.length}</span>{" "}
                    items
                </p>

                {/* Archive Grid */}
                {filteredData.length === 0 ? (
                    <div className="grid grid-cols-1 border border-white/10 bg-white/5 p-10 text-center">
                        <p className="text-gray-300">
                            No results found. Try a different keyword or category.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredData.map((item, index) => (
                            <div key={index} className={cardStyle}>
                                {/* Top */}
                                <div>
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <h3 className="text-lg font-semibold text-white">
                                                {item.title}
                                            </h3>

                                            <div className="mt-3 flex flex-wrap gap-2">
                                                <span className={tagStyle}>
                                                    <FaFolder className="text-emerald-300" />
                                                    {item.category}
                                                </span>

                                                <span className={tagStyle}>
                                                    <MdDateRange className="text-teal-300" />
                                                    {item.date}
                                                </span>
                                            </div>
                                        </div>

                                        {item.glink && (
                                            <a
                                                href={item.glink}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="mt-1 text-gray-300 transition hover:text-white"
                                                aria-label="Certificate Link"
                                            >
                                                <ExternalLink className="h-10 w-10" />
                                            </a>
                                        )}
                                    </div>

                                    <p className="mt-4 text-sm leading-relaxed text-gray-400">
                                        {item.description}
                                    </p>
                                </div>

                                {/* Bottom button */}
                                {item.glink && (
                                    <a
                                        href={item.glink}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={"mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm " + theme.buttons.primary}
                                    >
                                        View Certificate <ExternalLink className="w-10 h-10" />
                                    </a>
                                )}

                                {/* hover underline */}
                                <div className="mt-6 h-[2px] w-0 bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300 group-hover:w-full" />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Archives;
