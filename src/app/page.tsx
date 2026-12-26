import React from "react";
import Link from "next/link";
import { Compass, Layers, LayoutGrid, Sparkles } from "lucide-react";
import { PORTFOLIO_PROJECTS, SOCIAL_LINKS } from "@/data/portfolio";
import { getProjectSlug } from "@/data/caseStudies";
import { FadeUp, SplitHeadline } from "@/components/portfolio/Motion";
import { ExplorationsTile } from "@/components/portfolio/ExplorationsTile";

const SERVICES = [
  {
    number: "001",
    icon: Compass,
    title: "UI/UX Design",
    subtitle: "Understand before designing.",
    description:
      "I turn user needs and HCI research into clear flows that reduce friction, so your product feels effortless.",
  },
  {
    number: "002",
    icon: LayoutGrid,
    title: "Web & 3D Dev",
    subtitle: "Built to ship cleanly.",
    description:
      "Responsive React, Next.js, and Three.js interfaces engineered with precision, performance, and motion.",
  },
  {
    number: "003",
    icon: Layers,
    title: "Design Systems",
    subtitle: "Consistency that scales.",
    description:
      "Modular Figma component libraries and design tokens that help teams move faster without visual drift.",
  },
  {
    number: "004",
    icon: Sparkles,
    title: "Event & Brand",
    subtitle: "Identities with presence.",
    description:
      "Key visuals, conference stages, and social campaigns built for national tech communities and growing brands.",
  },
] as const;

const COLLABORATORS = [
  "Graphland",
  "PGXR Studio",
  "BRAC University Computer Club",
  "CNCF Bangladesh",
  "NASA Space Apps BD",
  "Octobrain",
  "BASIS BRACU",
] as const;

