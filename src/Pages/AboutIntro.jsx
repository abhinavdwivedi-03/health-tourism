
import "../styles/about/AboutIntro.css";

function AboutIntro() {
  return (
    <section className="about-intro" id="who-we-are">

      <div className="about-intro-left">
        <p className="about-intro-label">
          WHO WE ARE
        </p>

        <h2>
          A more considered
          <span> approach to </span>
          healthcare journeys.
        </h2>
      </div>

      <div className="about-intro-right">
        <p className="about-intro-lead">
          Healthcare in another country should not feel
          overwhelming. The right guidance can make the
          journey clearer from the very beginning.
        </p>

        <p>
          Aurevia is an international healthcare concierge
          platform supporting patients who are exploring
          medical care in India. We help bring together
          information, healthcare coordination and essential
          travel arrangements through one organised journey.
        </p>

        <p>
          From the initial enquiry to assistance with
          appointments and local arrangements, our role is
          to help patients and their families navigate each
          step with greater clarity and confidence.
        </p>
      </div>

      <div className="about-intro-bottom">
        <span>01 / OUR PURPOSE</span>
        <span>THOUGHTFUL SUPPORT. CLEARER JOURNEYS.</span>
      </div>

    </section>
  );
}

export default AboutIntro;
