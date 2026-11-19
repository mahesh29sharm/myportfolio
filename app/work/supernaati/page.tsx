import type { Metadata } from "next";
import Image from "next/image";
import { ProjectFooter, ProjectNav } from "@/components/ProjectChrome";
import { asset } from "@/lib/archive";

export const metadata: Metadata = { title: "SuperNaati — Mahesh" };
const lunch = ["slide1 2.png", "Slide2 1.png", "slide3 1.png", "slide4 1.png", "slide5 1.png", "slide6 1.png"];

export default function SuperNaatiPage() {
  return (
    <main className="case-page supernaati-case-page">
      <ProjectNav tone="dark" />
      <section className="supernaati-intro case-shell"><p>07 · Restaurant brand world</p><h1>Food with<br />an accent.</h1><p>A loud, local visual language shaped by appetite, familiar phrases, and the pleasure of not smoothing everything out.</p></section>
      <section className="supernaati-marquee"><Image src={asset("SuperNaati/Egg Curry.png")} alt="SuperNaati Egg Curry campaign artwork" width={2160} height={1350} priority sizes="100vw" /></section>
      <section className="supernaati-grid case-shell">{lunch.map((name, index) => <figure key={name}><Image src={asset(`SuperNaati/Lunch Language/${name}`)} alt={`SuperNaati Lunch Language artwork ${index + 1}`} width={1080} height={1350} sizes="(max-width: 700px) 82vw, 30vw" /></figure>)}</section>
      <section className="supernaati-secondary case-shell"><figure><Image src={asset("SuperNaati/Beegara Oota.jpg")} alt="SuperNaati Beegara Oota artwork" width={1080} height={1350} sizes="42vw" /></figure><div>{["cover 1.png", "doodle-slide1 1.png", "v2-slide2 1.png"].map((name, index) => <figure key={name}><Image src={asset(`SuperNaati/Ghee Roast/${name}`)} alt={`SuperNaati Ghee Roast artwork ${index + 1}`} width={1080} height={1350} sizes="24vw" /></figure>)}</div></section>
      <ProjectFooter number="07" nextTitle="Symbols for a change" nextHref="/work/symbols-for-a-change" />
    </main>
  );
}
