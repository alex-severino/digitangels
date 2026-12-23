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
  title: "Giclée Club: Vivian AI, Preflight Engine and MCP",
  description:
    "Three connected AI products for a fine art print studio. Vivian answers questions about paper, print size and file preparation from the studio’s published guidance. The Preflight engine checks artwork in the browser and was benchmarked against a studio specialist. An MCP server brings the same tools to other assistants.",
  roles: ["Product strategy and design", "AI architecture", "Retrieval and evaluation", "Benchmark design"],
  categories: ["AI PRODUCT", "PRINT PREFLIGHT", "MCP"],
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
