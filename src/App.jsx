import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Statistics from './components/Statistics';
import TechMarquee from './components/TechMarquee';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div id="top">
        <Navbar />
        <main>
          <div className="hero-overview">
            <Hero />
            <Statistics />
          </div>
          <TechMarquee />
          <div className="main-sections">
            <Projects />
            <Journey />
            <Skills />
            <Contact />
          </div>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}