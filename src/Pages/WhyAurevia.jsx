
import "../styles/about/WhyAurevia.css";


function WhyAurevia() {
  const features = [
    {
      number: "01",
      title: "Personalised Guidance",
      description:
        "Every patient has different needs. We provide guidance shaped around individual requirements, preferences and healthcare journeys.",
      tag: "SUPPORT THAT UNDERSTANDS YOU",
    },
    {
      number: "02",
      title: "Thoughtful Coordination",
      description:
        "From hospital appointments to travel arrangements, we help bring the essential parts of your healthcare journey together.",
      tag: "EVERY DETAIL CONSIDERED",
    },
    {
      number: "03",
      title: "Clear Communication",
      description:
        "We help patients understand the process, explore available options and make more informed decisions throughout their journey.",
      tag: "CLARITY AT EVERY STEP",
    },
    {
      number: "04",
      title: "Support Beyond Borders",
      description:
        "Our assistance goes beyond the initial enquiry, helping international patients navigate arrangements before and during their stay in India.",
      tag: "HERE WHEN YOU NEED US",
    },
  ];

  return (
    <section className="why-aurevia-section">

      <div className="why-aurevia-header">
        <div>
          <p className="why-aurevia-label">THE AUREVIA DIFFERENCE</p>

          <h2>
            Why patients choose
            <span> a more guided journey.</span>
          </h2>
        </div>

        <p className="why-aurevia-intro">
          Healthcare journeys involve many moving parts.
          We bring guidance, coordination and thoughtful
          assistance together to make the experience easier
          to navigate.
        </p>
      </div>

      <div className="why-aurevia-grid">
        {features.map((feature) => (
          <div className="why-aurevia-card" key={feature.number}>

            <div className="why-card-top">
              <span>{feature.number}</span>
              <span className="why-card-arrow">↗</span>
            </div>

            <div className="why-card-content">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>

            <div className="why-card-bottom">
              {feature.tag}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default WhyAurevia;
