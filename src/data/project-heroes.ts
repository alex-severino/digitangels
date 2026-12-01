/** Project header looks drawn from each project's identity. */
export type ProjectHeroLook =
  | "gicleeClub"
  | "gicleeVivian"
  | "gicleeBranding"
  | "nuData" | "velvetHorizon" | "awu" | "crowdyhouse" | "hypernode";

export type ProjectHeroTheme = {
  look: ProjectHeroLook;
  headline: { lead: string; accent: string };
  sectionLink?: { href: `#${string}`; label: string };
  /** Shown in the header beside the summary, e.g. confidentiality. */
  note?: string;
};

export const gicleeHeroTheme = {
  look: "gicleeClub",
  headline: { lead: "From file", accent: "to fine art" },
  sectionLink: { href: "#preflight", label: "Meet the preflight agent" },
} satisfies ProjectHeroTheme;

export const gicleeVivianTheme = {
  look: "gicleeVivian",
  headline: { lead: "Show your", accent: "sources" },
  sectionLink: { href: "#replay", label: "Watch Vivian answer" },
} satisfies ProjectHeroTheme;

export const projectHeroes: Partial<Record<string, ProjectHeroTheme>> = {
  "giclee-club-branding": {
    look: "gicleeBranding",
    headline: { lead: "Made to", accent: "print" },
  },
  "nu-data": {
    look: "nuData",
    headline: { lead: "Ask the", accent: "data" },
    note: "NU Data is under NDA. What you see here is all we can show.",
  },
  "velvet-horizon": {
    look: "velvetHorizon",
    headline: { lead: "Clear and", accent: "blurred" },
  },
  "art-workers-united": {
    look: "awu",
    headline: { lead: "Unite the", accent: "arts" },
  },
  "crowdy-house": {
    look: "crowdyhouse",
    headline: { lead: "Made by", accent: "makers" },
  },
  hypernode: {
    look: "hypernode",
    headline: { lead: "Robust", accent: "Intuitive" },
  },
};
