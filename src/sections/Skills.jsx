// src/sections/Skills.jsx
import React from "react";
import SectionHeader from "../components/common/SectionHeader.jsx";
import { skillCategories } from "../data/skills.js";

const Skills = () => {
  return (
    <section id="skills" className="section section--alt fade-in-up">
      <div className="container">
        <SectionHeader
          eyebrow="Skills"
          title="What I Work With"
          subtitle="Technologies and strengths I use in my projects."
        />
        <div className="skills-grid">
          {skillCategories.map((cat, index) => (
            <article
              key={cat.id}
              className="card skills-card hover-lift"
              style={{ "--delay": `${index * 0.06}s` }}
            >
              <h3>{cat.name}</h3>
              <ul>
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
