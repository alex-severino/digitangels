/** Project header looks drawn from each project's identity. */
export type ProjectHeroLook =
  | "gicleeClub"
  | "gicleeBranding"
  | "nuData" | "velvetHorizon" | "awu" | "crowdyhouse" | "hypernode";

export type ProjectHeroTheme = {
  look: ProjectHeroLook;
  headline: { lead: string; accent: string };
  sectionLink?: { href: `#${string}`; label: string };
  /** Shown in the header beside the summary, e.g. confidentiality. */
  note?: string;
  /** Break the title after its first colon, giving a client line and a product line. */
  splitTitle?: boolean;
  /** Show the whole description beside the headline instead of splitting it after the first sentence. */
  wholeSummary?: boolean;
};

export const gicleeVivianTheme = {
  look: "gicleeClub",
  headline: { lead: "Ask first.", accent: "Then print." },
  sectionLink: { href: "#vivian-ai", label: "Start with Vivian" },
  splitTitle: true,
} satisfies ProjectHeroTheme;

export const projectHeroes: Partial<Record<string, ProjectHeroTheme>> = {
  "giclee-club": {
    look: "gicleeBranding",
    headline: { lead: "Made to", accent: "print" },
    wholeSummary: true,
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
