"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react";
import { PORTFOLIO_PROJECTS, PortfolioProject } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export function ProjectModal({
  project,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const [zoomImage, setZoomImage] = useState<{
    url: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomImage) {
          setZoomImage(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, zoomImage, onClose]);

  if (!project) return null;

  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PORTFOLIO_PROJECTS[
      (currentIdx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length
    ];
  const nextProject =
    PORTFOLIO_PROJECTS[(currentIdx + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[90] bg-[#0d0d0d]/85 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="min-h-full py-4 sm:py-8 px-3 sm:px-6 flex justify-center">
        <div className="relative w-full max-w-[1280px] rounded-[1.75rem] bg-[#fcfcfc] text-[#0d0d0d] shadow-[0_40px_120px_rgba(0,0,0,0.65)] overflow-hidden">
          {/* Sticky Modal Top Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#fcfcfc]/90 backdrop-blur-md border-b border-black/[0.08]">
            <button
              type="button"
              onClick={onClose}
              className="ap-iridescent h-10 px-4 rounded-full bg-[#10101008] hover:bg-[#10101014] text-[#0d0d0d] ap-body-sm inline-flex items-center gap-2 transition-colors cursor-pointer [--iridescent-color:#0d0d0d]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </button>

            <div className="hidden md:flex items-center gap-2 ap-body-xs text-[#0d0d0d]/55">
              <span>{project.categoryLabel}</span>
              <span>·</span>
              <span>{project.year}</span>
              <span>·</span>
              <span>{project.imageCount} visuals</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="ap-iridescent w-10 h-10 rounded-full bg-[#0d0d0d] text-[#f1f2f3] hover:bg-[#1f1f1f] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Case Study Body */}
          <div className="px-5 sm:px-10 lg:px-14 py-10 sm:py-14 space-y-12">
            {/* Project Header */}
            <header className="space-y-5 max-w-[52rem]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#0d0d0d] text-[#f1f2f3] ap-body-xs">
                  {project.categoryLabel}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#10101008] text-[#0d0d0d]/70 ap-body-xs">
                  {project.year}
                </span>
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full border border-black/10 text-[#0d0d0d]/75 ap-body-xs"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <h2 className="ap-h2 text-[#0d0d0d]">{project.title}</h2>
              <p className="ap-body-lg text-[#0d0d0d]/65 whitespace-pre-line">
                {project.intro}
              </p>
            </header>

            {/* All Sections & Real-Size Images */}
            <div className="space-y-14">
              {project.sections.map((section, sIdx) => {
                const gridCols = {
                  "grid-1-wide": "grid-cols-1",
                  "grid-2-col": "grid-cols-1 md:grid-cols-2",
                  "grid-3-col": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
                  "grid-4-col":
                    "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
                }[section.layout];

                return (
                  <div
                    key={`${section.title}-${sIdx}`}
                    className="space-y-5 pt-8 border-t border-black/[0.08]"
                  >
                    <div className="space-y-1.5 max-w-[44rem]">
                      <h3 className="ap-h4 text-[#0d0d0d]">{section.title}</h3>
                      {section.description && (
                        <p className="ap-body text-[#0d0d0d]/60">
                          {section.description}
                        </p>
                      )}
                    </div>

                    <div className={cn("grid gap-4 sm:gap-5", gridCols)}>
                      {section.images.map((img, iIdx) => (
                        <button
                          key={`${img.url}-${iIdx}`}
                          type="button"
                          onClick={() => setZoomImage(img)}
                          className="group relative rounded-[1rem] overflow-hidden bg-[#f1f2f3] border border-black/[0.07] cursor-zoom-in text-left"
                        >
                          <img
                            src={img.url}
                            alt={img.name || section.title}
                            loading="lazy"
                            className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.015]"
                          />
                          <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <ZoomIn className="w-4 h-4" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Prev / Next Case Study Bar */}
            <div className="pt-8 border-t border-black/[0.1] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="group flex items-center gap-3 p-4 rounded-2xl bg-[#10101008] hover:bg-[#10101012] transition-colors text-left cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-1" />
                <div>
                  <span className="ap-body-xs text-[#0d0d0d]/45 block">
                    Previous Project
                  </span>
                  <span className="ap-body text-[#0d0d0d]">
                    {prevProject.title}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="group flex items-center justify-end gap-3 p-4 rounded-2xl bg-[#10101008] hover:bg-[#10101012] transition-colors text-right cursor-pointer"
              >
                <div>
                  <span className="ap-body-xs text-[#0d0d0d]/45 block">
                    Next Project
                  </span>
                  <span className="ap-body text-[#0d0d0d]">
                    {nextProject.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Image Lightbox Zoom */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-lg flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          onClick={() => setZoomImage(null)}
        >
          <button
            type="button"
            aria-label="Close zoomed image"
            onClick={() => setZoomImage(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={zoomImage.url}
            alt={zoomImage.name}
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
