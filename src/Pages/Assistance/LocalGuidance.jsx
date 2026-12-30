
import "../../styles/assistance/LocalGuidance.css";

const guidanceItems = [
  {
    number: "01",
    title: "Understanding Your Surroundings",
    description:
      "Get familiar with the nearby areas, essential facilities and important locations around your place of stay."
  },
  {
    number: "02",
    title: "Everyday Essentials",
    description:
      "Understand where to find pharmacies, grocery stores, food options and other commonly needed services."
  },
  {
    number: "03",
    title: "Getting Around the City",
    description:
      "Learn about commonly used local transport options and practical ways to navigate your destination."
  },
  {
    number: "04",
    title: "Language & Communication",
    description:
      "Access practical guidance to help you communicate during everyday activities and local interactions."
  }
];

const localFaqs = [
  {
    question: "What does local guidance in India include?",
    answer:
      "It can include general information about nearby facilities, everyday services, local transport options and practical city orientation."
  },
  {
    question: "Can I get information about nearby pharmacies?",
    answer:
      "General information about nearby pharmacies may be shared. Medication advice and prescriptions must always come from qualified healthcare professionals."
  },
  {
    question: "Can Aurevia help me understand local transportation?",
    answer:
      "Yes. General guidance about local transport options and navigating the city can be provided, depending on the destination."
  },
  {
    question: "Is local guidance available for family members?",
    answer:
      "Practical local information can also be useful for accompanying family members and travel companions."
  },
  {
    question: "Can I get help with everyday communication?",
    answer:
      "General communication guidance may be available to help patients understand common local interactions and practical requirements."
  },
  {
    question: "Is local assistance available throughout my stay?",
    answer:
      "The availability and scope of local assistance depend on the agreed services, location and coordination arrangements."
  },
  {
    question: "Does Aurevia provide emergency assistance?",
    answer:
      "No. Aurevia is not an emergency response or medical service. In an emergency, contact local emergency services or the nearest appropriate healthcare facility."
  }
];

function LocalGuidance() {
  return (
    <main className="local-guidance-page">

      {/* HERO */}

      <section className="local-guidance-hero">
        <div className="local-guidance-hero-content">

          <span className="local-guidance-label">
            PERSONALISED PATIENT ASSISTANCE
          </span>

          <h1>
            Local Guidance
            <em> in India.</em>
          </h1>

          <p>
            Feel more familiar with your surroundings while
            navigating everyday life in a new city. Access
            practical local information to make your stay
            more comfortable and organised.
          </p>

          <div className="local-guidance-hero-note">
            Familiar surroundings can make a new place feel easier.
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="local-guidance-intro">

        <div className="local-guidance-intro-heading">
          <span>01 / SETTLING INTO A NEW CITY</span>

          <h2>
            A little local knowledge
            <em> goes a long way.</em>
          </h2>
        </div>

        <div className="local-guidance-intro-content">
          <p>
            Travelling to another country for healthcare can also
            mean adjusting to a different city, unfamiliar services
            and new everyday routines.
          </p>

          <p>
            Understanding your surroundings and knowing where
            to find essential services can help you and your
            companions feel better prepared during your stay.
          </p>
        </div>

      </section>

      {/* GUIDANCE AREAS */}

      <section className="local-guidance-areas">

        <div className="local-guidance-areas-heading">
          <span>02 / EVERYDAY LOCAL SUPPORT</span>

          <h2>
            Practical information
            <em> for daily life.</em>
          </h2>

          <p>
            Explore the kinds of local guidance that may help
            you become more comfortable in your destination.
          </p>
        </div>

        <div className="local-guidance-list">

          {guidanceItems.map((item) => (
            <article className="local-guidance-item" key={item.number}>

              <span className="local-guidance-number">
                {item.number}
              </span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className="local-guidance-arrow">↗</span>

            </article>
          ))}

        </div>

      </section>

      {/* CITY ORIENTATION */}

      <section className="local-guidance-city">

        <div className="local-guidance-city-content">
          <span>03 / GETTING COMFORTABLE</span>

          <h2>
            Know what is
            <em> around you.</em>
          </h2>

          <p>
            From everyday essentials to useful nearby services,
            knowing your local surroundings can make routine
            activities easier to manage.
          </p>
        </div>

        <div className="local-guidance-city-details">

          <div>
            <span>01</span>
            <p>Nearby essential services and everyday facilities</p>
          </div>

          <div>
            <span>02</span>
            <p>General information about local areas and surroundings</p>
          </div>

          <div>
            <span>03</span>
            <p>Common transport options and city navigation</p>
          </div>

          <div>
            <span>04</span>
            <p>Practical information for patients and companions</p>
          </div>

        </div>

      </section>

      {/* FAQ */}

      <section className="local-guidance-faq">

        <div className="local-guidance-faq-heading">
          <span>04 / COMMON QUESTIONS</span>

          <h2>
            Frequently Asked
            <em> Questions.</em>
          </h2>
        </div>

        <div className="local-guidance-faq-list">

          {localFaqs.map((faq, index) => (
            <details className="local-guidance-faq-item" key={index}>
              <summary>
                <span>{faq.question}</span>
                <span className="local-guidance-faq-icon">+</span>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}

        </div>

      </section>

      {/* DISCLAIMER */}

      <section className="local-guidance-disclaimer">
        <p>
          Local guidance is non-clinical and depends on the
          destination and agreed assistance arrangements.
          Aurevia does not provide emergency, medical or
          professional translation services.
        </p>
      </section>

    </main>
  );
}

export default LocalGuidance;
