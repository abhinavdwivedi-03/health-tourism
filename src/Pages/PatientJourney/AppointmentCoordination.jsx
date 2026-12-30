
import "../../styles/patientjourney/AppointmentCoordination.css";

function AppointmentCoordination() {
  const steps = [
    {
      number: "01",
      title: "Share Your Appointment Preferences",
      description:
        "Tell us your preferred dates, consultation format and other scheduling requirements for the selected healthcare provider.",
    },
    {
      number: "02",
      title: "Appointment Enquiry",
      description:
        "Aurevia helps coordinate your appointment request and communicate your preferences to the healthcare provider.",
    },
    {
      number: "03",
      title: "Provider Response & Confirmation",
      description:
        "Receive updates shared by the provider regarding appointment availability, confirmation and any requirements before your visit.",
    },
    {
      number: "04",
      title: "Prepare for Your Consultation",
      description:
        "Review the appointment details and any instructions or documents the healthcare provider has asked you to bring.",
    },
  ];

  return (
    <section className="appointment-coordination">

      <div className="appointment-coordination-header">
        <span>STAGE 05 · APPOINTMENT COORDINATION</span>

        <h2>
          Making your next step
          <em> easier to arrange.</em>
        </h2>

        <p>
          Once you are ready to connect with a healthcare provider,
          the next step is arranging a consultation. Aurevia helps
          coordinate appointment enquiries, scheduling preferences
          and the communication needed before your visit.
        </p>
      </div>

      <div className="appointment-coordination-main">

        <div className="appointment-coordination-visual">

          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200"
            alt="Person reviewing appointment information on a laptop"
            loading="lazy"
          />

          <div className="appointment-visual-card">
            <span>BEFORE YOUR VISIT</span>
            <h3>Clear details. Better preparation.</h3>
          </div>

          <div className="appointment-image-caption">
            SCHEDULING · CONFIRMATION · PREPARATION
          </div>

        </div>

        <div className="appointment-coordination-steps">

          {steps.map((step) => (
            <div
              className="appointment-coordination-step"
              key={step.number}
            >

              <span className="appointment-step-number">
                {step.number}
              </span>

              <div className="appointment-step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <span className="appointment-step-arrow">
                ↗
              </span>

            </div>
          ))}

        </div>

      </div>

      <div className="appointment-coordination-note">
        <div>
          <span>A QUICK REMINDER</span>
          <h3>Appointments depend on provider availability.</h3>
          <p>
            Appointment slots, consultation arrangements and
            confirmation are subject to the selected healthcare
            provider. Medical advice and clinical decisions remain
            the responsibility of qualified healthcare professionals.
          </p>
        </div>

        <a href="/get-assistance">
          Request Appointment Assistance <span>↗</span>
        </a>
      </div>

    </section>
  );
}

export default AppointmentCoordination;
