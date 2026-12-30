
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar-wrapper">

      {/* TOP INFORMATION BAR */}
      <div className="navbar-topbar">
        <div className="navbar-topbar-inner">

          <div className="navbar-topbar-left">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z" />
            </svg>
            <span>International patient assistance in India</span>
          </div>

          <div className="navbar-topbar-right">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-5 3v-3.5A1.5 1.5 0 0 1 3.5 15.5V6A1.5 1.5 0 0 1 5 4.5Z" />
              <path d="M8 9h8M8 13h5" />
            </svg>
            <span>Language support on request</span>
          </div>

        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav className="floating-navbar">

        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-logo-mark">A</span>

          <span className="navbar-brand-text">
            <span className="brand-name">Aurevia.</span>
            <span className="brand-tagline">PATIENT CONCIERGE</span>
          </span>
        </Link>

        <button
          className={`mobile-menu-button ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <div className={`navbar-links ${menuOpen ? "active" : ""}`}>

         
          <Link to="/treatments" onClick={closeMenu}>
            Treatments
          </Link>

          <Link to="/countries" onClick={closeMenu}>
            Countries
          </Link>

          <Link to="/patient-journey" onClick={closeMenu}>
            Patient Roadmap
          </Link>

          <Link to="/destinations" onClick={closeMenu}>
            Destinations
          </Link>

        </div>

        <Link
          to="/get-assistance"
          className="navbar-contact"
          onClick={closeMenu}
        >
          Get Assistance
          <span>↗</span>
        </Link>

      </nav>
    </header>
  );
}

export default Navbar;
