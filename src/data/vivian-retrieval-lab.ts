// Rounded metrics from the final reviewed Retrieval Lab results.
export const retrievalStrategies = [
  {
    id: "lexical",
    label: "BM25 lexical",
    development: { recall: 0.7267, ndcg: 0.7143, p95Ms: 0.31, correctAbstention: 0, falseAbstention: 0 },
    heldOut: { recall: 0.6917, ndcg: 0.7271, p95Ms: 0.36, correctAbstention: 0.5, falseAbstention: 0.1 },
  },
  {
    id: "semantic",
    label: "Semantic",
    development: { recall: 0.7637, ndcg: 0.7734, p95Ms: 248.2, correctAbstention: 0.625, falseAbstention: 0.025 },
    heldOut: { recall: 0.825, ndcg: 0.8743, p95Ms: 330.08, correctAbstention: 1, falseAbstention: 0 },
  },
  {
    id: "hybrid",
    label: "Vivian hybrid",
    development: { recall: 0.7767, ndcg: 0.7877, p95Ms: 214.73, correctAbstention: 0.625, falseAbstention: 0.025 },
    heldOut: { recall: 0.7833, ndcg: 0.8677, p95Ms: 360.36, correctAbstention: 1, falseAbstention: 0 },
  },
  {
    id: "hybrid-canonical",
    label: "Canonical RRF",
    development: { recall: 0.7817, ndcg: 0.7761, p95Ms: 223.71, correctAbstention: 0.625, falseAbstention: 0.025 },
    heldOut: { recall: 0.7833, ndcg: 0.8677, p95Ms: 281.87, correctAbstention: 1, falseAbstention: 0 },
  },
  {
    id: "rerank",
    label: "Hybrid + rerank",
    development: { recall: 0.7919, ndcg: 0.7833, p95Ms: 441.11, correctAbstention: 1, falseAbstention: 0.35 },
    heldOut: { recall: 0.8417, ndcg: 0.8813, p95Ms: 550.97, correctAbstention: 1, falseAbstention: 0.3 },
  },
  {
    id: "rewrite-rerank",
    label: "Rewrite + hybrid + rerank",
    development: { recall: 0.7919, ndcg: 0.7833, p95Ms: 1729.13, correctAbstention: 1, falseAbstention: 0.35 },
    heldOut: { recall: 0.8417, ndcg: 0.8813, p95Ms: 2800.37, correctAbstention: 1, falseAbstention: 0.3 },
  },
] as const;

export const retrievalStudy = {
  passages: 93,
  developmentQuestions: 48,
  heldOutQuestions: 12,
  developmentAnswerable: 40,
  heldOutAnswerable: 10,
  baselineObservations: 576,
  correctionObservations: 96,
  heldOutObservations: 144,
  reviewedQuestions: 60,
  acceptedAdditions: 62,
  threshold: -3.724,
  heldOutEstimatedApiUsd: 0.002762,
  heldOutRewriteChanges: 0,
  heldOutRewriteQueries: 24,
} as const;

export const fittedRerankerAbstention = {
  development: { correctAbstention: 1, falseAbstention: 0.125 },
  heldOut: { correctAbstention: 1, falseAbstention: 0.1 },
} as const;

export const developmentRecallRescore = [
  {
    id: "hybrid",
    draft: 0.8229,
    reviewed: 0.7767,
  },
  {
    id: "rerank",
    draft: 0.8167,
    reviewed: 0.7919,
  },
] as const;
