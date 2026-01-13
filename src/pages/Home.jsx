import Navbar from "../components/layout/Navbar";
import About from "../sections/About";
import Services from "../sections/Services";
import HowItWorks from "../sections/HowItWorks";
import Professionals from "../sections/Professionals";
import Contact from "../sections/Contact";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Offset for fixed navbar */}
      <div className="pt-16">
        <About />
        <Services />
        <HowItWorks />
        <Professionals />
        <Contact />
      </div>
      <Footer />
    </>
  );
}
