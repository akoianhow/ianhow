import React from "react";
import Header from "./Header";
import Summary from "./Summary";
import Experience from "./Experience";
import Education from "./Education";
import Project from "./Project";

export default function MainBody() {
  return (
    <main className="main">
      <Header />
      <Summary />
      <Experience />
      <Project />
      <Education />
    </main>
  );
}
