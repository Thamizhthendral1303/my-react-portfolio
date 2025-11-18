// src/sections/Contact.jsx
import React from "react";
import SectionHeader from "../components/common/SectionHeader.jsx";

// 🔧 EDIT THESE WITH YOUR REAL DETAILS
const EMAIL = "tamil.dev@example.com";
const GITHUB = "https://github.com/your-github-username";
const LINKEDIN = "https://www.linkedin.com/in/your-linkedin-id";

const Contact = () => {
  return (
    <section id="contact" className="section fade-in-up">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Let’s Build Something"
          subtitle="I’m open to internships, entry-level roles, and collaborations."
        />

        <div className="contact__grid">
          <div className="contact__info">
            <p>
              If you feel my projects and learning mindset match what you&apos;re
              looking for, feel free to reach out. I&apos;d love to talk about
              how I can contribute to your team.
            </p>
            <ul className="contact__list">
              <li>
                <span>Mail:</span>{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <span>GitHub:</span>{" "}
                <a href={GITHUB} target="_blank" rel="noreferrer">
                  {GITHUB}
                </a>
              </li>
              <li>
                <span>LinkedIn:</span>{" "}
                <a href={LINKEDIN} target="_blank" rel="noreferrer">
                  {LINKEDIN}
                </a>
              </li>
              <li>
                <span>Location:</span> India (IST)
              </li>
            </ul>
          </div>

          <form
            className="contact__form"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" placeholder="Your name" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="your@email.com" />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell me about your project or role..."
              />
            </div>
            <button type="submit" className="btn btn--primary btn--full">
              Send Message (UI Only)
            </button>
            <p className="contact__note">
              This form is currently UI only. Connect it to your backend or
              email service to make it live.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
