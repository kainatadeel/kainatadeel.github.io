import { PageHeading, PageFooter } from "@/components/PageFrame";

export default function ContactPage() {
  return <main id="top" className="inner-page contact-page"><PageHeading title="Let’s start a conversation." intro="For opportunities and collaborations in AI, machine learning, data, software engineering, research, and creative media, you can reach me here." />
    <section className="contact-details"><a href="mailto:kainat.adeel22@gmail.com"><span>Email</span>kainat.adeel22@gmail.com ↗</a><a href="https://linkedin.com/in/kainat-adeel" target="_blank" rel="noreferrer"><span>LinkedIn</span>linkedin.com/in/kainat-adeel ↗</a><a href="https://github.com/kainatadeel" target="_blank" rel="noreferrer"><span>GitHub</span>github.com/kainatadeel ↗</a></section><PageFooter /></main>;
}
