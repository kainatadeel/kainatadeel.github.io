"use client";

import { useState, type ReactNode } from "react";

type ProjectAccordionProps = {
  id: string;
  children: ReactNode;
};

export default function ProjectAccordion({ id, children }: ProjectAccordionProps) {
  const [open, setOpen] = useState(false);
  const triggerId = `${id}-trigger`;
  const panelId = `${id}-panel`;

  return (
    <div className={`project-accordion${open ? " is-open" : ""}`}>
      <button
        className="project-accordion-trigger"
        id={triggerId}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      >
        <span>Responsibilities &amp; Approach</span>
        <span className="project-accordion-icon" aria-hidden="true" />
      </button>
      <div
        className="project-accordion-panel"
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        aria-hidden={!open}
      >
        <div className="project-accordion-inner">{children}</div>
      </div>
    </div>
  );
}
