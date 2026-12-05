import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { projectHref, siteOrigin } from "@/data/work-index";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/advertising", "/art", "/privacy", "/terms"];
  const caseStudies = projects
    .filter(({ noindex }) => !noindex)
    .map(({ slug }) => projectHref(slug));

  return [...pages, ...caseStudies].map((path) => ({ url: new URL(path, siteOrigin).href }));
}
