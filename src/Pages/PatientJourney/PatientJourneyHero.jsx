
import "../../styles/patientjourney/PatientJourneyHero.css";

function PatientJourneyHero() {
  return (
    <section className="patient-journey-hero">

      <div className="patient-journey-hero-content">

        <span className="patient-journey-hero-label">
          YOUR HEALTHCARE JOURNEY WITH AUREVIA
        </span>

        <h1>
          Your Journey to Care,
          <em> Thoughtfully Guided.</em>
        </h1>

        <p>
          Planning healthcare in another country involves
          important decisions at every stage. From your first
          enquiry and medical coordination to travel planning
          and your return home, Aurevia helps you navigate
          the process with clarity and personalised assistance.
        </p>

        <div className="patient-journey-hero-actions">

          <a
            href="#journey-stages"
            className="patient-journey-primary-btn"
          >
            Explore Your Journey <span>↗</span>
          </a>

          <a
            href="/get-assistance"
            className="patient-journey-secondary-btn"
          >
            Request Assistance
          </a>

        </div>

        <div className="patient-journey-hero-note">
          <span className="journey-note-line"></span>
          <p>
            From the first conversation to your journey home.
          </p>
        </div>

      </div>

      <div className="patient-journey-hero-visual">

        <img
          src="https://www.ssmedicaltourism.com/img/medical-coordinator.png"
          alt="Healthcare coordinator reviewing medical documents with a patient"
        />

        <div className="patient-journey-floating-card">
          <span>YOUR JOURNEY, OUR PRIORITY</span>
          <h3>Every step deserves clarity.</h3>
        </div>

        <div className="patient-journey-image-caption">
          GUIDANCE · COORDINATION · SUPPORT
        </div>

      </div>

    </section>
  );
}

export default PatientJourneyHero;
