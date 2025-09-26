import React from "react";
import Skillbar from "./Skillbar";
const skills = [
  { name: "C#", value: 80 },
  { name: ".NET", value: 70 },
  { name: "SQL", value: 70 },
  { name: "React JS", value: 40 },
];
export default function Skills() {
  return (
    <section className="card skills">
      <h3>SKILLS</h3>
      <div className="skill-list">
        {skills.map((s) => (
          <Skillbar key={s.name} name={s.name} value={s.value} />
        ))}
      </div>
    </section>
  );
}
