import { PageHeading, PageFooter } from "@/components/PageFrame";

const paperUrl = "https://dl.acm.org/doi/10.1145/3750555.3811903";
const orcidUrl = "https://orcid.org/0009-0004-7110-8673";

export default function ResearchPage() {
  return <main id="top" className="inner-page research-page"><PageHeading title="Research & Publication" intro="A systematization examining how decentralized identity systems work, and the challenges that shape their adoption." />
    <article className="featured-paper"><p className="paper-label">Systematization of Knowledge · Published</p><h2>SoK: Self-Sovereign<br/><em>Digital Identities</em></h2><p className="paper-authors">Sushanth Ambati · Kainat Adeel · Jack Myers · Nikolay Ivanov</p><p className="paper-venue">31st ACM Symposium on Access Control Models and Technologies (SACMAT 2026)</p><p className="editorial-copy">Co-authored with faculty, graduate researchers, and lab collaborators, this SoK comparatively evaluates decentralized identity architectures across 12 systems through analysis of 47 publications. The collaborative study examines security, privacy, usability, adoption, and emerging technologies, and develops a structured taxonomy of challenges and research directions. Accepted at ACM SACMAT 2026, the work places these findings in the context of the design choices shaping decentralized identity systems.</p><div className="paper-actions"><a className="publication-link" href={paperUrl} target="_blank" rel="noreferrer">View publication <span>↗</span></a><span className="doi-link">DOI: 10.1145/3750555.3811903</span></div><div className="paper-foot"><span>Published</span><a href={orcidUrl} target="_blank" rel="noreferrer">ORCID profile · 0009-0004-7110-8673 ↗</a></div></article>
    <PageFooter /></main>;
}
