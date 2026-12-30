import "../../styles/treatments/TreatmentsHero.css";

function TreatmentsHero() {
  return (
    <section className="treatments-hero-wrapper">
      <div className="treatments-hero">

        <div className="treatments-hero-content">

          <span className="treatments-hero-label">
            EXPLORE MEDICAL SPECIALITIES
          </span>

          <h1>
            Explore Treatment Options
            <em> in India.</em>
          </h1>

          <p>
            Every healthcare journey begins with understanding
            your needs. Explore medical specialities and discover
            treatment options available through healthcare
            providers across India.
          </p>

          <div className="treatments-hero-actions">
            <a
              href="/get-assistance"
              className="treatments-primary-btn"
            >
              Get Personal Assistance <span>↗</span>
            </a>
          </div>

          <div className="treatments-hero-note">
            <p>Explore options. Understand possibilities.</p>
          </div>

        </div>

        <div className="treatments-hero-visual">

          <img
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1400"
            alt="Healthcare professional discussing treatment options"
          />

          <div className="treatments-hero-card">
            <span>PERSONALISED GUIDANCE</span>
            <h3>Care that begins with understanding.</h3>
          </div>

          <div className="treatments-hero-caption">
            DISCOVER · EXPLORE · CONNECT
          </div>

        </div>

      </div>
    </section>
  );
}

export default TreatmentsHero;