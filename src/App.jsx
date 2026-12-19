import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Interests from './components/Interests.jsx';
import Internship from './components/Internship.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';
import PixelRobot from './components/PixelRobot.jsx';
import { ToastProvider } from './components/Toast.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Interests />
          <Internship />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        <PixelRobot />
      </ToastProvider>
    </MotionConfig>
  );
}
