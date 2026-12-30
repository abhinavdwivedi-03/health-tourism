
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import CountriesHero from "./CountriesHero";
import InternationalPatientCountries from "./InternationalPatientCountries";
import HealthcareGatewayCities from "./HealthcareGatewayCities";
import TravelArrivalAssistance from "./TravelArrivalAssistance";
import InternationalPatientSupport from "./InternationalPatientSupport";

function Countries() {
  return (
    <>
      <Navbar />

      <main>
        <CountriesHero />
        <InternationalPatientCountries />
        <HealthcareGatewayCities />
        <TravelArrivalAssistance />
        <InternationalPatientSupport />
      </main>

      <Footer />
    </>
  );
}

export default Countries;
