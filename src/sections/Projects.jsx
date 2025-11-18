// src/sections/Projects.jsx
import React from "react";
import SectionHeader from "../components/common/SectionHeader.jsx";
import { projects } from "../data/projects.js";

const Projects = () => {
  return (
    <section id="projects" className="section section--alt fade-in-up">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Things I’ve Built"
          subtitle="Real work from academics, internships, and personal practice."
        />

        <div className="cards-grid">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="card project-card hover-lift"
              style={{ "--delay": `${index * 0.06}s` }}
            >
              <div className="project-card__header">
                <h3>{project.title}</h3>
                {project.timeframe && (
                  <span className="project-card__time">
                    {project.timeframe}
                  </span>
                )}
              </div>
              <p className="project-card__role">{project.role}</p>
              <p className="project-card__desc">{project.description}</p>
              <ul className="project-card__highlights">
                {project.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
              <div className="project-card__tech">
                {project.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
