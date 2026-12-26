"use client";

import React, { useState } from "react";
import { PortfolioProject } from "@/data/portfolio";
import { Preloader } from "./Preloader";
import { FloatingHeader } from "./FloatingHeader";
import { HeroSection } from "./HeroSection";
import { ProcessStepsSection } from "./ProcessStepsSection";
import { AboutContrastSection } from "./AboutContrastSection";
import { WorkShowcaseSection } from "./WorkShowcaseSection";
import { StatsAndHonorsSection } from "./StatsAndHonorsSection";
import { FaqSection } from "./FaqSection";
import { FooterContactSection } from "./FooterContactSection";
import { ProjectModal } from "./ProjectModal";

export function PritomPortfolioPage() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  return (
    <div className="relative min-h-screen w-full">
      <Preloader />
      <FloatingHeader />

      <main>
        <HeroSection onSelectProject={setSelectedProject} />
        <ProcessStepsSection onSelectProject={setSelectedProject} />
        <AboutContrastSection />
        <WorkShowcaseSection onSelectProject={setSelectedProject} />
        <StatsAndHonorsSection />
        <FaqSection />
      </main>

      <FooterContactSection />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
