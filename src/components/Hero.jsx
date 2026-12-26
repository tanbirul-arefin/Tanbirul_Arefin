import { profile, stats } from "../data/profile";

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-grid container">
        {/* The introduction column establishes identity, availability and primary actions. */}
        <div className="hero-copy reveal">
          <div className="availability">
            <span className="availability-dot" />
            {profile.availability}
          </div>
          <p className="eyebrow">Hello, I'm</p>
          <h1>
            <span className="hero-name">
              MD. TANBIRUL <span className="hero-name-accent">AREFIN</span>
            </span>
            <strong>{profile.role}</strong>
          </h1>
          <p className="hero-bio">{profile.bio}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
            <a
              className="button button-secondary"
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Tanbirul Arefin on WhatsApp"
            >
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* The portrait block combines a profile image, floating labels and ambient motion. */}
        <div className="hero-visual reveal reveal-delay">
          <div className="portrait-frame">
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <img src={profile.avatar} alt={profile.name} />
            <div className="floating-card card-java">
              <span>&lt;/&gt;</span>
              <div><strong>Java</strong><small>Spring Boot</small></div>
            </div>
            <div className="floating-card card-react">
              <span>⚛</span>
              <div><strong>Frontend</strong><small>React.js</small></div>
            </div>
          </div>
        </div>
      </div>

      {/* A compact metric strip keeps the hero informative without overwhelming it. */}
      <div className="hero-stats container reveal">
        {stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
