"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { PortfolioProject } from "@/data/portfolio";
import { getProjectSlug } from "@/data/caseStudies";
import { Preloader } from "./Preloader";
import { FloatingHeader } from "./FloatingHeader";
import { HeroSection } from "./HeroSection";
import { ProcessStepsSection } from "./ProcessStepsSection";
import { AboutContrastSection } from "./AboutContrastSection";
import { WorkShowcaseSection } from "./WorkShowcaseSection";
import { StatsAndHonorsSection } from "./StatsAndHonorsSection";
import { FaqSection } from "./FaqSection";
import { FooterContactSection } from "./FooterContactSection";

export function PritomPortfolioPage() {
  const router = useRouter();

  const handleOpenProject = (project: PortfolioProject) => {
    router.push(`/works/${getProjectSlug(project.id)}`);
  };

  return (
    <div className="relative min-h-screen w-full">
      <Preloader />
      <FloatingHeader />

      <main>
        <HeroSection onSelectProject={handleOpenProject} />
        <ProcessStepsSection onSelectProject={handleOpenProject} />
        <AboutContrastSection />
        <WorkShowcaseSection />
        <StatsAndHonorsSection />
        <FaqSection />
      </main>

      <FooterContactSection />
    </div>
  );
}
