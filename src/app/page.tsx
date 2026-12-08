import Link from "next/link";
import Entrance from "@/components/Entrance";
import Portrait from "@/components/Portrait";

export default function Home() {
  return <main id="top"><Entrance />
    <section className="home-hero">
      <div className="home-copy"><h1>KAINAT ADEEL</h1><p className="hero-lede editorial-copy">BSc in Computer Science, Concentration in Artificial Intelligence</p><p className="identity-list">Computer Science · Artificial Intelligence · Cybersecurity Research · Visual Storytelling</p><p className="home-intro editorial-copy">Driven by curiosity, grounded in research, and focused on building technology with purpose.</p><div className="hero-actions"><Link className="button-dark" href="/projects">Explore my work ↗</Link><Link className="text-link" href="/research">View research <span>↗</span></Link><Link className="text-link" href="/contact">Contact me <span>↗</span></Link></div></div>
      <div className="portrait-frame"><Portrait /><p className="portrait-caption">Rowan University · Class of 2026</p></div>
    </section>
    <footer className="home-footer home-footer-compact"><Link href="/">Kainat Adeel</Link><small>© 2026 Kainat Adeel</small></footer>
  </main>;
}
