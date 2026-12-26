import type { Metadata } from "next";
import React from "react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { FadeUp } from "@/components/portfolio/Motion";

export const metadata: Metadata = {
  title: "About — Pritom Mondal",
  description:
    "Background, work experience, education, and awards of Pritom Mondal — UI/UX Designer, Web Developer & HCI Researcher in Dhaka.",
};

const WORK_EXPERIENCE = [
  {
    company: "Graphland",
    role: "UI/UX Designer",
    period: "Dec 2025 — Jun 2026 · Remote",
    description:
      "Designed accessible web and mobile interfaces from product requirements; partnered closely with developers on consistent styles, reusable components, and iterative usability refinements.",
  },
  {
    company: "PGXR Studio",
    role: "Founder & Creative Director",
    period: "Nov 2020 — Present · Dhaka, BD",
    description:
      "Founded an independent creative studio leading brand identity, UI/UX, motion graphics, and social design for 20+ local and international clients from brief through final delivery.",
  },
  {
    company: "BRAC University Computer Club (BUCC)",
    role: "Director of Creative",
    period: "Dec 2024 — Feb 2026 · Dhaka, BD",
    description:
      "Led a 100+ member creative team and directed event visual systems, recruitment drives, and hackathons for university programs with 1,000+ attendees.",
  },
  {
    company: "Octobrain",
    role: "Robotics & Programming Instructor",
    period: "May 2025 — Sep 2025 · Dhaka, BD",
    description:
      "Taught robotics and programming to 40+ students through hands-on STEM lessons, achieving a 100% student project completion rate.",
  },
  {
    company: "Store To You",
    role: "Graphic Designer",
    period: "Nov 2020 — May 2022 · Remote",
    description:
      "Designed e-commerce campaign assets and refined navigation and shopping flows to support customer clarity, retention, and conversion.",
  },
  {
    company: "Sahitya Sandarsana",
    role: "Co-Founder",
    period: "Dec 2021 — Present",
    description:
      "Co-founded a cultural literature platform and shaped its editorial visual identity and national heritage campaign series.",
  },
] as const;

const AWARDS = [
  { title: "Lead Designer", org: "Cloud Native Days Bangladesh", year: "2026" },
  { title: "Top Finalist", org: "GenVote Festival Hackathon (3D Voting Simulator)", year: "2025" },
  { title: "Lead Designer", org: "Kubernetes Community Day Dhaka", year: "2024" },
  { title: "Volunteer Designer", org: "NASA Space Apps Challenge Bangladesh", year: "2024" },
  { title: "Short Filmmaking Award", org: "Bangladesh Shilpakala Academy", year: "2020" },
] as const;

const SKILL_GROUPS = [
  {
    label: "Methods",
    items: "Human-Centered Design, Wireframing, Prototyping, Usability Testing, Accessibility",
  },
  {
    label: "Visual & 3D",
    items: "Figma, Photoshop, Illustrator, Premiere Pro, After Effects, Blender, Canva",
  },
  {
    label: "Engineering",
    items: "HTML/CSS, JavaScript, TypeScript, React, Next.js, Three.js, Node.js, Flutter, Git",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* Section 1: Full-width Rounded Portrait Hero (mirrors arturospatino.com/about) */}
      <section className="px-4 pt-6 pb-10 md:pb-16">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="relative w-full aspect-[16/10] md:aspect-[16/8] rounded-lg overflow-hidden bg-gray-100">
              <img
                src={SOCIAL_LINKS.portrait}
                alt="Pritom Mondal"
                className="w-full h-full object-cover object-[50%_22%]"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Section 2: Sticky Info Bio */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-4">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Info
          </p>
          <FadeUp>
            <div className="space-y-4 as-md leading-relaxed text-gray-500">
              <p>
                I&apos;m Pritom Mondal, a UI/UX designer, web developer, and
                Human-Computer Interaction (HCI) researcher based in Dhaka,
                Bangladesh.
              </p>
              <p>
                With a B.Sc. in Computer Science &amp; Engineering from BRAC
                University (2022–2026, CGPA 3.40/4.00), my work bridges user
                research, visual craftsmanship, and front-end engineering to
                create intuitive, accessible, and impactful digital products.
              </p>
              <p>
                Alongside product design work at Graphland, I lead PGXR Studio —
                partnering with founders, student organizations, and national
                tech conferences including Cloud Native Days Bangladesh,
                Kubernetes Community Days, and NASA Space Apps Challenge.
              </p>
              <div className="pt-2">
                <a
                  href={SOCIAL_LINKS.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block as-md underline underline-offset-4 text-[#111111] hover:text-gray-500 transition-colors"
                >
                  Download Resume (PDF) ↗
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Section 3: Sticky Work Experience Timeline */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Work Experience
          </p>
          <div className="divide-y divide-gray-100">
            {WORK_EXPERIENCE.map((exp, idx) => (
              <FadeUp key={exp.company} delayMs={idx * 40}>
                <div className="py-6 first:pt-0 last:pb-0">
                  <p className="as-md font-medium text-[#111111]">
                    {exp.company}
                  </p>
                  <p className="as-sm text-gray-500 mt-0.5">{exp.role}</p>
                  <p className="as-xs text-gray-400 mt-0.5">{exp.period}</p>
                  <p className="as-sm text-gray-500 leading-relaxed mt-3">
                    {exp.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Sticky Awards & Recognition */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Recognition
          </p>
          <FadeUp>
            <div className="divide-y divide-gray-100">
              {AWARDS.map((award) => (
                <div
                  key={`${award.org}-${award.year}`}
                  className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                >
                  <div>
                    <p className="as-sm font-medium text-[#111111]">
                      {award.title}
                    </p>
                    <p className="as-xs text-gray-400 mt-0.5">{award.org}</p>
                  </div>
                  <span className="as-xs text-gray-400 shrink-0 tabular-nums">
                    {award.year}
                  </span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Section 5: Sticky Skills & Stack */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Skills &amp; Tools
          </p>
          <FadeUp>
            <div className="space-y-6">
              {SKILL_GROUPS.map((grp) => (
                <div key={grp.label}>
                  <p className="as-xs text-gray-400 mb-1">{grp.label}</p>
                  <p className="as-sm text-[#111111] leading-relaxed">
                    {grp.items}
                  </p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
