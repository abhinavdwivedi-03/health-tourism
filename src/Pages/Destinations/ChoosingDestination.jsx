
import "../../styles/destinations/ChoosingDestination.css";

function ChoosingDestination() {
  const factors = [
    {
      icon: "01",
      title: "Medical Requirements",
      subtitle: "START WITH YOUR NEEDS",
      description:
        "Understand your treatment needs and identify the medical speciality relevant to your condition.",
    },
    {
      icon: "02",
      title: "Hospital & Specialist Options",
      subtitle: "EXPLORE YOUR OPTIONS",
      description:
        "Compare available hospitals, specialist experience, facilities and the healthcare services they provide.",
    },
    {
      icon: "03",
      title: "Travel & Accessibility",
      subtitle: "PLAN YOUR JOURNEY",
      description:
        "Consider international connectivity, local transportation, accommodation and the expected duration of your stay.",
    },
    {
      icon: "04",
      title: "Overall Treatment Planning",
      subtitle: "LOOK AT THE BIG PICTURE",
      description:
        "Understand estimated treatment expenses, consultation requirements, follow-up arrangements and other practical considerations.",
    },
  ];

  return (
    <section className="choosing-destination">

      <div className="choosing-destination-container">

        <div className="choosing-destination-intro">

          <span className="choosing-destination-label">
            MAKE AN INFORMED CHOICE
          </span>

          <h2>
            The right destination
            <em> begins with the right questions.</em>
          </h2>

          <p>
            Choosing a healthcare destination is an important
            decision. Looking beyond the city name can help
            you understand which available options align
            with your medical and personal requirements.
          </p>

          <a
            href="/get-assistance"
            className="choosing-destination-button"
          >
            Get Personal Guidance <span>↗</span>
          </a>

          <div className="choosing-destination-side-note">
            <div className="choosing-destination-note-mark">
              A
            </div>

            <div>
              <span>THOUGHTFUL PLANNING</span>
              <p>
                Your healthcare requirements should guide
                the destination decision.
              </p>
            </div>
          </div>

        </div>

        <div className="choosing-destination-factors">

          {factors.map((factor) => (
            <article
              className="destination-factor"
              key={factor.title}
            >

              <div className="destination-factor-top">
                <span className="destination-factor-number">
                  {factor.icon}
                </span>

                <span className="destination-factor-subtitle">
                  {factor.subtitle}
                </span>

                <span className="destination-factor-arrow">
                  ↗
                </span>
              </div>

              <div className="destination-factor-content">
                <h3>{factor.title}</h3>
                <p>{factor.description}</p>
              </div>

            </article>
          ))}

        </div>

      </div>

      <div className="choosing-destination-bottom">
        <span>AN IMPORTANT REMINDER</span>
        <p>
          Every patient's situation is different. Compare your
          available options with qualified healthcare providers
          before making a treatment decision.
        </p>
      </div>

    </section>
  );
}

export default ChoosingDestination;
