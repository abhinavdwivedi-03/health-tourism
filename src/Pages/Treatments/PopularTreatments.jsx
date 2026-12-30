
import "../../styles/treatments/PopularTreatments.css";

function PopularTreatments() {
  const treatments = [
    {
      category: "CARDIAC CARE",
      title: "Heart Bypass Surgery",
      description:
        "Explore surgical options for coronary artery disease and understand the consultation process with cardiac specialists.",
      image:
        "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?q=80&w=900",
    },
    {
      category: "ORTHOPAEDICS",
      title: "Knee Replacement",
      description:
        "Learn about joint replacement options for patients experiencing severe knee pain and mobility difficulties.",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=900",
    },
    {
      category: "ONCOLOGY",
      title: "Cancer Care",
      description:
        "Explore oncology consultation and treatment pathways available through healthcare providers in India.",
      image:
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=900",
    },
    {
      category: "NEUROLOGY",
      title: "Brain & Spine Surgery",
      description:
        "Understand possible surgical and specialist consultation options for neurological and spinal conditions.",
      image:
        "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=900",
    },
    {
      category: "FERTILITY CARE",
      title: "IVF Treatment",
      description:
        "Explore fertility consultation options and learn about the assisted reproductive treatment journey.",
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=900",
    },
    {
      category: "OPHTHALMOLOGY",
      title: "Cataract Surgery",
      description:
        "Discover consultation and surgical care options for cataracts and other vision-related concerns.",
      image:
        "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=900",
    },
  ];

  return (
    <section
      className="popular-treatments-wrapper"
      id="popular-treatments"
    >
      <div className="popular-treatments">

        <div className="popular-treatments-header">
          <div className="popular-treatments-heading">
            <span>POPULAR TREATMENT OPTIONS</span>

            <h2>
              Understanding the possibilities
              <em> before taking the next step.</em>
            </h2>

            <p>
              Explore some commonly sought treatment options
              among international patients considering healthcare
              in India. Each patient's requirements and treatment
              suitability are assessed individually by qualified
              medical professionals.
            </p>
          </div>
        </div>

        <div className="popular-treatments-grid">
          {treatments.map((treatment) => (
            <article
              className="popular-treatment-card"
              key={treatment.title}
            >
              <div className="popular-treatment-image">
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  loading="lazy"
                />
              </div>

              <div className="popular-treatment-content">
                <span className="popular-treatment-category">
                  {treatment.category}
                </span>

                <h3>{treatment.title}</h3>
                <p>{treatment.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="popular-treatments-bottom">
          <div className="popular-treatments-bottom-text">
            <h3>Looking for something specific?</h3>
            <p>
              Tell us about your healthcare requirements.
              We can help you explore suitable providers and
              understand the coordination process.
            </p>
          </div>

          <a
            href="/get-assistance"
            className="popular-assistance-btn"
          >
            Get Personal Assistance <span>↗</span>
          </a>
        </div>

        <p className="popular-treatments-disclaimer">
          Treatment decisions, eligibility and medical advice
          must always be determined by qualified healthcare
          professionals.
        </p>

      </div>
    </section>
  );
}

export default PopularTreatments;
