import AboutHero from "../components/About/AboutHero";
import AboutContent from "../components/About/AboutContent";
import AboutMission from "../components/About/AboutMission";
import WhyChooseUs from "../components/About/WhyChooseUs";
import AboutCTA from "../components/About/AboutCTA";

const AboutPage = () => {
  return (
    <main className="about-page">
        <AboutHero />
        <AboutContent />
        <AboutMission />
        <WhyChooseUs />
        <AboutCTA />
    </main>
  );
};

export default AboutPage;
