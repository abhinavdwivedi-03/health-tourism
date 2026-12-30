
import "../../styles/patientjourney/PatientJourneyCTA.css";
import { Link } from "react-router-dom";

function PatientJourneyCTA() {
  return (
    <section className="patient-journey-cta">
      <div className="patient-journey-cta-container">

        <span className="patient-journey-cta-label">
          YOUR NEXT STEP, MADE CLEARER
        </span>

        <h2>
          Every Healthcare Journey
          <span> Begins With a Conversation.</span>
        </h2>

        <p>
          Whether you are exploring treatment options or preparing for
          your journey to India, our team is here to understand your
          requirements and help you navigate the coordination ahead.
        </p>

        <div className="patient-journey-cta-actions">
          <Link to="/get-assistance" className="patient-journey-cta-primary">
            Get Assistance <span>↗</span>
          </Link>

          <Link to="/contact" className="patient-journey-cta-secondary">
            Talk to Our Team
          </Link>
        </div>

        <div className="patient-journey-cta-bottom">
          <span>PERSONAL GUIDANCE</span>
          <span className="patient-journey-cta-dot"></span>
          <span>THOUGHTFUL COORDINATION</span>
          <span className="patient-journey-cta-dot"></span>
          <span>CLARITY AT EVERY STEP</span>
        </div>

      </div>
    </section>
  );
}

export default PatientJourneyCTA;
