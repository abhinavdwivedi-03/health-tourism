
import "../../styles/assistance/MedicalEVisa.css";
import { Link } from "react-router-dom";

function MedicalEVisa() {
  const faqs = [
    {
      question: "What is an Indian Medical Visa?",
      answer:
        "An Indian Medical Visa is intended for eligible foreign nationals travelling to India to seek medical treatment at a recognised healthcare facility."
    },
    {
      question: "Who can apply for a Medical Visa?",
      answer:
        "Foreign nationals seeking eligible medical treatment in India may apply, subject to the applicable visa rules and eligibility requirements."
    },
    {
      question: "What documents may be required?",
      answer:
        "Requirements can include a valid passport, recent photograph, medical documents and relevant hospital information. The exact list depends on the applicant's circumstances and current regulations."
    },
    {
      question: "Can I apply for a Medical Visa online?",
      answer:
        "Applicants can generally begin through the official Indian visa application portal. The applicable process and submission requirements should be checked for their nationality."
    },
    {
      question: "Can a family member travel with the patient?",
      answer:
        "Eligible accompanying family members may be able to apply under the applicable Medical Attendant Visa provisions. Eligibility and permitted numbers are subject to current rules."
    },
    {
      question: "How long does Medical Visa processing take?",
      answer:
        "Processing times vary depending on nationality, application details and the relevant Indian mission. Applicants should check official guidance before making travel plans."
    },
    {
      question: "Does Aurevia guarantee Medical Visa approval?",
      answer:
        "No. Visa decisions are made by the relevant Indian authorities. Aurevia can help patients understand general requirements and organise information, but cannot guarantee approval."
    }
  ];

  return (
    <main className="medical-evisa-page">

      {/* HERO */}

      <section className="evisa-hero">
        <div className="evisa-hero-content">

          <span className="evisa-label">
            PERSONALised PATIENT ASSISTANCE
          </span>

          <h1>
            Medical e-Visa
            <span> Guidance.</span>
          </h1>

          <p>
            Preparing to travel to India for medical care?
            Understand the visa process, organise your documents
            and know what to check before submitting your application.
          </p>

          <div className="evisa-hero-note">
            Clear information. Better preparation. A more informed journey.
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="evisa-introduction">

        <div className="evisa-intro-heading">
          <span>01 / UNDERSTANDING THE PROCESS</span>

          <h2>
            Start with the right
            <em> visa information.</em>
          </h2>
        </div>

        <div className="evisa-intro-content">
          <p>
            International patients travelling to India for eligible
            medical treatment may need to apply for a Medical Visa.
            The process involves understanding eligibility,
            preparing supporting documents and following the
            applicable application procedure.
          </p>

          <p>
            Visa requirements can differ according to nationality,
            medical circumstances and current government regulations.
            Reviewing official information before making travel
            arrangements is important.
          </p>
        </div>

      </section>

      {/* DOCUMENTS */}

      <section className="evisa-documents">

        <div className="evisa-documents-heading">
          <span>02 / APPLICATION PREPARATION</span>

          <h2>
            Information you may need
            <em> to prepare.</em>
          </h2>

          <p>
            The exact document checklist depends on your application.
            The following are examples of information that may be requested.
          </p>
        </div>

        <div className="evisa-document-list">

          {[
            ["01", "Valid Passport", "Check passport validity and available pages before applying."],
            ["02", "Recent Photograph", "Prepare a photograph that meets the official application specifications."],
            ["03", "Medical Documents", "Keep relevant medical records and supporting documents ready."],
            ["04", "Hospital Information", "Keep available information about the healthcare facility and proposed treatment."],
            ["05", "Application Details", "Review personal information carefully before submitting the application."]
          ].map((item) => (
            <div className="evisa-document-item" key={item[0]}>
              <span>{item[0]}</span>

              <div>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
              </div>
            </div>
          ))}

        </div>

        <p className="evisa-disclaimer">
          This is a general preparation list, not an official or
          exhaustive document checklist. Always follow the latest
          requirements published by the Indian authorities.
        </p>

      </section>

      {/* APPLICATION PROCESS */}

      <section className="evisa-process">

        <div className="evisa-process-heading">
          <span>03 / APPLICATION OVERVIEW</span>

          <h2>
            A few important steps
            <em> before you travel.</em>
          </h2>
        </div>

        <div className="evisa-process-grid">

          <article>
            <span>01</span>
            <h3>Check Eligibility</h3>
            <p>
              Review the visa category and eligibility conditions
              applicable to your nationality and purpose of travel.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Prepare Documents</h3>
            <p>
              Organise the supporting information and documents
              required for your application.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Submit Application</h3>
            <p>
              Complete the application through the official
              government visa portal and follow its instructions.
            </p>
          </article>

          <article>
            <span>04</span>
            <h3>Check Application Status</h3>
            <p>
              Follow the instructions of the relevant authorities
              regarding application updates and travel readiness.
            </p>
          </article>

        </div>

      </section>

      {/* FAQ */}

      <section className="evisa-faq">

        <div className="evisa-faq-heading">
          <span>04 / COMMON QUESTIONS</span>

          <h2>
            Frequently Asked
            <em> Questions.</em>
          </h2>
        </div>

        <div className="evisa-faq-list">

          {faqs.map((faq, index) => (
            <details className="evisa-faq-item" key={index}>
              <summary>
                <span>{faq.question}</span>
                <span className="evisa-faq-icon">+</span>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}

        </div>

      </section>

      {/* OFFICIAL INFORMATION */}

      <section className="evisa-official">

        <div>
          <span>IMPORTANT INFORMATION</span>

          <h2>
            Always refer to
            <em> official visa guidance.</em>
          </h2>

          <p>
            Visa rules, eligibility and application procedures may
            change. Check the latest requirements directly through
            the Government of India's official visa portal.
          </p>

          <a
            href="https://indianvisaonline.gov.in/"
            target="_blank"
            rel="noreferrer"
          >
            Visit Official Indian Visa Portal ↗
          </a>
        </div>

      </section>

    </main>
  );
}

export default MedicalEVisa;
