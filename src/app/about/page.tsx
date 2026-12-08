import { PageFooter } from "@/components/PageFrame";

const approach = [
  "With a foundation in Computer Science and a concentration in Artificial Intelligence, my interests lie in the development, evaluation, and application of intelligent technologies. I approach technical challenges with an emphasis on analytical rigor, purposeful design, and a thorough understanding of the systems behind the solution. I am particularly interested in how computational methods, data, and software architecture can be applied to complex problems and translated into effective, practical technologies.",
  "My research examines the security, privacy, usability, and adoption challenges of decentralized identity systems. Through this work, I have developed experience in technical literature analysis, comparative evaluation, research synthesis, and the structured assessment of emerging technologies. I value research not only as a means of understanding existing systems, but also as a foundation for identifying limitations, evaluating alternatives, and informing better technical decisions.",
  "My approach to software engineering extends beyond implementation. I value the entire development lifecycle, from requirements analysis and system design to development, testing, and refinement. Across frontend and backend engineering, API integration, data modeling, machine learning, and data visualization, I place particular emphasis on precision, efficiency, maintainability, and usability. I am attentive to the details of system architecture and implementation, ensuring that each component serves a clear purpose, unnecessary complexity is avoided, and the overall solution remains cohesive and practical.",
  "I also value the intersection of technical execution and collaborative leadership. I enjoy organizing work, coordinating teams, and establishing direction while remaining actively involved in the technical process. I believe effective leadership requires more than delegation; it requires an understanding of the work itself, the ability to contribute where needed, and a commitment to helping a team produce its strongest results.",
  "My background in photography, editing, and visual storytelling has further shaped the way I approach my work. These disciplines have cultivated a strong sensitivity to composition, consistency, and detail, reinforcing my belief that seemingly minor decisions can have a significant impact on the final result. I bring that same attention and creative perspective to technology, balancing engineering precision with thoughtful design and clear communication.",
  "I am interested in opportunities across Artificial Intelligence, Machine Learning, Data Science, Software Engineering, and FinTech, particularly those that encourage continuous learning, technical exploration, and meaningful contributions. I strive to approach every project with intellectual curiosity, high standards, and a commitment to developing solutions that are not only functional, but efficient, intuitive, and purposeful.",
];

export default function AboutPage() {
  return (
    <main id="top" className="inner-page about-page">
      <div className="page-heading about-heading">
        <h1>About Me</h1>
      </div>
      <section className="prose-section about-approach" aria-label="My approach">
        <div>{approach.map((paragraph) => <p className="editorial-copy" key={paragraph}>{paragraph}</p>)}</div>
      </section>
      <section className="detail-band">
        <p className="eyebrow">Education</p>
        <h2>Rowan University</h2>
        <p className="editorial-copy">BSc in Computer Science<br />Concentration in Artificial Intelligence · December 2026</p>
      </section>
      <PageFooter />
    </main>
  );
}
