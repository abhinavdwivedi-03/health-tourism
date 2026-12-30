
import "../../styles/patientjourney/ArrivalLocalAssistance.css";

function ArrivalLocalAssistance() {
  const services = [
    {
      number: "01",
      icon: "✈",
      title: "Arrival & First-Day Guidance",
      description:
        "Understand the local arrangements for your arrival, including where to go and whom to contact for the assistance coordinated for your visit.",
    },
    {
      number: "02",
      icon: "⌖",
      title: "Getting Around the City",
      description:
        "Get practical guidance on reaching your accommodation, healthcare facility and other essential locations during your stay.",
    },
    {
      number: "03",
      icon: "✚",
      title: "Hospital Visit Assistance",
      description:
        "Receive coordination support for reaching the healthcare facility and navigating the practical arrangements around your scheduled visit.",
    },
    {
      number: "04",
      icon: "♡",
      title: "Support for Companions",
      description:
        "Help accompanying family members understand nearby facilities and practical local arrangements during the patient's stay.",
    },
  ];

  return (
    <section className="arrival-local-assistance">

      <div className="arrival-local-header">
        <span>STAGE 07 · ARRIVAL & LOCAL SUPPORT</span>

        <h2>
          Feel more at ease
          <em> in a new environment.</em>
        </h2>

        <p>
          Arriving in an unfamiliar country can bring new
          questions and practical challenges. Aurevia helps
          patients and their companions navigate local
          arrangements and stay connected with the support
          coordinated for their visit.
        </p>
      </div>

      <div className="arrival-local-container">

        <div className="arrival-local-visual">

          <img
            src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200"
            alt="India Gate in New Delhi"
            loading="lazy"
          />

          <div className="arrival-local-image-card">
            <span>YOUR TIME IN INDIA</span>
            <h3>Local guidance for a more comfortable stay.</h3>
          </div>

          <div className="arrival-local-caption">
            ARRIVAL · ORIENTATION · LOCAL ASSISTANCE
          </div>

        </div>

        <div className="arrival-local-services">

          {services.map((service) => (
            <div
              className="arrival-local-service"
              key={service.number}
            >

              <div className="arrival-local-icon">
                {service.icon}
              </div>

              <div className="arrival-local-service-content">
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

      <div className="arrival-local-bottom">

        <div>
          <span>LOCAL SUPPORT, WHEN NEEDED</span>
          <h3>Navigate your surroundings with greater confidence.</h3>
          <p>
            The type of local assistance depends on your
            requirements and the services agreed before your visit.
            Transport and on-ground arrangements are subject
            to availability.
          </p>
        </div>

        <a href="/get-assistance">
          Request Local Assistance <span>↗</span>
        </a>

      </div>

      <p className="arrival-local-disclaimer">
        Aurevia provides coordination and practical assistance,
        not emergency medical services or direct medical care.
        Local support is subject to availability and agreed
        service arrangements.
      </p>

    </section>
  );
}

export default ArrivalLocalAssistance;
