import type { Metadata } from "next";
import React from "react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { FadeUp } from "@/components/portfolio/Motion";
import {
  AI_TOOLS,
  ToolChipGrid,
  VISUAL_TOOLS,
} from "@/components/portfolio/ToolLogos";

export const metadata: Metadata = {
  title: "About | Pritom Mondal",
  description:
    "Work experience, education, leadership, volunteer work, and awards of Pritom Mondal. Graphic Designer at AdPlay Technology, UI/UX Designer, and HCI Researcher.",
};

interface TimelineEntry {
  org: string;
  role: string;
  period: string;
  location?: string;
  logo?: string;
  logoFullBleed?: boolean;
  badge?: string;
  description: string;
}

const WORK_EXPERIENCE: TimelineEntry[] = [
  {
    org: "AdPlay Technology",
    role: "Graphic Designer · Full-time",
    period: "Nov 2026 — Present",
    location: "Dhaka, Bangladesh",
    logo: "/sites/pritom/logos/adplay-logo.jpeg",
    logoFullBleed: true,
    badge: "Current",
    description:
      "Designing digital campaign visuals, brand creatives, and marketing assets full-time.",
  },
  {
    org: "Graphland",
    role: "UI/UX Designer",
    period: "Dec 2025 — Jun 2026",
    location: "Remote",
    logo: "/sites/pritom/logos/Graphland%20logo.png",
    description:
      "Turned complex product ideas into clean, consistent interfaces alongside the engineering team.",
  },
  {
    org: "Octobrain",
    role: "Robotics and Programming Instructor",
    period: "May 2025 — Sep 2025",
    location: "Dhaka, Bangladesh",
    logo: "/sites/pritom/logos/octrobrain%20logo.png",
    description:
      "Taught hands-on robotics and programming through practical STEM projects and problem-solving.",
  },
  {
    org: "PGXR Studio",
    role: "Founder & Creative Director",
    period: "Nov 2020 — Present",
    location: "Dhaka, Bangladesh",
    logo: "/sites/pritom/logos/PGXR%20logo.png",
    description:
      "Independent creative studio delivering graphic design, UI/UX, motion graphics, and event branding end-to-end.",
  },
  {
    org: "Store To You",
    role: "Creative Lead",
    period: "Nov 2020 — May 2022",
    location: "Remote",
    logo: "/sites/pritom/logos/StoretoYou%20logo.png",
    description:
      "Led creative direction and end-to-end e-commerce UI/UX flows to improve navigation and conversion.",
  },
];

const EDUCATION = [
  {
    institution: "BRAC University",
    degree: "B.Sc. in Computer Science",
    period: "2022 — 2026",
    detail: "Dhaka, Bangladesh",
    logo: "/sites/pritom/logos/BRACU%20logo.png",
  },
  {
    institution: "National Ideal College",
    degree: "Higher Secondary Certificate (HSC Science)",
    period: "2019 — 2021",
    detail: "GPA: 5.00 / 5.00 · Dhaka, Bangladesh",
    logo: "/sites/pritom/logos/NIC%20logo.png",
  },
  {
    institution: "Motijheel Government Boys' High School",
    degree: "Secondary School Certificate (SSC Science)",
    period: "2009 — 2019",
    detail: "GPA: 5.00 / 5.00 · Dhaka, Bangladesh",
    logo: "/sites/pritom/logos/MGBHS%20logo.png",
  },
] as const;

