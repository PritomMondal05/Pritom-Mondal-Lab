"use client";

import React, { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import {
  MARQUEE_CRAFT_TAGS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  SOCIAL_LINKS,
} from "@/data/portfolio";
import { RollButton, SplitReveal } from "./MotionPrimitives";

interface HeroSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const showcaseProjects = [
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-uiux-fundbridge"),
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-uiux-alumnet"),
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-event-cndb2026"),
  ].filter((p): p is PortfolioProject => Boolean(p));

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx, y: ny });
  };

  return (
    <section
      id="top"
      data-theme="dark"
      data-section-theme="dark"
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#0d0d0d] text-[#f1f2f3] overflow-hidden pt-24 sm:pt-28 pb-7 sm:pb-10"
    >
      {/* Autopilot Tilted Luminous Blurred Orbital Ellipse */}
      <div className="ap-orbital-ellipse" aria-hidden="true" />

      {/* Subtle Ambient Pointer Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: `radial-gradient(620px circle at ${52 + tilt.x * 22}% ${
            44 + tilt.y * 20
          }%, rgba(60, 190, 105, 0.08), rgba(241, 242, 243, 0.035) 38%, transparent 72%)`,
        }}
      />

      {/* Top Row: Autopilot Lockup Column + Interactive Floating Showcase Stack */}
      <div className="ap-container relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center py-6 sm:py-10">
        {/* Left Copy Column (mirrors .home_hero_lockup) */}
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 max-w-[27rem]">
          {/* Infinite Edge-Masked Craft Ticker Pill Marquee (mirrors .stocks_marquee_wrap) */}
          <div className="ap-marquee-mask w-full max-w-[21rem] overflow-hidden py-0.5">
            <div className="ap-marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-2 pr-2">
                  {MARQUEE_CRAFT_TAGS.map((tag) => (
                    <span
                      key={`${dup}-${tag}`}
                      className="inline-flex items-center h-[1.5rem] px-2.5 rounded-full bg-[#f1f2f30c] text-[#f1f2f3]/65 ap-body-xs uppercase tracking-[0.04em] border border-white/[0.06]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Editorial H4 Headline */}
          <SplitReveal
            as="h4"
            immediate
            delayMs={120}
            staggerMs={42}
            text="Human-centered interfaces, engineered to scale."
            className="ap-h4 text-[#f1f2f3]"
          />

          {/* Body Large Muted */}
          <p className="ap-body-lg text-[#f1f2f3]/60 max-w-[24rem]">
            UI/UX Designer, Web Developer &amp; HCI Researcher based in Dhaka,
            Bangladesh. Founder of PGXR Studio &amp; CSE undergrad at BRAC
            University.
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <RollButton href="#work" variant="solid-light" size="md">
              Explore Work
            </RollButton>
            <RollButton
              href={SOCIAL_LINKS.resume}
              external
              variant="ghost-dark"
              size="md"
            >
              Download CV
            </RollButton>
          </div>
        </div>

        {/* Right Floating 3D-Angled Visual Showcase (mirrors Autopilot's angled floating charts/cards) */}
        <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end min-h-[290px] sm:min-h-[380px]">
          <div
            className="relative w-full max-w-[39rem] aspect-[16/10] transition-transform duration-500 ease-out"
            style={{
              transform: `perspective(1200px) rotateY(${tilt.x * 7 - 5}deg) rotateX(${
                -tilt.y * 6 + 3
              }deg)`,
            }}
          >
            {/* Background Angled Glass Card 1 */}
            {showcaseProjects[2] && (
              <button
                type="button"
                onClick={() => onSelectProject(showcaseProjects[2])}
                className="hidden sm:block ap-iridescent group absolute -top-5 -right-2 w-[54%] aspect-[16/10] rounded-[1.25rem] overflow-hidden bg-[#181818]/80 shadow-[0_30px_70px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-2 cursor-pointer text-left"
                style={{ transform: "rotate(4.5deg)" }}
              >
                <img
                  src={showcaseProjects[2].cover}
                  alt={showcaseProjects[2].title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between">
                  <span className="ap-body-xs text-[#f1f2f3]/90 truncate">
                    {showcaseProjects[2].shortTitle}
                  </span>
                  <span className="ap-body-xs text-[#3cbe69]">2026</span>
                </div>
              </button>
            )}

            {/* Main Center Translucent Angled Portal Card */}
            {showcaseProjects[0] && (
              <button
                type="button"
                onClick={() => onSelectProject(showcaseProjects[0])}
                className="ap-iridescent group absolute inset-y-4 left-0 sm:left-4 w-[88%] sm:w-[76%] rounded-[1.5rem] overflow-hidden bg-[#161616]/90 shadow-[0_36px_90px_rgba(0,0,0,0.68)] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-[1.015] cursor-pointer text-left"
                style={{ transform: "rotate(-1.5deg)" }}
              >
                <img
                  src={showcaseProjects[0].cover}
                  alt={showcaseProjects[0].title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/90 via-transparent to-[#0d0d0d]/25" />
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md ap-body-xs text-[#f1f2f3]/90 border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3cbe69]" />
                    Featured Case Study
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md ap-body-xs text-[#f1f2f3]/75 border border-white/10">
                    UI/UX · 2026
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="ap-body-xs text-[#f1f2f3]/60 uppercase tracking-[0.06em]">
                      Fintech Platform
                    </p>
                    <p className="ap-h5 text-[#f1f2f3]">
                      {showcaseProjects[0].title}
                    </p>
                  </div>
                  <span className="ap-iridescent w-9 h-9 rounded-full bg-[#f1f2f3]/10 backdrop-blur-md flex items-center justify-center text-[#f1f2f3] group-hover:bg-[#f1f2f3] group-hover:text-[#0d0d0d] transition-colors">
                    <ArrowDownRight className="w-4 h-4 -rotate-90" />
                  </span>
                </div>
              </button>
            )}

            {/* Floating Live Metric Badge (Autopilot-inspired translucent telemetry pill) */}
            <div className="ap-iridescent absolute -bottom-3 right-0 sm:right-6 px-4 py-3 rounded-2xl bg-[#181818]/85 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.55)] flex items-center gap-3.5">
              <img
                src={SOCIAL_LINKS.portrait}
                alt="Pritom Mondal"
                className="w-10 h-10 rounded-full object-cover border border-white/15"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3cbe69]" />
                  <span className="ap-body-xs text-[#3cbe69]">20+ Shipped Works</span>
                </div>
                <p className="ap-body-sm text-[#f1f2f3]">
                  PGXR Studio · BRACU CSE
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Monumental Autopilot H1 Wordmark (mirrors .home_hero_brand / .home_hero_title) */}
      <div className="ap-container relative z-10 pt-4 sm:pt-6 border-t border-white/[0.08]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SplitReveal
            as="h1"
            immediate
            delayMs={240}
            staggerMs={80}
            text="Pritom Mondal"
            className="ap-h1 text-[#f1f2f3] tracking-[-0.06em]"
          />

          <a
            href="#process"
            className="group inline-flex items-center gap-2 ap-body-xs text-[#f1f2f3]/50 hover:text-[#f1f2f3] transition-colors pb-2 shrink-0"
          >
            <span>Scroll to explore</span>
            <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
