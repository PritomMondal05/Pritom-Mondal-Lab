"use client";

import React from "react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { EyebrowPill, RollButton, SplitReveal } from "./MotionPrimitives";

const SKILL_PILLARS = [
  {
    title: "UI/UX Design",
    items: [
      "Mobile & Web Apps",
      "SaaS Dashboards",
      "Design Systems",
      "Wireframing & Prototyping",
      "HCI User Research",
    ],
  },
  {
    title: "Dev & Motion",
    items: [
      "React, Next.js & TypeScript",
      "Three.js & Blender 3D",
      "Motion Graphics (AE/PR)",
      "Interactive Simulations",
      "Flutter & Node.js",
    ],
  },
  {
    title: "Event & Brand",
    items: [
      "PGXR Studio Direction",
      "Key Visual Identities",
      "Stage & Backdrop Graphics",
      "National Tech Conferences",
      "Social Media Campaigns",
    ],
  },
] as const;

export function AboutContrastSection() {
  return (
    <section
      id="about"
      data-theme="light"
      data-section-theme="light"
      className="bg-[#fcfcfc] text-[#0d0d0d] pt-16 sm:pt-24 pb-8"
    >
      <div className="ap-container">
        {/* Exact Autopilot Hairline Split Architecture (.billackman_inner) */}
        <article className="grid grid-cols-1 lg:grid-cols-12 border-y border-black/[0.09]">
          {/* Left Column: Stacked High-Contrast Editorial Statements */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-12 py-10 sm:py-14 lg:pr-12 lg:border-r border-black/[0.09]">
            <div className="space-y-6">
              <EyebrowPill label="About Pritom Mondal" />

              <SplitReveal
                as="h3"
                text="Good design looks polished in a static mockup."
                className="ap-h3 text-[#0d0d0d]/45 max-w-[19ch]"
              />

              <SplitReveal
                as="h3"
                delayMs={140}
                text="Great design ships, tests, and scales for 3,000+ real people."
                className="ap-h3 text-[#0d0d0d] max-w-[20ch]"
              />
            </div>

            <div className="space-y-8">
              <p className="ap-body-lg text-[#0d0d0d]/70 max-w-[38rem]">
                With a B.Sc. in Computer Science &amp; Engineering from{" "}
                <span className="text-[#0d0d0d]">BRAC University</span>, my work
                bridges human-centered research, visual systems, and front-end
                engineering. Alongside product work at{" "}
                <span className="text-[#0d0d0d]">Graphland</span>, I run{" "}
                <span className="text-[#0d0d0d]">PGXR Studio</span>—partnering
                with startups, hackathons, and national CNCF conferences.
              </p>

              {/* 3-Column Capabilities Matrix (directly from Pritom's About page) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-black/[0.08]">
                {SKILL_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="space-y-2.5">
                    <h4 className="ap-body-xs uppercase tracking-[0.09em] text-[#0d0d0d]/45">
                      {pillar.title}
                    </h4>
                    <ul className="space-y-1.5">
                      {pillar.items.map((item) => (
                        <li
                          key={item}
                          className="ap-body-sm text-[#0d0d0d]/85"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <p className="ap-body-xs text-[#0d0d0d]/45 max-w-[34rem]">
                *Based on shipped product portals, university tech leadership
                (BUCC), Cloud Native Days Bangladesh, and NASA Space Apps
                deliveries (2020–2026).
              </p>
            </div>
          </div>

          {/* Right Column: Framed Portrait Visual + Quick Credentials */}
          <div className="lg:col-span-5 py-10 sm:py-14 lg:pl-12 flex flex-col justify-between gap-6">
            <div className="ap-iridescent relative rounded-[1.5rem] overflow-hidden bg-[#f1f2f3] aspect-[4/5] shadow-[0_30px_60px_rgba(0,0,0,0.08)]">
              <img
                src={SOCIAL_LINKS.portrait}
                alt="Pritom Mondal — UI/UX Designer & HCI Researcher"
                className="w-full h-full object-cover object-top"
              />
              {/* Autopilot Floating Pill Disclaimer / Tag */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0d0d0d]/70 backdrop-blur-md text-[#f1f2f3] ap-body-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3cbe69]" />
                  Dhaka, Bangladesh
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[#0d0d0d]/70 backdrop-blur-md text-[#f1f2f3]/85 ap-body-xs">
                  B.Sc. CSE · 2022–2026
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-[#f1f2f3]">
                <p className="ap-h5">Pritom Mondal</p>
                <p className="ap-body-xs text-[#f1f2f3]/75 mt-0.5">
                  Founder &amp; Creative Director, PGXR Studio
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="ap-body-sm text-[#0d0d0d]/60">
                CGPA 3.40 / 4.00 · BRAC University
              </div>
              <RollButton
                href={SOCIAL_LINKS.resume}
                external
                variant="solid-dark"
                size="sm"
              >
                Full Resume
              </RollButton>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
