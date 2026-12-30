import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getWhatsAppContactHref } from "@/lib/whatsapp";
import { HospitalityProjectSection } from "./HospitalityProject";
import { hospitalityProjects, hospitalityServices } from "./hospitality-data";
import "./hospitality.css";

const email = "mahesh29sharm@gmail.com";
const deployedHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const metadataBase = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? (deployedHost ? `https://${deployedHost}` : "http://localhost:3000"),
);

export const metadata: Metadata = {
  metadataBase,
  title: "Authentic Hospitality Design | Design of Mahesh",
  description:
    "Thoughtful visual identity, menus, campaigns and customer research for restaurants and hospitality brands by Mahesh in Bangalore.",
  openGraph: {
    title: "Your food is real. Your story should be too.",
    description: "Authentic visual storytelling and design for restaurants, cafes and hospitality brands.",
    type: "website",
    url: "/hospitality",
    images: [{ url: "/hospitality/opengraph-image.jpg", width: 1200, height: 630, alt: "Authentic hospitality design by Design of Mahesh" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your food is real. Your story should be too.",
    description: "Authentic visual storytelling and design for hospitality brands.",
    images: ["/hospitality/opengraph-image.jpg"],
  },
};

export default function HospitalityPage() {
  const whatsAppHref = getWhatsAppContactHref();

  return (
    <main id="top" className="hospitality-page">
      <a className="hospitality-skip" href="#work">Skip to selected work</a>

      <header className="hospitality-nav">
        <Link className="hospitality-wordmark" href="/" aria-label="Design of Mahesh, main portfolio">Design of Mahesh</Link>
        <nav aria-label="Hospitality portfolio navigation">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#beyond">Beyond design</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="authenticity-hero" aria-labelledby="hospitality-title">
        <div className="authenticity-hero-copy">
          <p className="hospitality-eyebrow">Hospitality design · Bangalore, India</p>
          <h1 id="hospitality-title">
            <span>Your food is real.</span>
            <em>Your story should be too.</em>
          </h1>
          <p className="authenticity-lede">
            In an age of generated imagery, I help hospitality brands tell authentic stories through thoughtful
            design, art direction and an understanding of their customers.
          </p>
          <a className="authenticity-work-link" href="#work">Selected work <span aria-hidden="true">↓</span></a>
        </div>

        <aside className="research-notes" aria-label="Research on AI-generated food imagery">
          <article>
            <span>Research finding · 01</span>
            <p>In one study, labelled AI-generated food imagery reduced perceived value and increased negative word-of-mouth intentions compared with real photography.</p>
            <a href="https://doi.org/10.1108/BFJ-05-2025-0657" target="_blank" rel="noreferrer">British Food Journal, 2026 <span aria-hidden="true">↗</span></a>
          </article>
          <article>
            <span>Research finding · 02</span>
            <p>Another study found that an AI-generated label lowered perceived authenticity, expected taste and purchase intention, with a stronger effect at premium prices.</p>
            <a href="https://doi.org/10.1108/BFJ-08-2025-1101" target="_blank" rel="noreferrer">British Food Journal, 2026 <span aria-hidden="true">↗</span></a>
          </article>
          <p className="research-context">These are context-specific findings, not a claim that every use of generated imagery is harmful.</p>
        </aside>
      </section>

      <section id="work" className="selected-work" aria-labelledby="selected-work-title">
        <header className="selected-work-intro">
          <div>
            <p className="hospitality-eyebrow">Selected work · Four brand stories</p>
            <h2 id="selected-work-title">Each table has its own voice.</h2>
          </div>
          <p>Campaign and communication work created in collaboration with AJAN Media. Brand logos belong to their respective restaurants and were not designed by me.</p>
        </header>

        {hospitalityProjects.map((project) => <HospitalityProjectSection key={project.slug} project={project} />)}
      </section>

      <section id="services" className="hospitality-services" aria-labelledby="services-title">
        <header className="hospitality-section-heading">
          <p className="hospitality-eyebrow">Services</p>
          <h2 id="services-title">What we can create together.</h2>
        </header>

        <div className="service-grid">
          {hospitalityServices.map((service) => (
            <article key={service.name} className="service-item">
              <div className="service-illustration">
                <Image src={service.image.src} alt={service.image.alt} width={service.image.width} height={service.image.height} sizes="(max-width: 700px) 74vw, (max-width: 1000px) 38vw, 26vw" />
              </div>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <strong>{service.price}</strong>
            </article>
          ))}
        </div>
        <p className="service-scope-note">Final pricing depends on scope and complexity.</p>
      </section>

      <section id="beyond" className="beyond-design" aria-labelledby="beyond-title">
        <div className="beyond-intro">
          <p className="hospitality-eyebrow">Beyond design</p>
          <h2 id="beyond-title">Good design begins with understanding.</h2>
          <p>My background in product design and research helps me understand more than how a brand looks. I also explore how customers discover, experience and connect with businesses.</p>
        </div>

        <div className="capability-grid">
          {[
            "Customer understanding",
            "Customer feedback systems",
            "Market and competitor research",
            "Growth opportunities",
          ].map((title) => (
            <article key={title}><h3>{title}</h3></article>
          ))}
        </div>
      </section>

      <footer id="contact" className="hospitality-contact">
        <div className="contact-topline"><span>Bangalore · Available across India</span><a href="#top">Back to top ↑</a></div>
        <h2>Let&apos;s make something <em>good.</em></h2>
        <p>Opening a restaurant, launching a new menu or looking to improve your brand? Let&apos;s talk.</p>
        <div className="contact-actions">
          <a href={`mailto:${email}`}><span>Email</span><strong>{email}</strong><span aria-hidden="true">↗</span></a>
          {whatsAppHref && (
            <a href={whatsAppHref} target="_blank" rel="nofollow noreferrer"><span>WhatsApp</span><strong>Start a conversation</strong><span aria-hidden="true">↗</span></a>
          )}
        </div>
      </footer>
    </main>
  );
}
