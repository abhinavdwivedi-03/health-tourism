
import "../../styles/getassistance/GetAssistanceJourney.css";

function GetAssistanceJourney() {
  const steps = [
    {
      number: "01",
      title: "Share Your Requirements",
      description:
        "Tell us about your healthcare needs, treatment interests and personal preferences.",
      detail: "START WITH A CONVERSATION",
    },
    {
      number: "02",
      title: "Explore Your Options",
      description:
        "Explore relevant treatment possibilities and understand available healthcare providers.",
      detail: "UNDERSTAND YOUR OPTIONS",
    },
    {
      number: "03",
      title: "Plan Your Journey",
      description:
        "Get assistance with appointment requests, travel planning and accommodation arrangements.",
      detail: "PREPARE WITH CLARITY",
    },
    {
      number: "04",
      title: "Stay Connected",
      description:
        "Have a point of contact for coordination and practical assistance throughout your journey.",
      detail: "CONTINUED COORDINATION",
    },
  ];

  return (
    <section className="assistance-journey" id="assistance-journey">

      <div className="journey-heading">
        <span>YOUR JOURNEY WITH AUREVIA</span>

        <h2>
          Every step,
          <em> thoughtfully guided.</em>
        </h2>

        <p>
          From your first enquiry to practical travel arrangements,
          understand how Aurevia helps bring clarity and coordination
          to your healthcare journey in India.
        </p>
      </div>

      <div className="journey-steps">

        {steps.map((step) => (
          <div className="journey-step" key={step.number}>

            <div className="journey-step-top">
              <span className="journey-number">
                {step.number}
              </span>

              <span className="journey-line"></span>
            </div>

            <span className="journey-step-detail">
              {step.detail}
            </span>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

            <span className="journey-step-arrow">↗</span>

          </div>
        ))}

      </div>

      <div className="journey-bottom">

        <div className="journey-bottom-content">
          <span>LET'S BEGIN</span>
          <p>
            Your journey starts with understanding what matters to you.
          </p>
        </div>

        <a href="#assistance-form">
          Start Your Enquiry <span>↗</span>
        </a>

      </div>

    </section>
  );
}

export default GetAssistanceJourney;
