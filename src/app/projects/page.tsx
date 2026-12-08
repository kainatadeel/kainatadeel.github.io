import { PageHeading, PageFooter } from "@/components/PageFrame";
import ProjectAccordion from "@/components/ProjectAccordion";

const projects = [
  {
    title: "MindGrid",
    role: "Team Lead & Full-Stack Developer",
    organization: "Rowan University",
    date: "September 2026",
    dateTime: "2026-09",
    overview: "A full-stack cognitive assessment platform designed to evaluate visuospatial processing through interactive workflows, structured response collection, and performance scoring.",
    details: [
      "Led end-to-end development, coordinating team deliverables, development milestones, and task assignments.",
      "Implemented backend processing with Django and Python and interactive frontend interfaces with JavaScript, HTML, and CSS.",
      "Designed database architecture and structured data models for assessment sessions, user responses, scoring, and performance results.",
      "Developed interactive assessment workflows for organized response collection and performance scoring.",
      "Coordinated version control, code integration, and collaborative development through GitHub and GitHub Desktop.",
      "Balanced hands-on implementation with project planning, team coordination, and iterative development.",
    ],
    technologies: ["Django", "Python", "JavaScript", "HTML", "CSS", "GitHub", "GitHub Desktop", "Database Design", "Full-Stack Development", "Agile Project Coordination"],
  },
  {
    title: "Diet Dude",
    role: "Full-Stack Developer",
    organization: "Rowan University",
    date: "May 2026",
    dateTime: "2026-05",
    overview: "An AI-powered meal-planning application that generates personalized recipe recommendations and grocery lists from user preferences, dietary constraints, and available ingredients.",
    details: [
      "Developed a React and TypeScript frontend with Python backend services and PostgreSQL for persistent data management.",
      "Integrated Google’s Gemini API to support conversational interactions and personalized meal-planning workflows.",
      "Built backend workflows that apply user preferences, dietary constraints, and available ingredients to recipe retrieval, recommendations, and grocery-list generation.",
      "Used Docker to containerize application components and support reproducible development and deployment environments.",
    ],
    technologies: ["React", "TypeScript", "Python", "PostgreSQL", "Gemini API", "Docker", "REST/API Integration", "Full-Stack Development"],
  },
  {
    title: "Technical Drawing Data Extraction System",
    role: "Scrum Lead",
    organization: "Northeast Precast",
    date: "December 2025",
    dateTime: "2025-12",
    overview: "An automated document-processing system that extracts structured fabrication information from PDF technical drawings to reduce manual data entry and improve information retrieval.",
    details: [
      "Led a 10-week Agile development cycle, coordinating team responsibilities, development progress, and project deliverables.",
      "Implemented a C#/.NET 9 backend using PDFSharp to extract project identifiers, piece marks, and weight information from engineering drawings.",
      "Developed geometry-recognition logic to identify relationships between form and section views; this supports potential future AI enhancements, which were not implemented.",
      "Built a Blazor frontend for drawing upload, extracted-data validation, and JSON or CSV export.",
      "Implemented error handling and structured ILogger logging to improve traceability and debugging.",
      "Achieved 97% extraction accuracy in the documented implementation.",
    ],
    technologies: ["C#", ".NET 9", "PDFSharp", "Blazor", "JSON", "CSV", "ILogger", "PDF Processing", "Data Extraction", "Agile/Scrum"],
  },
  {
    title: "Bird Call Classification & Interactive Data Visualization",
    role: "Developer & Data Analyst",
    organization: "Rowan University",
    date: "May 2026",
    dateTime: "2026-05",
    overview: "A machine-learning and visualization system combining acoustic feature extraction, supervised classification, and temporal analysis of bird sightings.",
    details: [
      "Developed a Python workflow to classify bird vocalizations and analyze bird-sighting patterns.",
      "Extracted Mel-Frequency Cepstral Coefficients (MFCCs) from audio recordings to represent distinguishing acoustic characteristics.",
      "Implemented a Random Forest classifier to predict species from audio and return the three highest-ranked predictions with associated error estimates.",
      "Built interactive D3.js heat maps to explore sighting patterns, species distributions, and temporal trends.",
    ],
    technologies: ["Python", "MFCC Feature Extraction", "Random Forest", "Machine Learning", "D3.js", "Data Visualization", "Acoustic Analysis"],
  },
];

export default function ProjectsPage() {
  return (
    <main id="top" className="inner-page projects-page">
      <PageHeading
        title="Where technical curiosity becomes practical innovation."
        intro="Applied engineering across intelligent systems, machine learning architectures, full-stack applications, and data-driven technologies."
      />
      <section className="project-page-list" aria-label="Selected projects">
        {projects.map((project, index) => (
          <article className="project-entry" key={project.title}>
            <h2>{project.title}</h2>
            <p className="project-role-line">
              <span>{project.role}</span>
              <span className="project-meta-divider" aria-hidden="true">·</span>
              <span>{project.organization}</span>
              <span className="project-meta-divider" aria-hidden="true">·</span>
              <time dateTime={project.dateTime}>{project.date}</time>
            </p>
            <p className="project-summary editorial-copy">{project.overview}</p>
            <ProjectAccordion id={`project-${index + 1}`}>
              <ul className="project-detail-list">
                {project.details.map((detail) => <li className="editorial-copy" key={detail}>{detail}</li>)}
              </ul>
            </ProjectAccordion>
            <div className="project-technologies">
              <p>Technologies &amp; Methods</p>
              <ul className="tech-list">
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </section>
      <PageFooter />
    </main>
  );
}
