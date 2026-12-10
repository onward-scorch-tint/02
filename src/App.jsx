import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import WorkSection from "./components/WorkSection.jsx";
import Manifesto from "./components/Manifesto.jsx";
import Services from "./components/Services.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="topline">Independent by nature <span>✳</span> Intentional by design <span>✳</span> Available worldwide</div>
      <Navbar />
      <main>
        <Hero />
        <WorkSection />
        <Manifesto />
        <Services />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
