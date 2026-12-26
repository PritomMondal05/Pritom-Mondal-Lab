import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import {
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
  getProjectSlug,
} from "@/data/caseStudies";
import { CaseStudyPageView } from "@/components/sites/pritom/CaseStudyPageView";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = getCaseStudyBySlug(slug);
  if (!result) {
    return { title: "Work Not Found — Pritom Mondal" };
  }
  return {
    title: `${result.project.title} | Case Study — Pritom Mondal`,
    description: result.project.intro.replace(/\n/g, " "),
  };
}

export default async function WorkCaseStudyPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const result = getCaseStudyBySlug(slug);

  if (!result) {
    notFound();
  }

  const currentIdx = PORTFOLIO_PROJECTS.findIndex(
    (p) => p.id === result.project.id
  );
  const prevProject =
    PORTFOLIO_PROJECTS[
      (currentIdx - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length
    ];
  const nextProject =
    PORTFOLIO_PROJECTS[(currentIdx + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <CaseStudyPageView
      project={result.project}
      breakdown={result.breakdown}
      prevItem={{ slug: getProjectSlug(prevProject.id), project: prevProject }}
      nextItem={{ slug: getProjectSlug(nextProject.id), project: nextProject }}
    />
  );
}
