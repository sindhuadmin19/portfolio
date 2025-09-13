import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div>
      <Navbar />
      
      <Hero />
      <About />
      {/* Skills section placeholder inside About or separate component later */}
      <Projects />
      {/* Experience/Education/Achievements/Blog can be added similarly */}
      <Contact />
      <Footer />
    </div>
  );
}