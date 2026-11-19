import type { Metadata } from "next";
import Image from "next/image";
import { ProjectFooter, ProjectNav } from "@/components/ProjectChrome";
import { asset } from "@/lib/archive";

export const metadata: Metadata = { title: "Trace — Mahesh" };
const screens = ["home.png", "topic-list.png", "topic-detail.png", "thread.png", "replies.png", "reactions.png", "write.png", "story-continuation.png"];

export default function TraceProjectPage() {
  return (
    <main className="case-page trace-case-page">
      <ProjectNav tone="dark" />
      <section className="trace-hero case-shell"><p>05 · Independent product</p><h1>A place for thoughts<br />that do not need<br />to become posts.</h1><p>Trace explored a softer kind of social space: small observations, continuations, reactions, and threads that could grow without the pressure of performance.</p></section>
      <section className="trace-screen-run" aria-label="Trace product screens">{screens.map((name, index) => <figure key={name}><Image src={asset(`Trace/${name}`)} alt={`Trace interface screen ${index + 1}`} width={366} height={722} sizes="(max-width: 700px) 68vw, 22vw" /></figure>)}</section>
      <section className="trace-principles case-shell"><p className="case-kicker">Product principles</p><div><article><span>01</span><h2>Start small</h2><p>A passing thought should not need a polished caption or finished argument.</p></article><article><span>02</span><h2>Let ideas continue</h2><p>Replies and continuations create paths through thought rather than a single performative feed.</p></article><article><span>03</span><h2>Keep it human</h2><p>Reactions remain lightweight so conversation stays more important than metrics.</p></article></div></section>
      <ProjectFooter number="05" nextTitle="Imaginary worlds" nextHref="/work/imaginary-worlds" />
    </main>
  );
}
