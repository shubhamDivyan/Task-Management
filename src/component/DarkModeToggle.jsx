import React, { useState } from "react";

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  const toggle = () => {
    setDark(!dark);
    if(!dark) document.body.classList.add("dark-mode");
    else document.body.classList.remove("dark-mode");
  };

  return <button onClick={toggle} style={{margin: "10px"}}>{dark ? "Light Mode" : "Dark Mode"}</button>;
}
