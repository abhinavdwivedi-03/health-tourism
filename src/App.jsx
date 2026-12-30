
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HeroSection from "./sections/HeroSection";
import AssistanceSection from "./sections/AssistanceSection";
import TreatmentSection from "./sections/TreatmentSection";
import CountriesSection from "./sections/CountriesSection";
import RoadmapSection from "./sections/RoadmapSection";
import DestinationsSection from "./sections/DestinationsSection";
import ContactSection from "./sections/ContactSection";

import About from "./Pages/About";
import Contact from "./Pages/Contact/Contact";
import GetAssistance from "./Pages/GetAssistance/GetAssistance";
import Treatments from "./Pages/Treatments/Treatments";
import Countries from "./Pages/Countries/Countries";
import Destinations from "./Pages/Destinations/Destinations";
import PatientJourney from "./Pages/PatientJourney/PatientJourney";
import PrivacyPolicy from "./Pages/PrivacyPolicy";
import TermsConditions from "./Pages/TermsConditions";
import MedicalDisclaimer from "./Pages/MedicalDisclaimer";
import Blog from "./Pages/Blog";

// PERSONALISED PATIENT ASSISTANCE PAGES
import MedicalEVisa from "./Pages/Assistance/MedicalEVisa";
import AppointmentCoordination from "./Pages/Assistance/AppointmentCoordination";
import LocalGuidance from "./Pages/Assistance/LocalGuidance";
import AirportTransportation from "./Pages/Assistance/AirportTransportation";
import AccommodationStay from "./Pages/Assistance/AccommodationStay";


function Home() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <AssistanceSection />
        <TreatmentSection />
        <CountriesSection />
        <RoadmapSection />
        <DestinationsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}


// COMMON LAYOUT FOR ASSISTANCE PAGES

function AssistancePage({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-assistance" element={<GetAssistance />} />

        <Route path="/treatments" element={<Treatments />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/destinations" element={<Destinations />} />

        <Route path="/patient-journey" element={<PatientJourney />} />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/medical-disclaimer" element={<MedicalDisclaimer />} />
        <Route path="/blog" element={<Blog />} />

        {/* PERSONALISED PATIENT ASSISTANCE */}

        <Route
          path="/assistance/medical-evisa"
          element={
            <AssistancePage>
              <MedicalEVisa />
            </AssistancePage>
          }
        />

        <Route
          path="/assistance/appointment-coordination"
          element={
            <AssistancePage>
              <AppointmentCoordination />
            </AssistancePage>
          }
        />

        <Route
          path="/assistance/local-guidance"
          element={
            <AssistancePage>
              <LocalGuidance />
            </AssistancePage>
          }
        />

        <Route
          path="/assistance/airport-transport"
          element={
            <AssistancePage>
              <AirportTransportation />
            </AssistancePage>
          }
        />

        <Route
          path="/assistance/accommodation"
          element={
            <AssistancePage>
              <AccommodationStay />
            </AssistancePage>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
