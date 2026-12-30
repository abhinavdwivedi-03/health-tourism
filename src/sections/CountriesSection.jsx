
import { useState } from "react";
import "../styles/CountriesSection.css";

function CountriesSection() {
  const countries = [
    { name: "Bangladesh", code: "bd", language: "Bengali" },
    { name: "Nigeria", code: "ng", language: "English" },
    { name: "Kenya", code: "ke", language: "English, Swahili" },
    { name: "Iraq", code: "iq", language: "Arabic" },
    { name: "Uzbekistan", code: "uz", language: "Uzbek, Russian" },
    { name: "Nepal", code: "np", language: "Nepali" },
  ];

  const conversations = {
    Arabic: [
      {
        role: "patient",
        name: "Patient",
        original: "مرحباً، أحتاج إلى المساعدة في حجز موعد مع الطبيب.",
        translation: "Hello, I need help booking an appointment with the doctor.",
      },
      {
        role: "coordinator",
        name: "Aurevia Coordinator",
        original: "بالتأكيد! يسعدنا مساعدتك في ترتيب موعدك.",
        translation: "Of course! We would be happy to help arrange your appointment.",
      },
      {
        role: "patient",
        name: "Patient",
        original: "هل يمكنكم أيضاً مساعدتي في النقل من المطار؟",
        translation: "Can you also help me with airport transportation?",
      },
      {
        role: "coordinator",
        name: "Aurevia Coordinator",
        original: "نعم، يمكننا مساعدتك في تنسيق الاستقبال من المطار.",
        translation: "Yes, we can help coordinate your airport pickup.",
      },
    ],

    French: [
      {
        role: "patient",
        name: "Patient",
        original: "Bonjour, j'ai besoin d'aide pour prendre rendez-vous avec un médecin.",
        translation: "Hello, I need help booking an appointment with the doctor.",
      },
      {
        role: "coordinator",
        name: "Aurevia Coordinator",
        original: "Bien sûr ! Nous serons ravis de vous aider à organiser votre rendez-vous.",
        translation: "Of course! We would be happy to help arrange your appointment.",
      },
      {
        role: "patient",
        name: "Patient",
        original: "Pouvez-vous également m'aider pour le transport depuis l'aéroport ?",
        translation: "Can you also help me with airport transportation?",
      },
      {
        role: "coordinator",
        name: "Aurevia Coordinator",
        original: "Oui, nous pouvons organiser votre accueil à l'aéroport.",
        translation: "Yes, we can help coordinate your airport pickup.",
      },
    ],

    Russian: [
      {
        role: "patient",
        name: "Patient",
        original: "Здравствуйте, мне нужна помощь с записью на приём к врачу.",
        translation: "Hello, I need help booking an appointment with the doctor.",
      },
      {
        role: "coordinator",
        name: "Aurevia Coordinator",
        original: "Конечно! Мы с удовольствием поможем организовать вашу запись.",
        translation: "Of course! We would be happy to help arrange your appointment.",
      },
      {
        role: "patient",
        name: "Patient",
        original: "Можете ли вы также помочь с трансфером из аэропорта?",
        translation: "Can you also help me with airport transportation?",
      },
      {
        role: "coordinator",
        name: "Aurevia Coordinator",
        original: "Да, мы можем помочь организовать встречу в аэропорту.",
        translation: "Yes, we can help coordinate your airport pickup.",
      },
    ],
  };

  const [selectedLanguage, setSelectedLanguage] = useState("Arabic");

  const languages = ["Arabic", "French", "Russian"];

  return (
    <section className="countries-section" id="countries">
      <div className="countries-intro">
        <div className="countries-heading">
          <p className="countries-label">GLOBAL PATIENT NETWORK</p>

          <h2>
            Bringing the World
            <br />
            Closer to <span>Better Healthcare</span>
          </h2>

          <p className="countries-description">
            Connecting international patients with trusted
            healthcare opportunities in India, supported by
            personalised guidance throughout their journey.
          </p>
        </div>
      </div>

      <div className="global-map-area">
        <div className="map-heading">
          <span>OUR GLOBAL REACH</span>
          <span>CONNECTING PATIENTS TO INDIA</span>
        </div>

        <div className="map-visual">
          <div className="map-orbit orbit-one"></div>
          <div className="map-orbit orbit-two"></div>

          <div className="map-center">
            <span className="india-pulse"></span>
            <span>INDIA</span>
            <small>Healthcare Destination</small>
          </div>

          <div className="map-country map-bangladesh">Bangladesh</div>
          <div className="map-country map-nigeria">Nigeria</div>
          <div className="map-country map-kenya">Kenya</div>
          <div className="map-country map-iraq">Iraq</div>
          <div className="map-country map-uzbekistan">Uzbekistan</div>
          <div className="map-country map-nepal">Nepal</div>
        </div>
      </div>

      <div className="countries-list-header">
        <div>
          <p className="countries-label">INTERNATIONAL PATIENTS</p>
          <h3>Where our journey begins</h3>
        </div>
        <p>Explore our patient network</p>
      </div>

      <div className="countries-grid">
        {countries.map((country) => (
          <div className="global-country-card" key={country.code}>
            <img
              className="country-flag"
              src={`https://flagcdn.com/w80/${country.code}.png`}
              alt={`${country.name} flag`}
            />

            <div className="country-info">
              <h4>{country.name}</h4>
              <p>{country.language}</p>
            </div>

            <span className="country-arrow">↗</span>
          </div>
        ))}
      </div>

      {/* INTERACTIVE LANGUAGE SUPPORT */}

      <div className="countries-note">
        <div className="countries-note-content">
          <span className="language-eyebrow">
            GLOBAL CARE, PERSONAL CONNECTION
          </span>

          <h3>
            No Language Barriers.
            <br />
            <em>No Feeling Lost.</em>
          </h3>

          <p className="language-intro">
            From speaking with doctors to navigating a new city,
            we help you feel understood, comfortable and supported
            throughout your healthcare journey in India.
          </p>

          <div className="support-points">
            <div className="support-point">
              <span className="support-point-line"></span>
              <div>
                <h4>Language Assistance</h4>
                <p>
                  Clear communication support for appointments,
                  hospital visits and everyday conversations.
                </p>
              </div>
            </div>

            <div className="support-point">
              <span className="support-point-line"></span>
              <div>
                <h4>Local Guidance</h4>
                <p>
                  Helpful coordination for airport transfers,
                  hospital visits and getting around the city.
                </p>
              </div>
            </div>
          </div>

          <a href="#contact" className="language-request-button">
            Request Language Support <span>↗</span>
          </a>
        </div>

        <div className="language-demo-card">
          <div className="language-demo-header">
            <div>
              <span className="demo-status">
                <span></span> SAMPLE CONVERSATION
              </span>
              <h4>Feel understood, every step.</h4>
            </div>
            <div className="demo-brand-mark">A</div>
          </div>

          <div className="language-selector">
            <span>Choose a language</span>

            <div className="language-tabs" role="group" aria-label="Choose conversation language">
              {languages.map((language) => (
                <button
                  key={language}
                  type="button"
                  className={
                    selectedLanguage === language ? "active" : ""
                  }
                  aria-pressed={selectedLanguage === language}
                  onClick={() => setSelectedLanguage(language)}
                >
                  {language}
                </button>
              ))}
            </div>
          </div>

          <div
            className="language-chat"
            aria-live="polite"
            aria-label={`${selectedLanguage} sample conversation`}
          >
            {conversations[selectedLanguage].map((message, index) => (
              <div
                className={`chat-message ${message.role}`}
                key={`${selectedLanguage}-${index}`}
              >
                <span className="chat-sender">{message.name}</span>

                <div
                  className="chat-bubble"
                  dir={selectedLanguage === "Arabic" ? "rtl" : "ltr"}
                  lang={
                    selectedLanguage === "Arabic"
                      ? "ar"
                      : selectedLanguage === "French"
                      ? "fr"
                      : "ru"
                  }
                >
                  {message.original}
                </div>

                <p className="chat-translation" dir="ltr">
                  {message.translation}
                </p>
              </div>
            ))}
          </div>

          <div className="language-demo-footer">
            <span> AUREVIA PATIENT CONCIERGE </span>
            <span>Care that understands you.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CountriesSection;
