// src/sections/Experience.jsx
import React from "react";
import SectionHeader from "../components/common/SectionHeader.jsx";
import { experience } from "../data/experience.js";

const Experience = () => {
  return (
    <section id="experience" className="section fade-in-up">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Learning Through Work"
          subtitle="Internship tasks and self-driven teaching."
        />
        <div className="cards-grid">
          {experience.map((item, index) => (
            <article
              key={item.id}
              className="card experience-card hover-lift"
              style={{ "--delay": `${index * 0.06}s` }}
            >
              <div className="experience-card__header">
                <h3>{item.title}</h3>
                <span className="experience-card__org">{item.org}</span>
              </div>
              <p className="experience-card__meta">
                {item.timeframe} · {item.type}
              </p>
              <ul className="experience-card__list">
                {item.details.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
