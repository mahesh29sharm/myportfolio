import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectFooter, ProjectNav } from "@/components/ProjectChrome";
import { asset } from "@/lib/archive";

export const metadata: Metadata = { title: "Lucio Brand Identity — Mahesh" };

export default function LucioProjectPage() {
  return (
    <main className="case-page lucio-case-page">
      <ProjectNav tone="dark" />
      <section className="lucio-case-hero">
        <div><p>02 · Founding identity</p><h1>A visual centre<br />for legal intelligence.</h1></div>
        <div className="lucio-hero-mark"><Image src={asset("Lucio/Lucio Logo Text Dark 2.png")} alt="Lucio logo" fill priority sizes="70vw" /></div>
        <p className="lucio-hero-note">The early identity gave a young legal technology company a clear, credible foundation before the wider product system existed.</p>
      </section>

      <section className="lucio-positioning case-shell">
        <p className="case-kicker">The company today</p>
        <h2>Lawyer-built AI,<br />designed to disappear<br />into legal work.</h2>
        <div className="lucio-positioning-copy">
          <p>Lucio is now positioned as an AI-native workspace for lawyers across drafting, document review, research, Word, and Outlook. The brand needed to feel established without becoming traditional—and intelligent without relying on familiar AI clichés.</p>
          <Link href="https://www.lucioai.com/" target="_blank">Visit Lucio ↗</Link>
        </div>
      </section>

      <section className="lucio-system case-shell">
        <div className="lucio-system-grid">
          <figure className="lucio-square"><Image src={asset("Lucio/Lucio-Dark 1.png")} alt="Lucio symbol on dark green" fill sizes="45vw" /></figure>
          <figure className="lucio-square"><Image src={asset("Lucio/Lucio-Dark 2.png")} alt="Lucio symbol variation" fill sizes="45vw" /></figure>
          <figure className="lucio-wide"><Image src={asset("Lucio/Construction Banner Mockup.png")} alt="Lucio construction banner identity application" fill sizes="90vw" /></figure>
        </div>
      </section>

      <section className="lucio-applications case-shell">
        <header><p className="case-kicker">Identity in the world</p><h2>Quiet enough for law.<br />Distinct enough to lead.</h2></header>
        <figure><Image src={asset("Lucio/lucio-office-signage.png")} alt="Lucio identity applied as dimensional office signage" width={1536} height={877} sizes="92vw" /></figure>
        <div className="lucio-application-pair">
          <figure><Image src={asset("Lucio/lucio-stationery-mockup.png")} alt="Lucio identity applied to legal stationery and folios" width={1536} height={877} sizes="60vw" /></figure>
          <figure><Image src={asset("Lucio/Tote Bag.png")} alt="Lucio identity applied to a tote bag" width={4096} height={3072} sizes="35vw" /></figure>
        </div>
      </section>

      <section className="lucio-proof case-shell">
        <p className="case-kicker">Where it grew</p>
        <div><strong>$5M</strong><span>raised in 2025</span></div>
        <div><strong>200+</strong><span>organisations reported at announcement</span></div>
        <div><strong>3,000</strong><span>lawyers across nine jurisdictions reported at announcement</span></div>
        <p className="case-source">Company-reported figures from Lucio’s October 2025 funding announcement. <Link href="https://www.lucioai.com/news/news-lucio-raises-5m-to-build-ai-native-workspace-for-lawyers" target="_blank">Source ↗</Link></p>
      </section>
      <ProjectFooter number="02" nextTitle="A graphic novel for Modi" nextHref="/work/modi" />
    </main>
  );
}
