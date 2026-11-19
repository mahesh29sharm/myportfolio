import Link from "next/link";

export function ProjectNav({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <header className={`case-nav case-nav-${tone}`}>
      <Link href="/" className="case-wordmark">Mahesh <span>Portfolio</span></Link>
      <Link href="/#work">Back to the gallery</Link>
    </header>
  );
}

export function ProjectFooter({ number, nextTitle, nextHref }: { number: string; nextTitle: string; nextHref: string }) {
  return (
    <footer className="case-footer">
      <p>End of project {number}</p>
      <Link href={nextHref}><span>Next project</span>{nextTitle}<b aria-hidden="true">→</b></Link>
    </footer>
  );
}
