// src/components/layout/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} Tamil. All rights reserved.</p>
        <p className="footer__note">Built with React + Vite.</p>
      </div>
    </footer>
  );
};

export default Footer;
