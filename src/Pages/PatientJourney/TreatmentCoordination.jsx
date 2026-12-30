
import "../../styles/patientjourney/TreatmentCoordination.css";

function TreatmentCoordination() {
  const stages = [
    {
      number: "01",
      title: "Explore Healthcare Providers",
      description:
        "Identify hospitals and healthcare providers that may be relevant to your medical speciality, preferences and requirements.",
    },
    {
      number: "02",
      title: "Understand Available Options",
      description:
        "Explore the information shared by healthcare providers about their facilities, specialities and consultation processes.",
    },
    {
      number: "03",
      title: "Facilitate Communication",
      description:
        "Get assistance with sharing relevant information and communicating your enquiries to the healthcare providers you wish to approach.",
    },
    {
      number: "04",
      title: "Review the Next Steps",
      description:
        "Understand the responses received and the further coordination that may be needed before proceeding.",
    },
  ];

  return (
    <section className="treatment-coordination">

      <div className="treatment-coordination-intro">

        <div className="treatment-coordination-header">

          <span className="treatment-coordination-label">
            STAGE 03 / EXPLORING HEALTHCARE OPTIONS
          </span>

          <h2>
            Finding the right
            <em> healthcare conversations.</em>
          </h2>

          <p>
            With your initial medical information available,
            you can begin exploring healthcare providers in
            India. Aurevia helps you understand the information
            shared by different providers and coordinate
            communication around your requirements.
          </p>

        </div>

        <div className="treatment-coordination-visual">

          <img
            src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=1400"
            alt="Healthcare professionals discussing patient care"
            loading="lazy"
          />

          <div className="treatment-coordination-image-card">
            <span>EXPLORE WITH CLARITY</span>
            <h3>Understand your options before moving forward.</h3>
          </div>

          <div className="treatment-coordination-caption">
            INFORMATION · COMMUNICATION · COORDINATION
          </div>

        </div>

      </div>

      <div className="treatment-coordination-process">

        <div className="treatment-coordination-process-heading">

          <div>
            <span>THE COORDINATION PROCESS</span>

            <h3>
              From exploring providers
              <em> to understanding your options.</em>
            </h3>
          </div>

          <p>
            Each step helps organise the information and
            communication needed to move your healthcare
            journey forward.
          </p>

        </div>

        <div className="treatment-coordination-steps">

          {stages.map((stage) => (
            <div
              className="treatment-coordination-step"
              key={stage.number}
            >

              <div className="treatment-coordination-step-top">
                <span>{stage.number}</span>
                <div className="treatment-coordination-step-line"></div>
              </div>

              <h4>{stage.title}</h4>

              <p>{stage.description}</p>

            </div>
          ))}

        </div>

      </div>

      <div className="treatment-coordination-note">
        <span>PLEASE NOTE</span>
        <p>
          Hospital selection, medical opinions, treatment
          recommendations and clinical decisions remain
          the responsibility of the respective healthcare
          providers and qualified medical professionals.
        </p>
      </div>

    </section>
  );
}

export default TreatmentCoordination;
