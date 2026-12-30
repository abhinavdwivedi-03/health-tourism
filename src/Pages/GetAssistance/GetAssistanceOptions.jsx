import "../../styles/getassistance/GetAssistanceOptions.css";

function GetAssistanceOptions() {
  const options = [
    {
      icon: "⌕",
      title: "Treatment Information",
      description:
        "Understand treatment categories, medical specialities and the healthcare options you may wish to explore in India.",
    },
    {
      icon: "✚",
      title: "Hospital Enquiries",
      description:
        "Share your preferences and receive assistance with hospital enquiries, appointment requests and provider communication.",
    },
    {
      icon: "⌂",
      title: "Travel Planning",
      description:
        "Get practical guidance on accommodation, arrival planning and local travel considerations for your visit.",
    },
    {
      icon: "♡",
      title: "Patient Coordination",
      description:
        "Understand the coordination process and get help organising communication and practical arrangements during your journey.",
    },
  ];

  return (
    <section className="assistance-options" id="how-we-help">

      <div className="assistance-options-heading">

        <span>HOW WE CAN HELP</span>

        <h2>
          Support that starts
          <em> with your needs.</em>
        </h2>

        <p>
          Every healthcare journey is different. Tell us what
          you need help with, and we will guide you through
          the relevant coordination process.
        </p>

      </div>

      <div className="assistance-options-grid">

        {options.map((option) => (
          <div className="assistance-option-card" key={option.title}>

            <div className="assistance-option-icon">
              {option.icon}
            </div>

            <h3>{option.title}</h3>

            <p>{option.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default GetAssistanceOptions;