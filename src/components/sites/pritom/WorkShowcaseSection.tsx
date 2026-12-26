"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Shuffle } from "lucide-react";
import {
  FEATURED_PROJECT_IDS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from "@/data/portfolio";
import { EyebrowPill, RollButton, SplitReveal } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

interface WorkShowcaseSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "uiux", label: "UI/UX" },
  { id: "social", label: "Social Media" },
  { id: "event", label: "Event Branding" },
];

export function WorkShowcaseSection({
  onSelectProject,
}: WorkShowcaseSectionProps) {
  const featuredProjects = useMemo(
    () =>
      FEATURED_PROJECT_IDS.map((id) =>
        PORTFOLIO_PROJECTS.find((p) => p.id === id)
      ).filter((p): p is PortfolioProject => Boolean(p)),
    []
  );

  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [orderedProjects, setOrderedProjects] =
    useState<PortfolioProject[]>(PORTFOLIO_PROJECTS);

  const activeSpotlight =
    featuredProjects[spotlightIdx] ?? PORTFOLIO_PROJECTS[0];

  const displayedProjects = useMemo(() => {
    if (activeFilter === "all") return orderedProjects;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter, orderedProjects]);

  const handleShuffle = () => {
    setActiveFilter("all");
    setOrderedProjects((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  };

  const countForCategory = (cat: ProjectCategory) =>
    cat === "all"
      ? PORTFOLIO_PROJECTS.length
      : PORTFOLIO_PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section
      id="work"
      data-theme="light"
      data-section-theme="light"
      className="bg-[#fcfcfc] text-[#0d0d0d] py-20 sm:py-28"
    >
      <div className="ap-container space-y-16 sm:space-y-24">
        {/* Centered Header (mirrors .performers_title_wrap) */}
        <div className="flex flex-col items-center text-center gap-5 max-w-[54rem] mx-auto">
          <EyebrowPill label="Selected Case Studies" dotColor="green" />
          <SplitReveal
            as="h2"
            text="Crafted interfaces, brands & visual ecosystems."
            className="ap-h2 text-[#0d0d0d]"
          />
        </div>

        {/* ================================================================
            Part A: Autopilot "Pilot Stories" Featured Spotlight Stage
            ================================================================ */}
        <div className="ap-iridescent rounded-[1.75rem] bg-[#f4f4f5] p-4 sm:p-6 lg:p-8 [--iridescent-color:#0d0d0d]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
            {/* Left Large Preview Frame with Autopilot Glass Controls */}
            <div className="lg:col-span-7 relative rounded-[1.25rem] overflow-hidden bg-[#0d0d0d] min-h-[260px] sm:min-h-[420px] group">
              <button
                type="button"
                onClick={() => onSelectProject(activeSpotlight)}
                className="block w-full h-full cursor-pointer text-left"
              >
                <img
                  key={activeSpotlight.id}
                  src={activeSpotlight.cover}
                  alt={activeSpotlight.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03] animate-in fade-in duration-500"
                />
              </button>

              {/* Bottom Glass Control Bar (.performers_video_controls) */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous featured project"
                    onClick={() =>
                      setSpotlightIdx((prev) =>
                        prev === 0 ? featuredProjects.length - 1 : prev - 1
                      )
                    }
                    className="ap-iridescent w-10 h-10 rounded-full bg-[#f1f2f314] hover:bg-[#f1f2f326] backdrop-blur-md text-[#f1f2f3] flex items-center justify-center transition-colors cursor-pointer [--iridescent-color:#f1f2f3]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next featured project"
                    onClick={() =>
                      setSpotlightIdx(
                        (prev) => (prev + 1) % featuredProjects.length
                      )
                    }
                    className="ap-iridescent w-10 h-10 rounded-full bg-[#f1f2f314] hover:bg-[#f1f2f326] backdrop-blur-md text-[#f1f2f3] flex items-center justify-center transition-colors cursor-pointer [--iridescent-color:#f1f2f3]"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Progress Indicator Pills */}
                <div className="flex items-center gap-1.5">
                  {featuredProjects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      aria-label={`View ${proj.title}`}
                      onClick={() => setSpotlightIdx(idx)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                        idx === spotlightIdx
                          ? "w-7 bg-[#f1f2f3]"
                          : "w-2 bg-white/35 hover:bg-white/60"
                      )}
                    />
                  ))}
                </div>

                <span className="ap-body-xs text-[#f1f2f3]/80 tabular-nums">
                  0{spotlightIdx + 1} / 0{featuredProjects.length}
                </span>
              </div>
            </div>

            {/* Right Story Bio + 3 Hairline Stat Rows (mirrors .performers_stat) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 py-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/[0.05] text-[#0d0d0d]/70 ap-body-xs">
                    {activeSpotlight.categoryLabel}
                  </span>
                  <span className="ap-body-xs text-[#0d0d0d]/45 tabular-nums">
                    {activeSpotlight.year}
                  </span>
                </div>

                <h3 className="ap-h4 text-[#0d0d0d]">
                  {activeSpotlight.title}
                </h3>

                <p className="ap-body text-[#0d0d0d]/65 whitespace-pre-line">
                  {activeSpotlight.intro}
                </p>
              </div>

              {/* 3 Autopilot Hairline Metadata Rows */}
              <div className="divide-y divide-black/[0.09] border-y border-black/[0.09]">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <span className="ap-body-sm text-[#0d0d0d]/50">
                    Discipline
                  </span>
                  <span className="ap-body-sm text-[#0d0d0d]">
                    {activeSpotlight.categoryLabel}
                  </span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <span className="ap-body-sm text-[#0d0d0d]/50">
                    Tools &amp; Craft
                  </span>
                  <span className="ap-body-sm text-[#0d0d0d] text-right">
                    {activeSpotlight.tools.join(" · ")}
                  </span>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <span className="ap-body-sm text-[#0d0d0d]/50">
                    Case Study Screens
                  </span>
                  <span className="ap-body-sm text-[#0d0d0d] tabular-nums">
                    {activeSpotlight.imageCount}{" "}
                    {activeSpotlight.imageCount === 1 ? "Asset" : "Assets"}
                  </span>
                </div>
              </div>

              {/* Spotlight CTA */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="ap-body-sm text-[#0d0d0d]/55">
                  Want to see every screen?
                </span>
                <RollButton
                  onClick={() => onSelectProject(activeSpotlight)}
                  variant="solid-dark"
                  size="md"
                >
                  Open Case Study
                </RollButton>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================
            Part B: Complete 20-Project Interactive Portfolio Archive
            ================================================================ */}
        <div className="space-y-8">
          {/* Filter + Shuffle Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-black/[0.09]">
            <div className="flex flex-wrap items-center gap-2">
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={cn(
                      "ap-iridescent h-10 px-4 rounded-full ap-body-sm inline-flex items-center gap-2 transition-all duration-300 cursor-pointer",
                      isSelected
                        ? "bg-[#0d0d0d] text-[#f1f2f3] [--iridescent-color:#f1f2f3]"
                        : "bg-[#10101008] text-[#0d0d0d]/70 hover:text-[#0d0d0d] hover:bg-[#10101012] [--iridescent-color:#0d0d0d]"
                    )}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "ap-body-xs tabular-nums",
                        isSelected ? "text-[#f1f2f3]/65" : "text-[#0d0d0d]/40"
                      )}
                    >
                      {countForCategory(tab.id)}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleShuffle}
              className="ap-iridescent self-start md:self-auto h-10 px-4 rounded-full bg-[#10101008] hover:bg-[#10101014] text-[#0d0d0d] ap-body-sm inline-flex items-center gap-2 transition-all duration-300 cursor-pointer [--iridescent-color:#0d0d0d]"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle Layout</span>
            </button>
          </div>

          {/* Editorial Masonry-Inspired Grid of All 20 Real Projects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
            {displayedProjects.map((project, index) => {
              const colSpanClass =
                activeFilter === "all"
                  ? project.isWide
                    ? "lg:col-span-6"
                    : "lg:col-span-4"
                  : project.isWide
                    ? "lg:col-span-6"
                    : "lg:col-span-4";

              return (
                <button
                  key={`${project.id}-${index}`}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={cn(
                    "group ap-iridescent relative rounded-[1.35rem] overflow-hidden bg-[#f1f2f3] text-left transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(0,0,0,0.12)] cursor-pointer flex flex-col [--iridescent-color:#0d0d0d]",
                    colSpanClass
                  )}
                >
                  {/* Visual Cover */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#141414]">
                    <img
                      src={project.cover}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.045]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                    {/* Top Floating Pills */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-[#f1f2f3] ap-body-xs">
                        {project.categoryLabel}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/90 text-[#0d0d0d] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Card Footer Metadata */}
                  <div className="p-4 sm:p-5 flex items-end justify-between gap-3 bg-[#fcfcfc] border-t border-black/[0.06] flex-1">
                    <div className="min-w-0">
                      <h4 className="ap-h5 text-[#0d0d0d] truncate">
                        {project.title}
                      </h4>
                      <p className="ap-body-xs text-[#0d0d0d]/50 mt-1 truncate">
                        {project.tools.join(" · ")}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="ap-body-xs text-[#0d0d0d]/45 tabular-nums block">
                        {project.year}
                      </span>
                      <span className="ap-body-xs text-[#0d0d0d]/70">
                        {project.imageCount}{" "}
                        {project.imageCount === 1 ? "view" : "views"}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
