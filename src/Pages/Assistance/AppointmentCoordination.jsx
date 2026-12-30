
import "../../styles/assistance/AppointmentCoordination.css";

const appointmentSteps = [
  {
    number: "01",
    title: "Share Your Requirements",
    description:
      "Tell us about your preferred speciality, healthcare facility and consultation requirements."
  },
  {
    number: "02",
    title: "Provider Communication",
    description:
      "Your appointment enquiry can be shared with the relevant healthcare provider for further information."
  },
  {
    number: "03",
    title: "Review Available Options",
    description:
      "Understand the response, available appointment options and any information shared by the provider."
  },
  {
    number: "04",
    title: "Prepare for Your Visit",
    description:
      "Review the appointment details and keep the relevant medical records and documents ready."
  }
];

const appointmentFaqs = [
  {
    question: "Can Aurevia arrange hospital appointments?",
    answer:
      "Aurevia can assist with appointment enquiries and coordination with healthcare providers. Actual appointment arrangements depend on the provider's response and availability."
  },
  {
    question: "Can I request an appointment before travelling to India?",
    answer:
      "Yes. International patients can enquire about consultations before planning their travel. Confirmation must be obtained from the relevant healthcare provider."
  },
  {
    question: "What information should I share?",
    answer:
      "You can share your preferred medical speciality, healthcare requirements, relevant medical records and preferred consultation dates."
  },
  {
    question: "Can I choose a hospital or specialist?",
    answer:
      "You can communicate your preferences. Information about available providers and specialists can be discussed based on your requirements."
  },
  {
    question: "Will my appointment be confirmed immediately?",
    answer:
      "No. Appointment confirmation depends on the healthcare provider's schedule, review and confirmation process."
  },
  {
    question: "Can I reschedule an appointment?",
    answer:
      "Rescheduling requests are subject to the healthcare provider's policies and appointment availability."
  },
  {
    question: "Does Aurevia provide medical consultations?",
    answer:
      "No. Aurevia provides non-clinical coordination assistance. Medical consultations, diagnosis and treatment advice are provided by qualified healthcare professionals."
  }
];

function AppointmentCoordination() {
  return (
    <main className="appointment-page">

      {/* HERO */}

      <section className="appointment-hero">
        <div className="appointment-hero-content">

          <span className="appointment-label">
            PERSONALISED PATIENT ASSISTANCE
          </span>

          <h1>
            Appointment
            <em> Coordination.</em>
          </h1>

          <p>
            Connecting your healthcare requirements with the right
            appointment conversations. Get assistance with enquiries,
            provider communication and consultation planning before
            your visit to India.
          </p>

          <div className="appointment-hero-note">
            Better preparation begins with clear communication.
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="appointment-intro">

        <div className="appointment-intro-heading">
          <span>01 / PLANNING YOUR CONSULTATION</span>

          <h2>
            Make the first
            <em> conversation easier.</em>
          </h2>
        </div>

        <div className="appointment-intro-content">
          <p>
            Arranging a healthcare consultation in another country
            can involve several details, from identifying the
            appropriate department to understanding appointment
            procedures.
          </p>

          <p>
            Aurevia helps organise appointment enquiries and
            communication with healthcare providers so that
            international patients can better understand the
            next steps before travelling.
          </p>
        </div>

      </section>

      {/* APPOINTMENT PROCESS */}

      <section className="appointment-process">

        <div className="appointment-process-heading">
          <span>02 / HOW COORDINATION WORKS</span>

          <h2>
            From enquiry to
            <em> appointment planning.</em>
          </h2>

          <p>
            Each request is handled according to the patient's
            requirements and the healthcare provider's process.
          </p>
        </div>

        <div className="appointment-process-list">

          {appointmentSteps.map((step) => (
            <article className="appointment-process-item" key={step.number}>

              <span className="appointment-step-number">
                {step.number}
              </span>

              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <span className="appointment-step-arrow">↗</span>

            </article>
          ))}

        </div>

      </section>

      {/* PREPARATION */}

      <section className="appointment-preparation">

        <div className="appointment-preparation-content">
          <span>03 / BEFORE YOUR CONSULTATION</span>

          <h2>
            Arrive prepared for
            <em> the conversation.</em>
          </h2>

          <p>
            Having relevant information ready can help make
            communication with the healthcare provider more
            organised.
          </p>
        </div>

        <div className="appointment-preparation-list">

          <div>
            <span>01</span>
            <p>Previous medical reports and investigation records</p>
          </div>

          <div>
            <span>02</span>
            <p>Current prescriptions and medication details</p>
          </div>

          <div>
            <span>03</span>
            <p>Relevant diagnosis and medical history</p>
          </div>

          <div>
            <span>04</span>
            <p>Your questions and consultation preferences</p>
          </div>

        </div>

        <p className="appointment-preparation-note">
          The healthcare provider will determine which records
          and documents are necessary for your consultation.
        </p>

      </section>

      {/* FAQ */}

      <section className="appointment-faq">

        <div className="appointment-faq-heading">
          <span>04 / COMMON QUESTIONS</span>

          <h2>
            Frequently Asked
            <em> Questions.</em>
          </h2>
        </div>

        <div className="appointment-faq-list">

          {appointmentFaqs.map((faq, index) => (
            <details className="appointment-faq-item" key={index}>
              <summary>
                <span>{faq.question}</span>
                <span className="appointment-faq-icon">+</span>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}

        </div>

      </section>

      {/* DISCLAIMER */}

      <section className="appointment-disclaimer">
        <p>
          Aurevia provides appointment enquiry and coordination
          assistance, not medical consultation or clinical advice.
          Appointment availability and confirmation remain subject
          to the respective healthcare provider.
        </p>
      </section>

    </main>
  );
}

export default AppointmentCoordination;
