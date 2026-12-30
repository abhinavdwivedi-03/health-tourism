
import "../../styles/patientjourney/ReturnFollowUpGuidance.css";

function ReturnFollowUpGuidance() {
  const returnSteps = [
    {
      number: "01",
      title: "Discharge Documents & Records",
      description:
        "Coordinate the collection of discharge summaries, prescriptions, investigation reports and other medical records provided by the healthcare facility.",
    },
    {
      number: "02",
      title: "Preparing for Your Return",
      description:
        "Organise practical departure arrangements and understand any travel-related instructions communicated by your treating healthcare professionals.",
    },
    {
      number: "03",
      title: "Follow-up Communication",
      description:
        "Get assistance coordinating communication with the treating provider regarding follow-up appointments and information after returning home.",
    },
    {
      number: "04",
      title: "Continued Coordination",
      description:
        "Reach out for non-clinical assistance with communication and administrative coordination related to your completed healthcare visit.",
    },
  ];

  return (
    <section className="return-followup-section">
      <div className="return-followup-container">

        <div className="return-followup-heading">
          <span className="return-followup-label">
            STAGE 09 · RETURN & CONTINUED COMMUNICATION
          </span>

          <h2>
            Going Home Is Another Step
            <span> in Your Healthcare Journey.</span>
          </h2>

          <p>
            As your stay in India comes to an end, there are
            important arrangements to consider. Aurevia helps
            coordinate the practical details of your departure
            and communication with your healthcare provider
            after you return home.
          </p>
        </div>

        <div className="return-followup-content">

          <div className="return-followup-list">
            {returnSteps.map((step) => (
              <div className="return-followup-item" key={step.number}>
                <div className="return-followup-number">
                  {step.number}
                </div>

                <div className="return-followup-item-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="return-followup-image">
            <div className="return-followup-image-overlay">
              <span>YOUR JOURNEY CONTINUES</span>
              <h3>
                Returning home,
                <br />
                with the next steps in view.
              </h3>
            </div>
          </div>

        </div>

        <div className="return-followup-note">
          <span className="return-followup-note-icon">i</span>
          <p>
            Discharge decisions, fitness to travel, medical
            instructions and follow-up schedules are determined
            by the treating healthcare professionals. Aurevia
            supports non-clinical coordination and communication
            only.
          </p>
        </div>

      </div>
    </section>
  );
}

export default ReturnFollowUpGuidance;
