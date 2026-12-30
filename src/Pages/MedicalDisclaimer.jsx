
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/MedicalDisclaimer.css";

function MedicalDisclaimer() {
  return (
    <>
      <Navbar />

      <main className="medical-disclaimer-page">

        <section className="disclaimer-hero">
          <p className="disclaimer-eyebrow">IMPORTANT INFORMATION</p>

          <h1>
            Medical <span>Disclaimer</span>
          </h1>

          <p>
            Understanding the role and limitations of Aurevia's
            healthcare concierge and coordination services.
          </p>

          <span className="disclaimer-updated">
            Last updated: December 2026
          </span>
        </section>

        <section className="disclaimer-content">

          <div className="disclaimer-highlight">
            <h2>Important Notice</h2>
            <p>
              Aurevia is not a hospital, clinic, medical practitioner
              or emergency medical service. We do not diagnose
              medical conditions, prescribe medicines or provide
              medical treatment.
            </p>
          </div>

          <article className="disclaimer-block">
            <h2>01. Nature of Our Services</h2>
            <p>
              Aurevia provides healthcare concierge and coordination
              assistance to individuals exploring healthcare options
              in India.
            </p>
            <p>
              Our assistance may include helping patients understand
              available healthcare options, facilitating communication
              with hospitals, coordinating appointment requests and
              supporting requested travel and accommodation arrangements.
            </p>
          </article>

          <article className="disclaimer-block">
            <h2>02. No Medical Advice</h2>
            <p>
              Information available on our website, through our
              communications or during coordination activities is
              intended for general informational purposes only.
            </p>
            <p>
              It must not be considered medical advice, diagnosis,
              prescription or a substitute for consultation with
              a qualified healthcare professional.
            </p>
          </article>

          <article className="disclaimer-block">
            <h2>03. Independent Medical Decisions</h2>
            <p>
              All medical assessments, diagnoses, treatment
              recommendations, procedures and clinical decisions
              are the responsibility of the qualified healthcare
              professionals and institutions involved.
            </p>
            <p>
              Patients should discuss their medical history,
              treatment alternatives, potential risks, benefits
              and expected outcomes directly with their treating
              medical professionals.
            </p>
          </article>

          <article className="disclaimer-block">
            <h2>04. Hospitals and Healthcare Providers</h2>
            <p>
              Hospitals, doctors, specialists, laboratories and
              other healthcare providers operate independently.
              Their professional services and clinical decisions
              are outside Aurevia's control.
            </p>
            <p>
              Aurevia does not guarantee the availability,
              suitability, quality or outcome of any particular
              healthcare provider or treatment.
            </p>
          </article>

          <article className="disclaimer-block">
            <h2>05. Treatment Outcomes and Results</h2>
            <p>
              Every patient's medical condition and response to
              treatment is different. Medical outcomes depend
              on multiple individual and clinical factors.
            </p>
            <p>
              Aurevia makes no guarantees regarding treatment
              success, recovery time, medical results or
              complication-free outcomes.
            </p>
          </article>

          <article className="disclaimer-block">
            <h2>06. Website Information</h2>
            <p>
              Healthcare-related information, treatment descriptions,
              destination details and other website content are
              provided for general guidance.
            </p>
            <p>
              Information may change or become outdated. Users
              should verify important medical, financial and
              service-related details directly with the relevant
              healthcare provider.
            </p>
          </article>

          <article className="disclaimer-block">
            <h2>07. Medical Emergencies</h2>
            <p>
              Aurevia is not an emergency response service.
              If you are experiencing a medical emergency,
              contact your local emergency services or visit
              the nearest appropriate emergency medical facility
              immediately.
            </p>
            <p>
              Do not delay urgent medical care while waiting
              for a response from Aurevia.
            </p>
          </article>

          <article className="disclaimer-block">
            <h2>08. Travel and Supporting Services</h2>
            <p>
              Travel, accommodation, transportation and other
              supporting arrangements may depend on independent
              third-party providers and applicable requirements.
            </p>
            <p>
              Users should independently verify visa rules,
              travel documentation, provider conditions and
              other relevant arrangements before travelling.
            </p>
          </article>

          <article className="disclaimer-block">
            <h2>09. Limitation of Responsibility</h2>
            <p>
              To the extent permitted by applicable law, Aurevia
              is not responsible for independent clinical
              decisions, medical treatment, treatment outcomes
              or the acts and omissions of independent
              healthcare providers.
            </p>
            <p>
              Nothing in this disclaimer excludes or limits
              any responsibility that cannot legally be
              excluded or limited.
            </p>
          </article>

          <article className="disclaimer-block disclaimer-contact">
            <h2>10. Contact Us</h2>
            <p>
              If you have questions about this Medical Disclaimer
              or the nature of our coordination services,
              please contact our team.
            </p>

            <a href="/contact">
              Contact Aurevia <span>↗</span>
            </a>
          </article>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default MedicalDisclaimer;
