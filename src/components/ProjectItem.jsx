import React from "react";

export default function ProjectItem({ title, dates, bullets }) {
  return (
    <div className="project-item">
      <div className="project-left">
        <h3>{title}</h3>
        <ul>
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
      <div className="project-right">{dates}</div>
    </div>
  );
}
