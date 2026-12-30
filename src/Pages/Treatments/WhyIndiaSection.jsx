
import "../../styles/treatments/WhyIndiaSection.css";

function WhyIndiaSection() {
  const benefits = [
    {
      title: "Wide Range of Medical Specialities",
      description:
        "Explore healthcare options across multiple medical specialities and treatment categories.",
    },
    {
      title: "Multiple Healthcare Providers",
      description:
        "Compare available hospitals, specialists and treatment options based on your requirements.",
    },
    {
      title: "International Patient Assistance",
      description:
        "Access guidance with appointments, documentation and healthcare journey coordination.",
    },
    {
      title: "Travel and Stay Coordination",
      description:
        "Get practical assistance with travel planning, accommodation and local arrangements.",
    },
  ];

  return (
    <section className="why-india-section">
      <div className="why-india-container">

        <div className="why-india-intro">

          <span className="why-india-label">
            INDIA AS A HEALTHCARE DESTINATION
          </span>

          <h2>
            Discover healthcare possibilities
            <em> beyond borders.</em>
          </h2>

          <p>
            India is an option many international patients
            consider when exploring medical treatment abroad.
            Understanding the available healthcare providers,
            treatment pathways and practical arrangements
            can help make the decision clearer.
          </p>

          <a href="/get-assistance" className="why-india-button">
            Explore Your Options <span>↗</span>
          </a>

          <div className="why-india-note">
            <span>PERSONALISED APPROACH</span>
            <p>
              Every patient's healthcare needs and treatment
              decisions are different.
            </p>
          </div>

        </div>

        <div className="why-india-benefits">

          <div className="why-india-benefits-heading">
            <span>WHY CONSIDER INDIA</span>
            <p>Important aspects of your healthcare journey.</p>
          </div>

          {benefits.map((benefit) => (
            <div className="why-india-benefit" key={benefit.title}>

              <div className="why-india-benefit-content">
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>

              <span className="why-india-arrow">↗</span>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyIndiaSection;
