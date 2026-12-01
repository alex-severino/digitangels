import type { MediaItem, MediaRow, Project } from "@/data/projects";

/*
 * Giclée Club has four case studies: the iOS app (giclee-club-app, see
 * giclee-app.ts), Vivian AI (giclee-club-vivian, see giclee-vivian.ts), the
 * AI Preflight Engine (giclee-club-preflight) and Brand and Product (gallery
 * plus the website work, giclee-club). Branding images appear only in Brand
 * and Product.
 */

export const preflightFilm = {
  type: "video",
  src: "/projects/giclee-club/preflight.mp4",
  poster: "/projects/giclee-club/preflight.lossless.webp",
  alt: "Illustration of artwork inspection, print calculations and the studio hand-off",
} satisfies MediaItem;

export const serviceVisuals: MediaRow[] = [
  [{ type: "image", src: "/projects/giclee_club_ecommerce/05.2.png" }],
];

export const filePreparationVisuals: MediaRow[] = [
  [{ type: "video", src: "/projects/giclee_club_ecommerce/04.mp4" }],
  [
    { type: "image", src: "/projects/giclee_club_ecommerce/05.1.jpg" },
    { type: "image", src: "/projects/giclee_club_ecommerce/06.png" },
  ],
  [{ type: "video", src: "/projects/giclee_club_ecommerce/07.mp4" }],
];

export const serviceContactSheet: MediaItem = {
  type: "image",
  src: "/projects/giclee_club_ecommerce/12.png",
  alt: "Earlier studies for the layout and typography of the print service pages",
};

export const gicleeClub: Project = {
  slug: "giclee-club-preflight",
  folder: "giclee-club",
  title: "Giclée Club: AI Preflight Engine",
  description:
    "An agentic AI product and the online print service for a London fine art print house. We designed the path from preparing an artwork file to the finished print.",
  link: { label: "Visit the print house", href: "https://www.gicleeclub.com" },
  roles: ["Product design", "Agentic AI engineering", "E-commerce"],
  categories: ["PRODUCT DESIGN", "AGENTIC AI", "E-COMMERCE"],
  rows: [],
};

const branding = (file: string, alt?: string): MediaItem =>
  file.endsWith(".mp4")
    ? { type: "video", src: `/projects/giclee_club_branding/${file}`, alt }
    : { type: "image", src: `/projects/giclee_club_branding/${file}`, alt };

export const gicleeClubBranding: Project = {
  slug: "giclee-club",
  folder: "giclee_club_branding",
  title: "Giclée Club: Brand and Product",
  description:
    "Giclée Club is a platform for visual artists looking to print and sell Fine Art prints of their work. Inspired by the term \"Giclée,\" synonymous with the highest museum-quality printing, we created a brand identity that resonates with visual artists seeking excellence. Digitangels drew inspiration from the classical test print page to create a cohesive visual identity, where every design element was thoughtfully derived from the Giclée Club logo. The acute accent on the é became a key symbol, representing the brand’s French roots and commitment to refinement. We also developed a broad, gradient-rich color palette that captures the endless possibilities of Giclée printing, ensuring that both artists and art lovers experience a visually satisfying journey on the platform. This work emphasised the importance of cohesive product branding, where the e-commerce platform was meticulously designed to align with and enhance the overall brand identity.",
  link: { label: "Visit the print house", href: "https://www.gicleeclub.com" },
  roles: [
    "Naming",
    "Creative strategy",
    "Brand design",
    "Visual design",
    "Product, UX/UI design",
    "Art direction",
    "Project management",
  ],
  categories: ["NAMING", "BRANDING", "VISUAL DESIGN"],
  rows: [
    [branding("01.png")],
    [
      branding("02.1.png", "Giclée Club print test sheet with colour gradients, patterns and registration marks"),
      branding("02.2.png", "Giclée Club wordmark, graphic elements and colour palette"),
    ],
    [branding("03.png", "Giclée Club campaign poster on an easel in a gallery")],
    [branding("04.png")],
    [branding("05.1.png"), branding("05.2.jpg", "Print proofing and packaging materials on a studio desk")],
    [
      branding("06.1.jpg", "Branded end cap of a print mailing tube"),
      branding("06.2.jpg", "Giclée Club’s branded paper wrapping for fine art prints"),
    ],
    [
      branding("07.1.jpg", "The accent mark on a sign outside the print house"),
      branding("07.2.jpg", "Two framed Giclée Club test prints displayed on a wall"),
    ],
    [branding("08.1.mp4"), branding("08.2.jpg")],
    [branding("09.jpg")],
    [
      branding("10.1.png", "Colour studies and printed artwork above a studio desk"),
      branding("10.2.png"),
    ],
    [
      branding("11.1.jpg", "Giclée Club street poster"),
      branding("11.2.jpg", "Giclée Club wordmark rendered in relief"),
    ],
    [branding("12.1.png"), branding("12.2.png", "Giclée Club’s studio stamp and certificate")],
    [
      branding("13.1.png", "Giclée Club premium print portfolio packaging"),
      branding("13.2.jpg", "Giclée Club’s patterned packing tape on print boxes"),
    ],
  ],
};
