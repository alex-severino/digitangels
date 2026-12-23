import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { ProjectBlocks, ProjectGallery } from "@/components/project-media";
import { Split } from "@/components/chrome/split";
import { BrandedProjectHero } from "@/components/project-hero";
import { projectHeroes } from "@/data/project-heroes";
import { projectHref, selectedWorkCards } from "@/data/work-index";
import { ProjectTitle } from "@/components/project-title";

function nextProject(slug: string) {
  const index = selectedWorkCards.findIndex((card) => card.slug === slug);
  return selectedWorkCards[(index + 1) % selectedWorkCards.length];
}

function ProjectHero({ project }: { project: Project }) {
  const [lead, ...rest] = project.title.split(":");

  return (
    <section className="dt-hero relative bg-black px-4 pb-14 pt-[120px] text-white md:px-8 md:pb-20 md:pt-[150px]">
      <h1
        className={`overflow-visible text-[clamp(3.4rem,12vw,13rem)] font-semibold uppercase tracking-[-0.065em] ${
          rest.length ? "dt-hero-stack leading-none" : "leading-[0.82]"
        }`}
      >
        <Split text={lead.trim()} />
        {rest.length ? (
          <span className="dt-italic dt-chrome-text mt-[0.02em] block overflow-visible px-[0.12em] pb-[0.22em] pt-[0.04em] leading-[0.92] normal-case tracking-[-0.04em]">
            {rest.join(":").trim()}
          </span>
        ) : null}
      </h1>

      <div className="mt-14 grid gap-10 border-t border-white/15 pt-8 md:mt-20 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
        <ul className="space-y-1 font-mono text-[11px] uppercase leading-[1.6] tracking-[0.18em] text-white/55">
          {project.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        <div>
          <p className="text-[clamp(1.15rem,1.9vw,1.6rem)] font-normal leading-[1.4] text-white/85">
            {project.description}
          </p>
          {project.link ? (
            <a
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="Visit"
              className="dt-chrome-pill mt-8 inline-flex items-center gap-3 px-8 py-4 font-mono text-[12px] font-semibold uppercase tracking-[0.2em] text-black"
            >
              {project.link.label} <span aria-hidden>↗</span>
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function NextProject({ slug }: { slug: string }) {
  const next = nextProject(slug);
  if (!next || next.slug === slug) return null;

  return (
    <Link
      href={projectHref(next.slug)}
      data-cursor="Next"
      className="group relative block overflow-visible bg-black px-4 py-20 text-white md:px-8 md:py-32"
    >
      <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50 md:text-[11px]">
        Next project →
      </p>
      <p className="dt-next-title overflow-visible text-[clamp(3rem,11vw,12rem)] font-semibold uppercase leading-none tracking-[-0.035em]">
        <span className="dt-swap">
          <span className="block"><ProjectTitle title={next.title} split={next.titleBreak} /></span>
          <span
            className="dt-italic dt-chrome-text inline-block px-[0.18em] py-[0.2em] leading-[1.2] normal-case"
            aria-hidden
          >
            <ProjectTitle title={next.title} split={next.titleBreak} />
          </span>
        </span>
      </p>
    </Link>
  );
}

export function StandardProjectContent({ project }: { project: Project }) {
  const hasBlocks = Boolean(project.blocks && project.blocks.length > 0);
  const introRow = project.rows[0];
  const restRows = project.rows.slice(1);
  const edgeBars = project.slug === "art-workers-united";

  const theme = projectHeroes[project.slug];

  return (
    <>
      {theme ? <BrandedProjectHero project={project} theme={theme} /> : <ProjectHero project={project} />}
      {edgeBars ? <div className="h-[50px] w-full bg-white" aria-hidden /> : null}
      {introRow ? (
        <>
          <ProjectGallery rows={[introRow]} isLastSection={false} />
          {hasBlocks ? (
            <ProjectBlocks
              blocks={project.blocks!}
              flush={
                project.slug === "art-workers-united" ||
                project.slug === "designwise"
              }
            />
          ) : (
            <ProjectGallery rows={restRows} />
          )}
        </>
      ) : null}
      {edgeBars ? <div className="h-[50px] w-full bg-white" aria-hidden /> : null}
    </>
  );
}

export function ProjectPageView({
  project,
  children,
}: {
  project: Project;
  children?: ReactNode;
}) {
  return (
    <main id="top" className="min-h-screen bg-[#e9e9e6] text-black">
      {children ?? <StandardProjectContent project={project} />}
      <NextProject slug={project.slug} />
    </main>
  );
}
