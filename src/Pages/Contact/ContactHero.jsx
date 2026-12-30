import "../../styles/contact/ContactHero.css";

function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-content">
        <span className="contact-hero-label">
          WE ARE HERE TO HELP
        </span>

        <h1>
          Let's Start Your
          <span> Healthcare Journey.</span>
        </h1>

        <p>
          Every healthcare journey begins with a conversation.
          Tell us what you need, and our team will help you
          understand the next steps towards receiving treatment
          in India.
        </p>

        <a href="#contact-form" className="contact-hero-btn">
          Get in Touch <span>↗</span>
        </a>
      </div>

      <div className="contact-hero-image">
        <img
          src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=1200"
          alt="Healthcare professional supporting a patient"
        />

        <div className="contact-hero-image-note">
          <span>PERSONALISED CARE</span>
          <p>Here for you, at every step.</p>
        </div>
      </div>
    </section>
  );
}

export default ContactHero;