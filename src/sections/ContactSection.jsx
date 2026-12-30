
import "../styles/ContactSection.css";

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-layout">

        <div className="contact-content">
          <p className="contact-label">WE ARE HERE TO HELP</p>

          <h2>
            Your Journey to
            <br />
            Better Healthcare
            <br />
            <span>Starts Here.</span>
          </h2>

          <p className="contact-description">
            Every healthcare journey begins with a conversation.
            Tell us about your medical needs and our team will help
            you explore the next steps towards treatment in India.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-detail-icon">✳</span>
              <div>
                <h4>Personalised Guidance</h4>
                <p>Support tailored to your healthcare journey.</p>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon">✳</span>
              <div>
                <h4>International Patient Support</h4>
                <p>Assistance from your first enquiry onwards.</p>
              </div>
            </div>
          </div>

          <p className="contact-note">
            A MORE PERSONAL WAY TO ACCESS HEALTHCARE IN INDIA.
          </p>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <span>GET IN TOUCH</span>
            <h3>Tell us how we can help.</h3>
            <p>
              Share a few details and our team can understand your requirements.
            </p>
          </div>

          <form className="patient-enquiry-form">
            <div className="contact-field">
              <label htmlFor="patient-name">Full Name</label>
              <input
                type="text"
                id="patient-name"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="patient-email">Email Address</label>
              <input
                type="email"
                id="patient-email"
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="patient-country">Country of Residence</label>
              <input
                type="text"
                id="patient-country"
                placeholder="Enter your country"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="patient-treatment">Treatment Required</label>
              <select id="patient-treatment" defaultValue="" required>
                <option value="" disabled>Select a speciality</option>
                <option>Cardiology</option>
                <option>Oncology</option>
                <option>Orthopaedics</option>
                <option>Neurology</option>
                <option>Other / Not Sure</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="patient-message">Tell Us About Your Needs</label>
              <textarea
                id="patient-message"
                rows="4"
                placeholder="Briefly describe your medical requirements..."
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Your Enquiry <span>↗</span>
            </button>

            <p className="contact-form-disclaimer">
              Your information will be treated with care and confidentiality.
            </p>
          </form>
        </div>

      </div>
    </section>
  );
}

export default ContactSection;
