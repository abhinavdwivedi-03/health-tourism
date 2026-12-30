
import "../../styles/countries/CountriesHero.css";

function CountriesHero() {
  return (
    <section className="countries-page-hero">

      <div className="countries-page-hero-content">

        <span className="countries-page-hero-label">
          INTERNATIONAL PATIENTS · HEALTHCARE IN INDIA
        </span>

        <h1>
          From Around the World,
          <em>Connected Through Care.</em>
        </h1>

        <p>
          Wherever your healthcare journey begins, Aurevia helps
          international patients explore treatment options in
          India and coordinate the important details of their visit.
        </p>

        <div className="countries-page-hero-actions">

          <a
            href="#countries-list"
            className="countries-page-primary-btn"
          >
            Explore Countries <span>↗</span>
          </a>

          <a
            href="/get-assistance"
            className="countries-page-secondary-btn"
          >
            Get Personal Assistance
          </a>

        </div>

        <div className="countries-page-hero-note">
          <span className="countries-page-note-line"></span>
          <p>
            International access. Personalised coordination.
          </p>
        </div>

      </div>

      <div className="countries-page-hero-visual">

        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200"
          alt="International travel representing healthcare journeys to India"
        />

        <div className="countries-page-floating-card">

          <span>YOUR DESTINATION</span>

          <h3>
            India, with guidance at every step.
          </h3>

        </div>

        <div className="countries-page-image-caption">
          CONNECTING PATIENTS · COORDINATING CARE
        </div>

      </div>

    </section>
  );
}

export default CountriesHero;
