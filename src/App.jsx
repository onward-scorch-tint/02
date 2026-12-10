import { MotionConfig } from "framer-motion";
import useAnchorNavigation from "./hooks/useAnchorNavigation.js";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Introduction from "./components/Introduction.jsx";
import WorkSection from "./components/WorkSection.jsx";
import Capabilities from "./components/Capabilities.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  useAnchorNavigation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="announcement">
        <span className="announcement-mark" />
        Independent design practice <span className="announcement-divider">/</span> Available for select collaborations
      </div>
      <Navbar />
      <main>
        <Hero />
        <Introduction />
        <WorkSection />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
