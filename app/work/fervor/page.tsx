import type { Metadata } from "next";
import Image from "next/image";
import { ProjectFooter, ProjectNav } from "@/components/ProjectChrome";
import { asset } from "@/lib/archive";

export const metadata: Metadata = { title: "Fervor — Mahesh" };

export default function FervorProjectPage() {
  return (
    <main className="case-page fervor-case-page">
      <ProjectNav tone="dark" />
      <section className="fervor-hero case-shell"><div><p>04 · Food, culture &amp; communication</p><h1>Helping a vision<br />become visible.</h1><p>Fervor began with the thinking already present in a kitchen: ingredients, process, plating, memory. The design work gave that thinking a visual form.</p></div><figure><Image src={asset("Fervor/Post Updated 3 1.png")} alt="Fervor open sketchbook food study" fill priority sizes="58vw" /></figure></section>
      <section className="fervor-process case-shell"><header><p className="case-kicker">Process before polish</p><h2>The sketchbook became the interface.</h2></header><figure><Image src={asset("Fervor/Sketch 1.png")} alt="Fervor sketchbook development" width={1348} height={758} sizes="92vw" /></figure><div className="fervor-process-pair"><figure><Image src={asset("Fervor/Kitchen Post 3 1.png")} alt="Fervor kitchen process illustration" width={1347} height={758} sizes="46vw" /></figure><figure><Image src={asset("Fervor/Kitchen Post 1 1.png")} alt="Fervor kitchen communication artwork" width={1920} height={1080} sizes="46vw" /></figure></div></section>
      <section className="fervor-sauce case-shell"><header><p className="case-kicker">Information made appetising</p><h2>Ingredients, explained<br />without becoming clinical.</h2></header><div>{["post2.1 slide1 1.png", "post2.1 slide2 1.png", "post2.1 slide3 1.png"].map((name, index) => <figure key={name}><Image src={asset(`Fervor/${name}`)} alt={`Fervor ingredient story ${index + 1}`} width={870} height={1087} sizes="30vw" /></figure>)}</div></section>
      <ProjectFooter number="04" nextTitle="Trace" nextHref="/work/trace" />
    </main>
  );
}
