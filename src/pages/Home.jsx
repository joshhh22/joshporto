import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import AboutSection from "../components/sections/AboutSection";
import WorkSection from "../components/sections/WorkSection";
import SkillsSection from "../components/sections/SkillsSection";
import ContactSection from "../components/sections/ContactSection";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
    <div id="top" />

      <Navbar />
      <Hero />
        <WorkSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection/>
        <Footer />

    </>
  );
}
