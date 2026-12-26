"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { PORTFOLIO_PROJECTS, ProjectCategory } from "@/data/portfolio";
import { getProjectSlug } from "@/data/caseStudies";
import { FadeUp } from "./Motion";
import { ExplorationsTile } from "./ExplorationsTile";
import { cn } from "@/lib/utils";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "uiux", label: "UI/UX" },
  { id: "social", label: "Social Media" },
  { id: "event", label: "Event Branding" },
];

const EXPLORATION_ITEMS = [
  {
    src: "/sites/pritom/works/UI%20Design/Graphland/LANDING.webp",
    alt: "Graphland Agency Landing UI",
    caption: "Graphland · Digital Agency UI",
  },
  {
    src: "/sites/pritom/works/Event%20Branding/NASA%20Space%20Apps%20Challenge%20Bangladesh%202024%20Branding/Backdrop%20Images/Backdrop%20Design-1.webp",
    alt: "NASA Space Apps Challenge Bangladesh 2024 Backdrop",
    caption: "NASA Space Apps 2024 · Stage Backdrop",
  },
  {
    src: "/sites/pritom/works/UI%20Design/Banik%20Landing%20Page/Banik%20Landing%20Page.webp",
    alt: "Banik E-Commerce Landing Page",
    caption: "Banik · Retail Landing Page",
  },
  {
    src: "/sites/pritom/works/UI%20Design/ConnectCare%20Landing%20Page/connect%20care%20ui.webp",
    alt: "ConnectCare Healthcare UI",
    caption: "ConnectCare · Telehealth UI",
  },
];

export function HomeWorkSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const defaultCard1 =
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-uiux-alumnet") ??
    PORTFOLIO_PROJECTS[0];
  const defaultCard2 =
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-event-cndb2026") ??
    PORTFOLIO_PROJECTS[1];

  const categoryProjects = useMemo(() => {
    if (activeCategory === "all") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeFilterLabel =
    FILTERS.find((f) => f.id === activeCategory)?.label ?? "All";

  const viewAllHref =
    activeCategory === "all" ? "/work" : `/work?category=${activeCategory}`;

  return (
    <section className="px-4 py-16 md:py-24 border-t border-gray-100">
      <div className="max-w-5xl mx-auto">
        <FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-4 mb-6 md:mb-8">
            <p className="md:sticky md:self-start md:top-20 as-lg text-black">
              Work
            </p>
            <div>
              <p className="as-sm leading-relaxed text-gray-500">
                A selection of {PORTFOLIO_PROJECTS.length} projects across
                product interfaces, web portals, event branding, and social
                campaigns, built for teams and communities that care about
                craft.
              </p>

              {/* Category Filter Bar + View All Link */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="flex flex-wrap items-center gap-4"
                >
                  {FILTERS.map((f) => {
                    const isActive = activeCategory === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(f.id)}
                        className={cn(
                          "as-sm transition-colors cursor-pointer",
                          isActive
                            ? "text-[#111111] underline underline-offset-4"
                            : "text-gray-400 hover:text-[#111111]"
                        )}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>

                <Link
                  href={viewAllHref}
                  className="as-xs underline underline-offset-4 text-gray-400 hover:text-[#111111] transition-colors"
                >
                  {activeCategory === "all"
                    ? `View all ${PORTFOLIO_PROJECTS.length} projects`
                    : `View all ${categoryProjects.length} ${activeFilterLabel}`}
                </Link>
              </div>
            </div>
          </div>

          {/* 3-Column Showcase Grid */}
          {activeCategory === "all" ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              <Link
                href={`/work/${getProjectSlug(defaultCard1.id)}`}
                className="block group"
              >
                <div className="aspect-[3/4] bg-gray-50 overflow-hidden rounded-lg relative mb-3">
                  <img
                    src={defaultCard1.cover}
                    alt={defaultCard1.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="as-sm font-medium text-[#111111]">
                  {defaultCard1.title}
                </p>
                <p className="as-xs text-gray-400 mt-0.5">
                  {defaultCard1.categoryLabel} · {defaultCard1.year}
                </p>
              </Link>

              <Link
                href={`/work/${getProjectSlug(defaultCard2.id)}`}
                className="block group"
              >
                <div className="aspect-[3/4] bg-gray-100 overflow-hidden rounded-lg relative mb-3">
                  <img
                    src={defaultCard2.cover}
                    alt={defaultCard2.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="as-sm font-medium text-[#111111]">
                  {defaultCard2.title}
                </p>
                <p className="as-xs text-gray-400 mt-0.5">
                  {defaultCard2.categoryLabel} · {defaultCard2.year}
                </p>
              </Link>

              <ExplorationsTile items={EXPLORATION_ITEMS} />
            </div>
          ) : (
            <div
              key={activeCategory}
              className="grid grid-cols-1 md:grid-cols-3 gap-2 animate-in fade-in duration-300"
            >
              {categoryProjects.slice(0, 3).map((project) => (
                <Link
                  key={project.id}
                  href={`/work/${getProjectSlug(project.id)}`}
                  className="block group"
                >
                  <div className="aspect-[3/4] bg-gray-100 overflow-hidden rounded-lg relative mb-3">
                    <img
                      src={project.cover}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="as-sm font-medium text-[#111111]">
                    {project.title}
                  </p>
                  <p className="as-xs text-gray-400 mt-0.5">
                    {project.categoryLabel} · {project.year}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
