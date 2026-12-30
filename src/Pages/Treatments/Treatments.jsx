
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import TreatmentsHero from "./TreatmentsHero";
import MedicalSpecialities from "./MedicalSpecialities";
import PopularTreatments from "./PopularTreatments";
import WhyIndiaSection from "./WhyIndiaSection";
import HospitalCoordination from "./HospitalCoordination";
import TreatmentCTA from "./TreatmentCTA";

function Treatments() {
  return (
    <>
      <Navbar />

      <main>
        <TreatmentsHero />
        <MedicalSpecialities />
        <PopularTreatments />
        <WhyIndiaSection />
        <HospitalCoordination />
        <TreatmentCTA />
      </main>

      <Footer />
    </>
  );
}

export default Treatments;
