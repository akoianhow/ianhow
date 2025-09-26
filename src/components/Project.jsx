import React from "react";
import ProjectItem from "./ProjectItem";

export default function Project() {
  const projects = [
    {
      title: "Project 1",
      dates: "Date 1",
      bullets: ["bullet 1", "bullet 2"],
    },
    {
      title: "Project 2",
      dates: "Date 1",
      bullets: ["bullet 1", "bullet 2"],
    },
  ];
  return (
    <section className="card-projects">
      <h2>PROJECTS</h2>
      {projects.map((p, i) => (
        <ProjectItem key={i} {...p} />
      ))}
    </section>
  );
}
