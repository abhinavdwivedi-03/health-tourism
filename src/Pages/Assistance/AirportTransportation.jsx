
import "../../styles/assistance/AirportTransportation.css";

function AirportTransportation() {
  const faqs = [
    {
      question: "How can I request airport pickup assistance?",
      answer:
        "You can share your arrival details and transportation requirements with the Aurevia team. Pickup arrangements will be discussed and confirmed based on availability."
    },
    {
      question: "What information should I provide?",
      answer:
        "Please share your airport, flight number, arrival date and time, terminal details, number of travellers and any specific transportation requirements."
    },
    {
      question: "Can transportation be arranged for patients with mobility needs?",
      answer:
        "You can inform us about wheelchair access or other mobility requirements. Suitable arrangements depend on the availability of transportation providers."
    },
    {
      question: "What happens if my flight is delayed?",
      answer:
        "Please inform the coordination team about any flight changes or delays as soon as possible. Updated arrangements will depend on provider availability and confirmation."
    },
    {
      question: "Can transportation be arranged between my hotel and hospital?",
      answer:
        "Transportation between accommodation and healthcare facilities can be discussed as part of your travel coordination requirements."
    },
    {
      question: "Can my family member or companion travel with me?",
      answer:
        "Yes, you can share the number of accompanying travellers while discussing your transportation requirements."
    },
    {
      question: "Does Aurevia provide emergency transportation?",
      answer:
        "No. Aurevia is not an emergency transportation or medical service. In an emergency, contact the local emergency services directly."
    }
  ];

  return (
    <main className="airport-transport-page">

      {/* HERO */}

      <section className="airport-transport-hero">
        <div className="airport-transport-hero-content">

          <span className="airport-transport-label">
            ARRIVAL & TRANSPORTATION SUPPORT
          </span>

          <h1>
            A Smoother Arrival,
            <em> From Airport to Destination.</em>
          </h1>

          <p>
            Plan your airport transfers and transportation
            requirements in India with thoughtful coordination
            for you and your accompanying family members.
          </p>

        </div>
      </section>


      {/* INTRODUCTION */}

      <section className="airport-transport-intro">

        <div className="airport-transport-intro-heading">
          <span>YOUR ARRIVAL, CONSIDERED</span>

          <h2>
            Getting to the right place
            <em> with greater clarity.</em>
          </h2>
        </div>

        <div className="airport-transport-intro-text">
          <p>
            Arriving in a new country can involve several
            transportation arrangements. Knowing how you will
            travel from the airport to your accommodation or
            healthcare destination can make your journey easier
            to plan.
          </p>

          <p>
            Aurevia can help coordinate your stated transportation
            requirements and communicate relevant details with
            available service providers.
          </p>
        </div>

      </section>


      {/* ARRIVAL PREPARATION */}

      <section className="airport-transport-preparation">

        <div className="airport-transport-section-heading">
          <span>BEFORE YOU ARRIVE</span>

          <h2>
            Details that help plan
            <em> your transfer.</em>
          </h2>

          <p>
            Sharing a few important details helps make
            transportation coordination clearer.
          </p>
        </div>

        <div className="airport-transport-details">

          <div className="airport-transport-detail">
            <span>01</span>
            <div>
              <h3>Flight Information</h3>
              <p>
                Your flight number, arrival date and expected
                landing time.
              </p>
            </div>
          </div>

          <div className="airport-transport-detail">
            <span>02</span>
            <div>
              <h3>Airport & Terminal</h3>
              <p>
                The airport and terminal where you are expected
                to arrive.
              </p>
            </div>
          </div>

          <div className="airport-transport-detail">
            <span>03</span>
            <div>
              <h3>Travellers & Baggage</h3>
              <p>
                The number of accompanying people and your
                approximate baggage requirements.
              </p>
            </div>
          </div>

          <div className="airport-transport-detail">
            <span>04</span>
            <div>
              <h3>Special Requirements</h3>
              <p>
                Any mobility, accessibility or other
                transportation preferences.
              </p>
            </div>
          </div>

        </div>

      </section>


      {/* TRANSPORTATION PLANNING */}

      <section className="airport-transport-planning">

        <div className="airport-transport-planning-heading">
          <span>TRANSPORTATION COORDINATION</span>

          <h2>
            Planning the journey
            <em> beyond the airport.</em>
          </h2>
        </div>

        <div className="airport-transport-planning-list">

          <div>
            <span>01</span>
            <h3>Airport to Accommodation</h3>
            <p>
              Discussing transfer arrangements from your arrival
              airport to your planned place of stay.
            </p>
          </div>

          <div>
            <span>02</span>
            <h3>Travel to Healthcare Facilities</h3>
            <p>
              Coordinating transportation requirements for
              scheduled hospital or consultation visits.
            </p>
          </div>

          <div>
            <span>03</span>
            <h3>Return & Further Transfers</h3>
            <p>
              Discussing onward or return transportation
              arrangements according to your itinerary.
            </p>
          </div>

        </div>

      </section>


      {/* FAQ */}

      <section className="airport-transport-faq">

        <div className="airport-transport-faq-heading">
          <span>COMMON QUESTIONS</span>

          <h2>
            Airport & Transportation
            <em> FAQs.</em>
          </h2>
        </div>

        <div className="airport-transport-faq-list">

          {faqs.map((faq, index) => (
            <details
              className="airport-transport-faq-item"
              key={index}
            >
              <summary>
                <span>{faq.question}</span>
                <span className="airport-transport-faq-icon">+</span>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}

        </div>

        <p className="airport-transport-disclaimer">
          Transportation coordination is subject to provider
          availability, confirmation and agreed arrangements.
          Aurevia does not operate transport services or provide
          emergency assistance.
        </p>

      </section>

    </main>
  );
}

export default AirportTransportation;