const VOLUNTEER_LEADERSHIP: TimelineEntry[] = [
  {
    org: "BRAC University Computer Club (BUCC)",
    role: "Director of Creative",
    period: "Dec 2024 — Feb 2026",
    logo: "/sites/pritom/logos/BUCC%20logo.png",
    description:
      "Directed branding, visual campaigns, and design teams for club workshops and flagship campus events.",
  },
  {
    org: "Sahitya Sandarsana",
    role: "Co-Founder",
    period: "May 2020 — Present",
    logo: "/sites/pritom/logos/Sahitya%20Sandarshan%20logo.png",
    description:
      "Co-founded a literary platform organizing workshops, publications, and cultural initiatives for student writers.",
  },
  {
    org: "Motijheel Govt. Boys' High School Cultural Club",
    role: "Organizing Secretary",
    period: "Jan 2018 — Jan 2020",
    logo: "/sites/pritom/logos/MGBHS%20Cultural%20Club%20logo.png",
    description:
      "Coordinated cultural events, competitions, and school-wide programs.",
  },
  {
    org: "Motijheel Govt. Boys' High School Science Club",
    role: "IT Secretary",
    period: "Nov 2017 — Dec 2018",
    logo: "/sites/pritom/logos/MGBHS%20Science%20Club%20logo.png",
    description:
      "Managed technical support and digital infrastructure for club events and student projects.",
  },
];

const RECOGNITIONS = [
  {
    title: "Lead Designer & Design Volunteer",
    org: "Cloud Native Days Bangladesh",
    year: "2026",
  },
  {
    title: "Top Finalist",
    org: "Gen Vote Festival Hackathon (Bangladesh 3D Voting Simulator)",
    year: "2025",
  },
  {
    title: "Lead Designer & Design Volunteer",
    org: "Kubernetes Community Days (KCD) Dhaka & Chattogram",
    year: "2024",
  },
  {
    title: "Galactic Local Volunteer",
    org: "NASA Space Apps Challenge Bangladesh",
    year: "2024",
  },
  {
    title: "Bronze Standard Award",
    org: "The Duke of Edinburgh's International Award",
    year: "2023",
  },
  {
    title: "Short Filmmaking Award & Certificate of Excellence",
    org: "Bangladesh Shilpakala Academy",
    year: "2020",
  },
] as const;

const SKILL_GROUPS = [
  {
    label: "UI/UX & Research",
    items:
      "Human-Computer Interaction (HCI), User Research, Wireframing, Figma Prototyping, Usability Testing, Accessibility, Motion Graphics, Event Branding",
  },
  {
    label: "Development & Stack",
    items:
      "C, Java, Python, JavaScript (ES6+), TypeScript, React, Next.js, Three.js, Node.js, Express, MongoDB, MySQL, Firebase, Flutter, HTML5, CSS3, Tailwind CSS, Git",
  },
] as const;

