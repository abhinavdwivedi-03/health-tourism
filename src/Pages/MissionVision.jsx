
import "../styles/about/MissionVision.css";

function MissionVision() {
  return (
    <section className="mission-vision-section">

      <div className="mission-vision-header">
        <p className="mission-vision-label">WHAT DRIVES US</p>

        <h2>
          Our Purpose.
          <span> Our Direction.</span>
        </h2>

        <p className="mission-vision-intro">
          Everything we do is guided by a simple belief:
          every patient deserves a more informed and supported
          healthcare journey.
        </p>
      </div>

      <div className="mission-vision-grid">

        {/* MISSION */}

        <div className="mission-card">
          <div className="mission-card-top">
            <span>01 / OUR MISSION</span>
            <span className="mission-card-icon">↗</span>
          </div>

          <h3>
            Making healthcare journeys simpler and more accessible.
          </h3>

          <p>
            To help international patients navigate medical
            treatment in India through personalised guidance,
            reliable information and thoughtful coordination
            at every step.
          </p>

          <div className="mission-card-bottom">
            GUIDANCE WITH PURPOSE.
          </div>
        </div>

        {/* VISION */}

        <div className="vision-card">
          <div className="vision-card-top">
            <span>02 / OUR VISION</span>
            <span className="vision-card-icon">↗</span>
          </div>

          <h3>
            A world where borders don't complicate healthcare.
          </h3>

          <p>
            To create a trusted international patient support
            experience that connects people with healthcare
            opportunities in India and makes cross-border
            medical journeys easier to navigate.
          </p>

          <div className="vision-card-bottom">
            CARE WITHOUT BORDERS.
          </div>
        </div>

      </div>

    </section>
  );
}

export default MissionVision;
