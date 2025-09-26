import React from "react";
import avatar from "./../assets/ian2x2.png";

export default function ProfilePhoto() {
  return (
    <div className="profile-photo">
      <img src={avatar} alt="avatar" />
    </div>
  );
}
