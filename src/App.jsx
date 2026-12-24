import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Inspector from './components/Inspector';

const INTRO_MS = 1300;

// The layout pass plays once, only at the top of the page and only with motion allowed.
const shouldPlayIntro = () =>
  !window.location.hash &&
  window.scrollY === 0 &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function App() {
  const [inspecting, setInspecting] = useState(false);
  const [intro, setIntro] = useState(shouldPlayIntro);

  useEffect(() => {
    if (!intro) return undefined;
    const timer = setTimeout(() => setIntro(false), INTRO_MS);
    return () => clearTimeout(timer);
  }, [intro]);

  return (
    <div className="app" data-intro={intro}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar inspecting={inspecting} onToggleInspect={() => setInspecting((on) => !on)} />
      <main id="main-content">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      {(inspecting || intro) && (
        <Inspector interactive={inspecting} onClose={() => setInspecting(false)} />
      )}
    </div>
  );
}

export default App;
