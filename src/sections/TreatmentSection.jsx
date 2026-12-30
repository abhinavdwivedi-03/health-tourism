
import "../styles/TreatmentSection.css";

function TreatmentSection() {
  const treatments = [
    {
      number: "01",
      title: "Cardiology",
      description: "Advanced cardiac care, heart procedures and specialised treatment options.",
      detail: "Heart & Vascular Care",
    },
    {
      number: "02",
      title: "Oncology",
      description: "Comprehensive cancer care with access to specialised medical expertise.",
      detail: "Cancer Care & Treatment",
    },
    {
      number: "03",
      title: "Orthopaedics",
      description: "Specialised care for bones, joints, spine and mobility-related conditions.",
      detail: "Bone & Joint Care",
    },
    {
      number: "04",
      title: "Neurology",
      description: "Expert care for neurological conditions and advanced treatment needs.",
      detail: "Brain & Nervous System",
    },
  ];

  return (
    <section className="treatment-section" id="treatments">

      <div className="treatment-header">

        <p className="treatment-label">
          OUR MEDICAL EXPERTISE
        </p>

        <div className="treatment-heading-row">
          <h2>
            Treatment <span>Specialities</span>
          </h2>

          <a href="/treatments" className="treatment-see-all">
            See All Treatments <span>↗</span>
          </a>
        </div>

        <p className="treatment-intro">
          Explore specialised medical care across leading
          healthcare departments in India. We help you
          navigate your treatment journey with confidence.
        </p>

      </div>

      <div className="treatment-grid">
        {treatments.map((treatment) => (
          <div className="treatment-card" key={treatment.number}>

            <div className="treatment-card-top">
              <span>{treatment.number}</span>
              <span className="treatment-card-arrow">↗</span>
            </div>

            <h3>{treatment.title}</h3>

            <p>{treatment.description}</p>

            <div className="treatment-card-bottom">
              {treatment.detail}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default TreatmentSection;
