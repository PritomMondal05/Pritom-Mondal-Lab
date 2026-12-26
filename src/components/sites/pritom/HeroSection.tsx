"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  Code2,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  SOCIAL_LINKS,
} from "@/data/portfolio";
import { getProjectSlug } from "@/data/caseStudies";
import {
  SlotKineticCanvas,
  WellspinGalaxyCanvas,
} from "./WellspinGalaxyCanvas";
import { RollButton } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

function FigmaMark({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" />
      <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
      <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" />
      <path d="M9 15h3v3a3 3 0 1 1-3-3Z" />
      <circle cx="15" cy="12" r="3" />
    </svg>
  );
}

const CRAFT_SLOTS = [
  { id: "figma", label: "UI/UX & Systems", icon: FigmaMark, tint: "#3cbe69" },
  { id: "code", label: "React & Next.js", icon: Code2, tint: "#60a5fa" },
  { id: "3d", label: "Three.js & Blender", icon: Box, tint: "#c084fc" },
  { id: "brand", label: "PGXR Direction", icon: Sparkles, tint: "#f59e0b" },
] as const;

const SHOWREEL_IDS = [
  "project-uiux-fundbridge",
  "project-uiux-alumnet",
  "project-event-cndb2026",
  "project-event-nasa2024",
  "project-uiux-graphland",
] as const;

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [slotIndex, setSlotIndex] = useState(0);
  const [hoveredProject, setHoveredProject] = useState<PortfolioProject | null>(
    null
  );
  const [reelIndex, setReelIndex] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);

  const reelProjects = SHOWREEL_IDS.map((id) =>
    PORTFOLIO_PROJECTS.find((p) => p.id === id)
  ).filter((p): p is PortfolioProject => Boolean(p));

  const activeReel = reelProjects[reelIndex] ?? PORTFOLIO_PROJECTS[0];

  // Auto-cycle Slot 2 craft emblem (Wellspin OpenAI / Grok / Claude slot homage)
  useEffect(() => {
    const id = setInterval(() => {
      setSlotIndex((prev) => (prev + 1) % CRAFT_SLOTS.length);
    }, 2300);
    return () => clearInterval(id);
  }, []);

  // Auto-advance bottom showreel preview frames
  useEffect(() => {
    if (!reelPlaying) return;
    const id = setInterval(() => {
      setReelIndex((prev) => (prev + 1) % reelProjects.length);
    }, 3800);
    return () => clearInterval(id);
  }, [reelPlaying, reelProjects.length]);

  // Track subtle hero scroll zoom ("Scrolling into the galaxy's core")
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(
        Math.max(-rect.top / Math.max(window.innerHeight, 1), 0),
        1
      );
      setScrollProgress(progress);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const heroZoom = 1 + scrollProgress * 0.08;
  const heroCopyOpacity = Math.max(0.22, 1 - scrollProgress * 0.85);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-theme="dark"
      data-section-theme="dark"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setPointer({ x: 0, y: 0 });
        setHoveredProject(null);
      }}
      className="relative min-h-[100svh] text-[#f1f2f3] overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-16"
      style={{
        // Wellspin exact obsidian-to-slate horizon gradient (.v6-galaxy)
        background:
          "linear-gradient(#000000 0%, #010202 10%, #040506 20%, #080a0c 30%, #0c0f12 40%, #11161b 50%, #181d24 60%, #1f262f 70%, #27303b 80%, #2f3b48 90%, #3b4756 100%)",
      }}
    >
      {/* Real-Time Interactive 3D Spiral Galaxy Canvas */}
      <WellspinGalaxyCanvas
        pointer={pointer}
        scrollProgress={scrollProgress}
        dimmed={Boolean(hoveredProject)}
      />

      {/* Soft Radial Center Scrim for Razor-Sharp Typography Readability (.v6-scrim) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(1400px,130vw)] h-[min(740px,80vh)]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.34) 48%, rgba(0,0,0,0) 100%)",
        }}
      />

      <div className="ap-container relative z-10 flex flex-col items-center">
        {/* ================================================================
            TOP STAGE: Centered Wellspin 3-Line Display Headline + Inline Slots
            ================================================================ */}
        <div
          className="w-full min-h-[calc(100svh-12rem)] flex flex-col items-center justify-center text-center py-8 sm:py-12 transition-transform duration-150 will-change-transform"
          style={{
            transform: `scale(${heroZoom.toFixed(4)})`,
            opacity: heroCopyOpacity,
          }}
        >
          {/* Subtle Top Monospace Studio Identity Tag */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] backdrop-blur-md mb-8 sm:mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3cbe69] shadow-[0_0_8px_#3cbe69]" />
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#f1f2f3]/75">
              Pritom Mondal · UI/UX, Web Dev &amp; HCI · Dhaka
            </span>
          </div>

          {/* Monumental 3-Line Wellspin H1 with 2 Live Inline Circular Slots */}
          <h1 className="flex flex-col items-center justify-center gap-1.5 sm:gap-2.5 text-[clamp(2.55rem,7.2vw,6.85rem)] leading-[1.03] tracking-[-0.055em] font-normal text-[#f1f2f3] select-none">
            {/* Line 1: "I spin up [SLOT 1: Live Kinetic Canvas]" */}
            <span className="flex items-center justify-center gap-3 sm:gap-5 flex-wrap">
              <span>I spin up</span>
              <span
                title="Interactive motion & 3D systems"
                className="group relative inline-flex items-center justify-center w-[clamp(2.6rem,6.1vw,5.4rem)] h-[clamp(2.6rem,6.1vw,5.4rem)] rounded-full border-[1.5px] border-white/90 overflow-hidden bg-[#0c1016] shadow-[0_0_32px_rgba(148,184,224,0.28)] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-110 shrink-0"
              >
                <SlotKineticCanvas />
              </span>
            </span>

            {/* Line 2: "digital products" */}
            <span className="flex items-center justify-center">
              <span>digital products</span>
            </span>

            {/* Line 3: "[SLOT 2: Cycling Craft Emblem] & visual systems." */}
            <span className="flex items-center justify-center gap-3 sm:gap-5 flex-wrap">
              <button
                type="button"
                onClick={() =>
                  setSlotIndex((prev) => (prev + 1) % CRAFT_SLOTS.length)
                }
                aria-label={`Craft focus: ${CRAFT_SLOTS[slotIndex].label}. Click to cycle.`}
                title={`${CRAFT_SLOTS[slotIndex].label} — click to cycle`}
                className="relative inline-flex items-center justify-center w-[clamp(2.6rem,6.1vw,5.4rem)] h-[clamp(2.6rem,6.1vw,5.4rem)] rounded-full border-[1.5px] border-white/90 overflow-hidden bg-[#0e131b]/95 shadow-[0_0_32px_rgba(255,255,255,0.2)] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-110 cursor-pointer shrink-0"
              >
                {CRAFT_SLOTS.map((slot, idx) => {
                  const Icon = slot.icon;
                  const isActive = idx === slotIndex;
                  return (
                    <span
                      key={slot.id}
                      className={cn(
                        "absolute inset-0 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]",
                        isActive
                          ? "opacity-100 translate-y-0 scale-100 blur-0"
                          : "opacity-0 translate-y-6 scale-75 blur-[4px] pointer-events-none"
                      )}
                    >
                      <Icon
                        className="w-[46%] h-[46%]"
                        style={{ color: slot.tint }}
                        strokeWidth={1.7}
                      />
                    </span>
                  );
                })}
              </button>
              <span>&amp; visual systems.</span>
            </span>
          </h1>

          {/* Floating Project Preview Card (Wellspin .v6-pv hover reveal) */}
          <div className="relative w-full max-w-[42rem] mt-8 sm:mt-10">
            {hoveredProject && (
              <div className="hidden md:flex pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 z-30 items-center gap-3 p-2.5 rounded-2xl bg-[#0d1117]/92 border border-white/15 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.7)] animate-in fade-in zoom-in-95 duration-200">
                <img
                  src={hoveredProject.cover}
                  alt={hoveredProject.title}
                  className="w-40 h-24 rounded-xl object-cover object-top"
                />
                <div className="pr-3 text-left max-w-[14rem]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#3cbe69] block">
                    click to inspect ↗
                  </span>
                  <p className="ap-body-sm text-[#f1f2f3] mt-1">
                    {hoveredProject.title}
                  </p>
                  <p className="ap-body-xs text-[#f1f2f3]/55 mt-0.5">
                    {hoveredProject.categoryLabel} · {hoveredProject.year}
                  </p>
                </div>
              </div>
            )}

            {/* Wellspin Exact 3-Line Centered Editorial Lede (.v6-lede) */}
            <div className="ap-body-lg text-[#f1f2f3]/68 leading-[1.55] space-y-0.5">
              <p>
                I design interfaces, brands and interactive web experiences
              </p>
              <p>
                bridging HCI research, product design and engineering from Dhaka,
              </p>
              <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 pt-0.5">
                <span>including</span>
                {reelProjects.slice(0, 4).map((proj, idx, arr) => (
                  <React.Fragment key={proj.id}>
                    <Link
                      href={`/works/${getProjectSlug(proj.id)}`}
                      onMouseEnter={() => setHoveredProject(proj)}
                      onMouseLeave={() => setHoveredProject(null)}
                      className="text-[#f1f2f3] underline decoration-white/30 underline-offset-4 hover:decoration-[#3cbe69] hover:text-[#3cbe69] transition-colors"
                    >
                      {proj.title.split(" - ")[0]}
                    </Link>
                    {idx < arr.length - 1 ? <span>,</span> : <span>and more.</span>}
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>

          {/* Primary Action Row */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
            <RollButton href="#work" variant="solid-light" size="md">
              Selected Works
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

        {/* ================================================================
            BOTTOM CINEMATIC SHOWREEL FRAME (Wellspin .v6-media homage)
            ================================================================ */}
        <div className="w-full max-w-[1320px] mt-4 sm:mt-8">
          <div className="ap-iridescent relative w-full aspect-[16/9] max-h-[680px] rounded-[1.25rem] sm:rounded-[1.75rem] overflow-hidden bg-[#12161c] shadow-[0_40px_120px_rgba(0,0,0,0.68)] [--iridescent-color:#f1f2f3]">
            {/* Cross-Fading Real Flagship Work Frames */}
            {reelProjects.map((proj, idx) => {
              const isActive = idx === reelIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onSelectProject(proj)}
                  className={cn(
                    "absolute inset-0 w-full h-full transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] cursor-pointer text-left",
                    isActive
                      ? "opacity-100 scale-100 z-10"
                      : "opacity-0 scale-[1.04] pointer-events-none z-0"
                  )}
                >
                  <img
                    src={proj.cover}
                    alt={proj.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30" />
                </button>
              );
            })}

            {/* Top-Center Wellspin Showreel Control Pill (.v6-reel-btn) */}
            <div className="absolute top-4 sm:top-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setReelPlaying((p) => !p)}
                aria-label={reelPlaying ? "Pause showreel" : "Play showreel"}
                className="ap-iridescent h-9 px-4 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-[#f1f2f3] font-mono text-xs inline-flex items-center gap-2 transition-colors cursor-pointer [--iridescent-color:#f1f2f3]"
              >
                {reelPlaying ? (
                  <Pause className="w-3.5 h-3.5 text-[#3cbe69]" />
                ) : (
                  <Play className="w-3.5 h-3.5 text-[#3cbe69]" />
                )}
                <span>
                  showreel / 0{reelIndex + 1}:0{reelProjects.length}
                </span>
              </button>
            </div>

            {/* Bottom Overlay Info + Slide Switcher */}
            <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none">
              <div className="space-y-1.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#3cbe69] block">
                  {activeReel.categoryLabel} · {activeReel.year}
                </span>
                <p className="ap-h4 text-[#f1f2f3]">{activeReel.title}</p>
              </div>

              <div className="flex items-center gap-3 pointer-events-auto">
                <div className="flex items-center gap-1.5">
                  {reelProjects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      aria-label={`Jump showreel to ${proj.title}`}
                      onClick={() => {
                        setReelIndex(idx);
                        setReelPlaying(false);
                      }}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                        idx === reelIndex
                          ? "w-8 bg-[#f1f2f3]"
                          : "w-2 bg-white/35 hover:bg-white/65"
                      )}
                    />
                  ))}
                </div>

                <Link
                  href={`/works/${getProjectSlug(activeReel.id)}`}
                  className="ap-iridescent h-9 px-3.5 rounded-full bg-[#f1f2f3] text-[#0d0d0d] hover:bg-[#dcdde0] ap-body-xs inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
