"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  FEATURED_PROJECT_IDS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from "@/data/portfolio";
import { getProjectSlug } from "@/data/caseStudies";
import { FadeUp, SplitHeadline } from "@/components/portfolio/Motion";
import { cn } from "@/lib/utils";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "uiux", label: "UI/UX" },
  { id: "social", label: "Social Media" },
  { id: "event", label: "Event Branding" },
];

export function WorkArchiveClient() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat === "uiux" || cat === "social" || cat === "event") {
      const id = requestAnimationFrame(() => setFilter(cat));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const featured = useMemo(
    () =>
      FEATURED_PROJECT_IDS.map((id) =>
        PORTFOLIO_PROJECTS.find((p) => p.id === id)
      ).filter((p): p is PortfolioProject => Boolean(p)),
    []
  );

  const filteredProjects = useMemo(() => {
    if (filter === "all") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const scrollRail = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <>
      {/* Section 1: Exact Arturo /work Two-Tone Character-Animated Header */}
      <section className="px-4 pt-10 md:pt-16 pb-12 md:pb-16">
        <div className="max-w-5xl mx-auto">
          <SplitHeadline
            className="max-w-[780px]"
            segments={[
              { text: "A collection of " },
              { text: "projects, explorations and details. ", muted: true },
              { text: "Some are case studies. " },
              { text: "Some are just good work.", muted: true },
            ]}
          />
        </div>
      </section>

      {/* Section 2: Case Studies Horizontal Strip with ← → Controls (Exact arturospatino.com/work) */}
      <section className="px-4 py-12 md:py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-6">
            <p className="as-lg text-black">Case studies</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Scroll case studies left"
                onClick={() => scrollRail(-1)}
                className="w-9 h-9 rounded-full border border-gray-200 hover:border-[#111111] flex items-center justify-center text-[#111111] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll case studies right"
                onClick={() => scrollRail(1)}
                className="w-9 h-9 rounded-full border border-gray-200 hover:border-[#111111] flex items-center justify-center text-[#111111] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {featured.map((proj) => (
              <Link
                key={proj.id}
                href={`/work/${getProjectSlug(proj.id)}`}
                className="group block shrink-0 w-[82vw] sm:w-[340px] snap-start"
              >
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 mb-3">
                  <img
                    src={proj.cover}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="as-sm font-medium text-[#111111]">{proj.title}</p>
                <p className="as-xs text-gray-400 mt-0.5">
                  {proj.categoryLabel} · {proj.year}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Complete Filterable 20-Project Archive */}
      <section className="px-4 py-12 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <p className="as-lg text-black">
              All Projects{" "}
              <span className="text-gray-400">({filteredProjects.length})</span>
            </p>

            <div className="flex flex-wrap items-center gap-4">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={cn(
                      "as-sm transition-colors cursor-pointer",
                      active
                        ? "text-[#111111] underline underline-offset-4"
                        : "text-gray-400 hover:text-[#111111]"
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-2 gap-y-10">
            {filteredProjects.map((project, idx) => (
              <FadeUp key={project.id} delayMs={(idx % 3) * 50}>
                <Link
                  href={`/work/${getProjectSlug(project.id)}`}
                  className="block group"
                >
                  <div className="aspect-[4/3] bg-gray-100 overflow-hidden rounded-lg relative mb-3">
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
                    {project.categoryLabel} · {project.year} ·{" "}
                    {project.imageCount}{" "}
                    {project.imageCount === 1 ? "visual" : "visuals"}
                  </p>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
