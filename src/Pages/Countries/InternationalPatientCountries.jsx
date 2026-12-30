
import "../../styles/countries/InternationalPatientCountries.css";

function InternationalPatientCountries() {
  const countries = [
    {
      name: "Bangladesh",
      region: "SOUTH ASIA",
      code: "BD",
      flag: "🇧🇩",
      description:
        "Explore healthcare options in India and share your treatment requirements with our coordination team.",
    },
    {
      name: "Nepal",
      region: "SOUTH ASIA",
      code: "NP",
      flag: "🇳🇵",
      description:
        "Discuss your healthcare interests and understand the steps involved in planning a visit to India.",
    },
    {
      name: "United Arab Emirates",
      region: "MIDDLE EAST",
      code: "AE",
      flag: "🇦🇪",
      description:
        "Explore available healthcare information in India and discuss your individual coordination requirements.",
    },
    {
      name: "Oman",
      region: "MIDDLE EAST",
      code: "OM",
      flag: "🇴🇲",
      description:
        "Share your treatment interests and preferred travel plans to begin exploring healthcare options in India.",
    },
    {
      name: "Nigeria",
      region: "AFRICA",
      code: "NG",
      flag: "🇳🇬",
      description:
        "Connect with our team to discuss treatment enquiries and the practical details of a potential healthcare visit.",
    },
    {
      name: "Kenya",
      region: "AFRICA",
      code: "KE",
      flag: "🇰🇪",
      description:
        "Get guidance on exploring healthcare options and understanding the coordination process for India.",
    },
  ];

  return (
    <section
      className="international-patient-countries"
      id="countries-list"
    >

      {/* SECTION HEADER */}

      <div className="international-countries-header">

        <div className="international-countries-heading">

          <span>OUR INTERNATIONAL REACH</span>

          <h2>
            Connecting patients
            <em> across borders.</em>
          </h2>

          <p>
            Planning healthcare in another country can involve
            many decisions. Aurevia helps international patients
            explore options in India and understand the next steps
            through personalised coordination.
          </p>

        </div>

        <div className="international-countries-side-note">

          <span>YOUR JOURNEY</span>

          <h3>
            Begins wherever you are.
          </h3>

          <p>
            Tell us where you are enquiring from and what kind
            of healthcare guidance you need.
          </p>

          <a href="/get-assistance">
            Get Personal Assistance <span>↗</span>
          </a>

        </div>

      </div>

      {/* COUNTRY GRID */}

      <div className="international-countries-grid">

        {countries.map((country) => (

          <article
            className="international-country-card"
            key={country.code}
          >

            <div className="international-country-top">

              <div className="international-country-identity">

                <span className="international-country-flag">
                  {country.flag}
                </span>

                <span className="international-country-code">
                  {country.code}
                </span>

              </div>

              <span className="international-country-region">
                {country.region}
              </span>

            </div>

            <h3>{country.name}</h3>

            <p>{country.description}</p>

            <a href="/get-assistance">
              Discuss Your Requirements <span>↗</span>
            </a>

          </article>

        ))}

      </div>

      {/* SECTION FOOTER */}

      <div className="international-countries-footer">

        <div>
          <span className="international-countries-footer-label">
            NOT SEEING YOUR COUNTRY?
          </span>

          <p>
            Your country is not listed? Contact our team to discuss
            your individual healthcare requirements.
          </p>
        </div>

        <a href="/contact">
          Contact Our Team <span>↗</span>
        </a>

      </div>

      {/* DISCLAIMER */}

      <p className="international-countries-disclaimer">
        The countries shown represent illustrative international
        enquiry locations, not confirmed service coverage.
        Enquiries are assessed individually based on travel
        eligibility and healthcare provider requirements.
      </p>

    </section>
  );
}

export default InternationalPatientCountries;
