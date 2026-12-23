// The whole page, top to bottom. Change the order of sections here.
import { MotionConfig } from 'framer-motion';
import Navbar from './sections/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Skills from './sections/Skills.jsx';
import Interests from './sections/Interests.jsx';
import Goals from './sections/Goals.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';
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
          <Goals />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        <PixelRobot />
      </ToastProvider>
    </MotionConfig>
  );
}
