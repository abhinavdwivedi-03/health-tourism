
import "../../styles/countries/TravelArrivalAssistance.css";

function TravelArrivalAssistance() {
  const services = [
    {
      icon: "✈",
      title: "Travel Planning",
      description:
        "Get guidance with travel planning, arrival details and the practical information needed before your journey to India.",
    },
    {
      icon: "⌂",
      title: "Accommodation Assistance",
      description:
        "Explore accommodation options based on your preferences, location and expected duration of stay.",
    },
    {
      icon: "⌖",
      title: "Local Coordination",
      description:
        "Receive assistance with understanding local transport options, important locations and practical arrangements.",
    },
    {
      icon: "♡",
      title: "Patient & Companion Support",
      description:
        "Coordinate essential arrangements for patients and accompanying family members during their visit.",
    },
  ];

  return (
    <section className="travel-arrival-section">
      <div className="travel-arrival-container">

        <div className="travel-arrival-visual">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200"
            alt="Airplane journey representing international travel to India"
            loading="lazy"
          />

          <div className="travel-arrival-image-card">
            <span>BEFORE YOU ARRIVE</span>
            <h3>Every detail deserves thoughtful planning.</h3>
          </div>

          <div className="travel-arrival-caption">
            TRAVEL · ARRIVAL · LOCAL SUPPORT
          </div>
        </div>

        <div className="travel-arrival-content">
          <span className="travel-arrival-label">
            BEYOND MEDICAL COORDINATION
          </span>

          <h2>
            Making your journey
            <em> easier to navigate.</em>
          </h2>

          <p className="travel-arrival-intro">
            Travelling to another country for healthcare involves
            more than planning a medical appointment. Aurevia
            helps you navigate practical travel arrangements
            so you can focus on preparing for your journey.
          </p>

          <div className="travel-arrival-services">
            {services.map((service) => (
              <div className="travel-arrival-service" key={service.title}>
                <div className="travel-arrival-service-icon">
                  {service.icon}
                </div>

                <div className="travel-arrival-service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="/get-assistance"
            className="travel-arrival-button"
          >
            Plan Your Journey <span>↗</span>
          </a>
        </div>

      </div>

      <div className="travel-arrival-note">
        Travel, accommodation and local arrangements are subject
        to availability, individual requirements and applicable
        travel regulations.
      </div>
    </section>
  );
}

export default TravelArrivalAssistance;
