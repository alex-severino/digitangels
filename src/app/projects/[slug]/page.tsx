import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DvorCaseStudy } from "@/components/dvor-case-study";
import { GicleeAppCaseStudy } from "@/components/giclee-app-case-study";
import { GicleeBrandingCaseStudy } from "@/components/giclee-branding-case-study";
import { GicleeVivianCaseStudy } from "@/components/giclee-vivian-case-study";
import { LovelaceBriefCaseStudy } from "@/components/lovelace-brief-case-study";
import { ProjectPageView } from "@/components/project-page";
import { StudioBetonikaCaseStudy } from "@/components/studio-betonika-case-study";
import { getProject, projects } from "@/data/projects";
import { projectHref, siteOrigin } from "@/data/work-index";

const SLUG_ALIASES: Record<string, string> = {
  "alex-de-alma": "velvet-horizon",
  "giclee-club-ecommerce": "giclee-club",
  "giclee-club-branding": "giclee-club",
};

const CASE_STUDIES: Partial<Record<string, ReactNode>> = {
  dvor: <DvorCaseStudy />,
  "lovelace-brief": <LovelaceBriefCaseStudy />,
  "giclee-club-app": <GicleeAppCaseStudy />,
  "giclee-club-vivian": <GicleeVivianCaseStudy />,
  "giclee-club": <GicleeBrandingCaseStudy />,
  "studio-betonika": <StudioBetonikaCaseStudy />,
};

export function generateStaticParams() {
  return [
    ...projects.map((project) => ({ slug: project.slug })),
    ...Object.keys(SLUG_ALIASES).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const canonical = SLUG_ALIASES[slug];
  if (canonical) return {};
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  const url = new URL(projectHref(slug), siteOrigin).href;
  if (slug === "lovelace-brief") {
    const description = project.description;
    const image = {
      url: new URL("/projects/lovelace-brief/social.png", siteOrigin).href,
      width: 1200,
      height: 630,
      alt: "Lovelace Brief. Read what matters. Pink and black editorial artwork with the app icon and two app screens.",
    };
    return {
      title: project.title,
      description,
      alternates: { canonical: url },
      openGraph: { type: "article", siteName: "Digitangels", title: project.title, description, url, images: [image] },
      twitter: { card: "summary_large_image", title: project.title, description, images: [image] },
    };
  }
  if (slug === "giclee-club-vivian") {
    const description = "How Digitangels built three AI products for Giclée Club: Vivian AI with cited answers, the Preflight engine benchmarked against a studio specialist, and an MCP server for other assistants.";
    const image = {
      url: new URL("/projects/giclee-club-vivian/social.png", siteOrigin).href,
      width: 1200,
      height: 630,
      alt: "Giclée Club: Vivian AI. Ask first. Then print. The Preflight pixel scan runs across the background.",
    };
    return {
      title: project.title,
      description,
      alternates: { canonical: url },
      openGraph: { type: "article", siteName: "Digitangels", title: project.title, description, url, images: [image] },
      twitter: { card: "summary_large_image", title: project.title, description, images: [image] },
    };
  }
  return {
    title: project.title,
    description: project.description.slice(0, 160),
    alternates: { canonical: url },
    ...(project.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function WorkProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "digitangels") permanentRedirect("/digitangels");
  const canonical = SLUG_ALIASES[slug];
  if (canonical) permanentRedirect(`/projects/${canonical}`);
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <ProjectPageView project={project}>
      {CASE_STUDIES[project.slug]}
    </ProjectPageView>
  );
}
