
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import AboutHero from "./AboutHero";
import AboutIntro from "./AboutIntro";
import MissionVision from "./MissionVision";
import WhyAurevia from "./WhyAurevia";
import AboutApproach from "./AboutApproach";
import AboutCTA from "./AboutCTA";

function About() {
  return (
    <>
      <Navbar />

      <main>
        <AboutHero />
        <AboutIntro />
        <MissionVision />
        <WhyAurevia />
        <AboutApproach />
        <AboutCTA />
      </main>

      <Footer />
    </>
  );
}

export default About;
