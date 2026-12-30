
import "../styles/about/AboutApproach.css";

function AboutApproach() {
  const steps = [
    {
      number: "01",
      title: "Understanding Your Needs",
      description:
        "We begin by understanding your healthcare requirements, preferences and expectations."
    },
    {
      number: "02",
      title: "Exploring Treatment Options",
      description:
        "We help you explore relevant treatment possibilities and connect with suitable healthcare providers."
    },
    {
      number: "03",
      title: "Planning Your Journey",
      description:
        "We assist with appointment coordination, travel planning, accommodation and essential arrangements."
    },
    {
      number: "04",
      title: "Support Throughout",
      description:
        "We continue to provide coordination and assistance during your stay and beyond."
    }
  ];

  return (
    <section className="about-approach-section">

      <div className="about-approach-visual">
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200"
          alt="Healthcare professional supporting a patient"
        />

        <div className="about-approach-image-caption">
          <span>THE AUREVIA EXPERIENCE</span>
          <span>Carefully Guided, Every Step</span>
        </div>
      </div>

      <div className="about-approach-content">

        <p className="about-approach-label">HOW WE WORK</p>

        <h2>
          A more thoughtful
          <span> way to navigate healthcare.</span>
        </h2>

        <p className="about-approach-intro">
          Every healthcare journey is different. Our approach
          is built around understanding your needs and helping
          you navigate each stage with greater clarity and
          confidence.
        </p>

        <div className="about-approach-steps">
          {steps.map((step) => (
            <div className="about-approach-step" key={step.number}>

              <span className="approach-step-number">
                {step.number}
              </span>

              <div className="approach-step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <span className="approach-step-arrow">↗</span>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

export default AboutApproach;
