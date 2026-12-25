import { profile } from "../data/profile";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="brand" href="#home" aria-label="Back to homepage">
          <span className="brand-mark">TA</span>
          <span className="brand-name">{profile.shortName}</span>
        </a>
        <p>© {currentYear} {profile.name}</p>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
