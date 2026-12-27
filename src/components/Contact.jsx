import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact-card reveal">
          <div className="contact-orb" aria-hidden="true" />
          <p className="eyebrow">Start a conversation</p>
          <h2>Have an idea? Let's make it real.</h2>
          <p>I am open to internship opportunities, freelance projects and meaningful collaborations.</p>
          <div className="contact-actions">
            <a className="button button-light" href={`mailto:${profile.email}`}>
              Write me <span aria-hidden="true">↗</span>
            </a>
            <div className="community-card">
              <p className="community-title">
                <svg aria-hidden="true" viewBox="0 0 40 40" fill="none">
                  <circle cx="18" cy="16" r="12" />
                  <path d="M6 16h24M18 4c4 4 6 8 6 12s-2 8-6 12m0-24c-4 4-6 8-6 12s2 8 6 12M18 28v6m-6 2h12" />
                </svg>
                <span>Join Community</span>
              </p>
              <a
                className="community-button"
                href="https://t.me/+OcoWe8bKmbo4MmNl"
                target="_blank"
                rel="noopener noreferrer"
              >
                Join Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
