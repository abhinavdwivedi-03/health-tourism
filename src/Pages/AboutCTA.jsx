
import "../styles/about/AboutCTA.css";

function AboutCTA() {
  return (
    <section className="about-cta-section" id="contact">
      <div className="about-cta-content">
        <span className="about-cta-label">
          YOUR JOURNEY STARTS HERE
        </span>

        <h2>
          Let's make your healthcare journey in India
          <span> easier.</span>
        </h2>

        <p>
          Every healthcare journey deserves the right guidance.
          Connect with Aurevia and let us help you navigate
          your treatment journey with clarity, care and confidence.
        </p>

        <div className="about-cta-actions">
          <a href="/contact" className="about-cta-button">
            Request a Consultation
            <span>↗</span>
          </a>
        </div>

        <div className="about-cta-bottom">
          <span>PERSONALISED GUIDANCE</span>
          <span className="about-cta-dot">●</span>
          <span>THOUGHTFUL CARE</span>
          <span className="about-cta-dot">●</span>
          <span>BEYOND BORDERS</span>
        </div>
      </div>

      <div className="about-cta-decoration">
        <div className="about-cta-circle circle-one"></div>
        <div className="about-cta-circle circle-two"></div>
        <div className="about-cta-circle circle-three"></div>
        <span className="about-cta-plus">+</span>
      </div>
    </section>
  );
}

export default AboutCTA;
