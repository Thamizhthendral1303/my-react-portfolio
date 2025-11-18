// src/sections/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section id="hero" className="hero fade-in-up">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__tag">Frontend & Full-Stack Learner</p>
          <h1 className="hero__title">
            Hi, I&apos;m <span>Thamizhthendral S</span>
          </h1>
          <p className="hero__subtitle">
            I build clean and practical web applications using HTML, CSS,
            React, PHP, and MySQL. I enjoy turning requirements into working
            projects and explaining concepts to others.
          </p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View My Projects
            </a>
            <a href="#contact" className="btn btn--ghost">
              Let&apos;s Work Together
            </a>
            <a
              href="/resume.pdf"
              className="btn btn--outline"
              download
            >
              Download Resume
            </a>
          </div>
          <div className="hero__meta">
            <span>React • PHP • MySQL • Angular</span>
          </div>
        </div>
        <div className="hero__card float-card">
          <div className="hero__badge">
            Open to Internship & Entry-Level Roles
          </div>
          <p className="hero__card-title">What I focus on</p>
          <ul className="hero__list">
            <li>Building real projects like e-commerce & management systems</li>
            <li>Writing clean, easy-to-understand code</li>
            <li>Improving step-by-step through daily tasks</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
