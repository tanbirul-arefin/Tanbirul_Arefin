import { useEffect, useState } from "react";
import { profile } from "../data/profile";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track the page position to add depth and contrast to the sticky navigation.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after a navigation link is selected.
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav-shell ${scrolled ? "nav-scrolled" : ""}`}>
      <nav className="nav container" aria-label="Primary navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Go to homepage">
          <span className="brand-mark">TA</span>
          <span className="brand-name">{profile.shortName}</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "menu-open" : ""}`}
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a
            className="nav-contact"
            href="/CV/Tanbirul_Arefin_CV.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            <span className="cv-label">
              CV
              <span className="cv-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
