
import "../../styles/getassistance/GetAssistanceSupport.css";

function GetAssistanceSupport() {
  const supportPoints = [
    {
      title: "Clear Communication",
      description:
        "Understand the coordination process, available options and the steps involved in your healthcare journey.",
    },
    {
      title: "Individual Attention",
      description:
        "Assistance shaped around your treatment interests, preferences and practical requirements.",
    },
    {
      title: "Connected Coordination",
      description:
        "Stay connected with a point of contact for enquiries, arrangements and practical guidance.",
    },
  ];

  return (
    <section className="assistance-support">

      {/* SUPPORT INTRODUCTION */}

      <div className="assistance-support-main">

        <div className="assistance-support-heading">

          <span>THE AUREVIA APPROACH</span>

          <h2>
            Thoughtful support,
            <em> at every step.</em>
          </h2>

          <p>
            Healthcare journeys involve important decisions
            and practical arrangements. We aim to make the
            coordination process easier to understand through
            clear communication and personalised assistance.
          </p>

        </div>

        <div className="assistance-support-list">

          {supportPoints.map((point, index) => (
            <div className="assistance-support-item" key={point.title}>

              <div className="support-item-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="support-item-content">
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>

              <span className="support-item-arrow">↗</span>

            </div>
          ))}

        </div>

      </div>

      {/* CLOSING CTA */}

      <div className="assistance-support-cta">

        <div className="support-cta-content">

          <span>WHENEVER YOU ARE READY</span>

          <h2>
            Let's take the
            <em> next step together.</em>
          </h2>

          <p>
            Start by sharing your requirements. Our team
            will help you understand the available
            coordination options for your journey to India.
          </p>

          <a href="#assistance-form">
            Request Personal Assistance <span>↗</span>
          </a>

        </div>

        <div className="support-cta-side">
          <span className="support-cta-word">AUREVIA</span>
          <div className="support-cta-divider"></div>
          <p>Carefully coordinated. Thoughtfully guided.</p>
        </div>

      </div>

      {/* DISCLAIMER */}

      <p className="assistance-support-disclaimer">
        Aurevia provides healthcare concierge and coordination
        assistance. It does not provide medical advice, diagnosis
        or treatment. All medical decisions remain with qualified
        healthcare professionals.
      </p>

    </section>
  );
}

export default GetAssistanceSupport;
