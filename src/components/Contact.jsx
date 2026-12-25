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
            <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
