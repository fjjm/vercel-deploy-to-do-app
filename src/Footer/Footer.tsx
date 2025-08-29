import React from "react";
import "./Footer.css";

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <p>
        Desarrollado por <span className="dev-name">Fernando Jurgensen</span>
      </p>
      <p className="links">
        <a href="#" rel="noopener noreferrer">
          GitHub
        </a>{" "}
        |{" "}
        <a href="#" rel="noopener noreferrer">
          LinkedIn
        </a>
      </p>
    </footer>
  );
};
