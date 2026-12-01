import type { Project } from "@/data/projects";

/*
 * Giclée Club for iOS. Every figure, label and rule below is copied from the
 * app's source (gicleeclub-app): the gallery records, the Academy groups, the
 * four discovery questions with their weights, the picks, and the contrast
 * rule that colours the save burst.
 */

const shot = "/projects/giclee-club-app";

export const gicleeApp: Project = {
  slug: "giclee-club-app",
  folder: "giclee-club-app",
  title: "Giclée Club: iOS App",
  description:
    "Giclée Club for iOS is a place to look at public-domain paintings, learn how they were made, and keep the ones you love. Forty works from the Art Institute of Chicago and The Met sit with an Academy of 89 entries and Vivian, a guide who shows the sources she used.",
  roles: ["Product design", "Interaction design", "iOS app"],
  categories: ["iOS APP", "PRODUCT DESIGN"],
  // Hidden for now: off the work grid and the other Giclée pages, and out of search.
  noindex: true,
  rows: [],
};

export type AppShot = {
  id: string;
  src: string;
  alt: string;
  name: string;
  /** Colour behind the status bar, so the frame meets the screen without a seam. */
  top: string;
  /** Light status bar text on a dark top edge. */
  dark?: boolean;
};

const white = "#ffffff";
const lilyGround = "#4b91ac";
const discoveryInk = "#100c18";

const shotList = {
  gallery: {
    id: "gallery",
    src: `${shot}/gallery.png`,
    name: "Gallery",
    top: white,
    alt: "Gallery home. Now showing, search, medium filters, and Water Lilies under Start here, with the save burst filled in.",
  },
  search: {
    id: "search",
    src: `${shot}/gallery-search.png`,
    name: "Search",
    top: white,
    alt: "Search for Monet. Stacks of Wheat and Water Lilies, each with a save burst.",
  },
  empty: {
    id: "empty",
    src: `${shot}/gallery-empty.png`,
    name: "No matches",
    top: white,
    alt: "A search with no matches, asking for an artist, a title, a style or a date.",
  },
  paintings: {
    id: "paintings",
    src: `${shot}/gallery-paintings.png`,
    name: "Paintings",
    top: white,
    alt: "The paintings filter as a salon hang, with Water Lilies beside A Maid Asleep.",
  },
  artwork: {
    id: "artwork",
    src: `${shot}/artwork.png`,
    name: "A work",
    top: lilyGround,
    dark: true,
    alt: "The Water Lilies sheet. The painting, a filled save burst, the credit, and three things to notice.",
  },
  academy: {
    id: "academy",
    src: `${shot}/academy.png`,
    name: "Academy",
    top: white,
    alt: "Art Academy. Learn to look, 89 entries, and the chiaroscuro lesson at the top.",
  },
  entry: {
    id: "entry",
    src: `${shot}/academy-entry.png`,
    name: "An entry",
    top: lilyGround,
    dark: true,
    alt: "The Academy entry Impressionism and modern life, with Water Lilies and related works.",
  },
  chiaroscuro: {
    id: "chiaroscuro",
    src: `${shot}/chiaroscuro.png`,
    name: "Chiaroscuro",
    top: white,
    alt: "The chiaroscuro lesson. The Penitent Magdalen, and how one candle changes the room.",
  },
  vivian: {
    id: "vivian",
    src: `${shot}/vivian.png`,
    name: "Vivian",
    top: white,
    alt: "Vivian’s welcome, with three questions to try and a place to ask your own.",
  },
  lesson: {
    id: "lesson",
    src: `${shot}/vivian-lesson.png`,
    name: "Looking at",
    top: white,
    alt: "Vivian looking at The Penitent Magdalen, with questions about the candle, the skull and chiaroscuro.",
  },
  reply: {
    id: "reply",
    src: `${shot}/vivian-reply.png`,
    name: "A reply",
    top: white,
    alt: "Vivian’s answer on Post-Impressionism, with the Academy entries the reply rests on.",
  },
  profile: {
    id: "profile",
    src: `${shot}/profile.png`,
    name: "Your wall",
    top: white,
    alt: "Your wall with Water Lilies and The Great Wave saved, and the invitation to start discovery.",
  },
  profileEmpty: {
    id: "profileEmpty",
    src: `${shot}/profile-empty.png`,
    name: "Empty wall",
    top: white,
    alt: "An empty wall, explaining the burst and offering the gallery.",
  },
  profilePicks: {
    id: "profilePicks",
    src: `${shot}/profile-picks.png`,
    name: "Your picks",
    top: white,
    alt: "Art Lover on the profile, with the saved wall above and the first picks below.",
  },
  settings: {
    id: "settings",
    src: `${shot}/settings.png`,
    name: "Settings",
    top: white,
    alt: "Settings. The club, discovery not yet started, and two works saved.",
  },
  discover: {
    id: "discover",
    src: `${shot}/discover.png`,
    name: "Discover",
    top: discoveryInk,
    dark: true,
    alt: "Art discovery. Find art you love, on a dark screen, with Begin.",
  },
  question: {
    id: "question",
    src: `${shot}/discover-question.png`,
    name: "A question",
    top: white,
    alt: "Question one of four. What brings you to Giclée Club, with three answers.",
  },
  pictures: {
    id: "pictures",
    src: `${shot}/discover-pictures.png`,
    name: "Pick a wall",
    top: white,
    alt: "Question three. Which one would you live with: Self-Portrait, Water Lilies or The Great Wave.",
  },
  result: {
    id: "result",
    src: `${shot}/discover-result.png`,
    name: "Your way of looking",
    top: discoveryInk,
    dark: true,
    alt: "The Art Lover result. Three picks, a Joker, and the other two ways of looking.",
  },
  picks: {
    id: "picks",
    src: `${shot}/gallery-picks.png`,
    name: "Picked for you",
    top: white,
    alt: "The gallery after discovery. Picked for you opens on Van Gogh’s Self-Portrait.",
  },
} satisfies Record<string, AppShot>;

