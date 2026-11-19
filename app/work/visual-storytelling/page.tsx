import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { VisualStoryCarousel } from "@/components/VisualStoryCarousel";
import { asset } from "@/lib/archive";

export const metadata: Metadata = {
  title: "Visual Storytelling — Mahesh",
  description: "Sequential visual stories by Mahesh, beginning with The Multiverse of Shree Ram.",
};

export default function VisualStorytellingPage() {
  return (
    <main id="top" className="visual-project-page">
      <header className="project-nav">
        <Link href="/" className="project-wordmark">Mahesh <span>Portfolio</span></Link>
        <Link href="/#work">Back to the gallery</Link>
      </header>

      <section className="visual-project-hero" aria-labelledby="visual-project-title">
        <div className="visual-project-heading">
          <p>01 · Visual storytelling</p>
          <h1 id="visual-project-title">Ideas made to<br /><em>unfold.</em></h1>
        </div>
        <div className="visual-project-intro">
          <p>I use sequence, atmosphere, and visual metaphor to turn information into a journey—something people want to keep moving through.</p>
          <dl>
            <div><dt>Practice</dt><dd>Art direction, illustration, narrative design</dd></div>
            <div><dt>Format</dt><dd>Editorial carousel and sequential storytelling</dd></div>
          </dl>
        </div>
        <div className="visual-project-cover">
          <Image src={asset("Multiverse of Shree Ram/shree ram.png")} alt="The Multiverse of Shree Ram illustrated cover" fill priority sizes="(max-width: 760px) 86vw, 36vw" />
        </div>
      </section>

      <section className="visual-project-player" aria-label="Visual storytelling projects">
        <div className="visual-player-heading">
          <p>Five stories · Forty-three frames</p>
          <h2>Start with Ramayan.<br />Then travel elsewhere.</h2>
        </div>
        <VisualStoryCarousel />
      </section>

      <section className="visual-project-method" aria-labelledby="method-title">
        <p>How I approach the work</p>
        <h2 id="method-title">The story decides<br />what the design needs.</h2>
        <div>
          <article><span>01</span><h3>Find the world</h3><p>Every story begins with a visual atmosphere strong enough to hold the idea.</p></article>
          <article><span>02</span><h3>Build the rhythm</h3><p>Each frame earns the swipe by changing the pace, scale, or point of view.</p></article>
          <article><span>03</span><h3>Leave a trace</h3><p>The goal is not just clarity. It is an image or feeling that remains after the explanation ends.</p></article>
        </div>
      </section>

      <footer className="visual-project-footer">
        <p>End of project 01</p>
        <Link href="/#work">Return to the gallery <span>→</span></Link>
      </footer>
    </main>
  );
}
