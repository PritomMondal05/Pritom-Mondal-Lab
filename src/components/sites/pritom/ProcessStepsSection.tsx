"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  PROCESS_STEPS,
  PortfolioProject,
} from "@/data/portfolio";
import { RollButton } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

interface ProcessStepsSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function ProcessStepsSection({
  onSelectProject,
}: ProcessStepsSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      setScrollProgress(raw);

      const idx = Math.min(
        PROCESS_STEPS.length - 1,
        Math.floor(raw * PROCESS_STEPS.length * 0.999)
      );
      setActiveIndex(idx);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const currentProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === currentStep.previewProjectId) ??
    PORTFOLIO_PROJECTS[0];

  const scrollToStep = (index: number) => {
    setActiveIndex(index);
    const el = containerRef.current;
    if (!el || window.innerWidth < 1024) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const targetTop =
      el.offsetTop + (index / PROCESS_STEPS.length) * scrollable + 20;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <section
      id="process"
      ref={containerRef}
      data-theme="dark"
      data-section-theme="dark"
      className="relative bg-[#0d0d0d] text-[#f1f2f3] lg:min-h-[260vh]"
    >
      {/* Sticky Full-Viewport Stage (mirrors .steps_wrap .steps_item) */}
      <div className="lg:sticky lg:top-0 lg:min-h-[100svh] flex flex-col justify-between py-20 sm:py-24 lg:py-24">
        <div className="ap-container flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Autopilot Stepper Pill Bar + Step Copy */}
          <div className="lg:col-span-6 flex flex-col gap-7 sm:gap-9">
            {/* Stepper Pills (.steps_progress) */}
            <ol
              aria-label="Design and engineering process"
              className="flex flex-wrap items-center gap-2.5"
            >
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={step.number}>
                    <button
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "ap-iridescent h-10 px-4 rounded-full ap-body-sm transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] cursor-pointer",
                        isActive
                          ? "bg-[#f1f2f3] text-[#0d0d0d] [--iridescent-color:#0d0d0d]"
                          : "bg-[#f1f2f308] text-[#f1f2f3]/65 hover:text-[#f1f2f3] hover:bg-[#f1f2f314] [--iridescent-color:#f1f2f3]"
                      )}
                    >
                      {isActive ? `Step ${step.number}` : step.number}
                    </button>
                  </li>
                );
              })}

              <li className="ml-auto hidden sm:flex items-center gap-2 ap-body-xs text-[#f1f2f3]/45">
                <span className="w-16 h-[2px] rounded-full bg-white/10 overflow-hidden">
                  <span
                    className="block h-full bg-[#3cbe69] transition-all duration-150"
                    style={{ width: `${Math.max(12, scrollProgress * 100)}%` }}
                  />
                </span>
                <span className="tabular-nums">
                  0{activeIndex + 1} / 0{PROCESS_STEPS.length}
                </span>
              </li>
            </ol>

            {/* Step Narrative Lockup */}
            <div className="space-y-4 min-h-[11rem]">
              <p className="ap-body-xs uppercase tracking-[0.12em] text-[#3cbe69]">
                This is where craft meets code
              </p>
              <h3
                key={`title-${currentStep.number}`}
                className="ap-h2 text-[#f1f2f3] animate-in fade-in slide-in-from-bottom-3 duration-500"
              >
                {currentStep.title}
              </h3>
              <p
                key={`desc-${currentStep.number}`}
                className="ap-body-lg text-[#f1f2f3]/65 max-w-[30rem] animate-in fade-in slide-in-from-bottom-2 duration-500"
              >
                {currentStep.description}
              </p>
            </div>

            {/* Subtle Metric Strip */}
            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 max-w-[30rem]">
              <div>
                <p className="ap-body-xs text-[#f1f2f3]/45 uppercase tracking-[0.08em]">
                  {currentStep.metricLabel}
                </p>
                <p className="ap-body text-[#f1f2f3] mt-1">
                  {currentStep.metricValue}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(currentProject)}
                className="ap-body-sm text-[#f1f2f3]/75 hover:text-[#3cbe69] transition-colors underline underline-offset-4 cursor-pointer"
              >
                View {currentProject.shortTitle.split(" - ")[0]} →
              </button>
            </div>
          </div>

          {/* Right: Synchronized Cross-Fading Preview Viewport */}
          <div className="lg:col-span-6">
            <div className="ap-iridescent relative aspect-[16/11] rounded-[1.5rem] overflow-hidden bg-[#141414] shadow-[0_40px_100px_rgba(0,0,0,0.65)]">
              {PROCESS_STEPS.map((step, idx) => {
                const proj =
                  PORTFOLIO_PROJECTS.find(
                    (p) => p.id === step.previewProjectId
                  ) ?? PORTFOLIO_PROJECTS[0];
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => onSelectProject(proj)}
                    className={cn(
                      "absolute inset-0 w-full h-full transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] cursor-pointer text-left",
                      isActive
                        ? "opacity-100 scale-100 blur-0 z-10"
                        : "opacity-0 scale-105 blur-[8px] pointer-events-none z-0"
                    )}
                  >
                    <img
                      src={proj.cover}
                      alt={proj.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/90 via-[#0d0d0d]/15 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                      <div>
                        <span className="inline-block px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md ap-body-xs text-[#f1f2f3]/90 mb-2">
                          {step.previewTag}
                        </span>
                        <p className="ap-h5 text-[#f1f2f3]">{proj.title}</p>
                      </div>
                      <span className="ap-body-xs text-[#f1f2f3]/65 shrink-0">
                        Click to inspect ↗
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Autopilot Floating Glass Question Banner (.question_wrap) */}
        <div className="ap-container mt-12 lg:mt-8">
          <div
            className="ap-iridescent rounded-[1.5rem] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 backdrop-blur-2xl"
            style={{
              background:
                "radial-gradient(120% 120% at 50% 0%, rgba(241,242,243,0.08) 0%, rgba(24,24,24,0.6) 65%)",
            }}
          >
            <div className="flex items-center gap-4">
              <span className="ap-iridescent w-11 h-11 rounded-full bg-[#f1f2f30c] flex items-center justify-center text-[#3cbe69] shrink-0">
                <Sparkles className="w-5 h-5" />
              </span>
              <h4 className="ap-h4 text-[#f1f2f3]">
                It&apos;s your time to ship something unforgettable.
              </h4>
            </div>

            <RollButton
              href="#contact"
              variant="solid-light"
              size="lg"
              className="self-start sm:self-auto"
            >
              Start a project
            </RollButton>
          </div>
        </div>
      </div>
    </section>
  );
}
