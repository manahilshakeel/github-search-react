import React from "react";
import logo from "../assets/logo.png";

function Header() {
  return (
    <header>
      <img src={logo} alt="Logo" className="logo" />
      <h1>Viora</h1>
      <input
        type="text"
        className="search"
        placeholder="What do you want to play?"
      />
      <div className="profile">👤</div>
    </header>
  );
}

export default Header;
