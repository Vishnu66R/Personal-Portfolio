import React from 'react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Connect from './components/Connect';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen relative font-sans text-white selection:bg-primary/30">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Achievements />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}

export default App;
