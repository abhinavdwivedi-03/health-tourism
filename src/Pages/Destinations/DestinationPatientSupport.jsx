
import "../../styles/destinations/DestinationPatientSupport.css";

function DestinationPatientSupport() {
  return (
    <section className="destination-patient-support">

      <div className="destination-support-cta">

        <div className="destination-support-content">

          <span>LET'S TAKE THE NEXT STEP</span>

          <h2>
            Have a destination
            <em> in mind?</em>
          </h2>

          <p>
            Share your preferred city and healthcare requirements
            with us. Our team can help you understand the next
            steps involved in planning your healthcare journey
            in India.
          </p>

          <a
            href="/get-assistance"
            className="destination-support-primary"
          >
            Get Personal Assistance <span>↗</span>
          </a>

        </div>

        <div className="destination-support-visual">
          <div className="destination-support-orbit">
            <div className="destination-support-inner">
              <span>A</span>
            </div>
          </div>

          <div className="destination-support-brand">
            AUREVIA
            <span>INTERNATIONAL HEALTHCARE CONCIERGE</span>
          </div>
        </div>

      </div>

      <p className="destination-support-disclaimer">
        Aurevia provides healthcare information and coordination
        assistance. Healthcare provider availability, medical
        services and travel arrangements are subject to confirmation.
        Medical advice and treatment decisions remain with
        qualified healthcare professionals.
      </p>

    </section>
  );
}

export default DestinationPatientSupport;
