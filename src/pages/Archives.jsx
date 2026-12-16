import React, { useMemo, useState } from "react";
import { FaFolder } from "react-icons/fa";
import { MdDateRange } from "react-icons/md";
import { ExternalLink } from "../components/helper_components/icons";
import { archieveData } from "../data/info";
import { theme } from "../data/theme";
import { Badge, Button } from "../components/ui/Primitives";
import TitleComponent from "../components/helper_components/title_component";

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

  const hasFilters = Boolean(searchQuery || selectedCategory);

  return (
    <div className="relative min-h-screen overflow-hidden pb-28 pt-28 sm:px-6 lg:px-12">
      {/* Bleeding Primary Sun */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-60 w-60 rounded-full bg-primary opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <TitleComponent
            number="05"
            title="ARCHIVE INDEX"
            subtitle="Complete catalog of learning milestones, certifications, and earlier engineering builds."
          />

          <Button variant="outline" to="/" className="w-full md:w-auto">
            ← Back to Portfolio
          </Button>
        </div>

        {/* Search + Category Filter Bar */}
        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-7">
            <label htmlFor="archive-search" className="sr-only">
              Search archive
            </label>
            <input
              id="archive-search"
              type="search"
              placeholder="Search archive by title or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={theme.inputFields.primary}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 md:col-span-5 md:justify-end">
            <button
              type="button"
              onClick={() => setSelectedCategory("")}
              className={`min-h-[44px] border-[2px] border-border px-3.5 font-mono text-xs font-bold uppercase tracking-wider transition ${
                selectedCategory === ""
                  ? "bg-primary border-primary text-white"
                  : "bg-surface text-text hover:bg-text hover:text-page"
              }`}
            >
              All ({archieveData.length})
            </button>
            {uniqueCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[44px] border-[2px] border-border px-3.5 font-mono text-xs font-bold uppercase tracking-wider transition ${
                  selectedCategory === cat
                    ? "bg-primary border-primary text-white"
                    : "bg-surface text-text hover:bg-text hover:text-page"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Result Count */}
        <p className="mb-6 font-mono text-xs font-bold uppercase tracking-widest text-text-muted">
          Showing {filteredData.length} of {archieveData.length} records
        </p>

        {/* Archive Grid or Empty Recovery State */}
        {filteredData.length === 0 ? (
          <div className="border-[2.5px] border-border bg-surface p-10 text-center shadow-editorial-sm">
            <p className="font-mono text-sm text-text-muted">
              No matching records found for your current search or filter.
            </p>
            {hasFilters && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("");
                }}
                className="mt-5"
              >
                Reset Filters
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredData.map((item, index) => (
              <article
                key={item.title}
                className="editorial-frame editorial-frame-hover flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 border-b-[2px] border-border pb-4">
                    <div>
                      <span className="font-mono text-xs font-bold text-primary">
                        REC — 0{index + 1}
                      </span>
                      <h3 className="mt-1 font-display text-xl uppercase leading-tight text-text">
                        {item.title}
                      </h3>
                    </div>

                    {item.glink && (
                      <a
                        href={item.glink}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${item.title}`}
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center border-[2px] border-border text-text transition hover:bg-primary hover:border-primary hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge tone="neutral">
                      <FaFolder className="text-primary" />
                      {item.category}
                    </Badge>
                    <Badge tone="neutral">
                      <MdDateRange className="text-primary" />
                      {item.date}
                    </Badge>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>

                {item.glink && (
                  <Button
                    variant="primary"
                    href={item.glink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 w-full"
                  >
                    Open Record <ExternalLink className="h-4 w-4" />
                  </Button>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Archives;
