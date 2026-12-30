
import "../../styles/countries/HealthcareGatewayCities.css";

function HealthcareGatewayCities() {
  const cities = [
    {
      name: "New Delhi",
      region: "NORTH INDIA",
      description:
        "Explore multi-speciality healthcare providers and hospital options in India's capital region.",
      image:
        "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000",
    },
    {
      name: "Mumbai",
      region: "WEST INDIA",
      description:
        "Discover healthcare facilities and treatment coordination possibilities in India's financial capital.",
      image:
        "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1000",
    },
    {
      name: "Chennai",
      region: "SOUTH INDIA",
      description:
        "Explore a range of medical specialities and healthcare providers across Chennai.",
      image:
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1000",
    },
    {
      name: "Bengaluru",
      region: "SOUTH INDIA",
      description:
        "Understand available hospital options and medical consultation possibilities in Bengaluru.",
      image:
        "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=1000",
    },
    {
      name: "Hyderabad",
      region: "SOUTH INDIA",
      description:
        "Explore hospital networks, medical specialities and healthcare coordination in Hyderabad.",
      image:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000",
    },
    {
      name: "Kolkata",
      region: "EAST INDIA",
      description:
        "Discover healthcare providers and treatment options available across Kolkata.",
      image:
        "https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=1000",
    },
  ];

  return (
    <section className="gateway-cities" id="gateway-cities">
      <div className="gateway-cities-inner">

        <div className="gateway-cities-header">
          <div className="gateway-cities-heading">
            <span>EXPLORE INDIA'S HEALTHCARE DESTINATIONS</span>

            <h2>
              Find your way to
              <em> the right healthcare destination.</em>
            </h2>

            <p>
              Explore major Indian cities where you can discover
              healthcare providers across different medical
              specialities. Our team can help you understand
              the available options based on your requirements.
            </p>
          </div>

          <div className="gateway-cities-side-note">
            <span>YOUR DESTINATION</span>
            <h3>India, made easier to navigate.</h3>
            <a href="/get-assistance">
              Get Personal Guidance <span>↗</span>
            </a>
          </div>
        </div>

        <div className="gateway-cities-grid">
          {cities.map((city) => (
            <article className="gateway-city-card" key={city.name}>
              <div className="gateway-city-image">
                <img
                  src={city.image}
                  alt={`${city.name}, India`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <span className="gateway-city-location">
                  INDIA
                </span>
              </div>

              <div className="gateway-city-content">
                <span className="gateway-city-region">
                  {city.region}
                </span>

                <h3>{city.name}</h3>

                <p>{city.description}</p>

                <a href="/get-assistance">
                  Discuss This Destination <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="gateway-cities-bottom">
          <p>
            Not sure which city is suitable for your healthcare needs?
            Share your requirements with our team.
          </p>

          <a href="/get-assistance">
            Plan Your Healthcare Journey <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default HealthcareGatewayCities;
