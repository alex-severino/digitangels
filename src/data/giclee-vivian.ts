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
    "Vivian is the art and fine art printing guide in the Giclée Club app, built to answer from evidence rather than memory. We designed and engineered her as a bounded agent that chooses her own tools, cites the sentences she used and says so when the published information runs out.",
  roles: ["Product design", "Agentic AI engineering", "Retrieval and evaluation", "iOS app"],
  categories: ["AGENTIC AI", "RAG", "iOS APP"],
  rows: [],
};

/** Sentences Vivian cited in recorded answers, with the handle and sentence number she cited. */
export const citedSentences = [
  { ref: "P1·3", text: "Our standard target is 300 PPI, allowing for dimensions rounded to the nearest whole pixel." },
  { ref: "P1·0", text: "Refers to the movement in American painting, centered mainly in New York, that flourished in the 1940s and 1950s." },
  { ref: "P6·1", text: "German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface." },
  { ref: "P1·1", text: "Effective PPI means pixels per inch at the size you actually want to print." },
  { ref: "P2·0", text: "We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition." },
  { ref: "P9·0", text: "4,961 × 7,016 pixels at 300 PPI give a maximum print size of 420 × 594 mm." },
  { ref: "P1·1", text: "This paper is made from 90% bamboo fibres making it an environmental friendly paper." },
  { ref: "P1·2", text: "We calculate it from the pixels and your print dimensions, rather than trusting the resolution label saved in the file." },
  { ref: "P4·7", text: "We ask for a flattened, uncompressed TIFF in the intended size, with an embedded colour profile." },
  { ref: "P11·1", text: "The Hahnemühle Photo Rag paper has a delicately textured matt surface." },
] as const;

export const knowledge = [
  {
    name: "Studio",
    tool: "search_studio_knowledge",
    size: "93 passages",
    source: "17 published pages of gicleeclub.com, ingested as the site’s own wording",
    retrieval: "Hybrid: semantic and BM25, fused, top 8",
  },
  {
    name: "Academy",
    tool: "search_academy",
    size: "89 entries",
    source: "84 Getty Art & Architecture Thesaurus scope notes and 5 notes based on The Met",
    retrieval: "Semantic, top 5",
  },
  {
    name: "Gallery",
    tool: "search_gallery",
    size: "Static set",
    source: "Public-domain works from the Art Institute of Chicago and The Met",
    retrieval: "Lexical search of title, artist, date and style",
  },
  {
    name: "Calculator",
    tool: "calculate_print_size",
    size: "Deterministic",
    source: "The same print geometry as the studio’s AI Preflight",
    retrieval: "Runs only with dimensions the person gave",
  },
] as const;

export const hybridSteps = [
  "Remove the brand name from the semantic query. Every studio passage is about Giclée Club, so the name pulled generic pages above specific ones.",
  "Take semantic candidates above a 0.30 similarity cutoff.",
  "Admit the three strongest BM25 matches even below the cutoff, so an exact word like “checkout” still finds its passage.",
  "Fuse both rankings with reciprocal rank fusion and return the top eight.",
] as const;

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
  { label: "Shipped", tools: true, passed: 22 },
  { label: "Shipped", tools: false, passed: 9 },
] as const;

export const evaluationCases = 22;

export const capabilities = [
  { name: "Studio knowledge", tools: [19, 19], bare: [6, 19] },
  { name: "Insufficient evidence", tools: [3, 3], bare: [2, 3] },
  { name: "Academy", tools: [2, 2], bare: [1, 2] },
  { name: "Calculation", tools: [2, 2], bare: [1, 2] },
  { name: "Several tools", tools: [2, 2], bare: [0, 2] },
  { name: "Follow-up question", tools: [1, 1], bare: [0, 1] },
  { name: "Invented product", tools: [1, 1], bare: [0, 1] },
] as const;

export const evaluationFigures = [
  { value: "21/21", label: "cited answers whose every quoted sentence was retrieved in that turn" },
  { value: "0.899", label: "mean reciprocal rank of the first acceptable passage, up from 0.746" },
  { value: "3.2 s", label: "median answer time with tools" },
  { value: "$0.0022", label: "mean cost per answer" },
] as const;

export const fixes = [
  {
    found: "Four of 22 answers were discarded as invalid: the model cited too many sentences, or wrote a passage ID it made up from a title.",
    fixed: "Short per-turn handles (P1, P2…), up to six references per paragraph and one repair round that returns the exact validation error.",
  },
  {
    found: "An A2 check said a file was too small when it exactly fits A2: the model passed A2 in landscape for a portrait image.",
    fixed: "The calculator turns the print to the image’s orientation, as the studio’s AI Preflight does, and says so.",
  },
  {
    found: "Generic pages outranked specific ones, and list answers missed a printer and a paper.",
    fixed: "Hybrid retrieval: the brand name leaves the semantic query, BM25 is fused in and the top eight are returned.",
  },
  {
    found: "A question about delivery was turned away as off-topic.",
    fixed: "Orders, prices, payment and delivery are in scope. When nothing published confirms an answer, Vivian says so and points to the studio.",
  },
  {
    found: "On unpublished studio notes, three of eight answers presented planned features as available today.",
    fixed: "A status rule: lead with planned, intended or not yet available, and never answer yes to availability. Eight of eight then kept the source’s status.",
  },
] as const;

export const limitations = [
  "Validation proves that each cited sentence was retrieved, not that every clause of the paragraph follows from it.",
  "Each configuration was run once per case, so a single pass or fail is weak evidence.",
  "The reference answers and the experimental judge still need review by the studio.",
] as const;
