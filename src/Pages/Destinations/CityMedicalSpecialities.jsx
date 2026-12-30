
import "../../styles/destinations/CityMedicalSpecialities.css";

function CityMedicalSpecialities() {
  const cities = [
    {
      city: "New Delhi",
      initial: "ND",
      region: "NORTH INDIA",
      specialities: [
        "Cardiology",
        "Oncology",
        "Orthopaedics",
        "Neurology",
      ],
    },
    {
      city: "Mumbai",
      initial: "MB",
      region: "WEST INDIA",
      specialities: [
        "Cardiology",
        "Oncology",
        "Organ Transplant",
        "Cosmetic Surgery",
      ],
    },
    {
      city: "Chennai",
      initial: "CH",
      region: "SOUTH INDIA",
      specialities: [
        "Cardiology",
        "Orthopaedics",
        "Neurology",
        "Fertility Care",
      ],
    },
    {
      city: "Bengaluru",
      initial: "BL",
      region: "SOUTH INDIA",
      specialities: [
        "Cardiology",
        "Neurology",
        "Orthopaedics",
        "Dental Care",
      ],
    },
    {
      city: "Hyderabad",
      initial: "HY",
      region: "SOUTH INDIA",
      specialities: [
        "Oncology",
        "Cardiology",
        "Organ Transplant",
        "Orthopaedics",
      ],
    },
    {
      city: "Kolkata",
      initial: "KL",
      region: "EAST INDIA",
      specialities: [
        "Cardiology",
        "Neurology",
        "Orthopaedics",
        "Oncology",
      ],
    },
  ];

  return (
    <section className="city-medical-specialities">

      <div className="city-specialities-inner">

        <div className="city-specialities-header">

          <div className="city-specialities-heading">
            <span>HEALTHCARE ACROSS INDIA</span>

            <h2>
              Explore specialities
              <em> across destinations.</em>
            </h2>

            <p>
              Understand the medical specialities you may wish
              to explore in different Indian cities. Our team
              can help you enquire about suitable healthcare
              providers based on your individual requirements.
            </p>
          </div>

          <a
            href="/get-assistance"
            className="city-specialities-header-link"
          >
            Discuss Your Requirements <span>↗</span>
          </a>

        </div>

        <div className="city-specialities-grid">

          {cities.map((city) => (
            <article
              className="city-speciality-card"
              key={city.city}
            >

              <div className="city-speciality-card-header">

                <div className="city-speciality-monogram">
                  {city.initial}
                </div>

                <span className="city-speciality-region">
                  {city.region}
                </span>

              </div>

              <div className="city-speciality-title">
                <h3>{city.city}</h3>
                <span>Healthcare overview</span>
              </div>

              <div className="city-speciality-divider"></div>

              <span className="city-speciality-label">
                SPECIALITIES TO EXPLORE
              </span>

              <div className="city-speciality-tags">
                {city.specialities.map((speciality) => (
                  <span key={speciality}>
                    <i></i>
                    {speciality}
                  </span>
                ))}
              </div>

              <a href="/get-assistance">
                Explore Healthcare Options
                <span>↗</span>
              </a>

            </article>
          ))}

        </div>

        <p className="city-specialities-disclaimer">
          These are indicative speciality categories for exploration,
          not a verified directory of city-wise hospital services.
          Actual availability must be confirmed with individual
          healthcare providers.
        </p>

      </div>

    </section>
  );
}

export default CityMedicalSpecialities;
