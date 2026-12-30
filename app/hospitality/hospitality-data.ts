export type GalleryLayout = "wide" | "half" | "portrait" | "feature" | "long";

type ProjectImage = { src: string; alt: string; width: number; height: number; layout: GalleryLayout; caption?: string };

export type HospitalityProject = {
  slug: string;
  name: string;
  disciplines: readonly string[];
  description: string;
  palette: { cover: string; paper: string; ink: string; accent: string };
  logo: { src: string; alt: string; width: number; height: number };
  cover: { src: string; alt: string; width: number; height: number; shape: "landscape" | "portrait" };
  gallery: readonly ProjectImage[];
};

const asset = (path: string) => `/hospitality/${path}`;

export const hospitalityProjects: readonly HospitalityProject[] = [
  {
    slug: "fervor",
    name: "Fervor",
    disciplines: ["Campaign design", "Illustration", "Information design"],
    description: "Sketch-led restaurant communication that moves from observed kitchen details and dish studies into finished ingredient stories.",
    palette: { cover: "#0a4037", paper: "#e9e2d6", ink: "#15352e", accent: "#c7d8c5" },
    logo: { src: asset("fervor/logo-original.png"), alt: "Fervor brand wordmark", width: 512, height: 292 },
    cover: { src: asset("fervor/kitchen-sketch.webp"), alt: "Fervor line drawing of a working restaurant kitchen", width: 1920, height: 1080, shape: "landscape" },
    gallery: [
      { src: asset("fervor/dish-sketchbook.webp"), alt: "Fervor sketchbook spread with dish drawings and ingredient notes", width: 1348, height: 758, layout: "wide", caption: "Dish studies and visual notes" },
      { src: asset("fervor/kitchen-notebook.webp"), alt: "Fervor kitchen illustration presented inside an open notebook", width: 1347, height: 758, layout: "half" },
      { src: asset("fervor/plated-dish-study.webp"), alt: "Fervor illustrated plated dish study in an open sketchbook", width: 1200, height: 750, layout: "half" },
      { src: asset("fervor/sauce-choron.webp"), alt: "Fervor Sauce Choron ingredient story", width: 866, height: 1082, layout: "portrait" },
      { src: asset("fervor/green-goddess.webp"), alt: "Fervor Green Goddess ingredient story", width: 870, height: 1087, layout: "portrait" },
      { src: asset("fervor/pork-glaze.webp"), alt: "Fervor Pork Glaze ingredient story", width: 863, height: 1079, layout: "portrait" },
    ],
  },
  {
    slug: "blr-bistro",
    name: "BLR Bistro",
    disciplines: ["Visual direction", "Campaign design", "Social communication"],
    description: "A warm visual direction and festive dining series pairing regional dishes, close food photography and an expressive editorial type system.",
    palette: { cover: "#25100a", paper: "#f1e8da", ink: "#4b281d", accent: "#c9962a" },
    logo: { src: asset("blr-bistro/logo-original.png"), alt: "BLR Bistro brand logo", width: 200, height: 200 },
    cover: { src: asset("blr-bistro/festive-dining-cover.webp"), alt: "BLR Bistro festive dining campaign cover with a table of dishes", width: 1080, height: 1350, shape: "portrait" },
    gallery: [
      { src: asset("blr-bistro/brand-guideline.webp"), alt: "BLR Bistro visual direction sheet with colour, typography and graphic elements", width: 2400, height: 9660, layout: "long", caption: "Colour, typography and graphic direction" },
      { src: asset("blr-bistro/nippat-tostada.webp"), alt: "BLR Bistro Nippat Tostada campaign artwork", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("blr-bistro/fish-crispura-chips.webp"), alt: "BLR Bistro Fish Crispura and Chips campaign artwork", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("blr-bistro/chickpet-flatbread-kachori.webp"), alt: "BLR Bistro Chickpet Flatbread Kachori campaign artwork", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("blr-bistro/wild-mushroom-claypot-rice.webp"), alt: "BLR Bistro Wild Mushroom Claypot Rice campaign artwork", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("blr-bistro/military-hotel-mutton.webp"), alt: "BLR Bistro Military Hotel Mutton Fry and Flaky Parotta campaign artwork", width: 1080, height: 1350, layout: "portrait" },
    ],
  },
  {
    slug: "supernaati",
    name: "SuperNaati",
    disciplines: ["Campaign design", "Cultural storytelling", "Social communication"],
    description: "A lively campaign world built from familiar Bengaluru phrases, bold colour, illustration and food-led storytelling.",
    palette: { cover: "#ef2a8b", paper: "#f0e7d7", ink: "#162c29", accent: "#f1770b" },
    logo: { src: asset("supernaati/logo-from-artwork.png"), alt: "SuperNaati brand wordmark", width: 208, height: 119 },
    cover: { src: asset("supernaati/lunch-language-01.webp"), alt: "SuperNaati Bengaluru's Official Lunch Language campaign cover", width: 1080, height: 1350, shape: "portrait" },
    gallery: [
      { src: asset("supernaati/egg-curry.webp"), alt: "SuperNaati Egg Curry campaign artwork", width: 2160, height: 1350, layout: "wide" },
      { src: asset("supernaati/lunch-language-02.webp"), alt: "SuperNaati campaign artwork explaining Oota aaytha", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("supernaati/lunch-language-03.webp"), alt: "SuperNaati campaign artwork explaining Saaru kodi", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("supernaati/lunch-language-04.webp"), alt: "SuperNaati campaign artwork explaining Innu swalpa", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("supernaati/ghee-roast-cover.webp"), alt: "SuperNaati Paneer Ghee Roast campaign cover", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("supernaati/ghee-roast-story.webp"), alt: "SuperNaati Paneer Ghee Roast food story", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("supernaati/ghee-roast-close.webp"), alt: "SuperNaati Paneer Ghee Roast campaign close", width: 1080, height: 1350, layout: "portrait" },
      { src: asset("supernaati/beegara-oota-event.webp"), alt: "SuperNaati Beegara Oota event announcement", width: 1080, height: 1350, layout: "feature" },
    ],
  },
  {
    slug: "isobel",
    name: "Isobel",
    disciplines: ["Seasonal menu campaign", "Art direction", "Social communication"],
    description: "A Christmas menu story using styled food photography, playful type and small moments of festive narrative.",
    palette: { cover: "#5a1518", paper: "#efe4d5", ink: "#501619", accent: "#e7a350" },
    logo: { src: asset("isobel/Logo-original.png"), alt: "Isobel brand wordmark", width: 2468, height: 1042 },
    cover: { src: asset("isobel/christmas-menu-cover.webp"), alt: "Isobel Christmas Menu Part One campaign cover", width: 1080, height: 1440, shape: "portrait" },
    gallery: [
      { src: asset("isobel/cinnamon-cookie.webp"), alt: "Isobel Cinnamon Cookie seasonal menu artwork", width: 1080, height: 1440, layout: "portrait" },
      { src: asset("isobel/christmas-tree-plum-cake.webp"), alt: "Isobel Christmas Tree Plum Cake seasonal menu artwork", width: 1080, height: 1440, layout: "portrait" },
      { src: asset("isobel/saffron-coconut-cloud.webp"), alt: "Isobel Saffron Coconut Cloud seasonal menu artwork", width: 1080, height: 1440, layout: "portrait" },
      { src: asset("isobel/tiramisu-cookie.webp"), alt: "Isobel Tiramisu Cookie seasonal menu artwork", width: 1080, height: 1440, layout: "portrait" },
    ],
  },
] as const;