function LogoBadge({
  src,
  alt,
  fullBleed = false,
}: {
  src?: string;
  alt: string;
  fullBleed?: boolean;
}) {
  if (!src) {
    const initials = alt
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return (
      <div className="w-10 h-10 rounded-lg border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 text-xs font-medium text-[#111111]">
        {initials}
      </div>
    );
  }
  return (
    <div
      className={`w-10 h-10 rounded-lg border border-gray-200 bg-white flex items-center justify-center shrink-0 overflow-hidden ${
        fullBleed ? "p-0" : "p-1.5"
      }`}
    >
      <img
        src={src}
        alt={`${alt} logo`}
        loading="lazy"
        className={fullBleed ? "w-full h-full object-cover" : "w-full h-full object-contain"}
      />
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Section 1: Full-width Rounded Portrait Hero */}
      <section className="px-4 pt-6 pb-10 md:pb-16">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="relative w-full aspect-[2/1] rounded-lg overflow-hidden bg-gray-100">
              <img
                src={SOCIAL_LINKS.aboutHero}
                alt="Pritom Mondal"
                className="w-full h-full object-cover object-center"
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
                I&apos;m Pritom Mondal, a UI/UX designer, graphic designer, web
                developer, and Human-Computer Interaction (HCI) researcher based
                in Dhaka, Bangladesh, specializing in user-centered digital
                products, motion graphics, and interactive simulations.
              </p>
              <p>
                With a background in Computer Science from BRAC University, my
                work bridges design, technology, and human-centered research to
                create intuitive, accessible, and impactful digital experiences.
              </p>
              <p>
                I currently work full-time as a Graphic Designer at AdPlay
                Technology and run PGXR Studio, an independent creative practice
                exploring digital design, brand identity, and experimental
                interactive work.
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

      {/* Section 3: Work Experience */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Work Experience
          </p>
          <div className="divide-y divide-gray-100">
            {WORK_EXPERIENCE.map((exp, idx) => (
              <FadeUp key={exp.org} delayMs={idx * 40}>
                <div className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-3.5">
                    <LogoBadge
                      src={exp.logo}
                      alt={exp.org}
                      fullBleed={exp.logoFullBleed}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="as-md font-medium text-[#111111]">
                          {exp.org}
                        </p>
                        {exp.badge && (
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-[#111111]">
                            {exp.badge}
                          </span>
                        )}
                      </div>
                      <p className="as-sm text-gray-500 mt-0.5">{exp.role}</p>
                      <p className="as-xs text-gray-400 mt-0.5">
                        {exp.period}
                        {exp.location ? ` · ${exp.location}` : ""}
                      </p>
                      <p className="mt-2.5 as-sm text-gray-500 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Academic / Education */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Education
          </p>
          <div className="divide-y divide-gray-100">
            {EDUCATION.map((edu, idx) => (
              <FadeUp key={edu.institution} delayMs={idx * 40}>
                <div className="py-6 first:pt-0 last:pb-0 flex items-start gap-3.5">
                  <LogoBadge src={edu.logo} alt={edu.institution} />
                  <div className="min-w-0 flex-1">
                    <p className="as-md font-medium text-[#111111]">
                      {edu.institution}
                    </p>
                    <p className="as-sm text-gray-500 mt-0.5">{edu.degree}</p>
                    <p className="as-xs text-gray-400 mt-0.5">
                      {edu.period} · {edu.detail}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Leadership & Volunteer Experience */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Leadership &amp; Volunteer
          </p>
          <div className="divide-y divide-gray-100">
            {VOLUNTEER_LEADERSHIP.map((item, idx) => (
              <FadeUp key={item.org} delayMs={idx * 40}>
                <div className="py-6 first:pt-0 last:pb-0 flex items-start gap-3.5">
                  <LogoBadge src={item.logo} alt={item.org} />
                  <div className="min-w-0 flex-1">
                    <p className="as-md font-medium text-[#111111]">
                      {item.org}
                    </p>
                    <p className="as-sm text-gray-500 mt-0.5">{item.role}</p>
                    <p className="as-xs text-gray-400 mt-0.5">{item.period}</p>
                    <p className="mt-2.5 as-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Recognitions & Community Contributions */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Recognitions
          </p>
          <FadeUp>
            <div className="divide-y divide-gray-100">
              {RECOGNITIONS.map((award) => (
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

      {/* Section 7: AI Tools & Modern Creative Workflow */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <div className="md:sticky md:self-start md:top-20">
            <p className="as-lg text-black">AI Tools &amp; Workflow</p>
            <p className="as-xs text-gray-400 mt-1 max-w-[260px]">
              AI-assisted design, generative visuals, video, and agentic coding.
            </p>
          </div>
          <FadeUp>
            <ToolChipGrid items={AI_TOOLS} />
          </FadeUp>
        </div>
      </section>

      {/* Section 8: Skills & Tools */}
      <section className="px-4 py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Skills &amp; Tools
          </p>
          <FadeUp>
            <div className="space-y-7">
              <div>
                <p className="as-xs text-gray-400 mb-3">Visual &amp; 3D Tools</p>
                <ToolChipGrid items={VISUAL_TOOLS} />
              </div>

              {SKILL_GROUPS.map((grp) => (
                <div key={grp.label}>
                  <p className="as-xs text-gray-400 mb-1.5">{grp.label}</p>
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
