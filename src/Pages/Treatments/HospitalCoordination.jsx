
import "../../styles/treatments/HospitalCoordination.css";

function HospitalCoordination() {
  const services = [
    {
      title: "Hospital Exploration",
      description:
        "Explore healthcare providers and hospital options based on your treatment interests and individual requirements.",
    },
    {
      title: "Doctor Appointment Coordination",
      description:
        "Get assistance with appointment enquiries, consultation scheduling and communication with healthcare providers.",
    },
    {
      title: "Medical Information Coordination",
      description:
        "Understand the information and medical documents that may be needed when connecting with healthcare providers.",
    },
  ];

  return (
    <section className="hospital-coordination">
      <div className="hospital-coordination-container">

        <div className="hospital-coordination-content">

          <span className="hospital-coordination-label">
            CONNECTING YOU WITH CARE
          </span>

          <h2>
            Bringing the right
            <em> connections closer.</em>
          </h2>

          <p className="hospital-coordination-description">
            Exploring healthcare in another country can involve
            multiple conversations and important decisions.
            Aurevia helps bring the process together through
            organised communication and coordination with
            healthcare providers in India.
          </p>

          <div className="hospital-coordination-services">
            {services.map((service) => (
              <div
                className="hospital-coordination-service"
                key={service.title}
              >
                <span className="hospital-service-indicator"></span>

                <div className="hospital-service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <span className="hospital-service-arrow">↗</span>
              </div>
            ))}
          </div>

          <a
            href="/get-assistance"
            className="hospital-coordination-button"
          >
            Discuss Your Requirements <span>↗</span>
          </a>

        </div>

        <div className="hospital-coordination-visual">
          <img
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=85&w=1400&auto=format&fit=crop"
            alt="Healthcare professionals discussing patient care"
            loading="lazy"
          />

          <div className="hospital-image-caption">
            <span>PERSONALISED COORDINATION</span>
            <p>Helping you navigate the next step.</p>
          </div>
        </div>

      </div>

      <div className="hospital-coordination-note">
        Medical assessments, treatment recommendations and clinical
        decisions are made by qualified healthcare professionals
        and treating hospitals.
      </div>
    </section>
  );
}

export default HospitalCoordination;
