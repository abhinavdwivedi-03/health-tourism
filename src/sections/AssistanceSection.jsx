
import { Link } from "react-router-dom";
import "../styles/AssistanceSection.css";

const services = [
  {
    title: "Appointment Coordination",
    description:
      "Plan consultations and organise appointment logistics before you travel.",
    link: "/assistance/appointment-coordination",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3.5" y="5" width="17" height="16" rx="2" />
        <path d="M7 3v4M17 3v4M3.5 10h17M8 14h3M8 17h6" />
      </svg>
    ),
  },
  {
    title: "Local Guidance in India",
    description:
      "Get familiar with your destination and find practical local support during your stay.",
    link: "/assistance/local-guidance",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Airport Pickup & Transportation",
    description:
      "Arrange convenient airport transfers and local transportation for your journey.",
    link: "/assistance/airport-transport",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M2 16l20-5-2-3-7 1-4-6-2 1 2 6-5 2-3-2-1 1 2 5Z" />
        <path d="M5 20h14" />
      </svg>
    ),
  },
  {
    title: "Accommodation & Stay Assistance",
    description:
      "Explore suitable accommodation options based on your location and stay requirements.",
    link: "/assistance/accommodation",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 20V5M3 15h18v5M3 11h18v4M7 11V8h5v3M21 20V9" />
      </svg>
    ),
  },
];

function AssistanceSection() {
  return (
    <section className="assistance-section">
      <div className="assistance-container">

        {/* SECTION HEADER */}
        <div className="assistance-header">
          <div className="assistance-heading">
            <span className="assistance-label">
              PERSONALISED PATIENT ASSISTANCE
            </span>

            <h2>
              Support Beyond
              <span>Medical Care.</span>
            </h2>

            <p className="assistance-description">
              From travel arrangements to local guidance, we help make
              your healthcare journey in India more comfortable and
              convenient.
            </p>
          </div>
        </div>

        {/* MAIN SERVICE GRID */}
        <div className="assistance-grid">

          {/* FEATURED VISA CARD */}
          <Link
            to="/assistance/medical-evisa"
            className="assistance-featured-card"
          >
            <div className="assistance-featured-content">
              <span className="assistance-featured-tag">
                <span className="assistance-tag-icon">✦</span>
                INTERNATIONAL PATIENT SUPPORT
              </span>

              <h3>
                Medical e-Visa
                <br />
                Guidance
              </h3>

              <p>
                Understand the general medical e-Visa process, documents
                required and important information before travelling
                to India for treatment.
              </p>

              <span className="assistance-featured-link">
                Explore visa guidance <span>→</span>
              </span>
            </div>
          </Link>

          {/* FOUR SMALL CARDS */}
          <div className="assistance-small-grid">
            {services.map((service, index) => (
              <Link
                to={service.link}
                className="assistance-card"
                key={index}
              >
                <div className="assistance-card-top">
                  <div className="assistance-card-icon">
                    {service.icon}
                  </div>

                  <span className="assistance-card-arrow">↗</span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default AssistanceSection;
