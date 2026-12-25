import type { MediaItem, MediaRow, Project } from "@/data/projects";

/*
 * Brand and Product covers Giclée Club's identity and website. The iOS app
 * and Vivian AI have their own case studies. Vivian includes the Preflight
 * engine and the illustrated workflow below.
 */

export const preflightFilm = {
  type: "video",
  src: "/projects/giclee-club/preflight.mp4",
  poster: "/projects/giclee-club/preflight.lossless.webp",
  alt: "Illustration of artwork inspection, print calculations and the studio hand-off",
} satisfies MediaItem;

const service = (file: string, alt: string): MediaItem =>
  file.endsWith(".mp4")
    ? { type: "video", src: `/projects/giclee_club_ecommerce/${file}`, poster: `/projects/giclee_club_ecommerce/${file.replace(".mp4", ".jpg")}`, alt }
    : { type: "image", src: `/projects/giclee_club_ecommerce/${file}`, alt };

/** The website and e-commerce work after the brand gallery, as on angelinaseverino.com/giclee-club. */
export const serviceRows: MediaRow[] = [
  [service("05.2.png", "Giclée Club print service pages")],
  [service("04.mp4", "Giclée Club’s Hahnemühle papers page on two phones")],
  [
    service("05.1.jpg", "Giclée Club file preparation pages"),
    service("06.png", "Giclée Club’s cohesive e-commerce pages, printing services and artist stories"),
  ],
  [service("07.mp4", "A floating phone showing Giclée Club’s ICC colour profiles page in motion")],
  [service("12.png", "Earlier studies for the layout and typography of the print service pages")],
];

const branding = (file: string, alt?: string): MediaItem =>
  file.endsWith(".mp4")
    ? { type: "video", src: `/projects/giclee_club_branding/${file}`, alt }
    : { type: "image", src: `/projects/giclee_club_branding/${file}`, alt };

export const gicleeClubBranding: Project = {
  slug: "giclee-club",
  folder: "giclee_club_branding",
  title: "Giclée Club: Brand and Product",
  description:
    "The Brand and Product design brings Giclée Club’s promise of museum-quality printing into every touchpoint, from choosing archival papers and preparing artwork with AI-assisted file checks to branded packaging and certificates of authenticity. A colourful and sharp visual language makes a specialist service feel approachable while reinforcing confidence in the finished print.",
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
