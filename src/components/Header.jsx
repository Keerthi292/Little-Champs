  import React, { useState } from "react";
import "../style/Header.css"; // Add custom styles here
import logo from "../assets/logo.jpg"; // Import the logo image

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header container-fluid" id="header">
      <div id="logocant">
        {/* Use imported logo image */}
        <a href="#home">
          <img id="logoimg" src={logo} className="p-2" alt="logo" />
        </a>
      </div>
      <button className="menu-toggle" onClick={toggleMenu}>
        ☰
      </button>
      <nav className={`nav-links ${isMenuOpen ? "open" : ""}`}>
        <div className="nav-links-inner">
          <a href="#herosec" className="nav" onClick={toggleMenu}>Home</a>
          <a href="#About" className="nav" onClick={toggleMenu}>About us</a>
          <a href="#Academics" className="nav" onClick={toggleMenu}>Academics</a>
          <a href="#Gallery" className="nav" onClick={toggleMenu}>Gallery</a>
          <a href="#FAQ" className="nav" onClick={toggleMenu}>FAQ's</a>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScf6actMecVBa2hly2ztjmOHBaH9VzQ0Ee4c2-11ayaCgCoog/viewform?usp=sharing"
            target="new"
            className="nav"
            onClick={toggleMenu}
          >
            <span className="wavy-border">Contact us</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
