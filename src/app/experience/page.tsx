import { PageHeading, PageFooter } from "@/components/PageFrame";

type Experience = {
  title: string;
  organization: string;
  date: string;
  employmentType?: string;
  location?: string;
  workArrangement?: string;
  paragraphs: string[];
};

const roles: Experience[] = [
  {
    title: "Creative Content Editor",
    organization: "Rubai’yaat",
    date: "September 2026 – Present",
    paragraphs: [
      "Edited client-facing video using DaVinci Resolve and CapCut, including color grading, LUTs, stabilization, transitions, and audio editing.",
      "Translated briefs and visual references into short-form video, graphics, and promotional assets; researched industry and competitor trends.",
    ],
  },
  {
    title: "Technology Assistant Instructor",
    organization: "Black Rocket Productions",
    employmentType: "Internship",
    date: "February 2026 – August 2026",
    location: "Princeton, New Jersey, United States",
    workArrangement: "On-site",
    paragraphs: [
      "Provided technical instruction and hands-on support to students aged 8–15 in technology and STEM programs.",
      "Assisted with troubleshooting software and hardware issues, guiding students toward effective solutions.",
      "Supported hands-on projects, demonstrated course software, and adapted instruction to varying skill levels.",
      "Diagnosed and resolved classroom technology issues to maintain project momentum and minimize disruptions.",
    ],
  },
  {
    title: "Software Engineer | Scrum Lead",
    organization: "Northeast Precast",
    employmentType: "Internship",
    date: "September 2025 – December 2025",
    paragraphs: [
      "Served as Scrum Lead and led a 10-week Agile development cycle to build an automated PDF parsing system that extracts structured fabrication data from engineering drawings, reducing manual entry errors and processing time.",
      "Applied Agile development practices to deliver a production-ready solution that streamlined engineering workflows and reduced manual processing time.",
    ],
  },
  {
    title: "Student Researcher",
    organization: "Advanced Cyber Systems and Usable Security Lab · Rowan University",
    date: "July 2025 – December 2026",
    paragraphs: [
      "Co-authored a Systematization of Knowledge paper analyzing 47 publications and 12 decentralized identity systems.",
      "Evaluated security, usability, and adoption challenges; researched decentralized authentication, blockchain-based identity architectures, and privacy-preserving credentials.",
      "Collaborated with faculty and graduate researchers on a structured taxonomy of challenges and research directions.",
    ],
  },
  {
    title: "Technology Specialist",
    organization: "Rowan University · Computer Science Department",
    date: "January 2025 – December 2026",
    paragraphs: [
      "Diagnosed and resolved hardware and software issues across Linux and Windows systems.",
      "Supported 3D printers, scanners, and Raspberry Pi environments; conducted root-cause analysis of recurring failures and maintained hardware and operating system environments.",
    ],
  },
  {
    title: "Content Creator, Video Editor & Digital Marketing Specialist",
    organization: "Independent",
    date: "2023 – Present",
    paragraphs: [
      "Conceptualized, filmed, and edited short-form content from ideation through delivery, including sponsored campaigns and brand partnerships.",
      "Developed social media strategies, researched platform trends and competitors, translated brand briefs into multimedia content, and managed communications, campaign deliverables, revisions, deadlines, and publishing schedules.",
    ],
  },
  {
    title: "Substitute Teacher Assistant",
    organization: "ESS",
    employmentType: "Part-time",
    date: "October 2023 – June 2025",
    paragraphs: [
      "Supported classroom instruction across multiple school districts, adapting to different classroom environments, instructional requirements, and student needs.",
      "Maintained classroom continuity by adjusting teaching approaches and providing individualized support to students with varying learning requirements.",
    ],
  },
  {
    title: "Building Attendant",
    organization: "The Community House of Moorestown",
    employmentType: "Part-time",
    date: "June 2022 – November 2024",
    workArrangement: "On-site",
    paragraphs: [
      "Managed reception and building operations during events, overseeing opening and closing procedures and assisting event hosts and guests.",
      "Coordinated visitor access, responded to phone inquiries, and handled unexpected operational needs to maintain smooth event operations.",
    ],
  },
  {
    title: "1-on-1 Tutor / General Tutor",
    organization: "Kumon North America, Inc.",
    employmentType: "Part-time",
    date: "March 2020 – December 2021",
    location: "Moorestown, New Jersey, United States",
    workArrangement: "On-site",
    paragraphs: [
      "Provided individualized tutoring and general academic support to students.",
      "Assisted with grading, instructional activities, and one-on-one tutoring for younger students.",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <main id="top" className="inner-page">
      <PageHeading
        title="A practice built across disciplines."
        intro="Technical support, research, software, and creative production have each taught me a different way to approach a problem and bring work to completion."
      />
      <section className="role-list" aria-label="Professional experience">
        {roles.map((role) => (
          <article className="role-entry" key={role.title}>
            <div>
              <h2>{role.title}</h2>
              <p className="role-org">
                <span>{role.organization}</span>
                {role.employmentType && <span>{role.employmentType}</span>}
                {role.location && <span>{role.location}</span>}
                {role.workArrangement && <span>{role.workArrangement}</span>}
              </p>
              <p className="role-date">{role.date}</p>
              {role.paragraphs.map((paragraph) => (
                <p className="editorial-copy" key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </section>
      <section className="leadership-section">
        <p className="eyebrow">Campus leadership</p>
        <h2>Community and participation</h2>
        <div className="leadership-list">
          <p><strong>Founder</strong><span>Women in STEM Empowerment (WiSE)</span></p>
          <p><strong>Senator</strong><span>Association for Computing Machinery (ACM)</span></p>
          <p><strong>Secretary</strong><span>Society of Women Engineers (SWE)</span></p>
          <p><strong>Event Coordinator / Vice President</strong><span>Muslim Student Association (MSA)</span></p>
        </div>
        <p>Assisted with departmental Tech Day events, including technical panels and student engagement.</p>
      </section>
      <PageFooter />
    </main>
  );
}
