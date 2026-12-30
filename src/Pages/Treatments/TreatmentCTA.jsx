
import "../../styles/treatments/TreatmentCTA.css";

function TreatmentCTA() {
  return (
    <section className="treatment-cta">

      <div className="treatment-cta-content">

        <span className="treatment-cta-label">
          LET'S PLAN YOUR NEXT STEP
        </span>

        <h2>
          Your healthcare journey
          <em> starts with a conversation.</em>
        </h2>

        <p>
          Not sure where to begin? Share your healthcare
          requirements with our team. We can help you explore
          treatment options and coordinate the next steps
          of your journey in India.
        </p>

        <div className="treatment-cta-actions">

          <a href="/get-assistance" className="treatment-cta-primary">
            Get Personal Assistance <span>↗</span>
          </a>

          <a href="/contact" className="treatment-cta-secondary">
            Contact Our Team <span>↗</span>
          </a>

        </div>

        <div className="treatment-cta-note">
          <span>PERSONALISED GUIDANCE</span>
          <p>
            Every healthcare journey deserves individual attention.
          </p>
        </div>

      </div>

      <div className="treatment-cta-visual">

        <div className="treatment-visual-top">
          <span>THE AUREVIA EXPERIENCE</span>
          <span>01 — 03</span>
        </div>

        <div className="treatment-visual-center">

          <div className="treatment-cta-circle">
            <div className="treatment-cta-inner-circle">
              <span>A</span>
            </div>
          </div>

          <div className="treatment-visual-brand">
            <h3>AUREVIA</h3>
            <span>INTERNATIONAL HEALTHCARE CONCIERGE</span>
          </div>

          <p className="treatment-visual-message">
            A more considered approach
            <em> to healthcare journeys.</em>
          </p>

        </div>

        <div className="treatment-visual-bottom">
          <span>CARE BEYOND BORDERS.</span>
          <span>INDIA · WORLDWIDE</span>
        </div>

      </div>

    </section>
  );
}

export default TreatmentCTA;
