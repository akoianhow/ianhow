import React from "react";
import ProfilePhoto from "./ProfilePhoto";
import Skills from "./Skills";
import Languages from "./Languages";
import Contact from "./Contact";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <ProfilePhoto />
      <Contact />
      <Skills />
      <Languages />
    </aside>
  );
}
