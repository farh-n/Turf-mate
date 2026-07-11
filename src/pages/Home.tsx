import Navbar from "../components/Home/Navbar";
import Hero from "../components/Home/Hero";
import FeatureStrip from "../components/Home/FeatureStrip";
import SearchPreview from "../components/Home/SearchPreview";
import HowItWorks from "../components/Home/HowItWorks";
import SportsSection from "../components/Home/SportsSection";
import FAQ from "../components/Home/Faq";
import Footer from "../components/layout/Footer";

const Home = () => {
  return(
    <>
      <Navbar />
      <Hero />
      <FeatureStrip />
      <HowItWorks />
      <SearchPreview />
      <SportsSection />
      <FAQ />
      <Footer />

    </>
  );  
};
export default Home;