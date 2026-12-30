
import "../../styles/patientjourney/MedicalRequirements.css";

function MedicalRequirements() {
  const documents = [
    {
      number: "01",
      category: "CLINICAL RECORDS",
      title: "Medical Reports",
      description:
        "Relevant laboratory results, investigation reports and previous medical assessments related to your healthcare needs.",
      icon: "▤",
    },
    {
      number: "02",
      category: "MEDICAL BACKGROUND",
      title: "Diagnosis & Medical History",
      description:
        "Available diagnosis summaries, previous treatment details and other relevant medical history.",
      icon: "＋",
    },
    {
      number: "03",
      category: "CURRENT MEDICATION",
      title: "Prescriptions & Medicines",
      description:
        "Current prescriptions, medication details and information about ongoing treatment, where applicable.",
      icon: "Rx",
    },
    {
      number: "04",
      category: "INVESTIGATION RECORDS",
      title: "Imaging & Test Records",
      description:
        "Relevant X-rays, MRI, CT scans and other diagnostic records, where available.",
      icon: "◫",
    },
  ];

  return (
    <section className="medical-requirements">

      <div className="medical-requirements-container">

        <div className="medical-requirements-content">

          <span className="medical-requirements-label">
            STAGE 02 / YOUR MEDICAL INFORMATION
          </span>

          <h2>
            A clearer understanding
            <em> begins with your records.</em>
          </h2>

          <p>
            Before exploring suitable healthcare options,
            it can be helpful to organise your existing
            medical information. Relevant records allow
            healthcare providers to understand your
            medical background before an informed consultation.
          </p>

          <div className="medical-requirements-note">
            <span>YOU CAN START WITH WHAT YOU HAVE</span>
            <p>
              Not every patient has a complete set of medical
              records. Available documents can be reviewed
              first, and additional requirements can be
              discussed as needed.
            </p>
          </div>

          <a
            href="/get-assistance"
            className="medical-requirements-button"
          >
            Discuss Your Requirements <span>↗</span>
          </a>

        </div>

        <div className="medical-requirements-documents">

          <div className="medical-documents-heading">
            <div>
              <span>MEDICAL INFORMATION GUIDE</span>
              <h3>Records worth preparing.</h3>
            </div>

            <p>
              The following information may be useful
              depending on your medical circumstances.
            </p>
          </div>

          <div className="medical-documents-list">

            {documents.map((document) => (
              <div
                className="medical-document-item"
                key={document.number}
              >

                <div className="medical-document-icon">
                  {document.icon}
                </div>

                <div className="medical-document-info">

                  <span className="medical-document-category">
                    {document.category}
                  </span>

                  <h4>{document.title}</h4>

                  <p>{document.description}</p>

                </div>

                <span className="medical-document-number">
                  {document.number}
                </span>

              </div>
            ))}

          </div>

          <div className="medical-documents-footer">
            <span>DOCUMENTS MAY VARY</span>
            <p>
              The treating healthcare provider determines
              which medical records and investigations are
              relevant for an individual consultation.
            </p>
          </div>

        </div>

      </div>

      <div className="medical-requirements-disclaimer">
        Medical records are reviewed and clinical decisions
        are made by qualified healthcare professionals.
        Aurevia provides coordination assistance, not medical
        diagnosis or treatment recommendations.
      </div>

    </section>
  );
}

export default MedicalRequirements;
