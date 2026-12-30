
import "../../styles/destinations/TravelLocalAssistance.css";

function TravelLocalAssistance() {
  const services = [
    {
      icon: "✈",
      title: "Arrival & Travel Planning",
      description:
        "Understand travel arrangements, arrival requirements and practical details to consider before travelling to India.",
    },
    {
      icon: "⌂",
      title: "Accommodation Guidance",
      description:
        "Explore accommodation options near your preferred healthcare facility, considering your stay duration and personal preferences.",
    },
    {
      icon: "⌖",
      title: "Getting Around the City",
      description:
        "Learn about local transport options and important travel considerations for moving around your chosen city.",
    },
    {
      icon: "♡",
      title: "Support for Travel Companions",
      description:
        "Plan practical arrangements for family members or companions who may accompany you during your healthcare journey.",
    },
  ];

  return (
    <section className="destination-travel-support">

      <div className="destination-travel-header">

        <div className="destination-travel-heading">
          <span>PREPARING FOR YOUR JOURNEY</span>

          <h2>
            Your journey to India,
            <em> planned beyond the hospital.</em>
          </h2>

          <p>
            Once you have explored your healthcare destination,
            there are other practical details to consider.
            From travel preparation to accommodation and local
            transport, Aurevia helps you understand the arrangements
            involved in planning your stay.
          </p>
        </div>

        <div className="destination-travel-side-note">
          <span>BEFORE YOU TRAVEL</span>
          <h3>Make room for better preparation.</h3>
          <a href="/get-assistance">
            Discuss Your Requirements <span>↗</span>
          </a>
        </div>

      </div>

      <div className="destination-travel-layout">

        <div className="destination-travel-image">
         <img
  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200"
  alt="Travel and passenger journey"
  loading="lazy"
/>

          <div className="destination-travel-image-overlay">
            <span>BEYOND THE DESTINATION</span>
            <h3>
              Prepare for the journey, not just the appointment.
            </h3>
          </div>
        </div>

        <div className="destination-travel-services">

          {services.map((service) => (
            <article
              className="destination-travel-service"
              key={service.title}
            >

              <div className="destination-travel-icon">
                {service.icon}
              </div>

              <div className="destination-travel-service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <span className="destination-travel-arrow">↗</span>

            </article>
          ))}

        </div>

      </div>

      <div className="destination-travel-bottom">
        <p>
          Travel, accommodation and local arrangements depend on
          availability, individual preferences and applicable
          requirements. Guidance does not replace official travel
          or immigration advice.
        </p>

        <a href="/get-assistance">
          Get Personal Assistance <span>↗</span>
        </a>
      </div>

    </section>
  );
}

export default TravelLocalAssistance;
