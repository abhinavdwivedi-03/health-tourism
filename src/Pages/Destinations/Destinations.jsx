
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import DestinationsHero from "./DestinationsHero";
import ExploreDestinations from "./ExploreDestinations";
import CityMedicalSpecialities from "./CityMedicalSpecialities";
import ChoosingDestination from "./ChoosingDestination";
import TravelLocalAssistance from "./TravelLocalAssistance";
import DestinationPatientSupport from "./DestinationPatientSupport";

function Destinations() {
  return (
    <>
      <Navbar />

      <main>
        <DestinationsHero />
        <ExploreDestinations />
        <CityMedicalSpecialities />
        <ChoosingDestination />
        <TravelLocalAssistance />
        <DestinationPatientSupport />
      </main>

      <Footer />
    </>
  );
}

export default Destinations;
