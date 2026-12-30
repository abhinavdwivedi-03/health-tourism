
import "../../styles/destinations/ExploreDestinations.css";

function ExploreDestinations() {
  const destinations = [
    {
      name: "New Delhi",
      region: "NORTH INDIA",
      description:
        "Explore a broad healthcare landscape in India's capital, with options across multiple medical specialities and hospital networks.",
      image:
        "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000",
      highlight: "Capital city",
    },
    {
      name: "Mumbai",
      region: "WEST INDIA",
      description:
        "Discover healthcare options in one of India's major metropolitan centres, with a diverse network of hospitals and specialists.",
      image:
        "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1000",
      highlight: "Metropolitan healthcare",
    },
    {
      name: "Chennai",
      region: "SOUTH INDIA",
      description:
        "Explore Chennai's established healthcare ecosystem and understand the range of medical services available across the city.",
      image:
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1000",
      highlight: "Healthcare destination",
    },
    {
      name: "Bengaluru",
      region: "SOUTH INDIA",
      description:
        "Consider healthcare facilities across Bengaluru, a major urban centre with a wide range of specialist services.",
      image:
        "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=1000",
      highlight: "Urban healthcare",
    },
    {
      name: "Hyderabad",
      region: "SOUTH INDIA",
      description:
        "Explore hospitals and specialist care options across Hyderabad while comparing facilities for your requirements.",
      image:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000",
      highlight: "Multi-speciality options",
    },
    {
      name: "Kolkata",
      region: "EAST INDIA",
      description:
        "Understand the healthcare landscape in eastern India through the hospitals and medical facilities located in Kolkata.",
      image:
        "https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=1000",
      highlight: "Eastern India",
    },
  ];

  return (
    <section
      className="explore-destinations"
      id="destinations-list"
    >
      <div className="explore-destinations-header">

        <div className="explore-destinations-heading">
          <span className="explore-destinations-label">
            EXPLORE INDIA
          </span>

          <h2>
            Healthcare destinations
            <em> worth exploring.</em>
          </h2>

          <p>
            Every city offers a different healthcare landscape.
            Explore major destinations in India and understand
            the possibilities available for your healthcare needs.
          </p>
        </div>

        <div className="explore-destinations-side">
          <span>NEED HELP CHOOSING?</span>

          <h3>
            The right destination begins with understanding your needs.
          </h3>

          <a href="/get-assistance">
            Get Personal Guidance <span>↗</span>
          </a>
        </div>

      </div>

      <div className="explore-destinations-grid">

        {destinations.map((city) => (
          <article
            className="explore-destination-card"
            key={city.name}
          >

            <div className="explore-destination-image">

              <img
                src={city.image}
                alt={`${city.name}, India`}
                loading="lazy"
              />

              <span className="explore-destination-region">
                {city.region}
              </span>

            </div>

            <div className="explore-destination-content">

              <span className="explore-destination-highlight">
                {city.highlight}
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

      <div className="explore-destinations-bottom">

        <div>
          <span>HAVE A CITY IN MIND?</span>

          <p>
            Share your preferred destination and healthcare
            requirements with the Aurevia team.
          </p>
        </div>

        <a href="/get-assistance">
          Discuss Your Requirements <span>↗</span>
        </a>

      </div>

      <p className="explore-destinations-disclaimer">
        These cities are indicative healthcare destinations.
        Hospital availability, services and individual treatment
        options should be confirmed directly with healthcare providers.
      </p>

    </section>
  );
}

export default ExploreDestinations;
