
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import GetAssistanceHero from "./GetAssistanceHero";
import GetAssistanceOptions from "./GetAssistanceOptions";
import GetAssistanceJourney from "./GetAssistanceJourney";
import GetAssistanceForm from "./GetAssistanceForm";
import GetAssistanceSupport from "./GetAssistanceSupport";

function GetAssistance() {
  return (
    <>
      <Navbar />

      <main>
        <GetAssistanceHero />
        <GetAssistanceOptions />
        <GetAssistanceJourney />
        <GetAssistanceForm />
        <GetAssistanceSupport />
      </main>

      <Footer />
    </>
  );
}

export default GetAssistance;
