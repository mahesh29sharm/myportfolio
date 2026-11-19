import type { Metadata } from "next";
import Image from "next/image";
import { ProjectFooter, ProjectNav } from "@/components/ProjectChrome";
import { asset } from "@/lib/archive";

export const metadata: Metadata = { title: "Imaginary Worlds — Mahesh" };
const posters = [["Einstein_Poster 1.png", "Einstein"], ["batman9 1.png", "Batman"], ["Oppie_Final copy 2 1.png", "Oppenheimer"]] as const;

export default function ImaginaryWorldsPage() {
  return (
    <main className="case-page poster-case-page">
      <ProjectNav tone="dark" />
      <section className="poster-case-intro case-shell"><p>06 · Poster making</p><h1>One image.<br />A whole universe.</h1><p>Portraits built from the atmosphere around a person—not simply their likeness.</p></section>
      <section className="poster-exhibition case-shell">{posters.map(([name, title], index) => <article key={name}><figure><Image src={asset(`Posters/${name}`)} alt={`${title} illustrated poster`} width={1755} height={2481} sizes="(max-width: 700px) 86vw, 45vw" /></figure><div><span>0{index + 1}</span><h2>{title}</h2></div></article>)}</section>
      <section className="poster-folders case-shell">{["Folder.png", "Folder-1.png", "Folder-2.png"].map((name, index) => <figure key={name}><Image src={asset(`Posters/${name}`)} alt={`Poster presentation folder ${index + 1}`} width={4096} height={3072} sizes="31vw" /></figure>)}</section>
      <ProjectFooter number="06" nextTitle="SuperNaati" nextHref="/work/supernaati" />
    </main>
  );
}
