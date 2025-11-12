import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartCount }) {
  const location = useLocation();

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const yOffset = -70;
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleClick = (id, path = "/") => {
    if (location.pathname === path) {
      scrollToSection(id); // scroll if already on the page
    } else {
      window.location.href = path + "#" + id; // navigate to the page and scroll
    }
  };

  return (
    <header className="navbar">
      <h2 className="navbar-logo" onClick={() => handleClick("home", "/")}>
        NaijaStyle
      </h2>

      <nav className="navbar-links">
        <button onClick={() => handleClick("home", "/")}>Home</button>
        <button onClick={() => handleClick("about", "/about")}>About</button>
        <button onClick={() => handleClick("services", "/services")}>Services</button>
        <button onClick={() => handleClick("contact", "/contact")}>Contact</button>
        <button onClick={() => handleClick("faq", "/faq")}>FAQ</button>
        <button onClick={() => handleClick("cart", "/cart")}>
          Cart ({cartCount})
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
