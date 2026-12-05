import type { Project } from "@/data/projects";

/*
 * Vivian, the art and printing guide in the Giclée Club app (repository
 * gicleeclub-app). Every figure here comes from that repository's
 * docs/vivian-rag.md and recorded runs in docs/vivian-eval/.
 */

export type VivianStep =
  | { kind: "model"; call: number; latencyMs: number; requested: string[] }
  | { kind: "tool"; tool: string; args: Record<string, string | number>; status: string }
  | {
      kind: "retrieval";
      collection: string;
      query: string;
      latencyMs: number;
      matches: { ref: string; title: string; similarity: number; cited: boolean }[];
      more: number;
    }
  | { kind: "calculation"; ref: string; sentence: string }
  | { kind: "invalid"; rule: string }
  | { kind: "repair" };

export type VivianTrace = {
  id: string;
  label: string;
  question: string;
  paragraphs: { text: string; citations: { title: string; excerpt: string }[] }[];
  withoutTools: { answer: string; passed: boolean };
  steps: VivianStep[];
  end: {
    reason: string;
    modelCalls: number;
    toolCalls: number;
    repairs: number;
    latencyMs: number;
    inputTokens: number;
    outputTokens: number;
    costUsd: number;
  };
};

export const gicleeVivian: Project = {
  slug: "giclee-club-vivian",
  folder: "giclee-club-vivian",
  title: "Giclée Club: Vivian AI",
  description:
    "Ask Vivian which paper suits your work, how large you can print it and how to prepare the file. She draws on the studio’s published guidance and calculates from the dimensions you give her. Preflight checks the artwork in your browser and gives you a report to review with a printmaker.",
  roles: ["Product strategy and design", "AI architecture", "Retrieval and evaluation"],
  categories: ["AI PRODUCT", "FINE ART PRINTING"],
  rows: [],
};

export const guardrails = [
  { value: "4", label: "tool calls per turn" },
  { value: "4", label: "model calls per turn, the last without tools" },
  { value: "15 s", label: "deadline for the whole turn" },
  { value: "1", label: "repair round for an answer that fails validation" },
] as const;

/** Golden set: 22 cases, run with tools and without, before and after the fixes. */
export const evaluationArms = [
  { label: "First build", tools: true, passed: 12 },
  { label: "First build", tools: false, passed: 9 },
  { label: "Revised build", tools: true, passed: 22 },
  { label: "Revised build", tools: false, passed: 9 },
] as const;

export const evaluationCases = 22;
