import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import ContactHero from "./ContactHero";
import ContactDetails from "./ContactDetails";
import ContactForm from "./ContactForm";
import ContactSupport from "./ContactSupport";

function Contact() {
  return (
    <>
      <Navbar />

      <main>
        <ContactHero />
        <ContactDetails />
        <ContactForm />
        <ContactSupport />
      </main>

      <Footer />
    </>
  );
}

export default Contact;