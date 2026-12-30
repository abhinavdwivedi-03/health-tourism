
import "../../styles/getassistance/GetAssistanceHero.css";

function GetAssistanceHero() {
  return (
    <section className="assistance-hero">

      <div className="assistance-hero-content">

        <span className="assistance-hero-label">
          PERSONALIZED HEALTHCARE CONCIERGE
        </span>

        <h1>
          Let's Plan Your
          <em> Healthcare Journey.</em>
        </h1>

        <p>
          Navigating healthcare in another country can feel
          overwhelming. Aurevia helps international patients
          explore healthcare options in India and understand
          the coordination process, one step at a time.
        </p>

        <div className="assistance-hero-actions">

          <a href="#assistance-form" className="assistance-primary-btn">
            Request Assistance <span>↗</span>
          </a>

          <a href="#how-we-help" className="assistance-secondary-btn">
            Explore Our Support
          </a>

        </div>

        <div className="assistance-hero-note">
          <span className="assistance-note-line"></span>
          <p>Clear guidance. Thoughtful coordination. One journey.</p>
        </div>

      </div>

      <div className="assistance-hero-visual">

        <img
  src="https://eduberkeley.com/admin/courses/plab-2-clinical-osce-academy-1-1778828991.png"
  alt="Doctor discussing healthcare requirements with a patient"
  loading="eager"
/>

        <div className="assistance-floating-card">

          <span className="assistance-card-icon">✦</span>

          <div>
            <span>THE AUREVIA APPROACH</span>
            <h3>Care Beyond Borders.</h3>
          </div>

        </div>

        <div className="assistance-image-caption">
          GUIDANCE · COORDINATION · SUPPORT
        </div>

      </div>

    </section>
  );
}

export default GetAssistanceHero;