export type ShotId = keyof typeof shotList;

export const appShots: Record<ShotId, AppShot> = shotList;

/**
 * The cover's lilac plate (cover-0.png) and its three screens (cover-1 to 3).
 * The header stages the same three screens from their full 402 px originals.
 */
export const appCover = {
  ground: "#f4eefe",
  screens: ["gallery", "artwork", "vivian"],
} as const satisfies { ground: string; screens: readonly ShotId[] };

export const burst = {
  line: `${shot}/burst-line.png`,
  fill: `${shot}/burst-fill.png`,
};

/* ───── The save burst: brand colour with the most contrast ───── */

/** In the order the app compares them (mark-colour.ts). */
export const markColours = [
  { hex: "#5000b4", name: "Violet" },
  { hex: "#ffb1e0", name: "Pink" },
  { hex: "#ca89ea", name: "Lilac" },
  { hex: "#fe5581", name: "Coral" },
  { hex: "#05b470", name: "Green" },
] as const;

function channel(value: number) {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function luminance(hex: string) {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) return 1;
  const n = Number.parseInt(match[1], 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

export function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** The brand colour that stands out most against the ground the mark sits on. */
export function markColour(ground: string) {
  return markColours.reduce((best, colour) => (contrast(colour.hex, ground) > contrast(best.hex, ground) ? colour : best));
}

/** The thin halo that keeps the mark legible over detail in the image. */
export function markHalo(colour: string) {
  return contrast(colour, "#ffffff") >= contrast(colour, "#0e0e0e") ? "#ffffff" : "#0e0e0e";
}

/* ───── The forty works ───── */

export type GalleryWork = {
  id: string;
  title: string;
  artist: string;
  date: string;
  category: "Painting" | "Illustration" | "Graphic" | "Photography";
  /** The ground the app mounts the image on. */
  colour: string;
};

export const galleryWorks: GalleryWork[] = [
  { id: "artic-16568", title: "Water Lilies", artist: "Claude Monet", date: "1906", category: "Painting", colour: "#4890ad" },
  { id: "met-437878", title: "A Maid Asleep", artist: "Johannes Vermeer", date: "ca. 1656-57", category: "Painting", colour: "#f1ebe4" },
  { id: "artic-27992", title: "A Sunday on La Grande Jatte - 1884", artist: "Georges Seurat", date: "1884-86, border added 1888-89", category: "Painting", colour: "#939376" },
  { id: "artic-24645", title: "Under the Wave off Kanagawa", artist: "Katsushika Hokusai", date: "1830/33", category: "Illustration", colour: "#454fba" },
  { id: "artic-28560", title: "The Bedroom", artist: "Vincent van Gogh", date: "1889", category: "Painting", colour: "#b38d42" },
  { id: "met-437397", title: "Self-Portrait", artist: "Rembrandt (Rembrandt van Rijn)", date: "1660", category: "Painting", colour: "#f1ede4" },
  { id: "artic-82287", title: "Moulin Rouge, La Goulue", artist: "Henri de Toulouse-Lautrec", date: "1891", category: "Graphic", colour: "#c8ba6a" },
  { id: "artic-29230", title: "Julia Jackson", artist: "Julia Margaret Cameron", date: "1867", category: "Photography", colour: "#cebb9c" },
  { id: "artic-111436", title: "The Basket of Apples", artist: "Paul Cezanne", date: "c. 1893", category: "Painting", colour: "#8c9188" },
  { id: "met-336222", title: "Adam and Eve", artist: "Albrecht Dürer", date: "1504", category: "Illustration", colour: "#f1e9e4" },
  { id: "artic-64818", title: "Stacks of Wheat (End of Summer)", artist: "Claude Monet", date: "1890-91", category: "Painting", colour: "#b3a442" },
  { id: "met-437869", title: "Juan de Pareja", artist: "Velázquez (Diego Rodríguez de Silva y Velázquez)", date: "1650", category: "Painting", colour: "#f1eae4" },
  { id: "artic-111986", title: "Zodiaque (\"La Plume\")", artist: "Alphonse Marie Mucha", date: "1896-97", category: "Graphic", colour: "#b38d42" },
  { id: "artic-80607", title: "Self-Portrait", artist: "Vincent van Gogh", date: "1887", category: "Painting", colour: "#8e8167" },
  { id: "met-259681", title: "El Capitan, Yosemite", artist: "Carleton E. Watkins", date: "1865-66", category: "Photography", colour: "#f1ece4" },
  { id: "artic-111442", title: "The Child's Bath", artist: "Mary Cassatt", date: "1893", category: "Painting", colour: "#a5505a" },
  { id: "met-39901", title: "Night-Shining White", artist: "Han Gan", date: "ca. 750", category: "Painting", colour: "#f1ece4" },
  { id: "met-437852", title: "Saltash with the Water Ferry, Cornwall", artist: "Joseph Mallord William Turner", date: "1811", category: "Painting", colour: "#f1eae4" },
  { id: "artic-10926", title: "Mishima: Morning Mist", artist: "Utagawa Hiroshige", date: "c. 1833/34", category: "Illustration", colour: "#4573b0" },
  { id: "met-436105", title: "The Death of Socrates", artist: "Jacques Louis David", date: "1787", category: "Painting", colour: "#f1eae4" },
  { id: "artic-66303", title: "The Hand of Man", artist: "Alfred Stieglitz", date: "1902, printed 1920/39", category: "Photography", colour: "#857e6f" },
  { id: "met-438754", title: "Madonna and Child", artist: "Duccio di Buoninsegna", date: "ca. 1290-1300", category: "Painting", colour: "#f1eae4" },
  { id: "artic-14572", title: "The Millinery Shop", artist: "Hilaire Germain Edgar Degas", date: "1879-86", category: "Painting", colour: "#b38942" },
  { id: "met-436446", title: "Two Tahitian Women", artist: "Paul Gauguin", date: "1899", category: "Painting", colour: "#f1e9e4" },
  { id: "met-340850", title: "The Rest on the Flight into Egypt", artist: "William Blake", date: "1806", category: "Illustration", colour: "#f1eae4" },
  { id: "artic-4749", title: "Mrs. George Swinton (Elizabeth Ebsworth)", artist: "John Singer Sargent", date: "1897", category: "Painting", colour: "#8d8168" },
  { id: "met-10481", title: "Heart of the Andes", artist: "Frederic Edwin Church", date: "1859", category: "Painting", colour: "#f1eae4" },
  { id: "artic-17229", title: "The Scream", artist: "Edvard Munch", date: "1895", category: "Illustration", colour: "#f1eae4" },
  { id: "met-436839", title: "The Penitent Magdalen", artist: "Georges de La Tour", date: "ca. 1640", category: "Painting", colour: "#f1ede4" },
  { id: "met-36621", title: "Two Young Women Wrapped in Yukata After a Bath", artist: "Kitagawa Utamaro", date: "ca. 1796", category: "Illustration", colour: "#f1ebe4" },
  { id: "met-11417", title: "Washington Crossing the Delaware", artist: "Emanuel Leutze", date: "1851", category: "Painting", colour: "#f1eae4" },
  { id: "met-436572", title: "Christ Healing the Blind", artist: "El Greco (Domenikos Theotokopoulos)", date: "ca. 1570", category: "Painting", colour: "#f1e9e4" },
  { id: "artic-97439", title: "The Seasons", artist: "Alphonse Marie Mucha", date: "1897", category: "Graphic", colour: "#cdad79" },
  { id: "met-291763", title: "Seated Young Man", artist: "Unknown", date: "1840s", category: "Photography", colour: "#f1eae4" },
  { id: "met-436282", title: "The Crucifixion; The Last Judgment", artist: "Jan van Eyck", date: "ca. 1436-38", category: "Painting", colour: "#f1ede4" },
  { id: "artic-16776", title: "After the Hurricane, Bahamas", artist: "Winslow Homer", date: "1899", category: "Illustration", colour: "#42b389" },
  { id: "met-436541", title: "Sebastián Martínez y Pérez", artist: "Goya (Francisco de Goya y Lucientes)", date: "1792", category: "Painting", colour: "#f1eae4" },
  { id: "met-437425", title: "Margot Berard", artist: "Auguste Renoir", date: "1879", category: "Painting", colour: "#f1ebe4" },
  { id: "artic-11344", title: "Sadie Pfeifer, a Cotton Mill Spinner, Lancaster, South Carolina", artist: "Lewis Wickes Hine", date: "1908", category: "Photography", colour: "#f1eae4" },
  { id: "artic-13506", title: "Woman Bathing", artist: "Mary Cassatt", date: "1890-91", category: "Illustration", colour: "#cab086" },
];

export const workById = new Map(galleryWorks.map((work) => [work.id, work]));

/* ───── The Academy: 89 entries in six groups ───── */

export type AcademyGroup = {
  id: string;
  label: string;
  colour: string;
  text: string;
  entries: string[];
};

export const academyGroups: AcademyGroup[] = [
  {
    id: "movements",
    label: "Movements",
    colour: "#5000b4",
    text: "#fff",
    entries: [
      "Abstract Expressionism", "Analytical Cubism", "Art Deco", "Art Nouveau", "Baroque", "Bauhaus",
      "Constructivism", "Cubism", "Dada", "De Stijl", "Early Renaissance", "Expressionism", "Fauvism",
      "Futurism", "High Renaissance", "Impressionism", "Mannerism", "Minimalism", "Mughal",
      "Neo-Impressionism", "Neoclassicism", "Op art", "Pointillism", "Pop art", "Post-Impressionism",
      "Pre-Raphaelitism", "Renaissance", "Rococo", "Romanesque", "Suprematism", "Surrealism",
      "Synthetic Cubism", "Ukiyo-e",
    ],
  },
  {
    id: "techniques",
    label: "Techniques",
    colour: "#ffb1e0",
    text: "#0e0e0e",
    entries: [
      "Acrylic painting", "Aniconism", "Buon fresco", "Chiaroscuro", "Collage", "Contrapposto",
      "Foreshortening", "Gilding", "Gouache", "Grisaille", "Impasto", "Linear perspective",
      "Negative space", "Oil painting", "Pointillism", "Scumbling", "Sfumato", "Sgraffito", "Tenebrism",
      "Underpainting",
    ],
  },
  {
    id: "print",
    label: "Print & craft",
    colour: "#fe5581",
    text: "#0e0e0e",
    entries: [
      "Batik", "Daguerreotype", "Engravings", "Ikat", "Kintsugi", "Linoleum block printing", "Lithography",
      "Lost-wax process", "Mosaic", "Photography", "Raku", "Screen printing", "Tapestry", "Wood engravings",
      "Woodcut",
    ],
  },
  {
    id: "materials",
    label: "Materials",
    colour: "#ca89ea",
    text: "#0e0e0e",
    entries: ["Egg tempera", "Gesso", "Gold leaf", "Pigments", "Tempera", "Varnish"],
  },
  {
    id: "forms",
    label: "Genres & formats",
    colour: "#05b470",
    text: "#0e0e0e",
    entries: [
      "Altarpieces", "Chiaroscuro drawings", "Diptychs", "History paintings", "Installations",
      "Performance art", "Portraits", "Self-portraits", "Still lifes", "Triptychs",
    ],
  },
  {
    id: "essays",
    label: "From The Met",
    colour: "#0e0e0e",
    text: "#fff",
    entries: [
      "Impressionism and modern life", "After Impressionism", "Cubism and multiple viewpoints",
      "The Penitent Magdalen", "The Great Wave",
    ],
  },
];

/* ───── The chiaroscuro lesson ───── */

export const magdalen = {
  src: "/projects/giclee-club-vivian/penitent-magdalen.jpg",
  width: 919,
  height: 1248,
  title: "The Penitent Magdalen",
  artist: "Georges de La Tour",
  date: "ca. 1640",
  credit: "The Metropolitan Museum of Art · Public domain",
};

/** The lesson's three observations, with where each sits on the painting (0 to 1). */
export const observations = [
  {
    title: "Find the source",
    text: "Start at the candle and its reflection. Which catches your eye first? Then follow the light across to the white sleeve.",
    x: 0.68,
    y: 0.33,
    r: 0.11,
  },
  {
    title: "Trace the edge",
    text: "Look at the lit edge of the face against the dark room. Follow it down to where the shoulder begins to disappear. How much of the figure can you make out?",
    x: 0.4,
    y: 0.19,
    r: 0.1,
  },
  {
    title: "See what the shadows hide",
    text: "Give your eyes a moment to settle. Look for the skull beneath her hands and the red cloth falling from her lap. How does discovering those details change the mood?",
    x: 0.57,
    y: 0.48,
    r: 0.09,
  },
] as const;

/* ───── Discovery: four questions, three ways of looking ───── */

export type PersonaId = "art-lover" | "interior-designer" | "adventurous-explorer";

export const personas: { id: PersonaId; name: string; colour: string; description: string; headline: string; lines: [string, string] }[] = [
  {
    id: "art-lover",
    name: "Art Lover",
    colour: "#5000b4",
    description: "Go deeper into the work and the people who make it.",
    headline: "You look for the story",
    lines: ["Faces, hands and the people behind them.", "Works that repay a second, closer look."],
  },
  {
    id: "interior-designer",
    name: "Interior Designer",
    colour: "#fe5581",
    description: "Find a piece that brings a room together.",
    headline: "You see the room",
    lines: ["Colour, pattern and scale come first.", "Pieces that settle or wake up a wall."],
  },
  {
    id: "adventurous-explorer",
    name: "Adventurous Explorer",
    colour: "#05b470",
    description: "Follow your curiosity and see where it takes you.",
    headline: "You follow your curiosity",
    lines: ["Places, cultures and techniques you have not met yet.", "One work leading straight to the next."],
  },
];

type Weights = Partial<Record<PersonaId, number>>;

export type JourneyQuestion = {
  id: string;
  kicker: string;
  title: string;
  options: { id: string; label: string; detail?: string; workId?: string; weights: Weights }[];
};

export const journey: JourneyQuestion[] = [
  {
    id: "reason",
    kicker: "Why you are here",
    title: "What brings you to Giclée Club?",
    options: [
      { id: "understand", label: "I want to understand the art I love", weights: { "art-lover": 2 } },
      { id: "room", label: "I am looking for a piece for a room", weights: { "interior-designer": 2 } },
      { id: "wander", label: "I like to wander and be surprised", weights: { "adventurous-explorer": 2 } },
    ],
  },
  {
    id: "museum",
    kicker: "In the museum",
    title: "You walk in. Where do you go first?",
    options: [
      { id: "famous", label: "Straight to the famous painting", weights: { "art-lover": 1 } },
      { id: "colour", label: "Wherever the colour pulls me", weights: { "interior-designer": 1 } },
      { id: "empty", label: "The room nobody else is in", weights: { "adventurous-explorer": 1 } },
      { id: "prints", label: "The shop, to look at the prints", weights: { "interior-designer": 1, "art-lover": 1 } },
    ],
  },
  {
    id: "wall",
    kicker: "Pick a wall",
    title: "Which one would you live with?",
    options: [
      { id: "portrait", label: "Self-Portrait", detail: "Rembrandt, 1660", workId: "met-437397", weights: { "art-lover": 2 } },
      { id: "lilies", label: "Water Lilies", detail: "Claude Monet, 1906", workId: "artic-16568", weights: { "interior-designer": 2 } },
      { id: "wave", label: "Under the Wave off Kanagawa", detail: "Hokusai, 1830/33", workId: "artic-24645", weights: { "adventurous-explorer": 2 } },
    ],
  },
  {
    id: "learn",
    kicker: "How you look",
    title: "What do you want from a work?",
    options: [
      { id: "story", label: "The story behind it and the person who made it", weights: { "art-lover": 1 } },
      { id: "space", label: "How it will feel in my space", weights: { "interior-designer": 1 } },
      { id: "next", label: "Something that leads me to the next thing", weights: { "adventurous-explorer": 1 } },
    ],
  },
];

export type JourneyAnswers = Readonly<Record<string, string>>;

export function journeyScores(answers: JourneyAnswers) {
  const scores: Record<PersonaId, number> = { "art-lover": 0, "interior-designer": 0, "adventurous-explorer": 0 };
  for (const question of journey) {
    const option = question.options.find(({ id }) => id === answers[question.id]);
    if (!option) continue;
    for (const persona of personas) scores[persona.id] += option.weights[persona.id] ?? 0;
  }
  return scores;
}

/** Highest score wins. A tie goes to the persona the first answer pointed to. */
export function journeyPersona(answers: JourneyAnswers): { persona: PersonaId; tied: boolean } {
  const scores = journeyScores(answers);
  const best = Math.max(...personas.map(({ id }) => scores[id]));
  const tied = personas.filter(({ id }) => scores[id] === best).map(({ id }) => id);
  if (tied.length === 1) return { persona: tied[0], tied: false };
  const first = journey[0].options.find(({ id }) => id === answers[journey[0].id]);
  return { persona: tied.find((id) => (first?.weights[id] ?? 0) > 0) ?? tied[0], tied: true };
}

/** Three picks matched to the way of looking, then a Joker from outside it. */
export const discoveries: Record<PersonaId, [id: string, reason: string][]> = {
  "art-lover": [
    ["artic-80607", "A self-portrait built from short strokes, the face held steady in the middle of them."],
    ["met-437869", "Velázquez paints Juan de Pareja looking straight out, the lace collar sharp against a dark coat."],
    ["artic-27992", "A Sunday crowd held together by tiny touches of colour. It rewards standing back, then looking close."],
    ["met-39901", "A change of pace: a Tang dynasty horse, drawn in ink on a nearly empty page."],
  ],
  "interior-designer": [
    ["artic-16568", "A pond of violet and green that can settle a wall without a hard horizon."],
    ["artic-28560", "A painted room, with the bed, chairs and floor giving you shapes to echo."],
    ["artic-111986", "Ornament and a calm profile, for a wall that needs a strong pattern."],
    ["met-436839", "A sharper mood than the other three: candlelight in a dark room."],
  ],
  "adventurous-explorer": [
    ["artic-24645", "A wave, three boats and a small mountain. Fuji is almost lost in the water."],
    ["met-436446", "Two figures in Tahiti, flat colour and firm outlines, far from an open-air landscape."],
    ["met-259681", "A cliff photographed so directly that the rock becomes the whole picture."],
    ["met-438754", "A quieter surprise: gold ground, tempera, and a child reaching for a veil."],
  ],
};
