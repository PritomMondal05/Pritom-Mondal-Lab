"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  X,
  XCircle,
  ZoomIn,
} from "lucide-react";
import { PortfolioProject, SOCIAL_LINKS } from "@/data/portfolio";
import { CaseStudyBreakdown } from "@/data/caseStudies";
import { RollButton, SplitReveal } from "./MotionPrimitives";
import { cn } from "@/lib/utils";

interface AdjacentProject {
  slug: string;
  project: PortfolioProject;
}

interface CaseStudyPageViewProps {
  project: PortfolioProject;
  breakdown: CaseStudyBreakdown;
  prevItem: AdjacentProject;
  nextItem: AdjacentProject;
}

/* --------------------------------------------------------------------------
   Mini Radial Progress Dial SVG (MisterHossain Minute Chip Homage)
   -------------------------------------------------------------------------- */
function ProgressDial({
  step,
  total = 8,
  accentColor,
}: {
  step: number;
  total?: number;
  accentColor: string;
}) {
  const ratio = Math.min(Math.max(step / total, 0), 1);
  const r = 11;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference * (1 - ratio);

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="14"
        cy="14"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="2.2"
      />
      <circle
        cx="14"
        cy="14"
        r={r}
        fill="none"
        stroke={accentColor}
        strokeWidth="2.4"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        transform="rotate(-90 14 14)"
      />
    </svg>
  );
}

/* --------------------------------------------------------------------------
   Chapter Header Component (mirrors .tm-head)
   -------------------------------------------------------------------------- */
function ChapterHeader({
  phase,
  label,
  headline,
  emphasis,
  body,
  accentHex,
  dark = false,
}: {
  phase: number;
  label: string;
  headline: string;
  emphasis: string;
  body: string;
  accentHex: string;
  dark?: boolean;
}) {
  return (
    <header className="max-w-[54rem] space-y-5">
      <div
        className={cn(
          "inline-flex items-center gap-2.5 h-9 pl-1.5 pr-3.5 rounded-full ap-iridescent ap-body-xs",
          dark
            ? "bg-[#f1f2f30c] text-[#f1f2f3]/80 [--iridescent-color:#f1f2f3]"
            : "bg-[#10101008] text-[#0d0d0d]/75 [--iridescent-color:#0d0d0d]"
        )}
      >
        <ProgressDial step={phase} accentColor={accentHex} />
        <span className="tabular-nums opacity-60">
          Phase 0{phase}
        </span>
        <span className="opacity-30">·</span>
        <span>{label}</span>
      </div>

      <h2
        className={cn(
          "ap-h2",
          dark ? "text-[#f1f2f3]" : "text-[#0d0d0d]"
        )}
      >
        {headline}{" "}
        <em
          className="not-italic"
          style={{ color: accentHex }}
        >
          {emphasis}
        </em>
      </h2>

      <p
        className={cn(
          "ap-body-lg max-w-[44rem]",
          dark ? "text-[#f1f2f3]/65" : "text-[#0d0d0d]/65"
        )}
      >
        {body}
      </p>
    </header>
  );
}

