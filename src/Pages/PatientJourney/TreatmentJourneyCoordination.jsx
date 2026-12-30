
import "../../styles/patientjourney/TreatmentJourneyCoordination.css";

function TreatmentJourneyCoordination() {
  const supportItems = [
    {
      number: "01",
      title: "Ongoing Hospital Communication",
      description:
        "Get assistance coordinating non-clinical communication with the healthcare provider and sharing relevant administrative updates.",
    },
    {
      number: "02",
      title: "Coordination Around Scheduled Visits",
      description:
        "Receive practical coordination support around scheduled hospital visits, investigations and other arrangements communicated by the provider.",
    },
    {
      number: "03",
      title: "Assistance With Practical Requirements",
      description:
        "Get help navigating non-medical requirements during your hospital stay, including general queries and coordination needs.",
    },
    {
      number: "04",
      title: "Communication With Family",
      description:
        "Where authorised by the patient, assistance can be provided in coordinating general updates and communication with accompanying family members.",
    },
  ];

  return (
    <section className="treatment-journey-section">
      <div className="treatment-journey-container">

        <div className="treatment-journey-heading">
          <span className="treatment-journey-label">
            STAGE 08 · DURING YOUR TREATMENT STAY
          </span>

          <h2>
            Support Beyond the
            <span> Appointment Itself.</span>
          </h2>

          <p>
            A healthcare journey does not end with reaching the
            hospital. During your stay, Aurevia helps coordinate
            practical requirements and non-clinical communication
            so that patients and their families can navigate
            the experience with greater clarity.
          </p>
        </div>

        <div className="treatment-journey-content">

          <div className="treatment-journey-image">
            <div className="treatment-journey-image-overlay">
              <span>SUPPORT THROUGHOUT YOUR STAY</span>
              <h3>
                Here to help with
                <br />
                the practical details.
              </h3>
            </div>
          </div>

          <div className="treatment-journey-list">
            {supportItems.map((item) => (
              <div className="treatment-journey-item" key={item.number}>
                <div className="treatment-journey-number">
                  {item.number}
                </div>

                <div className="treatment-journey-item-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        <div className="treatment-journey-note">
          <span className="treatment-journey-note-icon">i</span>
          <p>
            Aurevia is an independent healthcare concierge and
            does not provide medical treatment, nursing care,
            diagnosis or clinical advice. All medical decisions
            and treatment-related instructions are provided by
            the patient's qualified healthcare professionals.
          </p>
        </div>

      </div>
    </section>
  );
}

export default TreatmentJourneyCoordination;
