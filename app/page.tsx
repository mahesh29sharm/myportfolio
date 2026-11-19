import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/Navigation";
import { asset } from "@/lib/archive";

const projects = [
  { title: "Visual Storytelling", discipline: "The Multiverse of Shree Ram", cover: "Multiverse of Shree Ram/slice1.png", fit: "contain", mount: "#1d1213", href: "/work/visual-storytelling" },
  { title: "Brand identity for a startup that just raised $5 million", discipline: "Lucio", cover: "Lucio/Lucio Logo Text Dark 2.png", fit: "contain", mount: "#000000", href: "/work/lucio" },
  { title: "A graphic novel for Modi", discipline: "Published storytelling", cover: "Modi 101/fadnavis.jpg", fit: "contain", mount: "#30170f", href: "/work/modi" },
  { title: "Helping a vision come to reality for Fervor", discipline: "Food, culture & communication", cover: "Fervor/Post Updated 3 1.png", fit: "contain", mount: "#123c34", href: "/work/fervor" },
  { title: "Trace — A place to share passing thoughts", discipline: "Independent product experiment", cover: "Trace/home.png", fit: "contain", mount: "#0d1514", href: "/work/trace" },
  { title: "Imaginary worlds", discipline: "Poster making", cover: "Posters/Einstein_Poster 1.png", fit: "contain", mount: "#1a111c", href: "/work/imaginary-worlds" },
  { title: "SuperNaati", discipline: "Restaurant brand world", cover: "SuperNaati/Egg Curry.png", fit: "contain", mount: "#6b1d17", href: "/work/supernaati" },
  { title: "Symbols for a change", discipline: "Identity exploration", cover: "Symbols/Exploration 1.svg", fit: "contain", mount: "#f1dfd8", href: "/work/symbols-for-a-change" },
] as const;

export default function Home() {
  return (
    <main id="top" className="reference-home">
      <Navigation />

      <section className="reference-hero" aria-labelledby="hero-title">
        <div className="reference-portrait" aria-label="Mahesh and Vi">
          <div className="reference-photo">
            <Image src={asset("me/WhatsApp Image 2026-11-03 at 12.14.44.jpeg")} alt="Mahesh smiling on a train journey" fill priority sizes="(max-width: 760px) 36vw, 18vw" />
          </div>
          <div className="life-photo life-photo-table">
            <Image src={asset("me/WhatsApp Image 2026-11-03 at 12.12.33.jpeg")} alt="Mahesh's desk with plants, books, toys, and a laptop" fill priority sizes="(max-width: 760px) 42vw, 19vw" />
          </div>
          <div className="life-photo life-photo-lego">
            <Image src={asset("me/WhatsApp Image 2026-11-03 at 12.09.16.jpeg")} alt="A playful photograph of Lego characters" fill priority sizes="(max-width: 760px) 30vw, 14vw" />
          </div>
          <Image className="reference-illustration" src="/archive/mahesh-vi-hero.png" alt="Illustration of Mahesh with his cat Vi" width={1366} height={1151} priority sizes="(max-width: 760px) 94vw, 52vw" />
          <p className="vi-note">Supervised by Vi</p>
        </div>

        <div className="reference-intro">
          <p className="hello-label">Hello, my name is Mahesh.</p>
          <h1 id="hero-title">A creative designer<br />building on ideas.<br /><em>Crafting products<br />&amp; stories.</em></h1>
          <p className="reference-status">Curious. Learning new things. Still building.</p>
        </div>

        <a className="reference-down" href="#about">Meet the mind behind the work <span aria-hidden="true">↓</span></a>
      </section>

      <section id="about" className="reference-story" aria-labelledby="story-title">
        <div className="reference-story-copy">
          <h2 id="story-title">Engineer by training. Designer by choice.</h2>
          <p>A few pivotal decisions led me here — to a place where I get to live on ideas and do what I truly love. I believe design is more than aesthetics; it’s a language, and I’m always finding new ways to speak through it.</p>
          <p>From visual storytelling to brands and digital products, every experience has shaped how I see, think, and create — widening my lens and pushing each piece of work further than the last.</p>
          <p>And every single day, I’m still learning. Still building.</p>
        </div>
      </section>

      <section id="work" className="gallery-section" aria-labelledby="gallery-title">
        <div className="gallery-heading">
          <p>Selected work · 2021—2026</p>
          <h2 id="gallery-title">A small gallery of things I’ve made.</h2>
          <p>One image per project. The full stories come next.</p>
        </div>

        <div className="gallery-scroll" tabIndex={0} aria-label="Selected projects, scroll horizontally">
          <div className="gallery-wall">
            {projects.map((project, index) => {
              const piece = (
              <article className="gallery-piece">
                <div className="gallery-frame">
                  <div className="gallery-mat" style={{ backgroundColor: project.mount }}>
                    <Image src={asset(project.cover)} alt={`${project.title} project cover`} fill sizes="(max-width: 760px) 64vw, 20vw" style={{ objectFit: project.fit }} />
                  </div>
                </div>
                <div className="gallery-label">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{project.title}</h3><p>{project.discipline}</p></div>
                </div>
              </article>
              );

              return <Link className="gallery-project-link" href={project.href} key={project.title}>{piece}</Link>;
            })}
          </div>
        </div>
        <p className="gallery-hint">Scroll the gallery →</p>
      </section>

      <footer id="contact" className="reference-contact">
        <h2>Let’s build something<br />meaningful together?</h2>
        <p>Available for creative collaborations and ambitious digital projects.</p>
        <a className="reference-email" href="mailto:mahesh29sharm@gmail.com">mahesh29sharm@gmail.com</a>
        <a className="reference-button" href="mailto:mahesh29sharm@gmail.com">Start a conversation</a>
      </footer>
    </main>
  );
}
