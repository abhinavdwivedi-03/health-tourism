
import "../../styles/assistance/AccommodationStay.css";

function AccommodationStay() {
  const faqs = [
    {
      question: "Can Aurevia help me explore accommodation options?",
      answer:
        "Aurevia can help you understand accommodation preferences and coordinate enquiries about available stay options based on your requirements."
    },
    {
      question: "Can I find accommodation near a hospital?",
      answer:
        "You can share the healthcare facility or preferred area where you would like to stay. Location preferences can be considered while discussing suitable options."
    },
    {
      question: "What details should I share about my stay?",
      answer:
        "You can share your expected arrival and departure dates, preferred location, approximate budget, number of guests and any specific accommodation requirements."
    },
    {
      question: "Can accommodation be arranged for family members?",
      answer:
        "Yes. You can mention the number of accompanying family members and their stay requirements while discussing accommodation options."
    },
    {
      question: "Can I request a longer stay?",
      answer:
        "You can share your expected treatment-related stay duration and whether you may need an extended stay. Any extension depends on the accommodation provider's availability and terms."
    },
    {
      question: "Can I request specific facilities?",
      answer:
        "You can communicate preferences such as lift access, accessible rooms, kitchen facilities or other practical requirements. Their availability must be confirmed directly with the accommodation provider."
    },
    {
      question: "Does Aurevia guarantee accommodation bookings?",
      answer:
        "No. Aurevia can assist with coordination and enquiries, but availability, pricing, booking confirmation and accommodation terms are determined by the respective providers."
    }
  ];

  return (
    <main className="accommodation-stay-page">

      {/* HERO */}

      <section className="accommodation-stay-hero">
        <div className="accommodation-stay-hero-content">

          <span className="accommodation-stay-label">
            STAY & ACCOMMODATION ASSISTANCE
          </span>

          <h1>
            A Comfortable Stay,
            <em> While You Focus on Care.</em>
          </h1>

          <p>
            Explore accommodation arrangements in India
            that consider your location preferences, length
            of stay and the needs of your accompanying family.
          </p>

        </div>
      </section>


      {/* INTRODUCTION */}

      <section className="accommodation-stay-intro">

        <div className="accommodation-stay-intro-heading">
          <span>PLANNING YOUR STAY</span>

          <h2>
            Finding a place that
            <em> feels right for your journey.</em>
          </h2>
        </div>

        <div className="accommodation-stay-intro-text">
          <p>
            When travelling to India for healthcare, choosing
            where to stay is an important part of planning.
            Your preferred location, duration and accompanying
            family members can all influence your requirements.
          </p>

          <p>
            Aurevia helps you communicate these preferences
            and coordinate accommodation enquiries with
            relevant providers, subject to availability.
          </p>
        </div>

      </section>


      {/* STAY REQUIREMENTS */}

      <section className="accommodation-stay-requirements">

        <div className="accommodation-stay-section-heading">
          <span>UNDERSTANDING YOUR REQUIREMENTS</span>

          <h2>
            What matters when
            <em> choosing your stay?</em>
          </h2>

          <p>
            Every traveller has different expectations.
            These considerations help clarify your accommodation needs.
          </p>
        </div>

        <div className="accommodation-stay-requirements-list">

          <div className="accommodation-stay-requirement">
            <span>01</span>
            <div>
              <h3>Preferred Location</h3>
              <p>
                Your preferred city, neighbourhood or proximity
                to a particular healthcare facility.
              </p>
            </div>
          </div>

          <div className="accommodation-stay-requirement">
            <span>02</span>
            <div>
              <h3>Duration of Stay</h3>
              <p>
                Your expected arrival, departure and possible
                extension requirements.
              </p>
            </div>
          </div>

          <div className="accommodation-stay-requirement">
            <span>03</span>
            <div>
              <h3>Family & Companions</h3>
              <p>
                The number of people travelling with you and
                their accommodation preferences.
              </p>
            </div>
          </div>

          <div className="accommodation-stay-requirement">
            <span>04</span>
            <div>
              <h3>Practical Facilities</h3>
              <p>
                Room accessibility, kitchen facilities, lift
                access and other everyday requirements.
              </p>
            </div>
          </div>

        </div>

      </section>


      {/* ACCOMMODATION CONSIDERATIONS */}

      <section className="accommodation-stay-considerations">

        <div className="accommodation-stay-considerations-heading">
          <span>CHOOSING WITH CLARITY</span>

          <h2>
            Consider the details
            <em> before confirming your stay.</em>
          </h2>

          <p>
            Comparing a few practical details can help you
            understand whether an accommodation option
            matches your expectations.
          </p>
        </div>

        <div className="accommodation-stay-considerations-grid">

          <div>
            <h3>Location & Accessibility</h3>
            <p>
              Consider travel distance, accessibility and
              the location's suitability for your planned stay.
            </p>
          </div>

          <div>
            <h3>Stay Duration & Flexibility</h3>
            <p>
              Review check-in, check-out, cancellation and
              extension policies before making arrangements.
            </p>
          </div>

          <div>
            <h3>Facilities & Comfort</h3>
            <p>
              Understand the available room facilities,
              accessibility features and property arrangements.
            </p>
          </div>

          <div>
            <h3>Pricing & Booking Terms</h3>
            <p>
              Confirm the total cost, payment conditions and
              booking policies directly with the provider.
            </p>
          </div>

        </div>

      </section>


      {/* FAQ */}

      <section className="accommodation-stay-faq">

        <div className="accommodation-stay-faq-heading">
          <span>COMMON QUESTIONS</span>

          <h2>
            Accommodation & Stay
            <em> FAQs.</em>
          </h2>
        </div>

        <div className="accommodation-stay-faq-list">

          {faqs.map((faq, index) => (
            <details
              className="accommodation-stay-faq-item"
              key={index}
            >
              <summary>
                <span>{faq.question}</span>
                <span className="accommodation-stay-faq-icon">+</span>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}

        </div>

        <p className="accommodation-stay-disclaimer">
          Accommodation information and coordination are
          subject to provider availability, pricing and terms.
          Aurevia does not own or operate accommodation facilities
          and does not guarantee bookings.
        </p>

      </section>

    </main>
  );
}

export default AccommodationStay;
