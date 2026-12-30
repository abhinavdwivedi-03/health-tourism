import "../../styles/contact/ContactSupport.css";

function ContactSupport() {
  return (
    <section className="contact-support">
      <div className="contact-support-content">
        <span>HERE FOR EVERY STEP</span>

        <h2>
          Your journey matters.
          <em> We're here to guide you.</em>
        </h2>

        <p>
          From your first enquiry to planning your treatment
          journey in India, let Aurevia help you move forward
          with clarity and confidence.
        </p>

        <a href="mailto:info@aurevia.com">
          Connect With Our Team <span>↗</span>
        </a>
      </div>

      <div className="contact-support-decoration">
        <div className="support-circle support-circle-one"></div>
        <div className="support-circle support-circle-two"></div>
        <div className="support-circle support-circle-three"></div>
        <span>AUREVIA</span>
      </div>
    </section>
  );
}

export default ContactSupport;