import type { Metadata } from "next";
import Image from "next/image";
import { ProjectFooter, ProjectNav } from "@/components/ProjectChrome";
import { asset } from "@/lib/archive";

export const metadata: Metadata = { title: "Symbols for a Change — Mahesh" };
const symbols = [["Exploration 1.svg", "Exploration"], ["Growth 1.svg", "Growth"], ["Fitness 1.svg", "Fitness"], ["Flower 1.svg", "Nature"], ["Prosperity 1.svg", "Prosperity"], ["Ring 1.svg", "Continuity"], ["Group.svg", "Community"]] as const;

export default function SymbolsPage() {
  return (
    <main className="case-page symbols-case-page">
      <ProjectNav />
      <section className="symbols-intro case-shell"><p>08 · Identity exploration</p><h1>How little form<br />can hold an idea?</h1><p>An exploration of symbols for movement, health, growth, prosperity, nature, and collective change.</p></section>
      <section className="symbol-field case-shell">{symbols.map(([name, title], index) => <article key={name}><span>0{index + 1}</span><figure><Image src={asset(`Symbols/${name}`)} alt={`${title} symbol exploration`} fill sizes="(max-width: 700px) 42vw, 22vw" /></figure><h2>{title}</h2></article>)}</section>
      <section className="symbols-note case-shell"><p>Exploratory symbol directions created through Yaas Media. Presented as process and visual investigation; not selected or produced identity marks.</p></section>
      <ProjectFooter number="08" nextTitle="Visual Storytelling" nextHref="/work/visual-storytelling" />
    </main>
  );
}
