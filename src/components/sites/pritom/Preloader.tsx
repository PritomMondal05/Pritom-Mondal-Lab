"use client";

import React, { useEffect, useState } from "react";
import { SOCIAL_LINKS } from "@/data/portfolio";

export function Preloader() {
  const [percent, setPercent] = useState(0);
  const [phase, setPhase] = useState<"active" | "exiting" | "done">("active");

  useEffect(() => {
    let alreadyPlayed = false;
    try {
      alreadyPlayed = Boolean(sessionStorage.getItem("pritom:preloader-played"));
    } catch {
      // ignore storage errors
    }

    const duration = 1150;
    const start = performance.now();
    let rafId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;

    if (alreadyPlayed) {
      rafId = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(rafId);
    }

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setPercent(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPhase("exiting");
        try {
          sessionStorage.setItem("pritom:preloader-played", "1");
        } catch {
          // ignore
        }
        exitTimer = setTimeout(() => setPhase("done"), 620);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] bg-[#0d0d0d] text-[#f1f2f3] grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-8 px-[clamp(1.5rem,3vw,3rem)] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
        phase === "exiting"
          ? "opacity-0 scale-[1.03] pointer-events-none blur-[6px]"
          : "opacity-100 scale-100"
      }`}
    >
      <div className="ap-orbital-ellipse opacity-75" />

      {/* Left Title (Autopilot 3-col preloader grid) */}
      <div className="hidden sm:block relative z-10 max-w-[11em]">
        <p className="ap-h4 text-[#f1f2f3]/90">
          Human-centered design &amp; engineering.
        </p>
      </div>

      {/* Center Emblem */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-4">
        <div className="relative w-20 h-20 rounded-full ap-iridescent bg-[#f1f2f308] flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#f1f2f3]/20 border-t-[#3cbe69] animate-spin [animation-duration:1.8s]" />
          <img
            src={SOCIAL_LINKS.logo}
            alt="Pritom Mondal"
            className="w-10 h-10 object-contain invert brightness-200"
          />
        </div>
        <span className="ap-body-xs uppercase tracking-[0.14em] text-[#f1f2f3]/50 sm:hidden">
          Pritom Mondal · Lab
        </span>
      </div>

      {/* Right Counter */}
      <div className="relative z-10 flex justify-center sm:justify-end">
        <span className="ap-h3 tabular-nums text-[#f1f2f3]">{percent}%</span>
      </div>
    </div>
  );
}
