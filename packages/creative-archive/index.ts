import type { StaticImageData } from "next/image";

import ramayana from "../../studio/Comic/91bJh5icKxL.jpg";
import baali from "../../studio/Comic/Baali.png";
import idgah from "../../studio/Comic/Idgah.png";
import comicWorlds from "../../studio/Comic/KB1 1.png";
import moonlitStoryboard from "../../studio/Comic/Moonlit Forest Storyboard Sketch.png";
import pandavasStoryboard from "../../studio/Comic/Pandavas’ Night Journey and Rakshasa Watch.png";
import publishedStories from "../../studio/Comic/modi101.png";
import storyboardOne from "../../studio/Comic/page1.jpg";
import storyboardTwo from "../../studio/Comic/page2.jpg";
import storyboardThree from "../../studio/Comic/page3.jpg";
import beegaraOota from "../../studio/Illustrations/Beegara Oota.png";

import batman from "../../Posters/batman9 1.png";
import einstein from "../../Posters/Einstein_Poster 1.png";
import oppenheimerPoster from "../../Posters/Oppie_Final copy 2 1.png";
import lucioBanner from "../../Lucio/Construction Banner Mockup.png";
import lucioMark from "../../Lucio/Lucio-Dark 1.png";
import lucioWordmark from "../../Lucio/Lucio Logo Text Dark 1.png";
import lucioTote from "../../Lucio/Tote Bag.png";
import modiBookCover from "../../Modi 101/slide5 2.png";
import fervorKitchen from "../../Fervor/Kitchen Post 3 1.png";
import fervorDish from "../../Fervor/Sketch 1.png";
import fervorSketch from "../../Fervor/Post Updated 3 1.png";
import fervorSauceOne from "../../Fervor/post2.1 slide1 1.png";
import fervorSauce from "../../Fervor/post2.1 slide2 1.png";
import fervorSauceThree from "../../Fervor/post2.1 slide3 1.png";
import superNaatiOne from "../../SuperNaati/Lunch Language/slide1 2.png";
import superNaatiTwo from "../../SuperNaati/Lunch Language/Slide2 1.png";
import superNaati from "../../SuperNaati/Lunch Language/slide3 1.png";
import superNaatiFour from "../../SuperNaati/Lunch Language/slide4 1.png";
import superNaatiFive from "../../SuperNaati/Lunch Language/slide5 1.png";
import superNaatiSix from "../../SuperNaati/Lunch Language/slide6 1.png";
import gheeRoast from "../../SuperNaati/Ghee Roast/cover 1.png";
import gheeRoastDoodle from "../../SuperNaati/Ghee Roast/doodle-slide1 1.png";
import gheeRoastStory from "../../SuperNaati/Ghee Roast/v2-slide2 1.png";
import eggCurry from "../../SuperNaati/Egg Curry.png";
import arcaneStory from "../../Carousel- visual storytelling/Arcane 1.jpg";
import oppenheimerStory from "../../Carousel- visual storytelling/Oppenheimer 1.jpg";
import flashStory from "../../Carousel- visual storytelling/Flash 1.jpg";
import timeStory from "../../Carousel- visual storytelling/image 95.jpg";

export type ArchiveArtwork = {
  src: StaticImageData;
  title: string;
  descriptor: string;
  context: "studio-archive" | "founder-archive";
};

export const studioAssets = {
  ramayana,
  baali,
  idgah,
  comicWorlds,
  moonlitStoryboard,
  pandavasStoryboard,
  publishedStories,
  storyboardOne,
  storyboardTwo,
  storyboardThree,
  beegaraOota,
  batman,
  einstein,
  oppenheimerPoster,
  lucioBanner,
  lucioMark,
  lucioWordmark,
  lucioTote,
  modiBookCover,
  fervorKitchen,
  fervorDish,
  fervorSketch,
  fervorSauceOne,
  fervorSauce,
  fervorSauceThree,
  superNaatiOne,
  superNaatiTwo,
  superNaati,
  superNaatiFour,
  superNaatiFive,
  superNaatiSix,
  gheeRoast,
  gheeRoastDoodle,
  gheeRoastStory,
  eggCurry,
  arcaneStory,
  oppenheimerStory,
  flashStory,
  timeStory,
} as const;

export type SequentialProject = ArchiveArtwork & {
  story: string;
};

export const sequentialProjects: SequentialProject[] = [
  {
    src: ramayana,
    title: "Ramayana",
    descriptor: "Illustrated mythological cover",
    story: "A cover built around scale, action, and an immediate sense of narrative stakes.",
    context: "studio-archive",
  },
  {
    src: baali,
    title: "Kinchulka",
    descriptor: "Original comic cover",
    story: "Character, conflict, and atmosphere compressed into a single dramatic frame.",
    context: "studio-archive",
  },
  {
    src: idgah,
    title: "Premchand",
    descriptor: "Literary-adaptation cover",
    story: "A visual entry point for classic stories, balancing tenderness, period, and intrigue.",
    context: "studio-archive",
  },
  {
    src: modiBookCover,
    title: "101 Reasons Why I Will Vote for Modi",
    descriptor: "Published graphic storytelling",
    story: "A published graphic-novel project translating political communication into sequential form.",
    context: "founder-archive",
  },
];

export const sequentialStories: ArchiveArtwork[] = [
  { src: ramayana, title: "Ramayana", descriptor: "Illustrated cover", context: "studio-archive" },
  { src: baali, title: "Kinchulka", descriptor: "Comic cover", context: "studio-archive" },
  { src: idgah, title: "Premchand", descriptor: "Literary adaptation cover", context: "studio-archive" },
  { src: moonlitStoryboard, title: "Moonlit Forest", descriptor: "Storyboard development", context: "studio-archive" },
  { src: pandavasStoryboard, title: "Night Journey", descriptor: "Sequential pencil study", context: "studio-archive" },
];

export const founderIdentityWork: ArchiveArtwork[] = [
  { src: lucioBanner, title: "Lucio", descriptor: "Founding identity", context: "founder-archive" },
  { src: fervorSketch, title: "Fervor", descriptor: "Illustration and communication", context: "founder-archive" },
  { src: superNaati, title: "SuperNaati", descriptor: "Culture-led campaign", context: "founder-archive" },
];

export const visualStories: ArchiveArtwork[] = [
  { src: arcaneStory, title: "Arcane", descriptor: "Atmospheric visual story", context: "founder-archive" },
  { src: oppenheimerStory, title: "Oppenheimer", descriptor: "Editorial visual story", context: "founder-archive" },
  { src: flashStory, title: "The Flash", descriptor: "Science through narrative", context: "founder-archive" },
  { src: timeStory, title: "Why time feels faster", descriptor: "Illustrated reflection", context: "founder-archive" },
];
