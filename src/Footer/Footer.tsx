import React from "react";
import "./Footer.css";

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <p>
        Desarrollado por <span className="dev-name">Fernando Jurgensen</span>
      </p>
      <p className="links">
        <a
          href="https://github.com/fjjm/vercel-deploy-to-do-app.git"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>{" "}
        |{" "}
        <a
          href="https://www.linkedin.com/in/fernando-jurgensen-2b6691355"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </p>
    </footer>
  );
};
