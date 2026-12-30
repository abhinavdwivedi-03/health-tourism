
import "../../styles/countries/InternationalPatientSupport.css";

function InternationalPatientSupport() {
  const supportItems = [
    {
      icon: "◎",
      eyebrow: "PERSONAL SUPPORT",
      title: "Personalised Guidance",
      description:
        "Discuss your healthcare requirements and understand the possible next steps for exploring treatment options in India.",
    },
    {
      icon: "↗",
      eyebrow: "COORDINATION",
      title: "Journey Coordination",
      description:
        "Get assistance with hospital enquiries, appointment coordination and practical arrangements for your journey.",
    },
    {
      icon: "⌂",
      eyebrow: "FAMILY ASSISTANCE",
      title: "Patient & Family Support",
      description:
        "Receive guidance for important arrangements involving patients and accompanying family members.",
    },
  ];

  return (
    <section className="international-patient-support">

      <div className="international-support-inner">

        {/* SECTION INTRO */}

        <div className="international-support-header">

          <div className="international-support-heading">
            <span className="international-support-eyebrow">
              YOUR JOURNEY, OUR PRIORITY
            </span>

            <h2>
              Wherever you come from,
              <em> feel supported at every step.</em>
            </h2>
          </div>

          <div className="international-support-intro">
            <p>
              Planning healthcare abroad can feel complicated.
              Aurevia brings together guidance and coordination
              to help international patients navigate their
              healthcare journey in India with greater clarity.
            </p>

            <a href="/get-assistance">
              Discover how we can help <span>↗</span>
            </a>
          </div>

        </div>

        {/* SUPPORT CARDS */}

        <div className="international-support-grid">

          {supportItems.map((item) => (
            <article
              className="international-support-card"
              key={item.title}
            >

              <div className="international-support-card-top">
                <div className="international-support-icon">
                  {item.icon}
                </div>

                <span className="international-support-card-arrow">
                  ↗
                </span>
              </div>

              <span className="international-support-card-eyebrow">
                {item.eyebrow}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="international-support-card-line"></div>

            </article>
          ))}

        </div>

        {/* FINAL CTA */}

        <div className="international-support-cta">

          <div className="international-support-cta-content">

            <span className="international-support-cta-label">
              LET'S MAKE YOUR NEXT STEP CLEARER
            </span>

            <h2>
              Your journey to India
              <em> starts with a conversation.</em>
            </h2>

            <p>
              Tell us where you are coming from and what
              healthcare assistance you are looking for.
              Our team will help you understand the
              coordination process.
            </p>

            <div className="international-support-actions">

              <a
                href="/get-assistance"
                className="international-support-primary"
              >
                Request Assistance <span>↗</span>
              </a>

              <a
                href="/contact"
                className="international-support-secondary"
              >
                Contact Our Team
              </a>

            </div>

          </div>

          <div className="international-support-brand-visual">

            <div className="international-support-orbit">
              <div className="international-support-orbit-inner">
                <span>A</span>
              </div>
            </div>

            <div className="international-support-brand">
              <span>AUREVIA</span>
              <p>International Healthcare Concierge</p>
            </div>

            <div className="international-support-brand-caption">
              CARE BEYOND BORDERS
            </div>

          </div>

        </div>

        {/* DISCLAIMER */}

        <p className="international-support-disclaimer">
          Assistance is subject to individual requirements,
          provider availability, applicable travel regulations
          and the scope of services agreed with Aurevia.
        </p>

      </div>

    </section>
  );
}

export default InternationalPatientSupport;
