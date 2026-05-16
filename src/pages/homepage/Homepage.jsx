import Navbar from "../../components/navbar/Navbar";
import About from "../component/About";
import HeroSection from "../component/Herosection";

function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="scroll-mt-24">
        <HeroSection />
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-24">
        <About />
      </section>
    </>
  );
}

export default HomePage;