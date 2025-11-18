// src/components/common/SectionHeader.jsx
import React from "react";

const SectionHeader = ({ eyebrow, title, subtitle }) => {
  return (
    <div className="section-header fade-in">
      <span className="section-header__eyebrow">{eyebrow}</span>
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
