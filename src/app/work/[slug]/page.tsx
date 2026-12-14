import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/portfolio";
import { CaseStudyPageView } from "@/components/CaseStudyPageView";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return { title: "Case Study — Ayo Ola" };

  return {
    title: `${project.title} — Case Study · Ayo Ola`,
    description: project.impactHeadline,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return <CaseStudyPageView project={project} />;
}
