import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import PatientJourneyHero from "./PatientJourneyHero";
import InitialEnquiry from "./InitialEnquiry";
import MedicalRequirements from "./MedicalRequirements";
import TreatmentCoordination from "./TreatmentCoordination";
import AppointmentCoordination from "./AppointmentCoordination";
import TravelAccommodation from "./TravelAccommodation";
import ArrivalLocalAssistance from "./ArrivalLocalAssistance";
import TreatmentJourneyCoordination from "./TreatmentJourneyCoordination";
import ReturnFollowUpGuidance from "./ReturnFollowUpGuidance";
import PatientJourneyCTA from "./PatientJourneyCTA";

function PatientJourney() {
  return (
    <>
      <Navbar />

      <main>
        <PatientJourneyHero />
        <InitialEnquiry />
        <MedicalRequirements />
        <TreatmentCoordination />
        <AppointmentCoordination />
        <TravelAccommodation />
        <ArrivalLocalAssistance />
        <TreatmentJourneyCoordination />
        <ReturnFollowUpGuidance />
        <PatientJourneyCTA />
      </main>

      <Footer />
    </>
  );
}

export default PatientJourney;