
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/PrivacyPolicy.css";

function PrivacyPolicy() {
  return (
    <>
      <Navbar />

      <main className="privacy-page">

        <section className="privacy-hero">
          <p className="privacy-eyebrow">LEGAL INFORMATION</p>

          <h1>
            Privacy <span>Policy</span>
          </h1>

          <p>
            Your privacy matters to us. Learn how Aurevia collects,
            uses and protects information shared through our website
            and patient assistance enquiries.
          </p>

          <span className="privacy-updated">
            Last updated: December 2026
          </span>
        </section>

        <section className="privacy-content">

          <div className="privacy-intro">
            <p>
              Aurevia ("we", "our" or "us") respects your privacy
              and is committed to handling personal information
              responsibly. This Privacy Policy explains what
              information we may collect, why we collect it and
              how it may be used when you visit our website or
              contact us for assistance.
            </p>
          </div>

          <article className="privacy-block">
            <h2>01. Information We Collect</h2>
            <p>
              Depending on how you interact with us, we may collect
              information such as:
            </p>
            <ul>
              <li>Name and contact details, including email address and phone number.</li>
              <li>Country of residence and preferred communication details.</li>
              <li>Information about your healthcare enquiry and requested assistance.</li>
              <li>Medical information or documents that you voluntarily choose to share.</li>
              <li>Basic website usage information, such as browser type and pages visited.</li>
            </ul>
          </article>

          <article className="privacy-block">
            <h2>02. How We Use Your Information</h2>
            <p>
              Information may be used to:
            </p>
            <ul>
              <li>Respond to your enquiries and requests.</li>
              <li>Understand your healthcare coordination requirements.</li>
              <li>Facilitate communication with relevant hospitals or service providers, where appropriate and authorised.</li>
              <li>Coordinate requested travel, accommodation or local assistance.</li>
              <li>Improve our website, services and communication experience.</li>
              <li>Meet applicable legal and regulatory obligations.</li>
            </ul>
          </article>

          <article className="privacy-block">
            <h2>03. Medical and Sensitive Information</h2>
            <p>
              Medical records and health-related information require
              particular care. Please share only information relevant
              to your enquiry. Where such information is required for
              coordination, we will handle it in accordance with
              applicable law and the permissions you provide.
            </p>
            <p>
              Aurevia is a healthcare concierge and coordination
              platform, not a substitute for professional medical
              consultation or treatment.
            </p>
          </article>

          <article className="privacy-block">
            <h2>04. Sharing of Information</h2>
            <p>
              We do not intend to sell your personal information.
              Information may be shared when reasonably necessary:
            </p>
            <ul>
              <li>With hospitals, doctors or healthcare providers when you request coordination and authorise the sharing.</li>
              <li>With travel, accommodation or other service partners when required for requested arrangements.</li>
              <li>With technology or operational service providers supporting our website and communications.</li>
              <li>When required by applicable law or a lawful authority.</li>
            </ul>
          </article>

          <article className="privacy-block">
            <h2>05. Data Security and Retention</h2>
            <p>
              We take reasonable measures designed to protect
              information against unauthorised access, disclosure,
              alteration or loss. Information is retained only for
              as long as reasonably necessary for the purposes
              described in this policy or as required by law.
            </p>
            <p>
              However, no online transmission or storage system
              can be guaranteed to be completely secure.
            </p>
          </article>

          <article className="privacy-block">
            <h2>06. Cookies and Website Technologies</h2>
            <p>
              Our website may use cookies or similar technologies
              to support basic functionality, understand website
              usage and improve the browsing experience. You can
              manage cookies through your browser settings.
            </p>
            <p>
              Some browser features may not work as intended if
              certain cookies are disabled.
            </p>
          </article>

          <article className="privacy-block">
            <h2>07. Your Privacy Rights</h2>
            <p>
              Subject to applicable law, you may request access
              to, correction of or deletion of your personal
              information. You may also raise concerns about
              how your information is handled or withdraw
              permissions where applicable.
            </p>
          </article>

          <article className="privacy-block">
            <h2>08. Third-Party Websites</h2>
            <p>
              Our website may contain links to external websites
              or services. We are not responsible for the privacy
              practices or content of those third-party platforms.
              We encourage you to review their privacy policies
              before sharing information.
            </p>
          </article>

          <article className="privacy-block">
            <h2>09. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time
              to reflect changes in our practices, services or
              legal requirements. The updated version will be
              published on this page with a revised date.
            </p>
          </article>

          <article className="privacy-block privacy-contact">
            <h2>10. Contact Us</h2>
            <p>
              If you have questions, requests or concerns regarding
              this Privacy Policy or the handling of your personal
              information, please contact our team.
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

export default PrivacyPolicy;
