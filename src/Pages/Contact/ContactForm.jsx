import "../../styles/contact/ContactForm.css";

function ContactForm() {
  return (
    <section className="contact-form-section" id="contact-form">
      <div className="contact-form-container">

        <div className="contact-form-info">
          <span>LET'S TALK</span>
          <h2>
            Tell us how we can
            <em> help you.</em>
          </h2>
          <p>
            Share a few details about your healthcare needs.
            Our team will connect with you to understand your
            requirements and guide you through the next steps.
          </p>

          <div className="contact-form-note">
            <span>01</span>
            <p>Personalised assistance for every patient.</p>
          </div>

          <div className="contact-form-note">
            <span>02</span>
            <p>Clear guidance throughout your journey.</p>
          </div>
        </div>

        <form className="aurevia-contact-form">
          <div className="form-row">
            <div className="form-group">
              <label>FULL NAME</label>
              <input type="text" placeholder="Your full name" required />
            </div>

            <div className="form-group">
              <label>EMAIL ADDRESS</label>
              <input type="email" placeholder="Your email address" required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>COUNTRY</label>
              <input type="text" placeholder="Your country" />
            </div>

            <div className="form-group">
              <label>PHONE NUMBER</label>
              <input type="tel" placeholder="Your phone number" />
            </div>
          </div>

          <div className="form-group">
            <label>TREATMENT INTEREST</label>
            <select defaultValue="">
              <option value="" disabled>Select treatment interest</option>
              <option>Cardiology</option>
              <option>Orthopaedics</option>
              <option>Oncology</option>
              <option>Neurology</option>
              <option>Cosmetic Surgery</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>HOW CAN WE HELP YOU?</label>
            <textarea
              rows="5"
              placeholder="Tell us about your healthcare requirements..."
            ></textarea>
          </div>

          <button type="submit">
            Submit Your Enquiry <span>↗</span>
          </button>

          <p className="form-privacy">
            Your information will be treated with care and confidentiality.
          </p>
        </form>

      </div>
    </section>
  );
}

export default ContactForm;