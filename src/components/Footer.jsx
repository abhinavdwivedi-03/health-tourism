
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-main">

        {/* BRAND */}

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            AUREVIA
          </Link>

          <span className="footer-brand-tag">
            INTERNATIONAL HEALTHCARE CONCIERGE
          </span>

          <p>
            Your healthcare journey in India, supported at every step.
            We help international patients navigate healthcare
            coordination with clarity, care and guidance.
          </p>

          <Link to="/get-assistance" className="footer-cta">
            Get Assistance <span>↗</span>
          </Link>
        </div>

        {/* QUICK LINKS */}

        <div className="footer-column">
          <h3>Explore</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/treatments">Treatments</Link>
          <Link to="/countries">Countries</Link>
          <Link to="/destinations">Destinations</Link>
        </div>

        {/* PATIENT SUPPORT */}

        <div className="footer-column">
          <h3>Patient Support</h3>

          <Link to="/patient-journey">Patient Journey</Link>
          <Link to="/get-assistance">Get Assistance</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* LEGAL */}

        <div className="footer-column">
          <h3>Information</h3>

          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-conditions">Terms & Conditions</Link>
          <Link to="/medical-disclaimer">Medical Disclaimer</Link>
          <Link to="/blog">Blog</Link>
        </div>

      </div>

      {/* BOTTOM FOOTER */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Aurevia. All rights reserved.
        </p>

        <p className="footer-bottom-note">
          Healthcare coordination and patient assistance services.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