export const hospitalityServices = [
  { name: "Menu Design", price: "₹2,000–5,000", description: "Clear menus made for real decisions.", image: { src: asset("services/menu-design.webp"), alt: "Hand-made illustration of a folded restaurant menu", width: 822, height: 900 } },
  { name: "Brand Identity", price: "₹10,000–20,000", description: "A visual foundation with room to grow.", image: { src: asset("services/brand-identity.webp"), alt: "Hand-made illustration of an identity specimen set", width: 900, height: 822 } },
  { name: "Campaign Design", price: "₹3,000–7,000", description: "One idea, expressed with clarity.", image: { src: asset("services/campaign-design.webp"), alt: "Hand-made illustration of a campaign poster display", width: 822, height: 900 } },
  { name: "Packaging Design", price: "₹3,000–8,000", description: "Packaging people want to hold onto.", image: { src: asset("services/packaging-design.webp"), alt: "Hand-made illustration of a takeaway packaging box", width: 900, height: 600 } },
  { name: "Restaurant Launch Kit", price: "₹15,000–25,000", description: "The essential visual pieces for opening day.", image: { src: asset("services/restaurant-launch-kit.webp"), alt: "Hand-made illustration of a restaurant launch toolkit", width: 900, height: 600 } },
  { name: "Monthly Design Support", price: "₹8,000–15,000/month", description: "A steady design rhythm, month by month.", image: { src: asset("services/monthly-design-support.webp"), alt: "Hand-made illustration of calendar pages and a pencil", width: 900, height: 675 } },
] as const;
