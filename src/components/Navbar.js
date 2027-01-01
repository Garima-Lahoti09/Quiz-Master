
import React from "react";

function Navbar({ onHome, onCategories, onAbout }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="navbar-brand" onClick={onHome}>
          <span className="brand-icon">🎮</span>
          <span>Quiz<span className="brand-highlight">Master</span></span>
        </button>

        <nav className="navbar-links">
          <button onClick={onHome}>Home</button>
          <button onClick={onCategories}>Categories</button>
          <button onClick={onAbout}>About</button>
        </nav>

        <button className="navbar-play" onClick={onCategories}>
          Let's Play <span>✨</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
