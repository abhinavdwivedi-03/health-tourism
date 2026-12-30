
import "../styles/RoadmapSection.css";

function RoadmapSection() {
  const steps = [
    {
      number: "01",
      title: "Initial Enquiry",
      description:
        "Share your medical needs and treatment requirements with us.",
    },
    {
      number: "02",
      title: "Medical Consultation",
      description:
        "Connect with specialists and discuss suitable treatment options.",
    },
    {
      number: "03",
      title: "Treatment Planning",
      description:
        "Receive guidance on treatment plans and estimated costs.",
    },
    {
      number: "04",
      title: "Hospital Coordination",
      description:
        "Get assistance with hospital and appointment coordination.",
    },
    {
      number: "05",
      title: "Travel & Visa",
      description:
        "Get guidance for medical visa and travel arrangements.",
    },
    {
      number: "06",
      title: "Arrival in India",
      description:
        "Receive local guidance and assistance during your arrival.",
    },
    {
      number: "07",
      title: "Treatment & Follow-up",
      description:
        "Continue your treatment journey with ongoing support.",
    },
  ];

  return (
    <section className="roadmap-section" id="roadmap">
      <div className="roadmap-layout">

        {/* LEFT INTRODUCTION */}

        <div className="roadmap-intro">
          <p className="roadmap-label">
            YOUR JOURNEY WITH AUREVIA
          </p>

          <h2>
            Patient Support
            <br />
            <span>Roadmap</span>
          </h2>

          <p className="roadmap-description">
            From your first enquiry to post-treatment support,
            we guide you through every stage of your healthcare journey.
          </p>

          <div className="roadmap-highlight">
            <span className="roadmap-highlight-icon">✳</span>

            <div>
              <h3>Guidance at every step</h3>
              <p>
                One dedicated support journey, designed to make
                your medical experience in India easier and more comfortable.
              </p>
            </div>
          </div>

          <div className="roadmap-bottom-note">
            <span className="roadmap-note-line"></span>
            <p>YOUR HEALTHCARE JOURNEY, OUR PERSONAL COMMITMENT.</p>
          </div>
        </div>

        {/* RIGHT TIMELINE */}

        <div className="roadmap-timeline">
          <div className="roadmap-timeline-heading">
            <span>THE PROCESS</span>
            <span>07 STEPS</span>
          </div>

          <div className="roadmap-list">
            {steps.map((step, index) => (
              <div className="roadmap-item" key={step.number}>
                <div className="roadmap-marker">
                  <span>{step.number}</span>
                </div>

                <div className="roadmap-content">
                  <span className="roadmap-step-label">
                    STEP {step.number}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default RoadmapSection;
