"use client";

import React, { useState } from "react";
import { EXPERIENCE_HONORS, IMPACT_STATS, SOCIAL_LINKS } from "@/data/portfolio";
import {
  CountUpMetric,
  EyebrowPill,
  RollButton,
} from "./MotionPrimitives";
import { cn } from "@/lib/utils";

export function StatsAndHonorsSection() {
  const [activeHonorIdx, setActiveHonorIdx] = useState(0);
  const activeHonor = EXPERIENCE_HONORS[activeHonorIdx] ?? EXPERIENCE_HONORS[0];

  return (
    <>
      {/* ================================================================
          Autopilot Hairline 3-Column Metrics Grid (.stats_wrap)
          ================================================================ */}
      <section
        data-theme="light"
        data-section-theme="light"
        className="bg-[#fcfcfc] text-[#0d0d0d] py-8 sm:py-12"
      >
        <div className="ap-container">
          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-black/[0.09] divide-y md:divide-y-0 md:divide-x divide-black/[0.09]">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.eyebrow}
                className="py-8 sm:py-10 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-10 min-h-[15rem]"
              >
                <EyebrowPill label={stat.eyebrow} />
                <div className="space-y-2">
                  <CountUpMetric
                    target={stat.numericTarget}
                    suffix={stat.suffix}
                    className="ap-h2 text-[#0d0d0d] tracking-[-0.04em] tabular-nums"
                  />
                  <p className="ap-body-sm text-[#0d0d0d]/55 max-w-[22rem]">
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          Autopilot Monumental Stacked Experience & Honors (.halloffame_wrap)
          ================================================================ */}
      <section
        id="experience"
        data-theme="light"
        data-section-theme="light"
        className="bg-[#fcfcfc] text-[#0d0d0d] py-20 sm:py-28"
      >
        <div className="ap-container space-y-12">
          <EyebrowPill label="Experience & Recognition" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Giant Stacked Autopilot H2 Names (.legends_name) */}
            <div className="lg:col-span-8 flex flex-col items-start">
              {EXPERIENCE_HONORS.map((item, idx) => {
                const isActive = idx === activeHonorIdx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() => setActiveHonorIdx(idx)}
                    onFocus={() => setActiveHonorIdx(idx)}
                    onClick={() => setActiveHonorIdx(idx)}
                    className={cn(
                      "group text-left ap-h2 py-1 transition-all duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] cursor-pointer flex flex-wrap items-center gap-3 sm:gap-5",
                      isActive
                        ? "text-[#0d0d0d] translate-x-2"
                        : "text-[#0d0d0d]/22 hover:text-[#0d0d0d]/70"
                    )}
                  >
                    <span>{item.name}</span>
                    <span
                      className={cn(
                        "ap-iridescent hidden sm:inline-block h-14 w-20 rounded-2xl overflow-hidden align-middle shadow-[0_18px_36px_rgba(0,0,0,0.14)] transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] [--iridescent-color:#0d0d0d]",
                        isActive
                          ? "opacity-100 scale-100 w-24"
                          : "opacity-0 scale-75 w-0"
                      )}
                    >
                      <img
                        src={item.previewImage}
                        alt={item.role}
                        className="w-full h-full object-cover"
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Role & Honor Detail Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="ap-iridescent rounded-[1.5rem] overflow-hidden bg-[#f4f4f5] p-5 space-y-5 [--iridescent-color:#0d0d0d]">
                <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#0d0d0d]">
                  <img
                    key={activeHonor.previewImage}
                    src={activeHonor.previewImage}
                    alt={activeHonor.name}
                    className="w-full h-full object-cover object-top animate-in fade-in duration-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#0d0d0d] text-[#f1f2f3] ap-body-xs">
                      {activeHonor.tag}
                    </span>
                    <span className="ap-body-xs text-[#0d0d0d]/50">
                      0{activeHonorIdx + 1} / 0{EXPERIENCE_HONORS.length}
                    </span>
                  </div>
                  <h4 className="ap-h5 text-[#0d0d0d] pt-1">
                    {activeHonor.role}
                  </h4>
                  <p className="ap-body-xs text-[#0d0d0d]/50">
                    {activeHonor.period}
                  </p>
                  <p className="ap-body-sm text-[#0d0d0d]/70 pt-1">
                    {activeHonor.summary}
                  </p>
                </div>
              </div>

              <div className="space-y-4 px-1">
                <p className="ap-h5 text-[#0d0d0d]/85">
                  Also recognized as Robotics &amp; Programming Instructor at
                  Octobrain (100% completion across 40+ students) &amp; Short
                  Filmmaking Awardee at Bangladesh Shilpakala Academy.
                </p>
                <RollButton
                  href={SOCIAL_LINKS.resume}
                  external
                  variant="solid-dark"
                  size="md"
                >
                  Explore Full Resume
                </RollButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
