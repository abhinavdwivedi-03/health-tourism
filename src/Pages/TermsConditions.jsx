
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/TermsConditions.css";

function TermsConditions() {
  return (
    <>
      <Navbar />

      <main className="terms-page">

        <section className="terms-hero">
          <p className="terms-eyebrow">LEGAL INFORMATION</p>

          <h1>
            Terms & <span>Conditions</span>
          </h1>

          <p>
            Please read these terms carefully before using
            the Aurevia website or requesting our assistance.
          </p>

          <span className="terms-updated">
            Last updated: December 2026
          </span>
        </section>

        <section className="terms-content">

          <div className="terms-intro">
            <p>
              These Terms & Conditions govern your access to and use
              of the Aurevia website and the information and
              coordination services described on it. By accessing
              our website or submitting an enquiry, you acknowledge
              that you have read and understood these terms.
            </p>
          </div>

          <article className="terms-block">
            <h2>01. About Aurevia</h2>
            <p>
              Aurevia provides healthcare concierge and coordination
              assistance for individuals exploring healthcare options
              in India. Our role may include helping users understand
              available options, facilitating communication with
              healthcare providers and coordinating requested
              travel-related assistance.
            </p>
            <p>
              Aurevia is not a hospital, clinic, medical practitioner
              or healthcare provider.
            </p>
          </article>

          <article className="terms-block">
            <h2>02. Use of Our Website</h2>
            <p>
              You agree to use this website responsibly and only
              for lawful purposes. You must not:
            </p>
            <ul>
              <li>Submit false, misleading or incomplete information intentionally.</li>
              <li>Use the website for unlawful or fraudulent activities.</li>
              <li>Attempt to disrupt, damage or gain unauthorised access to the website.</li>
              <li>Copy, reproduce or misuse website content without permission.</li>
            </ul>
          </article>

          <article className="terms-block">
            <h2>03. Nature of Our Services</h2>
            <p>
              Our services are intended to provide information,
              communication support and coordination assistance.
              The exact scope of assistance may depend on your
              requirements and the availability of relevant
              third-party providers.
            </p>
            <p>
              Submitting an enquiry does not automatically confirm
              a booking, appointment, treatment arrangement or
              service commitment.
            </p>
          </article>

          <article className="terms-block">
            <h2>04. Medical Decisions and Treatment</h2>
            <p>
              All medical decisions, diagnoses, treatment plans,
              procedures and clinical recommendations must be
              made by qualified healthcare professionals.
            </p>
            <p>
              You are responsible for discussing your medical
              condition, treatment options, risks and expected
              outcomes directly with your healthcare provider.
            </p>
          </article>

          <article className="terms-block">
            <h2>05. Hospitals and Third-Party Providers</h2>
            <p>
              Hospitals, doctors, laboratories, accommodation
              providers, transportation companies and other
              service providers operate independently of Aurevia.
            </p>
            <p>
              Their services, availability, pricing, decisions
              and performance are subject to their own policies
              and terms. We do not control their clinical
              decisions or guarantee their services or outcomes.
            </p>
          </article>

          <article className="terms-block">
            <h2>06. Information and Accuracy</h2>
            <p>
              We aim to keep the information on our website
              useful and accurate. However, healthcare information,
              service availability, prices, travel requirements
              and other details may change.
            </p>
            <p>
              Website content is provided for general information
              and should not be treated as a substitute for
              professional advice or independent verification.
            </p>
          </article>

          <article className="terms-block">
            <h2>07. Fees and Payments</h2>
            <p>
              Any applicable service fees, payment terms or
              cancellation conditions will be communicated
              separately where relevant before a paid service
              is confirmed.
            </p>
            <p>
              Payments made directly to hospitals or other
              third-party providers are subject to their
              respective payment and refund policies.
            </p>
          </article>

          <article className="terms-block">
            <h2>08. User Responsibilities</h2>
            <p>
              You are responsible for providing accurate
              information relevant to your enquiry and for
              reviewing details shared by healthcare and
              other service providers.
            </p>
            <p>
              You should independently verify important
              medical, financial, travel and documentation
              requirements before making decisions.
            </p>
          </article>

          <article className="terms-block">
            <h2>09. Intellectual Property</h2>
            <p>
              Website content, branding, text, graphics,
              design elements and other materials are owned
              by or used with permission by Aurevia, unless
              otherwise stated.
            </p>
            <p>
              You may not reproduce, distribute or commercially
              use these materials without prior authorisation.
            </p>
          </article>

          <article className="terms-block">
            <h2>10. Limitation of Responsibility</h2>
            <p>
              To the extent permitted by applicable law,
              Aurevia is not responsible for independent
              medical decisions, clinical outcomes, third-party
              service performance or disruptions beyond
              its reasonable control.
            </p>
            <p>
              Nothing in these terms excludes liability
              where such exclusion is not permitted by law.
            </p>
          </article>

          <article className="terms-block">
            <h2>11. Changes to These Terms</h2>
            <p>
              We may revise these Terms & Conditions from
              time to time. Updated terms will be published
              on this page with a revised date. Continued
              use of the website after changes are published
              will be subject to the updated terms.
            </p>
          </article>

          <article className="terms-block">
            <h2>12. Applicable Law</h2>
            <p>
              These terms are subject to applicable laws
              and regulations. Any dispute will be handled
              in accordance with the applicable legal
              requirements and jurisdiction.
            </p>
          </article>

          <article className="terms-block terms-contact">
            <h2>13. Contact Us</h2>
            <p>
              For questions about these Terms & Conditions
              or the use of our website, please contact
              the Aurevia team.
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

export default TermsConditions;
