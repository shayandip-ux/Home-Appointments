import { useEffect, useState } from "react";
import { PiArticleBold, PiHouseBold, PiToolboxBold } from "react-icons/pi";
import callIcon from "../../assets/call.png";
import logo from "../../assets/home-appointments-logo.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="ha-header">
      <nav className="ha-navbar" aria-label="Main navigation">
        {/* Logo */}
        <a href="#home" className="ha-logo" onClick={closeMenu}>
          <img src={logo} alt="" className="ha-logo-icon" />
        </a>

        {/* Mobile Hamburger */}
        <button className={`ha-menu-toggle ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="ha-navigation">
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Overlay */}
        <div className={`ha-menu-overlay ${menuOpen ? "show" : ""}`} onClick={closeMenu} aria-hidden="true" />

        {/* Navigation */}
        <div id="ha-navigation" className={`ha-nav-content ${menuOpen ? "menu-open" : ""}`}>
          <ul className="ha-nav-links">
            <li>
              <a href="#home" onClick={closeMenu}>
                <PiHouseBold aria-hidden="true" /> Home
              </a>
            </li>

            <li>
              <a href="#articles" onClick={closeMenu}>
                <PiArticleBold aria-hidden="true" /> Articles
              </a>
            </li>

            <li>
              <a href="#professionals" onClick={closeMenu}>
                <PiToolboxBold aria-hidden="true" /> I'm A Home Services Pro
              </a>
            </li>
          </ul>

          <a href="tel:+17042534561" className="ha-phone" onClick={closeMenu}>
            <span className="ha-phone-icon" aria-hidden="true">
              <img src={callIcon} alt="" />
            </span>
            <span>
              Call Us Today
              <strong>+1 (704) 253-4561</strong>
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
