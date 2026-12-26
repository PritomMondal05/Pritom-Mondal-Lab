import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import {
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
  getProjectSlug,
} from "@/data/caseStudies";
import { FadeUp, SplitHeadline } from "@/components/portfolio/Motion";
import { CaseStudyGallery } from "@/components/portfolio/CaseStudyGallery";

interface WorkDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getCaseStudyBySlug(slug);
  if (!data) {
    return { title: "Project Not Found — Pritom Mondal" };
  }
  return {
    title: `${data.project.title} — Pritom Mondal`,
    description: data.project.intro.replace(/\n/g, " "),
  };
}

const LIVE_PROJECT_URLS: Partial<Record<string, string>> = {
  "project-uiux-fundbridge": "https://fundbridge470.vercel.app/",
  "project-uiux-alumnet": "https://alumnet-client.vercel.app/",
  "project-uiux-eventverse": "https://bracu-eventverse.vercel.app/",
  "project-uiux-connectcare": "https://github.com/PritomMondal05/ConnectCare",
};

export default async function WorkDetailPage({ params }: WorkDetailProps) {
  const { slug } = await params;
  const data = getCaseStudyBySlug(slug);

  if (!data) {
    notFound();
  }

  const { project, breakdown } = data;
  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PORTFOLIO_PROJECTS[
      (currentIdx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length
    ];
  const nextProject =
    PORTFOLIO_PROJECTS[(currentIdx + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <>
      {/* Exact Arturo Spatino Case Study Header (Right-aligned H1 + Metadata Strip) */}
      <section className="px-4 pt-10 md:pt-14 pb-10 md:pb-14">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-8">
          <div className="flex items-start">
            <Link
              href="/work"
              className="as-sm text-gray-400 hover:text-[#111111] transition-colors"
            >
              ← All work
            </Link>
          </div>
          <div>
            <SplitHeadline
              className="mb-8"
              segments={[{ text: project.title }]}
            />
            <div className="flex flex-wrap gap-x-8 gap-y-5">
              <div>
                <p className="as-xs text-gray-400 mb-1">Year</p>
                <p className="as-sm text-[#111111]">{project.year}</p>
              </div>
              <div>
                <p className="as-xs text-gray-400 mb-1">Role</p>
                <p className="as-sm text-[#111111]">{breakdown.role}</p>
              </div>
              <div>
                <p className="as-xs text-gray-400 mb-1">Type</p>
                <p className="as-sm text-[#111111]">{project.categoryLabel}</p>
              </div>
              <div>
                <p className="as-xs text-gray-400 mb-1">Tools</p>
                <p className="as-sm text-[#111111]">
                  {project.tools.join(", ")}
                </p>
              </div>
              {LIVE_PROJECT_URLS[project.id] && (
                <div>
                  <p className="as-xs text-gray-400 mb-1">Link</p>
                  <a
                    href={LIVE_PROJECT_URLS[project.id]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="as-sm text-[#111111] underline underline-offset-4 hover:text-gray-500 transition-colors"
                  >
                    Visit site ↗
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Rounded Hero Visual (aspect-[10/7]) */}
      <section className="px-4">
        <FadeUp>
          <div className="max-w-5xl mx-auto aspect-[10/7] rounded-lg relative bg-gray-100 overflow-hidden">
            <img
              src={project.cover}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </FadeUp>
      </section>

      {/* Right-Aligned Editorial Story Intro */}
      <section className="px-4 py-10 md:py-16">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2">
          <div />
          <FadeUp>
            <div className="space-y-4 as-md leading-relaxed text-gray-500">
              {project.intro.split("\n").map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <p>{breakdown.contextBody}</p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Sticky 2-Col Design Goals & Principles */}
      <section className="px-4 py-10 md:py-12 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-4">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Design Goals
          </p>
          <FadeUp>
            <div className="space-y-6">
              <p className="as-md leading-relaxed text-gray-500">
                {breakdown.anatomyBody}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {breakdown.fourPillars.map((pillar, idx) => (
                  <div
                    key={pillar}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <p className="as-xs text-gray-400">00{idx + 1}</p>
                    <p className="as-sm font-medium text-[#111111] mt-2">
                      {pillar}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Interactive Color Swatches + Full Real Project Visuals */}
      <CaseStudyGallery
        projectTitle={project.title}
        sections={project.sections}
        palette={breakdown.palette}
      />

      {/* Sticky 2-Col Outcomes */}
      <section className="px-4 py-10 md:py-14 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-2 gap-y-6">
          <p className="md:sticky md:self-start md:top-20 as-lg text-black">
            Outcomes
          </p>
          <FadeUp>
            <div className="divide-y divide-gray-100">
              {breakdown.outcomes.map((out) => (
                <div key={out.label} className="py-5 first:pt-0 last:pb-0">
                  <p className="as-xl font-medium text-[#111111]">
                    {out.metric}
                  </p>
                  <p className="as-sm font-medium text-[#111111] mt-1">
                    {out.label}
                  </p>
                  <p className="as-xs text-gray-500 mt-1 leading-relaxed">
                    {out.detail}
                  </p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Minimal Previous / Next Project Navigation */}
      <section className="px-4 py-12 md:py-16 border-t border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            href={`/work/${getProjectSlug(prevProject.id)}`}
            className="group block border border-gray-200 hover:border-[#111111] rounded-lg p-5 transition-colors"
          >
            <p className="as-xs text-gray-400">← Previous project</p>
            <p className="as-md font-medium text-[#111111] mt-1">
              {prevProject.title}
            </p>
          </Link>
          <Link
            href={`/work/${getProjectSlug(nextProject.id)}`}
            className="group block border border-gray-200 hover:border-[#111111] rounded-lg p-5 sm:text-right transition-colors"
          >
            <p className="as-xs text-gray-400">Next project →</p>
            <p className="as-md font-medium text-[#111111] mt-1">
              {nextProject.title}
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
