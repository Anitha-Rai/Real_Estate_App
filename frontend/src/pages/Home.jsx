import "../styles/Home.css";
import Navbar from "../components/Navbar.jsx";
import HeroSection from "../components/HeroSection.jsx";
import FeaturedProperties from "../components/FeaturedProperties.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";
import Footer from "../components/Footer.jsx";

const Index = () => {
  return (
    <div className="home-page">
    <div>
      <Navbar />
      <HeroSection />
      <FeaturedProperties />
      <WhyChooseUs />
      <Footer />
    </div>
    </div>
  );
};

export default Index;
