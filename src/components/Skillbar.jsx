import React from "react";

export default function Skillbar({ name, value }) {
  return (
    <div className="skill">
      <div className="skill-name">{name}</div>
      <div className="skill-bar">
        <div className="skill-fill" style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
}
