// src/sections/About.jsx
import React from "react";
import SectionHeader from "../components/common/SectionHeader.jsx";

const About = () => {
  return (
    <section id="about" className="section fade-in-up">
      <div className="container">
        <SectionHeader
          eyebrow="About"
          title="Who I Am"
          subtitle="A learner who likes to build, break, and understand web applications."
        />
        <div className="about__grid">
          <p>
            I&apos;m Thamizhthendral S, a developer focused on web technologies. I enjoy
            working with <strong>React</strong>, <strong>PHP</strong>,{" "}
            <strong>MySQL</strong>, and the foundations of{" "}
            <strong>HTML</strong>, <strong>CSS</strong>, and{" "}
            <strong>JavaScript</strong>.
          </p>
          <p>
            Through academic projects and internships, I&apos;ve built
            applications like an e-commerce site for a mechanics workshop,
            a hostel management system, and a custom authentication module
            with React and PHP.
          </p>
          <p>
            I also like teaching and explaining concepts. I&apos;m preparing
            HTML content from basic to advanced, focusing on the real meaning
            of tags and structure, not just theory.
          </p>
          <p>
            I&apos;m currently looking for opportunities where I can keep
            learning, contribute to real projects, and grow into a strong
            full-stack developer.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
