
import { Link } from "react-router-dom";
import "../../styles/treatments/MedicalSpecialities.css";

function MedicalSpecialities() {
  const specialities = [
    {
      icon: "♡",
      title: "Cardiology",
      description:
        "Heart health, cardiovascular conditions and surgical care, including specialised cardiac procedures.",
    },
    {
      icon: "✚",
      title: "Orthopaedics",
      description:
        "Bone, joint and spine care, including joint disorders, injuries and musculoskeletal conditions.",
    },
    {
      icon: "✦",
      title: "Oncology",
      description:
        "Cancer evaluation and treatment pathways involving medical, surgical and radiation oncology.",
    },
    {
      icon: "◉",
      title: "Neurology & Neurosurgery",
      description:
        "Specialist care for brain, spine, nerve and other neurological conditions.",
    },
    {
      icon: "✧",
      title: "Fertility & IVF",
      description:
        "Reproductive healthcare, fertility assessments and assisted reproductive treatment options.",
    },
    {
      icon: "◇",
      title: "Gastroenterology",
      description:
        "Digestive system, liver and gastrointestinal conditions, including medical and surgical care.",
    },
    {
      icon: "⌖",
      title: "Urology & Kidney Care",
      description:
        "Healthcare options for kidney, urinary tract and prostate-related conditions.",
    },
    {
      icon: "✧",
      title: "Cosmetic & Plastic Surgery",
      description:
        "Cosmetic procedures and reconstructive surgery options with qualified specialists.",
    },
    {
      icon: "◎",
      title: "Ophthalmology",
      description:
        "Eye health, vision-related conditions and surgical treatment options.",
    },
    {
      icon: "✧",
      title: "Dental Care",
      description:
        "Dental health, oral surgery, restorative dentistry and implant-related procedures.",
    },
    {
      icon: "＋",
      title: "ENT & Head-Neck Care",
      description:
        "Specialist care for ear, nose, throat and related head and neck conditions.",
    },
    {
      icon: "◇",
      title: "Bariatric Surgery",
      description:
        "Medical evaluation and surgical options for eligible patients seeking obesity treatment.",
    },
  ];

  return (
    <section
      className="medical-specialities"
      id="medical-specialities"
    >
      <div className="medical-specialities-inner">

        <div className="medical-specialities-header">

          <div className="medical-specialities-heading">
            <span>MEDICAL SPECIALITIES</span>

            <h2>
              Explore healthcare
              <em> across specialities.</em>
            </h2>

            <p>
              From advanced surgical care to specialised medical
              services, explore different healthcare fields in India.
              Find information relevant to your needs and understand
              the options you may wish to discuss with a specialist.
            </p>
          </div>

          <Link
            to="/get-assistance"
            className="specialities-header-link"
          >
            Need Personal Guidance? <span>↗</span>
          </Link>

        </div>

        <div className="medical-specialities-grid">
          {specialities.map((item) => (
            <article
              className="medical-speciality-card"
              key={item.title}
            >
              <div className="speciality-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <Link to="/get-assistance">
                Explore Treatment <span>↗</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="specialities-bottom-note">
          <div className="specialities-note-icon">✦</div>

          <div className="specialities-note-content">
            <span>PERSONALISED HEALTHCARE COORDINATION</span>

            <p>
              Unsure which speciality is relevant to your needs?
              Share your enquiry with Aurevia for assistance in
              exploring suitable healthcare options.
            </p>
          </div>

          <Link to="/get-assistance" className="specialities-note-link">
            Get Assistance <span>↗</span>
          </Link>
        </div>

      </div>
    </section>
  );
}

export default MedicalSpecialities;
