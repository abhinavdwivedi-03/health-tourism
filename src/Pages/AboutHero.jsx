
import "../styles/about/AboutHero.css";

function AboutHero() {
  return (
    <section className="about-hero">

      <div className="about-hero-content">

        <p className="about-hero-label">
          GET TO KNOW AUREVIA
        </p>

        <h1>
          Healthcare Journeys,
          <span> Guided With Care.</span>
        </h1>

        <p className="about-hero-description">
          We believe accessing quality healthcare in another
          country should feel less complicated. Aurevia helps
          international patients navigate their healthcare
          journey in India with personalised guidance,
          thoughtful coordination and support at every step.
        </p>

        <a href="#who-we-are" className="about-hero-button">
          Discover Our Story <span>↗</span>
        </a>

        <div className="about-hero-note">
          PERSONAL GUIDANCE. THOUGHTFUL CARE. BEYOND BORDERS.
        </div>

      </div>

      <div className="about-hero-visual">
        <img
          src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200"
          alt="Modern healthcare facility"
        />

        <div className="about-hero-image-caption">
          <span>01 — OUR STORY</span>
          <span>Healthcare Without Borders</span>
        </div>
      </div>

    </section>
  );
}

export default AboutHero;
