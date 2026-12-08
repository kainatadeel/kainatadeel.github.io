import Link from "next/link";
import { PageHeading, PageFooter } from "@/components/PageFrame";
import SignatureLogo from "@/components/SignatureLogo";

const spaces = [
  { href: "/creative/video-editor", label: "Video Editor", caption: "Post-production and editing", symbol: "edit" },
  { href: "/creative/photographer", label: "Photographer", caption: "Original still photographs", symbol: "photo" },
  { href: "/creative/videographer", label: "Videographer", caption: "Production and visual stories", symbol: "film" },
];

function FolderIcon({ symbol }: { symbol: string }) {
  return <svg className="folder-icon" viewBox="0 0 72 62" aria-hidden="true"><path className="folder-shape" d="M5 13V9Q5 5 9 5H29L36 12H63Q67 12 67 16V52Q67 56 63 56H9Q5 56 5 52Z"/><path className="folder-edge" d="M7 19H65"/>{symbol === "edit" ? <><path className="folder-mark" d="M29 28L46 37L29 46Z"/><path className="folder-detail" d="M29 28L46 37L29 46Z"/></> : symbol === "photo" ? <><circle className="folder-mark" cx="37" cy="38" r="11"/><circle className="folder-detail-fill" cx="37" cy="38" r="5"/><path className="folder-detail" d="M37 27V32M47 33L43 35M47 43L43 41M37 49V44M27 43L31 41M27 33L31 35"/></> : <><rect className="folder-mark" x="26" y="28" width="22" height="18" rx="2"/><path className="folder-detail" d="M31 28L34 23H41L44 28M33 37L37 40L42 34"/></>}</svg>;
}

export default function CreativePage() {
  return <main id="top" className="inner-page creative-page"><PageHeading title="A workspace for visual storytelling." intro="Editing, photography, and video production each ask for a different way of seeing. Choose a workspace to explore that part of my practice." />
    <section className="creative-intro"><p className="editorial-copy">My experience includes independent content creation and editing, sponsored campaigns and brand partnerships, and client-facing editing for Rubai’yaat.</p></section>
    <div className="laptop-stage" aria-label="Creative desktop workspace">
      <div className="laptop-screen"><div className="desktop-topbar">CREATIVE WORKSPACE / SELECT A COLLECTION</div><div className="desktop-folders">{spaces.map((space) => <Link className="desktop-folder" key={space.href} href={space.href}><FolderIcon symbol={space.symbol}/><span className="folder-copy"><strong>{space.label}</strong><small>{space.caption}</small></span><span className="folder-arrow" aria-hidden="true">↗</span></Link>)}</div><div className="desktop-dock"><SignatureLogo className="desktop-signature"/></div></div><div className="laptop-base"><span/></div>
    </div>
    <PageFooter /></main>;
}
