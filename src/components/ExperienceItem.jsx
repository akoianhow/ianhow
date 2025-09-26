import React from "react";

export default function ExperienceItem({ title, dates, desc }) {
  return (
    <div className="experience-item">
      <div className="exp-left">
        <h3>{title}</h3>
        <p className="muted">{desc}</p>
      </div>
      <div className="exp-right">{dates}</div>
    </div>
  );
}
