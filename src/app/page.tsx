import React from "react";
import Link from "next/link";
import { Compass, Layers, LayoutGrid, Sparkles } from "lucide-react";
import { PORTFOLIO_PROJECTS, SOCIAL_LINKS } from "@/data/portfolio";
import { getProjectSlug } from "@/data/caseStudies";
import { FadeUp, SplitHeadline } from "@/components/portfolio/Motion";
import { HomeWorkSection } from "@/components/portfolio/HomeWorkSection";
import {
  FeaturedShowcaseBanner,
  FeaturedSlide,
} from "@/components/portfolio/FeaturedShowcaseBanner";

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

export default function HomePage() {
  const featuredIds = [
    "project-uiux-fundbridge",
    "project-uiux-alumnet",
    "project-uiux-graphland",
    "project-event-cndb2026",
    "project-event-nasa2024",
    "project-uiux-banik",
    "project-uiux-connectcare",
    "project-uiux-eventverse",
  ];

  const featuredSlides: FeaturedSlide[] = featuredIds
    .map((id) => PORTFOLIO_PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({
      id: p.id,
      slug: getProjectSlug(p.id),
      title: p.title,
      subtitle: `Featured case study · ${p.categoryLabel} · ${p.year}`,
      cover: p.cover,
    }));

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
                { text: "Visual & product designer " },
                { text: "building clear ", muted: true },
                { text: "brands " },
                { text: "and ", muted: true },
                { text: "web experiences" },
                { text: ".", muted: true },
              ]}
            />

            <FadeUp delayMs={180}>
              <p className="as-md md:max-w-[500px] leading-relaxed text-gray-400">
                UI/UX Designer, Web Developer, and HCI Researcher based in
                Dhaka, Bangladesh. Founder of PGXR Studio, helping startups and
                communities build clear, human-centered digital products.
              </p>
            </FadeUp>
          </div>

          {/* Right: Clean Rounded Portrait Visual */}
          <FadeUp delayMs={120} className="h-full">
            <div className="relative w-full aspect-square md:aspect-auto md:h-full md:min-h-[500px] rounded-lg overflow-hidden bg-[#f5f6f8]">
              <img
                src={SOCIAL_LINKS.heroImage}
                alt="Pritom Mondal — UI/UX & Product Designer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: DYNAMIC FEATURED CASE STUDY SHOWCASE BANNER
          ================================================================ */}
      <section className="px-4 pt-2 pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto">
          <FadeUp>
            <FeaturedShowcaseBanner slides={featuredSlides} />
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
                I&apos;m Pritom Mondal, a UI/UX designer, graphic designer, web
                developer, and Human-Computer Interaction researcher based in
                Dhaka, Bangladesh. Currently a full-time Graphic Designer at
                AdPlay Technology and Computer Science student at BRAC
                University, I also run PGXR Studio and have designed for
                Graphland, Octobrain, Store To You, BUCC, Cloud Native Days
                Bangladesh, and NASA Space Apps.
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
          SECTION 5: WORK (Interactive Category Tabs + 3-Col Showcase)
          ================================================================ */}
      <HomeWorkSection />
    </>
  );
}
