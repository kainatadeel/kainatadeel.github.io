import Link from "next/link";

export function PageHeading({ title, intro }: { title: string; intro: string }) {
  return <div className="page-heading"><h1>{title}</h1><p className="page-intro editorial-copy">{intro}</p></div>;
}

export function PageFooter() {
  return <footer className="page-footer"><Link className="footer-brand" href="/">Kainat Adeel</Link><Link href="/contact">Get in touch ↗</Link><a href="#top">Back to top ↑</a></footer>;
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="text-link" href={href}>{children}<span>↗</span></Link>;
}
