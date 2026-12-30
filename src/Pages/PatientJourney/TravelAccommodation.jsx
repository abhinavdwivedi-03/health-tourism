
import "../../styles/patientjourney/TravelAccommodation.css";

function TravelAccommodation() {
  const services = [
    {
      number: "01",
      icon: "✈",
      title: "Planning Your Travel",
      description:
        "Organise your travel plans around the expected consultation or treatment schedule, including arrival preferences and journey details.",
    },
    {
      number: "02",
      icon: "⌂",
      title: "Finding Accommodation",
      description:
        "Explore stay options based on your preferred location, hospital proximity, budget and expected duration of stay.",
    },
    {
      number: "03",
      icon: "↗",
      title: "Local Transportation",
      description:
        "Coordinate practical transport arrangements between the airport, accommodation and healthcare facility, based on your requirements.",
    },
    {
      number: "04",
      icon: "♡",
      title: "Planning for Companions",
      description:
        "Consider accommodation, travel and other practical arrangements for family members or companions travelling with you.",
    },
  ];

  return (
    <section className="travel-accommodation">

      <div className="travel-accommodation-header">
        <span>STAGE 06 · TRAVEL & STAY ARRANGEMENTS</span>

        <h2>
          Preparing for India,
          <em> one detail at a time.</em>
        </h2>

        <p>
          Once your healthcare visit begins to take shape,
          practical travel arrangements become the next priority.
          Aurevia helps patients and their companions coordinate
          the details of travelling to India and planning their stay.
        </p>
      </div>

      <div className="travel-accommodation-container">

        <div className="travel-accommodation-visual">

          <img
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200"
            alt="Modern city skyline in India"
            loading="lazy"
          />

          <div className="travel-accommodation-image-card">
            <span>YOUR VISIT TO INDIA</span>
            <h3>A comfortable stay starts with thoughtful planning.</h3>
          </div>

          <div className="travel-accommodation-image-caption">
            JOURNEY · ACCOMMODATION · LOCAL SUPPORT
          </div>

        </div>

        <div className="travel-accommodation-services">

          {services.map((service) => (
            <div
              className="travel-accommodation-service"
              key={service.number}
            >

              <div className="travel-accommodation-icon">
                {service.icon}
              </div>

              <div className="travel-accommodation-service-content">
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="travel-accommodation-note">
        <div>
          <span>BEFORE YOU TRAVEL</span>
          <h3>Make arrangements according to your requirements.</h3>
          <p>
            Visa eligibility, travel documentation and entry
            requirements depend on your nationality and applicable
            regulations. Please verify official requirements before
            making travel arrangements. Accommodation and transport
            are subject to availability.
          </p>
        </div>

        <a href="/get-assistance">
          Discuss Your Travel Plans <span>↗</span>
        </a>
      </div>

    </section>
  );
}

export default TravelAccommodation;
