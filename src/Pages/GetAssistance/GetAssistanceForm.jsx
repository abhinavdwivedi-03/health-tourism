
import { useState } from "react";
import "../../styles/getassistance/GetAssistanceForm.css";

function GetAssistanceForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setMessage(
      "Thank you for sharing your requirements. Our enquiry system will be connected soon."
    );
  }

  return (
    <section className="assistance-form-section" id="assistance-form">

      <div className="assistance-form-container">

        {/* LEFT INFORMATION */}

        <div className="assistance-form-info">

          <span className="assistance-form-label">
            PERSONALIZED HEALTHCARE CONCIERGE
          </span>

          <h2>
            Your journey
            <em> begins here.</em>
          </h2>

          <p className="assistance-form-intro">
            Every healthcare journey begins with understanding
            your needs. Share your requirements with us and let
            our team help you explore the next steps.
          </p>

          <div className="assistance-form-process">

            <div className="assistance-process-item">
              <span className="assistance-process-icon">01</span>
              <div>
                <h4>Tell us about yourself</h4>
                <p>Share your basic details and contact information.</p>
              </div>
            </div>

            <div className="assistance-process-item">
              <span className="assistance-process-icon">02</span>
              <div>
                <h4>Describe your requirements</h4>
                <p>Let us understand the healthcare support you are looking for.</p>
              </div>
            </div>

            <div className="assistance-process-item">
              <span className="assistance-process-icon">03</span>
              <div>
                <h4>Explore the next steps</h4>
                <p>Our team can guide you through the coordination process.</p>
              </div>
            </div>

          </div>

          <div className="assistance-form-contact">
            <span>HAVE A QUESTION BEFORE STARTING?</span>
            <a href="mailto:info@aurevia.com">
              info@aurevia.com ↗
            </a>
          </div>

        </div>

        {/* FORM PANEL */}

        <div className="assistance-form-card">

          <div className="assistance-form-card-heading">

            <div>
              <span>YOUR ENQUIRY</span>
              <h3>How can we assist you?</h3>
              <p>
                Complete the form below so we can better understand
                your requirements.
              </p>
            </div>

            <div className="assistance-form-card-mark">A.</div>

          </div>

          <form onSubmit={handleSubmit}>

            {/* PERSONAL DETAILS */}

            <div className="assistance-form-subheading">
              <span>01</span>
              <h4>Personal Information</h4>
            </div>

            <div className="assistance-form-row">

              <div className="assistance-form-group">
                <label htmlFor="patient-name">FULL NAME *</label>
                <input
                  id="patient-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="assistance-form-group">
                <label htmlFor="patient-email">EMAIL ADDRESS *</label>
                <input
                  id="patient-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                />
              </div>

            </div>

            <div className="assistance-form-row">

              <div className="assistance-form-group">
                <label htmlFor="patient-country">COUNTRY OF RESIDENCE *</label>
                <input
                  id="patient-country"
                  name="country"
                  type="text"
                  placeholder="Enter your country"
                  autoComplete="country-name"
                  required
                />
              </div>

              <div className="assistance-form-group">
                <label htmlFor="patient-phone">PHONE / WHATSAPP NUMBER *</label>
                <input
                  id="patient-phone"
                  name="phone"
                  type="tel"
                  placeholder="Include country code"
                  autoComplete="tel"
                  required
                />
              </div>

            </div>

            {/* HEALTHCARE REQUIREMENTS */}

            <div className="assistance-form-subheading assistance-form-second-heading">
              <span>02</span>
              <h4>Healthcare Requirements</h4>
            </div>

            <div className="assistance-form-group">
              <label htmlFor="treatment-interest">
                TREATMENT / MEDICAL SPECIALITY *
              </label>

              <select
                id="treatment-interest"
                name="treatment"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select a treatment or speciality
                </option>
                <option>Cardiology</option>
                <option>Orthopaedics</option>
                <option>Oncology</option>
                <option>Neurology & Neurosurgery</option>
                <option>Organ Transplant</option>
                <option>IVF & Fertility</option>
                <option>Dental Treatment</option>
                <option>Cosmetic & Plastic Surgery</option>
                <option>Ophthalmology</option>
                <option>Other / Not Sure Yet</option>
              </select>
            </div>

            <div className="assistance-form-row">

              <div className="assistance-form-group">
                <label htmlFor="preferred-city">
                  PREFERRED CITY IN INDIA
                </label>

                <select
                  id="preferred-city"
                  name="preferredCity"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a preferred city
                  </option>
                  <option>New Delhi</option>
                  <option>Mumbai</option>
                  <option>Chennai</option>
                  <option>Bengaluru</option>
                  <option>Hyderabad</option>
                  <option>Kolkata</option>
                  <option>Not Decided Yet</option>
                </select>
              </div>

              <div className="assistance-form-group">
                <label htmlFor="preferred-hospital">
                  PREFERRED HOSPITAL
                </label>

                <input
                  id="preferred-hospital"
                  name="preferredHospital"
                  type="text"
                  placeholder="Optional"
                />
              </div>

            </div>

            <div className="assistance-form-group">
              <label htmlFor="patient-message">
                TELL US MORE ABOUT YOUR REQUIREMENTS
              </label>

              <textarea
                id="patient-message"
                name="requirements"
                rows="5"
                placeholder="Briefly describe the assistance you are looking for..."
              />
            </div>

            {/* CONSENT */}

            <label className="assistance-form-consent">
              <input type="checkbox" required />
              <span>
                I agree to the processing of my information for
                responding to this enquiry and have read the
                <a href="/privacy-policy" target="_blank" rel="noreferrer">
                  {" "}Privacy Policy
                </a>.
              </span>
            </label>

            <button
              type="submit"
              className="assistance-form-submit"
            >
              Submit Your Enquiry <span>↗</span>
            </button>

            {message && (
              <p className="assistance-form-message" role="status">
                {message}
              </p>
            )}

            <p className="assistance-form-privacy">
              Your information is intended for enquiry and coordination
              purposes. Please do not share medical records or sensitive
              medical documents through this form.
            </p>

          </form>

        </div>

      </div>

    </section>
  );
}

export default GetAssistanceForm;
