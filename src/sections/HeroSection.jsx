
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/HeroSection.css";

function HeroSection() {
  const navigate = useNavigate();

  const [speciality, setSpeciality] = useState("");
  const [destination, setDestination] = useState("");

  const handleExplore = () => {
    const params = new URLSearchParams();

    if (speciality) params.set("speciality", speciality);
    if (destination) params.set("destination", destination);

    navigate(`/treatments?${params.toString()}`);
  };

  return (
    <section className="hero-section">

      <div className="hero-decoration"></div>

      <div className="hero-container">

        {/* HERO HEADING */}

        <div className="hero-content">

          <div className="hero-label">
            <span className="hero-label-dot"></span>
            INTERNATIONAL HEALTHCARE CONCIERGE
          </div>

          <h1>
            Your Healthcare Journey in India,
            <span>Supported at Every Step.</span>
          </h1>

          <p className="hero-description">
            We help international patients navigate healthcare in India,
            from exploring treatment options and coordinating hospital
            appointments to arranging travel, accommodation and local
            assistance.
          </p>

        </div>

        {/* TREATMENT SEARCH BAR */}

        <div className="hero-search-bar">

          <div className="hero-search-field">

            <div className="hero-search-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="10.8" cy="10.8" r="7.3" />
                <path d="m16.2 16.2 4.3 4.3" />
              </svg>
            </div>

            <div className="hero-search-input">
              <label htmlFor="hero-speciality">
                Treatment or Speciality
              </label>

              <select
                id="hero-speciality"
                value={speciality}
                onChange={(e) => setSpeciality(e.target.value)}
              >
                <option value="">All specialities</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Oncology">Oncology</option>
                <option value="Orthopaedics">Orthopaedics</option>
                <option value="Neurology">Neurology</option>
                <option value="Dental Care">Dental Care</option>
                <option value="Fertility Care">Fertility Care</option>
                <option value="Organ Transplant">Organ Transplant</option>
                <option value="Cosmetic Surgery">Cosmetic Surgery</option>
              </select>
            </div>

          </div>

          <div className="hero-search-divider"></div>

          <div className="hero-search-field">

            <div className="hero-search-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M20 10c0 5.2-8 11-8 11S4 15.2 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.7" />
              </svg>
            </div>

            <div className="hero-search-input">
              <label htmlFor="hero-destination">
                Indian Destination
              </label>

              <select
                id="hero-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              >
                <option value="">Any destination</option>
                <option value="Delhi">Delhi</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Chennai">Chennai</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Kolkata">Kolkata</option>
                <option value="Jaipur">Jaipur</option>
              </select>
            </div>

          </div>

          <button
            className="hero-search-button"
            onClick={handleExplore}
          >
            Explore Treatments
            <span>→</span>
          </button>

        </div>

        {/* SECONDARY CTA */}

        <div className="hero-secondary-action">
          <button
            onClick={() => navigate("/get-assistance")}
            className="hero-assistance-button"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-5 3v-3.5A1.5 1.5 0 0 1 3.5 15.5V6A1.5 1.5 0 0 1 5 4.5Z" />
              <path d="M8 9h8M8 13h5" />
            </svg>

            Get Assistance
          </button>
        </div>

        {/* TRUST POINTS */}

        <div className="hero-trust-points">

          <div className="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 3 19 6v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span>Patient-first guidance</span>
          </div>

          <div className="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3Z" />
            </svg>
            <span>Language support on request</span>
          </div>

          <div className="hero-trust-item">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
              <path d="M16.5 3.8 19 5l-1.2 2.5" />
            </svg>
            <span>End-to-end coordination</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HeroSection;
