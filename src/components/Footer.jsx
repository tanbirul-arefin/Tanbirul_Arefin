import { profile } from "../data/profile";

const currentYear = 2027;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a
            className="footer-logo"
            href="https://t.me/+OcoWe8bKmbo4MmNl"
            aria-label="Join the DANGER DOt. Telegram community"
          >
            <img src="/images/danger-dot-logo.png" alt="" />
          </a>
          <span className="footer-brand-copy">
            <a
              className="footer-brand-name"
              href="https://t.me/+OcoWe8bKmbo4MmNl"
            >
              DANGER DOt.
            </a>
            <a className="footer-brand-role" href="#home">
              CEO of MD. TANBIRUL AREFIN
            </a>
          </span>
        </div>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="footer-email-link" href={`mailto:${profile.email}`}>Email</a>
        </div>
        <p className="footer-copyright">© {currentYear} {profile.name}</p>
      </div>
    </footer>
  );
}