export default function HomePage() {
  const featured =
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-uiux-fundbridge") ??
    PORTFOLIO_PROJECTS[0];
  const workCard1 =
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-uiux-alumnet") ??
    PORTFOLIO_PROJECTS[1];
  const workCard2 =
    PORTFOLIO_PROJECTS.find((p) => p.id === "project-event-cndb2026") ??
    PORTFOLIO_PROJECTS[2];

  const explorationItems = [
    {
      src: "/sites/pritom/works/UI%20Design/Graphland/LANDING.webp",
      alt: "Graphland Agency Landing UI",
      caption: "Graphland — Digital Agency UI",
    },
    {
      src: "/sites/pritom/works/Event%20Branding/NASA%20Space%20Apps%20Challenge%20Bangladesh%202024%20Branding/Backdrop%20Images/Backdrop%20Design-1.webp",
      alt: "NASA Space Apps Challenge Bangladesh 2024 Backdrop",
      caption: "NASA Space Apps 2024 — Stage Backdrop",
    },
    {
      src: "/sites/pritom/works/UI%20Design/Banik%20Landing%20Page/Banik%20Landing%20Page.webp",
      alt: "Banik E-Commerce Landing Page",
      caption: "Banik — Retail Landing Page",
    },
    {
      src: "/sites/pritom/works/UI%20Design/ConnectCare%20Landing%20Page/connect%20care%20ui.webp",
      alt: "ConnectCare Healthcare UI",
      caption: "ConnectCare — Telehealth UI",
    },
  ];

  return (
    <>
      {/* ================================================================
          SECTION 1: HERO SPLIT (Exact arturospatino.com 2-col hero)
          ================================================================ */}
      <section className="px-4 pt-4 pb-2">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6 items-stretch">
          {/* Left: Bottom-aligned Two-Tone Character-Animated H1 + Intro */}
          <div className="flex flex-col justify-end py-4 md:py-14 gap-6 md:gap-10 md:h-full">
            <SplitHeadline
              className="md:max-w-[520px]"
              segments={[
                { text: "Designer " },
                { text: "crafting digital experiences from ", muted: true },
                { text: "UI/UX " },
                { text: "to ", muted: true },
                { text: "brand systems" },
                { text: ".", muted: true },
              ]}
            />

            <FadeUp delayMs={180}>
              <p className="as-md md:max-w-[500px] leading-relaxed text-gray-400">
                UI/UX Designer, Web Developer, and HCI Researcher based in
                Dhaka, Bangladesh — Founder of PGXR Studio, helping startups and
                communities build clear, human-centered digital products.
              </p>
            </FadeUp>
          </div>

          {/* Right: Clean Rounded Portrait Visual */}
          <FadeUp delayMs={120} className="h-full">
            <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-full md:min-h-[520px] rounded-lg overflow-hidden bg-gray-100">
              <img
                src={SOCIAL_LINKS.portrait}
                alt="Pritom Mondal — UI/UX & Product Designer"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: FEATURED CASE STUDY BANNER (Exact Lume banner layout)
          ================================================================ */}
      <section className="px-4 pt-2 pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <Link
              href={`/work/${getProjectSlug(featured.id)}`}
              className="block group"
            >
              <div className="relative w-full aspect-[16/10] md:aspect-[16/9] rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={featured.cover}
                  alt={featured.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="hidden md:flex absolute inset-x-0 bottom-0 items-end justify-between gap-4 p-6 bg-gradient-to-t from-black/65 via-black/20 to-transparent text-white [text-shadow:0_1px_12px_rgba(0,0,0,.55)]">
                  <div>
                    <p className="as-md font-medium">{featured.title}</p>
                    <p className="as-sm text-white/80 mt-0.5">
                      Featured case study · Fintech Web Portal
                    </p>
                  </div>
                  <span className="as-sm text-white/85 transition-colors group-hover:text-white">
                    View case study →
                  </span>
                </div>
              </div>
              <div className="md:hidden mt-3">
                <p className="as-sm font-medium text-[#111111]">
                  {featured.title}
                </p>
                <p className="as-xs text-gray-400 mt-0.5">
                  Featured case study · Fintech Web Portal
                </p>
              </div>
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: INFO (Exact sticky-label 2-column Swiss editorial row)
          ================================================================ */}
      <section className="px-4 py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-4">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Info
          </p>
          <FadeUp>
            <div>
              <p className="as-md leading-relaxed text-gray-500">
                I&apos;m Pritom Mondal, a UI/UX designer, web developer, and
                Human-Computer Interaction researcher based in Dhaka,
                Bangladesh. With a B.Sc. in Computer Science &amp; Engineering
                from BRAC University, I&apos;ve delivered 20+ products and
                campaigns across PGXR Studio, Graphland, BUCC, CNCF Bangladesh,
                and NASA Space Apps.
              </p>
              <Link
                href="/about"
                className="inline-block mt-4 as-md underline underline-offset-4 text-gray-400 hover:text-[#111111] transition-colors"
              >
                Discover more
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: SERVICES (Exact 001–004 bordered 4-card grid)
          ================================================================ */}
      <section className="px-4 py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <p className="as-lg text-black mb-6 md:mb-8">Services</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <FadeUp key={service.number} delayMs={idx * 70}>
                  <div className="h-full flex flex-col justify-between gap-20 border border-gray-200 rounded-lg p-6 hover:border-gray-400 transition-colors">
                    <div className="flex items-center justify-between">
                      <p className="as-xs text-gray-400">{service.number}</p>
                      <Icon
                        className="w-4 h-4 text-gray-400"
                        strokeWidth={1.6}
                      />
                    </div>
                    <div className="flex flex-col">
                      <p className="as-xl font-medium text-[#111111]">
                        {service.title}
                      </p>
                      <p className="as-sm font-medium text-[#111111] mt-2 mb-3">
                        {service.subtitle}
                      </p>
                      <p className="as-xs text-gray-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: WORK (Exact 2-col header + 3-col showcase + 2×2 tile)
          ================================================================ */}
      <section className="px-4 py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-4 mb-6 md:mb-8">
              <p className="md:sticky md:self-start md:top-20 as-lg text-black">
                Work
              </p>
              <div>
                <p className="as-sm leading-relaxed text-gray-500">
                  A selection of 20 projects across product interfaces, web
                  portals, event branding, and social campaigns — built for
                  teams and communities that care about craft.
                </p>
                <Link
                  href="/work"
                  className="inline-block mt-4 as-sm underline underline-offset-4 text-gray-400 hover:text-[#111111] transition-colors"
                >
                  View all 20 projects
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {/* Column 1: Alumnet */}
              <Link
                href={`/work/${getProjectSlug(workCard1.id)}`}
                className="block group"
              >
                <div className="aspect-[3/4] bg-gray-50 overflow-hidden rounded-lg relative mb-3">
                  <img
                    src={workCard1.cover}
                    alt={workCard1.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="as-sm font-medium text-[#111111]">
                  {workCard1.title}
                </p>
                <p className="as-xs text-gray-400 mt-0.5">
                  {workCard1.categoryLabel} · {workCard1.year}
                </p>
              </Link>

              {/* Column 2: Cloud Native Days 2026 */}
              <Link
                href={`/work/${getProjectSlug(workCard2.id)}`}
                className="block group"
              >
                <div className="aspect-[3/4] bg-gray-100 overflow-hidden rounded-lg relative mb-3">
                  <img
                    src={workCard2.cover}
                    alt={workCard2.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="as-sm font-medium text-[#111111]">
                  {workCard2.title}
                </p>
                <p className="as-xs text-gray-400 mt-0.5">
                  {workCard2.categoryLabel} · {workCard2.year}
                </p>
              </Link>

              {/* Column 3: Arturo Signature 2×2 Explorations Lightbox Tile */}
              <ExplorationsTile items={explorationItems} />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: COLLABORATIONS & COMMUNITIES STRIP
          ================================================================ */}
      <section className="px-4 py-12 md:py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
              {COLLABORATORS.map((brand) => (
                <span
                  key={brand}
                  className="as-sm font-medium tracking-[-0.02em] text-gray-400 hover:text-[#111111] transition-colors"
                >
                  {brand}
                </span>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
