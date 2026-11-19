import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectFooter, ProjectNav } from "@/components/ProjectChrome";
import { asset } from "@/lib/archive";

export const metadata: Metadata = { title: "101 Reasons — Graphic Novel Case Study" };

const publicLife = [
  ["fadnavis.jpg", "The book documented with Devendra Fadnavis"],
  ["rajnath.jpg", "The publication documented with Rajnath Singh"],
  ["arnab.jpg", "The publication documented with Arnab Goswami"],
  ["bansuri.jpg", "The publication documented with Bansuri Swaraj"],
  ["sudhanshu.jpg", "The publication documented with Sudhanshu Trivedi"],
] as const;

export default function ModiProjectPage() {
  return (
    <main className="case-page modi-case-page">
      <ProjectNav />
      <section className="modi-hero case-shell">
        <div className="modi-hero-copy"><p>03 · Published graphic storytelling</p><h1>Ten chapters.<br />Ten art styles.<br />One public object.</h1><p>A 2024 political graphic novel designed to make a decade of policy commentary approachable to first-time voters through sequence, character, data, and visual change.</p></div>
        <figure><Image src={asset("Modi 101/slide5 2.png")} alt="101 Reasons Why I Will Vote for Modi graphic novel artwork" fill priority sizes="48vw" /></figure>
      </section>

      <section className="modi-brief case-shell">
        <p className="case-kicker">The brief</p>
        <h2>Make serious political commentary feel readable to a generation raised on visual media.</h2>
        <div><p>The book frames 101 arguments as a conversation and moves through policy areas including healthcare, agriculture, education, defence, foreign policy, infrastructure, jobs, and culture.</p><p>The design system deliberately changes its visual language chapter by chapter. Manga, ink wash, watercolour, realism, and other modes help each subject find an appropriate tone while the larger narrative remains coherent.</p></div>
      </section>

      <section className="modi-styles case-shell">
        <header><p className="case-kicker">The visual strategy</p><h2>Difference became the system.</h2></header>
        <div>
          {["images 2.png", "images (2) 1.png", "images (3) 1.png"].map((name, index) => <figure key={name}><Image src={asset(`Modi 101/${name}`)} alt={`Graphic novel art-style sample ${index + 1}`} fill sizes="30vw" /></figure>)}
        </div>
      </section>

      <section className="modi-impact case-shell">
        <p className="case-kicker">Reach &amp; impact</p>
        <div><strong>101</strong><span>colleges</span></div>
        <div><strong>28</strong><span>states</span></div>
        <div><strong>10</strong><span>chapter-specific art styles</span></div>
        <div><strong>223+</strong><span>published pages</span></div>
        <p>The book launched simultaneously across 101 colleges in 28 states on 5 April 2024 and received recognition from the India Book of Records as the first comic book launched on voting. It also received feature coverage from national publications including ThePrint and Deccan Herald.</p>
        <div className="modi-source-links"><Link href="https://indiabookofrecords.in/first-comic-book-launched-on-voting/" target="_blank">India Book of Records ↗</Link><Link href="https://theprint.in/feature/yogi-biographer-gives-young-indians-101-reasons-to-vote-for-modi-in-comic-form/2020756/" target="_blank">ThePrint feature ↗</Link><Link href="https://www.deccanherald.com/india/new-graphic-novel-gives-101-reasons-to-vote-for-pm-modi-2941451" target="_blank">Deccan Herald ↗</Link></div>
      </section>

      <section className="modi-public-life case-shell">
        <header><p className="case-kicker">The public life of the book</p><h2>From designed object<br />to documented circulation.</h2></header>
        <div>{publicLife.map(([name, alt]) => <figure key={name}><Image src={asset(`Modi 101/${name}`)} alt={alt} fill sizes="(max-width: 700px) 86vw, 31vw" /></figure>)}</div>
        <p>These photographs document the publication in circulation. They are presented as evidence of visibility, not as personal endorsements of the designer or portfolio.</p>
      </section>
      <ProjectFooter number="03" nextTitle="Fervor" nextHref="/work/fervor" />
    </main>
  );
}
