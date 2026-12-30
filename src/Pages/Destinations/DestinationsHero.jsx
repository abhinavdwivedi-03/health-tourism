
import "../../styles/destinations/DestinationsHero.css";

function DestinationsHero() {
  return (
    <section className="destinations-hero">

      <div className="destinations-hero-content">

        <span className="destinations-hero-label">
          DISCOVER HEALTHCARE DESTINATIONS IN INDIA
        </span>

        <h1>
          Find Your Healthcare
          <em> Destination in India.</em>
        </h1>

        <p>
          Explore India's leading healthcare destinations and
          discover medical facilities across different cities.
          Aurevia helps international patients understand their
          options and coordinate the next steps of their journey.
        </p>

        <div className="destinations-hero-actions">

          <a
            href="#destinations-list"
            className="destinations-primary-btn"
          >
            Explore Destinations <span>↗</span>
          </a>

          <a
            href="/get-assistance"
            className="destinations-secondary-btn"
          >
            Get Personal Assistance
          </a>

        </div>

        <div className="destinations-hero-note">
          <span></span>
          <p>Discover Indian cities. Explore healthcare possibilities.</p>
        </div>

      </div>

      <div className="destinations-hero-visual">

        <img
          src="https://images.unsplash.com/photo-1595658658481-d53d3f999875?q=80&w=1400"
          alt="Mumbai city skyline, India"
        />

        <div className="destinations-floating-card">
          <span>YOUR HEALTHCARE DESTINATION</span>
          <h3>India, connected through care.</h3>
        </div>

        <div className="destinations-image-caption">
          MUMBAI, INDIA · EXPLORE · DISCOVER
        </div>

      </div>

    </section>
  );
}

export default DestinationsHero;