export function CaseStudyPageView({
  project,
  breakdown,
  prevItem,
  nextItem,
}: CaseStudyPageViewProps) {
  const [headerTheme, setHeaderTheme] = useState<"dark" | "light">("dark");
  const [activePhase, setActivePhase] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Flatten all images for keyboard-navigable lightbox
  const allImages = project.sections.flatMap((sec) =>
    sec.images.map((img) => ({
      url: img.url,
      name: img.name,
      sectionTitle: sec.title,
    }))
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const probeY = 64;
      const sections = document.querySelectorAll<HTMLElement>(
        "[data-section-theme]"
      );
      let nextTheme: "dark" | "light" = "dark";
      let nextPhase = 0;

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const t = sec.dataset.sectionTheme;
          if (t === "light" || t === "dark") nextTheme = t;
          const p = Number(sec.dataset.phase ?? "0");
          if (!Number.isNaN(p)) nextPhase = p;
        }
      });

      setHeaderTheme(nextTheme);
      setActivePhase(nextPhase);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % allImages.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + allImages.length) % allImages.length
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, allImages.length]);

  const copyHex = (hex: string) => {
    try {
      navigator.clipboard.writeText(hex);
    } catch {
      // ignore clipboard errors
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  const openLightboxByUrl = (url: string) => {
    const idx = allImages.findIndex((i) => i.url === url);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const isLight = headerTheme === "light";

  // Build Routine Jump Items (MisterHossain "Class Routine" timetable)
  const routineItems = [
    { num: "01", title: "Context & Ethos", href: "#phase-context" },
    { num: "02", title: "System Anatomy", href: "#phase-anatomy" },
    { num: "03", title: "Color Rulers", href: "#phase-color" },
    { num: "04", title: "Typography Scale", href: "#phase-type" },
    { num: "05", title: "Rules & Guardrails", href: "#phase-rules" },
    ...project.sections.map((sec, idx) => ({
      num: `06.${idx + 1}`,
      title: sec.title,
      href: `#gallery-sec-${idx}`,
    })),
    { num: "08", title: "Impact & Outcomes", href: "#phase-finale" },
  ];

  return (
    <div className="relative min-h-screen w-full">
      {/* ================================================================
          Top Progressive Blur + Dynamic Case Study Header
          ================================================================ */}
      <div className="ap-top-blur" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <header
        data-theme={headerTheme}
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
        style={{ backgroundColor: "transparent" }}
      >
        <div className="ap-container pt-4 sm:pt-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 pointer-events-auto">
            <Link
              href="/#work"
              className={cn(
                "ap-iridescent h-11 px-4 rounded-full inline-flex items-center gap-2 backdrop-blur-md ap-body-sm transition-all duration-300",
                isLight
                  ? "bg-[#fcfcfc]/85 text-[#0d0d0d] hover:bg-[#1010100d] [--iridescent-color:#0d0d0d]"
                  : "bg-[#181818]/75 text-[#f1f2f3] hover:bg-[#f1f2f31a] [--iridescent-color:#f1f2f3]"
              )}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Works</span>
            </Link>

            <span
              className={cn(
                "hidden md:inline-flex items-center h-11 px-4 rounded-full backdrop-blur-md ap-body-xs transition-colors duration-300",
                isLight
                  ? "bg-[#10101008] text-[#0d0d0d]/70"
                  : "bg-[#0d0d0d]/50 text-[#f1f2f3]/75"
              )}
            >
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <div
              className={cn(
                "ap-iridescent hidden sm:inline-flex items-center gap-2 h-11 pl-2 pr-4 rounded-full backdrop-blur-md ap-body-xs tabular-nums transition-colors duration-300",
                isLight
                  ? "bg-[#fcfcfc]/85 text-[#0d0d0d]/75 [--iridescent-color:#0d0d0d]"
                  : "bg-[#181818]/75 text-[#f1f2f3]/80 [--iridescent-color:#f1f2f3]"
              )}
            >
              <ProgressDial
                step={Math.max(activePhase, 1)}
                accentColor={breakdown.accentHex}
              />
              <span>
                0{Math.max(activePhase, 1)} / 08
              </span>
            </div>

            <RollButton
              href="/#contact"
              variant={isLight ? "solid-dark" : "solid-light"}
              size="md"
            >
              Let&apos;s Talk
            </RollButton>
          </div>
        </div>
      </header>

      <main>
        {/* ================================================================
            00:00 · DARK CINEMATIC CASE STUDY HERO (mirrors .tm-hero .tm-dark)
            ================================================================ */}
        <section
          id="top"
          data-theme="dark"
          data-section-theme="dark"
          data-phase="0"
          className="relative bg-[#0d0d0d] text-[#f1f2f3] pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden"
        >
          <div className="ap-orbital-ellipse opacity-70" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[55vw] h-[36rem] rounded-full opacity-25 blur-[130px]"
            style={{
              background: `radial-gradient(circle, ${breakdown.accentHex} 0%, transparent 70%)`,
            }}
          />

          <div className="ap-container relative z-10 space-y-12 sm:space-y-16">
            {/* Hero Header Lockup */}
            <div className="space-y-6 max-w-[66rem]">
              <div className="inline-flex items-center gap-2.5 h-9 pl-1.5 pr-3.5 rounded-full ap-iridescent bg-[#f1f2f30c] text-[#f1f2f3]/80 ap-body-xs [--iridescent-color:#f1f2f3]">
                <ProgressDial step={0.5} accentColor={breakdown.accentHex} />
                <span className="tabular-nums">00:00</span>
                <span className="opacity-35">·</span>
                <span>Case study starts</span>
                <span className="opacity-35">·</span>
                <span style={{ color: breakdown.accentHex }}>
                  {breakdown.kicker}
                </span>
              </div>

              <SplitReveal
                as="h1"
                immediate
                delayMs={80}
                staggerMs={55}
                text={project.title}
                className="ap-h1 text-[#f1f2f3]"
              />

              <p className="ap-body-lg text-[#f1f2f3]/65 max-w-[46rem] whitespace-pre-line">
                {project.intro}
              </p>
            </div>

            {/* 4-Column Hairline Metadata Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-7 border-y border-white/12">
              <div>
                <span className="ap-body-xs uppercase tracking-[0.08em] text-[#f1f2f3]/40 block">
                  Client / Platform
                </span>
                <span className="ap-body text-[#f1f2f3] mt-1.5 block">
                  {breakdown.client}
                </span>
              </div>
              <div>
                <span className="ap-body-xs uppercase tracking-[0.08em] text-[#f1f2f3]/40 block">
                  My Role
                </span>
                <span className="ap-body text-[#f1f2f3] mt-1.5 block">
                  {breakdown.role}
                </span>
              </div>
              <div>
                <span className="ap-body-xs uppercase tracking-[0.08em] text-[#f1f2f3]/40 block">
                  Timeline
                </span>
                <span className="ap-body text-[#f1f2f3] mt-1.5 block">
                  {breakdown.timeline}
                </span>
              </div>
              <div>
                <span className="ap-body-xs uppercase tracking-[0.08em] text-[#f1f2f3]/40 block">
                  Tools Used
                </span>
                <span className="ap-body text-[#f1f2f3] mt-1.5 block">
                  {project.tools.join(" · ")}
                </span>
              </div>
            </div>

            {/* Framed Hero Visual Showcase */}
            <button
              type="button"
              onClick={() => openLightboxByUrl(project.cover)}
              className="group ap-iridescent relative w-full rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-[#151515] shadow-[0_40px_110px_rgba(0,0,0,0.65)] cursor-zoom-in text-left [--iridescent-color:#f1f2f3]"
            >
              <img
                src={project.cover}
                alt={project.title}
                className="w-full max-h-[78vh] object-cover object-top block transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.015]"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/70 backdrop-blur-md text-[#f1f2f3] ap-body-xs border border-white/15">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Inspect full resolution</span>
              </span>
            </button>
          </div>
        </section>

        {/* ================================================================
            PHASE 01 · THE CONTEXT & FOUR PILLARS (mirrors .tm-school)
            ================================================================ */}
        <section
          id="phase-context"
          data-theme="light"
          data-section-theme="light"
          data-phase="1"
          className="bg-[#fcfcfc] text-[#0d0d0d] py-20 sm:py-28 border-b border-black/[0.08]"
        >
          <div className="ap-container space-y-14">
            <ChapterHeader
              phase={1}
              label="The Context"
              headline={breakdown.contextHeadline}
              emphasis={breakdown.contextEmphasis}
              body={breakdown.contextBody}
              accentHex={breakdown.accentHex}
            />

            {/* "Four principles we kept coming back to" */}
            <div className="space-y-5 pt-4">
              <p className="ap-body-xs uppercase tracking-[0.1em] text-[#0d0d0d]/45">
                Four principles we kept coming back to
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {breakdown.fourPillars.map((pillar, idx) => (
                  <li
                    key={pillar}
                    className="ap-iridescent rounded-[1.25rem] p-6 bg-[#f4f4f5] flex flex-col justify-between gap-8 min-h-[9.5rem] [--iridescent-color:#0d0d0d]"
                  >
                    <span
                      className="ap-body-xs tabular-nums"
                      style={{ color: breakdown.accentHex }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="ap-h4 text-[#0d0d0d]">{pillar}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ================================================================
            PHASE 02 · INTERACTIVE BREAKDOWN ROUTINE (mirrors .tm-routine)
            ================================================================ */}
        <section
          id="phase-routine"
          data-theme="light"
          data-section-theme="light"
          data-phase="2"
          className="bg-[#fcfcfc] text-[#0d0d0d] py-20 sm:py-28"
        >
          <div className="ap-container space-y-12">
            <ChapterHeader
              phase={2}
              label="The Breakdown Index"
              headline="A visual alone is a good start. Great work also needs a"
              emphasis="structured routine."
              body="Rather than dropping isolated mockups on a page, every layer of this project—from visual anatomy and color rulers to real production deliverables—is mapped below. Tap any block to jump straight to its section."
              accentHex={breakdown.accentHex}
            />

            {/* Routine Timetable Card */}
            <div className="ap-iridescent rounded-[1.75rem] bg-[#f4f4f5] p-5 sm:p-8 space-y-6 [--iridescent-color:#0d0d0d]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.08]">
                <span className="ap-h5 text-[#0d0d0d]">
                  Case Study Routine
                </span>
                <span className="ap-body-xs text-[#0d0d0d]/55">
                  {project.categoryLabel} · {project.title}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {routineItems.map((cell) => (
                  <a
                    key={cell.href}
                    href={cell.href}
                    className="group ap-iridescent rounded-xl p-4 bg-[#fcfcfc] hover:bg-[#0d0d0d] hover:text-[#f1f2f3] transition-all duration-300 flex items-center justify-between gap-3 [--iridescent-color:#0d0d0d]"
                  >
                    <div className="min-w-0">
                      <span
                        className="ap-body-xs tabular-nums block opacity-65 group-hover:opacity-100"
                        style={{ color: breakdown.accentHex }}
                      >
                        {cell.num}
                      </span>
                      <span className="ap-body-sm truncate block mt-0.5">
                        {cell.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0 opacity-35 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </a>
                ))}
              </div>

              <p className="ap-body-xs text-[#0d0d0d]/45">
                Tap any subject above to jump directly to its period in the breakdown.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            PHASE 03 · DARK SYSTEM ANATOMY BOARD (mirrors .tm-board .tm-dark)
            ================================================================ */}
        <section
          id="phase-anatomy"
          data-theme="dark"
          data-section-theme="dark"
          data-phase="3"
          className="relative bg-[#0d0d0d] text-[#f1f2f3] py-20 sm:py-28 overflow-hidden"
        >
          {/* Blueprint Architectural Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #f1f2f3 1px, transparent 1px), linear-gradient(to bottom, #f1f2f3 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="ap-container relative z-10 space-y-14">
            <ChapterHeader
              phase={3}
              label="System Anatomy"
              headline={breakdown.anatomyHeadline}
              emphasis={breakdown.anatomyEmphasis}
              body={breakdown.anatomyBody}
              accentHex={breakdown.accentHex}
              dark
            />

            {/* 4 Architectural Spec Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {breakdown.anatomySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="ap-iridescent rounded-2xl p-5 bg-[#151515]/90 backdrop-blur-md space-y-2 [--iridescent-color:#f1f2f3]"
                >
                  <span className="ap-body-xs uppercase tracking-[0.08em] text-[#f1f2f3]/45 block">
                    {spec.label}
                  </span>
                  <span className="ap-h5 text-[#f1f2f3] block">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Deliverables & Blueprint Framing */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="ap-body-xs uppercase tracking-[0.1em] text-[#f1f2f3]/45">
                  Scope &amp; Deliverables Built
                </p>
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {breakdown.deliverables.map((item, idx) => (
                    <li
                      key={item}
                      className="py-4 flex items-center justify-between gap-4"
                    >
                      <span className="ap-body text-[#f1f2f3]/90">{item}</span>
                      <span
                        className="ap-body-xs tabular-nums"
                        style={{ color: breakdown.accentHex }}
                      >
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Blueprint Framed Focal Visual */}
              <div className="lg:col-span-7">
                <div className="relative p-5 sm:p-8 rounded-[1.5rem] border border-white/15 bg-[#111111]/90">
                  {/* Corner registration marks */}
                  <span className="absolute top-2.5 left-3.5 text-white/30 text-xs font-mono">+</span>
                  <span className="absolute top-2.5 right-3.5 text-white/30 text-xs font-mono">+</span>
                  <span className="absolute bottom-2.5 left-3.5 text-white/30 text-xs font-mono">+</span>
                  <span className="absolute bottom-2.5 right-3.5 text-white/30 text-xs font-mono">+</span>

                  <div className="rounded-xl overflow-hidden border border-white/10">
                    <img
                      src={project.cover}
                      alt={`${project.title} grid anatomy`}
                      loading="lazy"
                      className="w-full max-h-[420px] object-cover object-top block"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between ap-body-xs text-[#f1f2f3]/45 font-mono">
                    <span>GRID: 12-COL · SAFE ZONE LOCKED</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            PHASE 04 · COLOR PALETTE & INTERACTIVE TINT RULERS (.tm-colour)
            ================================================================ */}
        <section
          id="phase-color"
          data-theme="light"
          data-section-theme="light"
          data-phase="4"
          className="bg-[#fcfcfc] text-[#0d0d0d] py-20 sm:py-28 border-b border-black/[0.08]"
        >
          <div className="ap-container space-y-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <ChapterHeader
                phase={4}
                label="Color System"
                headline={breakdown.paletteHeadline}
                emphasis={breakdown.paletteEmphasis}
                body={breakdown.paletteBody}
                accentHex={breakdown.accentHex}
              />

              {copiedHex && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0d0d0d] text-[#f1f2f3] ap-body-xs self-start md:self-auto animate-in fade-in duration-200">
                  <Check className="w-3.5 h-3.5 text-[#3cbe69]" />
                  <span>Copied {copiedHex}</span>
                </div>
              )}
            </div>

            {/* Swatch Ruler Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {breakdown.palette.map((swatch) => (
                <div
                  key={swatch.name}
                  className="ap-iridescent rounded-[1.5rem] bg-[#f4f4f5] p-5 space-y-5 [--iridescent-color:#0d0d0d]"
                >
                  {/* Large Color Header */}
                  <button
                    type="button"
                    onClick={() => copyHex(swatch.hex)}
                    className="group w-full h-32 rounded-2xl p-4 flex flex-col justify-between text-left border border-black/10 transition-transform duration-300 hover:scale-[1.01] cursor-pointer"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white ap-body-xs font-mono">
                        {swatch.hex}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Copy className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white ap-body-xs self-start">
                      {swatch.name}
                    </span>
                  </button>

                  <p className="ap-body-sm text-[#0d0d0d]/65">{swatch.role}</p>

                  {/* 5-Step Tint Ruler (MisterHossain Signature) */}
                  <div className="grid grid-cols-5 gap-1.5">
                    {swatch.tints.map((tint, tIdx) => (
                      <button
                        key={`${swatch.name}-${tint}-${tIdx}`}
                        type="button"
                        onClick={() => copyHex(tint)}
                        title={`Copy ${tint}`}
                        className="group space-y-1.5 text-left cursor-pointer"
                      >
                        <div
                          className="h-10 rounded-lg border border-black/10 transition-transform group-hover:-translate-y-0.5"
                          style={{ backgroundColor: tint }}
                        />
                        <span className="block text-[10px] font-mono text-[#0d0d0d]/50 group-hover:text-[#0d0d0d] truncate">
                          {tint}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            PHASE 05 · TYPOGRAPHY SPECIMEN SHEET (mirrors .tm-type)
            ================================================================ */}
        <section
          id="phase-type"
          data-theme="light"
          data-section-theme="light"
          data-phase="5"
          className="bg-[#fcfcfc] text-[#0d0d0d] py-20 sm:py-28 border-b border-black/[0.08]"
        >
          <div className="ap-container space-y-14">
            <ChapterHeader
              phase={5}
              label="Typography"
              headline={breakdown.typeHeadline}
              emphasis={breakdown.typeEmphasis}
              body={breakdown.typeBody}
              accentHex={breakdown.accentHex}
            />

            {/* Type Pairing Pills */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-4 py-2 rounded-full bg-[#0d0d0d] text-[#f1f2f3] ap-body-xs">
                Primary Display · {breakdown.typePrimaryName}
              </span>
              <span className="px-4 py-2 rounded-full bg-[#10101008] text-[#0d0d0d]/75 ap-body-xs">
                Supporting Body · {breakdown.typeSecondaryName}
              </span>
            </div>

            {/* Hairline Specimen Ladder */}
            <div className="border-y border-black/[0.1] divide-y divide-black/[0.08]">
              {breakdown.typeSamples.map((row, idx) => (
                <div
                  key={row.label}
                  className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="lg:col-span-3 space-y-1">
                    <span className="ap-body-sm text-[#0d0d0d] block">
                      {row.label}
                    </span>
                    <span className="ap-body-xs text-[#0d0d0d]/45 font-mono block">
                      {row.spec}
                    </span>
                  </div>
                  <div className="lg:col-span-9">
                    <p
                      className={cn(
                        "text-[#0d0d0d]",
                        idx === 0 && "ap-h2",
                        idx === 1 && "ap-h4 text-[#0d0d0d]/85",
                        idx === 2 && "ap-body-lg text-[#0d0d0d]/70 max-w-[44rem]",
                        idx === 3 &&
                          "ap-body-xs uppercase tracking-[0.12em] text-[#0d0d0d]/60"
                      )}
                    >
                      {row.sample}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            PHASE 06 · DESIGN RULES & DO'S / DON'TS AUDIT (.tm-rules/.tm-donts)
            ================================================================ */}
        <section
          id="phase-rules"
          data-theme="light"
          data-section-theme="light"
          data-phase="6"
          className="bg-[#fcfcfc] text-[#0d0d0d] py-20 sm:py-28 border-b border-black/[0.08]"
        >
          <div className="ap-container space-y-14">
            <ChapterHeader
              phase={6}
              label="Rules & Guardrails"
              headline={breakdown.rulesHeadline}
              emphasis={breakdown.rulesEmphasis}
              body={breakdown.rulesBody}
              accentHex={breakdown.accentHex}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Do's Card */}
              <div className="ap-iridescent rounded-[1.5rem] bg-[#f4f4f5] p-6 sm:p-8 space-y-6 [--iridescent-color:#0d0d0d]">
                <div className="flex items-center justify-between pb-4 border-b border-black/[0.08]">
                  <span className="ap-h5 text-[#0d0d0d]">
                    What We Protect (Do&apos;s)
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#3cbe69]/15 text-[#1e743d] ap-body-xs">
                    Standard
                  </span>
                </div>
                <ul className="space-y-4">
                  {breakdown.dos.map((rule) => (
                    <li key={rule} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#3cbe69] shrink-0 mt-0.5" />
                      <span className="ap-body text-[#0d0d0d]/80">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Don'ts Test Sheet Card */}
              <div className="ap-iridescent rounded-[1.5rem] bg-[#f4f4f5] p-6 sm:p-8 space-y-6 [--iridescent-color:#0d0d0d]">
                <div className="flex items-center justify-between pb-4 border-b border-black/[0.08]">
                  <span className="ap-h5 text-[#0d0d0d]">
                    What Breaks the System (Don&apos;ts)
                  </span>
                  <span className="px-3 py-1 rounded-full bg-rose-500/12 text-rose-700 ap-body-xs">
                    Avoid
                  </span>
                </div>
                <ul className="space-y-4">
                  {breakdown.donts.map((rule) => (
                    <li key={rule} className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                      <span className="ap-body text-[#0d0d0d]/80">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            PHASE 07 · IN THE WILD — COMPLETE REAL VISUAL SHOWCASE (.tm-world)
            ================================================================ */}
        <section
          id="phase-gallery"
          data-theme="light"
          data-section-theme="light"
          data-phase="7"
          className="bg-[#fcfcfc] text-[#0d0d0d] py-20 sm:py-28"
        >
          <div className="ap-container space-y-16 sm:space-y-24">
            <ChapterHeader
              phase={7}
              label="In the Wild"
              headline="And then it walked out of Figma into"
              emphasis="every real deliverable."
              body={`Explore all ${project.imageCount} full-resolution visuals created for ${project.title}. Click any frame to open the keyboard-navigable full-screen lightbox.`}
              accentHex={breakdown.accentHex}
            />

            <div className="space-y-20">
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
                    id={`gallery-sec-${sIdx}`}
                    className="space-y-6 pt-10 border-t border-black/[0.09] scroll-mt-24"
                  >
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                      <div className="space-y-2 max-w-[44rem]">
                        <span
                          className="ap-body-xs font-mono uppercase tracking-[0.08em]"
                          style={{ color: breakdown.accentHex }}
                        >
                          07.{sIdx + 1} · Visual Series
                        </span>
                        <h3 className="ap-h3 text-[#0d0d0d]">
                          {section.title}
                        </h3>
                        {section.description && (
                          <p className="ap-body text-[#0d0d0d]/60">
                            {section.description}
                          </p>
                        )}
                      </div>
                      <span className="ap-body-xs text-[#0d0d0d]/45 tabular-nums">
                        {section.images.length}{" "}
                        {section.images.length === 1 ? "frame" : "frames"}
                      </span>
                    </div>

                    <div className={cn("grid gap-5 sm:gap-6", gridCols)}>
                      {section.images.map((img, iIdx) => (
                        <figure
                          key={`${img.url}-${iIdx}`}
                          className="group space-y-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => openLightboxByUrl(img.url)}
                            className="ap-iridescent relative w-full rounded-[1.25rem] overflow-hidden bg-[#f1f2f3] border border-black/[0.07] cursor-zoom-in block text-left [--iridescent-color:#0d0d0d]"
                          >
                            <img
                              src={img.url}
                              alt={img.name || section.title}
                              loading="lazy"
                              className="w-full h-auto block transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.018]"
                            />
                            <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/65 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <ZoomIn className="w-4 h-4" />
                            </span>
                          </button>
                          <figcaption className="flex items-center justify-between gap-2 px-1 ap-body-xs text-[#0d0d0d]/45">
                            <span className="truncate">{img.name}</span>
                            <span className="font-mono shrink-0">
                              FIG. {String(iIdx + 1).padStart(2, "0")}
                            </span>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            PHASE 08 · OUTCOMES & DARK FINALE (mirrors .tm-recap + .tm-finale)
            ================================================================ */}
        <section
          id="phase-finale"
          data-theme="dark"
          data-section-theme="dark"
          data-phase="8"
          className="relative bg-[#0d0d0d] text-[#f1f2f3] pt-20 sm:pt-28 pb-12 overflow-hidden"
        >
          <div className="ap-orbital-ellipse opacity-60" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-transparent to-[#010101]"
          />

          <div className="ap-container relative z-10 space-y-20">
            {/* Recap Outcomes Strip */}
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2.5 h-9 pl-1.5 pr-3.5 rounded-full ap-iridescent bg-[#f1f2f30c] text-[#f1f2f3]/80 ap-body-xs [--iridescent-color:#f1f2f3]">
                <ProgressDial step={8} accentColor={breakdown.accentHex} />
                <span className="tabular-nums">08:00</span>
                <span className="opacity-35">·</span>
                <span>Case study complete</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/12">
                {breakdown.outcomes.map((item) => (
                  <div
                    key={item.label}
                    className="py-8 md:px-7 first:md:pl-0 last:md:pr-0 space-y-3"
                  >
                    <p
                      className="ap-h3"
                      style={{ color: breakdown.accentHex }}
                    >
                      {item.metric}
                    </p>
                    <p className="ap-h5 text-[#f1f2f3]">{item.label}</p>
                    <p className="ap-body-sm text-[#f1f2f3]/60">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Editorial Finale CTA */}
            <div className="max-w-[54rem] space-y-6">
              <p className="ap-body-lg text-[#f1f2f3]/55">
                {breakdown.finaleQuote}
              </p>
              <h2 className="ap-h2 text-[#f1f2f3]">
                {breakdown.finaleHeadline}
              </h2>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <RollButton href="/#contact" variant="solid-light" size="lg">
                  Start a project
                </RollButton>
                <RollButton href="/#work" variant="ghost-dark" size="lg">
                  See all 20 works
                </RollButton>
              </div>
            </div>

            {/* Previous / Next Case Study Visual Navigation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
              <Link
                href={`/works/${prevItem.slug}`}
                className="group ap-iridescent rounded-[1.5rem] p-5 bg-[#151515]/85 hover:bg-[#1c1c1c] transition-all duration-300 flex items-center gap-4 [--iridescent-color:#f1f2f3]"
              >
                <div className="w-24 h-16 rounded-xl overflow-hidden bg-black shrink-0 border border-white/10">
                  <img
                    src={prevItem.project.cover}
                    alt={prevItem.project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="ap-body-xs text-[#f1f2f3]/45 inline-flex items-center gap-1.5">
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                    Previous Case Study
                  </span>
                  <p className="ap-h5 text-[#f1f2f3] truncate mt-1">
                    {prevItem.project.title}
                  </p>
                </div>
              </Link>

              <Link
                href={`/works/${nextItem.slug}`}
                className="group ap-iridescent rounded-[1.5rem] p-5 bg-[#151515]/85 hover:bg-[#1c1c1c] transition-all duration-300 flex items-center justify-end gap-4 text-right [--iridescent-color:#f1f2f3]"
              >
                <div className="min-w-0 flex-1">
                  <span className="ap-body-xs text-[#f1f2f3]/45 inline-flex items-center justify-end gap-1.5">
                    Next Case Study
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <p className="ap-h5 text-[#f1f2f3] truncate mt-1">
                    {nextItem.project.title}
                  </p>
                </div>
                <div className="w-24 h-16 rounded-xl overflow-hidden bg-black shrink-0 border border-white/10">
                  <img
                    src={nextItem.project.cover}
                    alt={nextItem.project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </Link>
            </div>

            {/* Clean Case Study Footer Bar (mirrors MisterHossain site-footer) */}
            <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ap-body-xs text-[#f1f2f3]/55">
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/#work"
                  className="hover:text-[#f1f2f3] transition-colors inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  All work
                </Link>
                <a
                  href="#top"
                  className="hover:text-[#f1f2f3] transition-colors inline-flex items-center gap-1.5"
                >
                  Back to top
                  <ArrowUp className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={SOCIAL_LINKS.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Behance
                </a>
                <a
                  href={SOCIAL_LINKS.dribbble}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f1f2f3] transition-colors"
                >
                  Dribbble
                </a>
                <span className="opacity-45">
                  © 2026 Pritom Mondal
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          Keyboard-Navigable Full-Screen Image Lightbox
          ================================================================ */}
      {lightboxIndex !== null && allImages[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-black/94 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between gap-4">
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-white/85 ap-body-xs">
              {allImages[lightboxIndex].sectionTitle} · {lightboxIndex + 1} /{" "}
              {allImages.length}
            </span>
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIndex(null)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <img
            src={allImages[lightboxIndex].url}
            alt={allImages[lightboxIndex].name}
            className="max-w-full max-h-[82vh] object-contain rounded-xl shadow-2xl"
          />

          {allImages.length > 1 && (
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + allImages.length) % allImages.length
                  )
                }
                className="h-10 px-4 rounded-full bg-white/10 hover:bg-white/20 text-white ap-body-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Prev
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % allImages.length)
                }
                className="h-10 px-4 rounded-full bg-white/10 hover:bg-white/20 text-white ap-body-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
