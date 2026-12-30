
import "../../styles/patientjourney/InitialEnquiry.css";

function InitialEnquiry() {
  const steps = [
    {
      number: "01",
      title: "Submit Your Enquiry",
      description:
        "Begin by sharing your interest in exploring healthcare options in India through Aurevia's assistance request.",
      detail: "START THE CONVERSATION",
    },
    {
      number: "02",
      title: "Share Your Basic Information",
      description:
        "Provide your contact details, country of residence and the medical speciality or healthcare requirement you wish to discuss.",
      detail: "YOUR DETAILS",
    },
    {
      number: "03",
      title: "Explain Your Preferences",
      description:
        "Tell us about your preferred location, hospital preferences, travel considerations and the type of coordination you may need.",
      detail: "YOUR PREFERENCES",
    },
    {
      number: "04",
      title: "Initial Discussion",
      description:
        "Our team reviews the information shared and discusses the relevant coordination process and possible next steps with you.",
      detail: "UNDERSTANDING THE NEXT STEP",
    },
  ];

  return (
    <section className="initial-enquiry" id="journey-stages">

      <div className="initial-enquiry-container">

        <div className="initial-enquiry-intro">

          <span className="initial-enquiry-label">
            STAGE 01 / BEGIN YOUR JOURNEY
          </span>

          <h2>
            It starts with
            <em> understanding your needs.</em>
          </h2>

          <p>
            Every healthcare journey begins differently.
            Your first conversation helps us understand what
            you are looking for, the information you already
            have and the kind of assistance you may require.
          </p>

          <a
            href="/get-assistance"
            className="initial-enquiry-button"
          >
            Share Your Requirements <span>↗</span>
          </a>

          <div className="initial-enquiry-note">
            <span>BEFORE WE MOVE FORWARD</span>
            <p>
              You can begin with the information available
              to you. Further details can be discussed during
              the initial conversation.
            </p>
          </div>

        </div>

        <div className="initial-enquiry-process">

          <div className="initial-enquiry-process-heading">
            <span>THE FIRST INTERACTION</span>
            <p>Four simple parts of getting started</p>
          </div>

          <div className="initial-enquiry-steps">

            {steps.map((step) => (
              <div
                className="initial-enquiry-step"
                key={step.number}
              >

                <div className="initial-enquiry-step-number">
                  {step.number}
                </div>

                <div className="initial-enquiry-step-content">

                  <span className="initial-enquiry-step-detail">
                    {step.detail}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

      <div className="initial-enquiry-bottom">
        <span>IMPORTANT TO KNOW</span>
        <p>
          Sharing an enquiry does not constitute a medical
          consultation or confirm treatment. Medical
          assessments and treatment recommendations are
          provided by qualified healthcare professionals.
        </p>
      </div>

    </section>
  );
}

export default InitialEnquiry;
