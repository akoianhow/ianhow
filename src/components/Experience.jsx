import React from "react";
import ExperienceItem from "./ExperienceItem";
const data = [
  {
    title: "Lead Developer - Magenic Manila",
    dates: "Sept 2015 - Dec 2020",
    desc: "Developing C#.NET Apps",
  },
  {
    title: "Lead Developer - Cybersoft Data Networks Inc.",
    dates: "Jan 2012 - Aug 2014",
    desc: "Developing C#.NET Apps",
  },
];
export default function Experience() {
  return (
    <section className="card-experience">
      <h2>EXPERIENCE</h2>
      {data.map((d, i) => (
        <ExperienceItem key={i} {...d} />
      ))}
    </section>
  );
}
