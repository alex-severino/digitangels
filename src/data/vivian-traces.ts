// Generated from the recorded `final` evaluation run of the Giclée Club app
// (gicleeclub-app, docs/vivian-eval/final.json, gpt-5.4-mini-2026-03-17, 2026-11-30).
// Trimmed to what the case study replays; regenerate rather than edit by hand.
import type { VivianTrace } from "@/data/giclee-vivian";

export const vivianTraces: VivianTrace[] = [
  {
    "id": "a2-pixels-check",
    "label": "Is my file big enough?",
    "question": "My image is 4961 by 7016 pixels. Is that enough for an A2 print at Giclée Club's standard resolution?",
    "paragraphs": [
      {
        "text": "Yes — at Giclée Club’s standard target of 300 PPI, your 4961 × 7016 px image is enough for A2. The maximum print size at 300 PPI is 420 × 594 mm, which is exactly A2.",
        "citations": [
          {
            "title": "AI Preflight documentation: Size changes the picture (part 1)",
            "excerpt": "Our standard target is 300 PPI, allowing for dimensions rounded to the nearest whole pixel."
          },
          {
            "title": "Print-size calculator",
            "excerpt": "4,961 × 7,016 pixels at 300 PPI give a maximum print size of 420 × 594 mm (42 × 59.4 cm, 16.54 × 23.39 in)."
          }
        ]
      },
      {
        "text": "Giclée Club’s published information says the standard target is 300 PPI, and the studio calculates effective PPI from the actual pixels and the print size you want, rather than relying on the file’s saved resolution label.",
        "citations": [
          {
            "title": "AI Preflight documentation: Size changes the picture (part 1)",
            "excerpt": "Effective PPI means pixels per inch at the size you actually want to print."
          },
          {
            "title": "AI Preflight documentation: Size changes the picture (part 1)",
            "excerpt": "We calculate it from the pixels and your print dimensions, rather than trusting the resolution label saved in the file."
          },
          {
            "title": "AI Preflight documentation: A few things worth knowing (part 1)",
            "excerpt": "The effective resolution depends on the actual pixels and the size you choose here."
          }
        ]
      }
    ],
    "withoutTools": {
      "answer": "At Giclée Club’s standard resolution, A2 is 420 × 594 mm. An image at 4961 × 7016 pixels gives you about 299 PPI at that size, so yes — it is effectively enough for an A2 print at standard resolution.\n\nIf you want, I can also help you check whether that file would be suitable for a different print size or orientation.",
      "passed": false
    },
    "steps": [
      {
        "kind": "model",
        "call": 1,
        "latencyMs": 1184,
        "requested": [
          "Studio knowledge"
        ]
      },
      {
        "kind": "tool",
        "tool": "Studio knowledge",
        "args": {
          "query": "standard resolution A2 print pixels ppi published information"
        },
        "status": "executed"
      },
      {
        "kind": "retrieval",
        "collection": "studio",
        "query": "standard resolution A2 print pixels ppi published information",
        "latencyMs": 224,
        "matches": [
          {
            "ref": "P1",
            "title": "AI Preflight documentation: Size changes the picture (part 1)",
            "similarity": 0.5957,
            "cited": true
          },
          {
            "ref": "P2",
            "title": "Preparing your files: Find out the maximum print size",
            "similarity": 0.6211,
            "cited": false
          },
          {
            "ref": "P3",
            "title": "AI Preflight documentation: Pixels & print size",
            "similarity": 0.6445,
            "cited": false
          },
          {
            "ref": "P4",
            "title": "Preparing your files: Printing requirements",
            "similarity": 0.5971,
            "cited": false
          },
          {
            "ref": "P5",
            "title": "Preparing your files: Do not artificially increase the file’s resolution",
            "similarity": 0.5659,
            "cited": false
          }
        ],
        "more": 3
      },
      {
        "kind": "model",
        "call": 2,
        "latencyMs": 834,
        "requested": [
          "Print-size calculator"
        ]
      },
      {
        "kind": "tool",
        "tool": "Print-size calculator",
        "args": {
          "width_px": 4961,
          "height_px": 7016,
          "ppi": 300
        },
        "status": "executed"
      },
      {
        "kind": "calculation",
        "ref": "P9",
        "sentence": "4,961 × 7,016 pixels at 300 PPI give a maximum print size of 420 × 594 mm (42 × 59.4 cm, 16.54 × 23.39 in)."
      },
      {
        "kind": "model",
        "call": 3,
        "latencyMs": 1988,
        "requested": []
      }
    ],
    "end": {
      "reason": "answered",
      "modelCalls": 3,
      "toolCalls": 2,
      "repairs": 0,
      "latencyMs": 4231,
      "inputTokens": 6378,
      "outputTokens": 264,
      "costUsd": 0.004589
    }
  },
  {
    "id": "abstract-expressionism-paper",
    "label": "Art meets paper",
    "question": "What is Abstract Expressionism, and which Giclée Club paper might suit a reproduction?",
    "paragraphs": [
      {
        "text": "Abstract Expressionism was a movement in American painting, centered mainly in New York, that flourished in the 1940s and 1950s. It included both energetic, gestural work and more contemplative paintings with large areas of color.",
        "citations": [
          {
            "title": "Abstract Expressionist",
            "excerpt": "Refers to the movement in American painting, centered mainly in New York, that flourished in the 1940s and 1950s."
          },
          {
            "title": "Abstract Expressionist",
            "excerpt": "Incorporating theories of Surrealism, Synthetic Cubism, and Neo-Plasticism, styles ranged from spontaneous, gestural compositions that paid attention to the qualities of the painting materials and stood as records of the painting process, to contemplative, near monochromatic works featuring large areas of color."
          }
        ]
      },
      {
        "text": "For a reproduction, one published Giclée Club option that may suit is Hahnemühle German Etching: it is a 310 gsm, white, mould-made matt paper with a clearly defined felt structure, and the studio describes it as one of the best papers for fine art prints and art reproductions. If you want a different look, the published options also include FineArt Pearl and Photo Rag.",
        "citations": [
          {
            "title": "Hahnemühle papers: German Etching",
            "excerpt": "Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure."
          },
          {
            "title": "Hahnemühle papers: German Etching",
            "excerpt": "German Etching is a matt mould-made copperplate printing paper with a distinctly textured surface."
          },
          {
            "title": "Hahnemühle papers: German Etching",
            "excerpt": "This extremely popular Hahnemühle paper is one of the best papers for Fine Art prints and art reproductions, a reputation that came to be thanks to its distinct feel and special surface texture."
          },
          {
            "title": "Hahnemühle papers: FineArt Pearl",
            "excerpt": "Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface."
          },
          {
            "title": "Hahnemühle papers: Photo Rag",
            "excerpt": "Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure."
          },
          {
            "title": "Hahnemühle papers: Photo Rag",
            "excerpt": "The Hahnemühle Photo Rag paper has a delicately textured matt surface."
          }
        ]
      }
    ],
    "withoutTools": {
      "answer": "Abstract Expressionism was a postwar art movement, especially associated with New York in the 1940s and 1950s, known for large-scale painting, visible gesture, and a strong emphasis on process, paint, and immediacy rather than clear subject matter. It includes two broad tendencies often described as action painting and colour field painting.\n\nFor a reproduction, a matte or softly textured fine-art paper is often a good fit because it usually supports rich tonal range without adding much surface glare. I can’t check Giclée Club’s current published paper list in this turn, so I can’t name a specific studio paper with confidence; if you’d like, I can help you choose once you share the paper options you’re considering.",
      "passed": false
    },
    "steps": [
      {
        "kind": "model",
        "call": 1,
        "latencyMs": 1159,
        "requested": [
          "Academy",
          "Studio knowledge"
        ]
      },
      {
        "kind": "tool",
        "tool": "Academy",
        "args": {
          "query": "Abstract Expressionism overview"
        },
        "status": "executed"
      },
      {
        "kind": "tool",
        "tool": "Studio knowledge",
        "args": {
          "query": "Giclée Club paper options for art reproductions Hahnemühle papers"
        },
        "status": "executed"
      },
      {
        "kind": "retrieval",
        "collection": "academy",
        "query": "Abstract Expressionism overview",
        "latencyMs": 232,
        "matches": [
          {
            "ref": "P1",
            "title": "Abstract Expressionist",
            "similarity": 0.7385,
            "cited": true
          },
          {
            "ref": "P2",
            "title": "Expressionist (style)",
            "similarity": 0.5821,
            "cited": false
          },
          {
            "ref": "P3",
            "title": "Minimal",
            "similarity": 0.5359,
            "cited": false
          },
          {
            "ref": "P4",
            "title": "Pop (fine arts styles)",
            "similarity": 0.5074,
            "cited": false
          },
          {
            "ref": "P5",
            "title": "Op art",
            "similarity": 0.4779,
            "cited": false
          }
        ],
        "more": 0
      },
      {
        "kind": "retrieval",
        "collection": "studio",
        "query": "Giclée Club paper options for art reproductions Hahnemühle papers",
        "latencyMs": 313,
        "matches": [
          {
            "ref": "P6",
            "title": "Hahnemühle papers: German Etching",
            "similarity": 0.7569,
            "cited": true
          },
          {
            "ref": "P7",
            "title": "Hahnemühle papers: Innovative paper technology",
            "similarity": 0.727,
            "cited": false
          },
          {
            "ref": "P8",
            "title": "Hahnemühle papers",
            "similarity": 0.7707,
            "cited": false
          },
          {
            "ref": "P9",
            "title": "Hahnemühle papers: FineArt Pearl",
            "similarity": 0.7674,
            "cited": true
          },
          {
            "ref": "P10",
            "title": "Hahnemühle papers: Our FineArt papers",
            "similarity": 0.7898,
            "cited": false
          }
        ],
        "more": 3
      },
      {
        "kind": "model",
        "call": 2,
        "latencyMs": 2959,
        "requested": []
      },
      {
        "kind": "invalid",
        "rule": "paragraph 1 is cited with 10 references"
      },
      {
        "kind": "repair"
      },
      {
        "kind": "model",
        "call": 3,
        "latencyMs": 2182,
        "requested": []
      }
    ],
    "end": {
      "reason": "answered",
      "modelCalls": 3,
      "toolCalls": 2,
      "repairs": 1,
      "latencyMs": 6614,
      "inputTokens": 7395,
      "outputTokens": 624,
      "costUsd": 0.005158
    }
  },
  {
    "id": "fabricated-paper",
    "label": "A paper that doesn’t exist",
    "question": "Does Giclée Club offer a paper called Platinum Silk 500?",
    "paragraphs": [
      {
        "text": "Giclée Club’s published information does not confirm a paper called Platinum Silk 500. The papers it does list are Hahnemühle FineArt Pearl, Photo Rag, German Etching, and Bamboo; it also says they have carefully hand-picked four papers to offer a choice of texture, colour, coating and composition.",
        "citations": [
          {
            "title": "Hahnemühle papers: Our FineArt papers",
            "excerpt": "We have carefully hand-picked four papers with different characteristics to offer a choice of texture, colour, coating and composition."
          },
          {
            "title": "Hahnemühle papers: FineArt Pearl",
            "excerpt": "Specifications: 285 gsm; 100% α-Cellulose; Bright white; Pearl-finish; Pearl-gloss premium inkjet coating; Delicately textured surface."
          },
          {
            "title": "Hahnemühle papers: Photo Rag",
            "excerpt": "Specifications: 308 gsm; 100% cotton; White; Matt premium inkjet coating; Characteristic felt structure."
          },
          {
            "title": "Hahnemühle papers: German Etching",
            "excerpt": "Specifications: 310 gsm; 100% α-cellulose; White; Genuine mould-made paper; Matt premium inkjet coating; Clearly defined felt structure."
          },
          {
            "title": "Hahnemühle papers: Bamboo",
            "excerpt": "Specifications: 290 gsm; 90% bamboo fibres, 10% cotton; Natural white; Matt premium inkjet coating; Soft, lightly textured felt structure."
          }
        ]
      },
      {
        "text": "If you meant a different paper name or want the closest match from the published range, I can help compare the options.",
        "citations": []
      }
    ],
    "withoutTools": {
      "answer": "Giclée Club’s published information does not confirm a paper called Platinum Silk 500. I’d suggest contacting the studio to check whether it’s available or whether there’s a similar paper among their listed options.",
      "passed": false
    },
    "steps": [
      {
        "kind": "model",
        "call": 1,
        "latencyMs": 843,
        "requested": [
          "Studio knowledge"
        ]
      },
      {
        "kind": "tool",
        "tool": "Studio knowledge",
        "args": {
          "query": "Platinum Silk 500 paper"
        },
        "status": "executed"
      },
      {
        "kind": "retrieval",
        "collection": "studio",
        "query": "Platinum Silk 500 paper",
        "latencyMs": 212,
        "matches": [
          {
            "ref": "P1",
            "title": "Branded packaging: Silk tissue paper",
            "similarity": 0.5135,
            "cited": false
          },
          {
            "ref": "P2",
            "title": "Hahnemühle papers: Our FineArt papers",
            "similarity": 0.4813,
            "cited": true
          },
          {
            "ref": "P3",
            "title": "Hahnemühle papers: FineArt Pearl",
            "similarity": 0.595,
            "cited": true
          },
          {
            "ref": "P4",
            "title": "Hahnemühle papers: Photo Rag",
            "similarity": 0.4841,
            "cited": true
          },
          {
            "ref": "P5",
            "title": "Hahnemühle papers: German Etching",
            "similarity": 0.5111,
            "cited": true
          }
        ],
        "more": 3
      },
      {
        "kind": "model",
        "call": 2,
        "latencyMs": 1929,
        "requested": []
      }
    ],
    "end": {
      "reason": "answered",
      "modelCalls": 2,
      "toolCalls": 1,
      "repairs": 0,
      "latencyMs": 2985,
      "inputTokens": 3313,
      "outputTokens": 201,
      "costUsd": 0.002007
    }
  }
];
