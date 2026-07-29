import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CircuitSandbox from './components/CircuitSandbox';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PcbCanvas from './components/PcbCanvas';
import TelemetryWidget from './components/TelemetryWidget';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isTelemetryOpen, setIsTelemetryOpen] = useState(false);

  // Sync dark class on HTML root element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-slate-100 transition-colors duration-300 overflow-x-hidden selection:bg-cyan-500 selection:text-white">
      
      {/* Animated PCB Motherboard & Signal Particles Canvas Background */}
      <PcbCanvas />

      {/* Top Fixed Glass Navigation Bar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenResume={() => setIsResumeOpen(true)}
        onToggleTelemetry={() => setIsTelemetryOpen(!isTelemetryOpen)}
      />

      {/* Main Content Flow */}
      <main className="relative z-10 space-y-4">
        {/* Hero Section */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />

        {/* About Me & Statistics */}
        <About />

        {/* Interactive Circuit Sandbox Widget (Logic Gate Simulator) */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
          <CircuitSandbox />
        </section>

        {/* Technical Skills Inventory */}
        <Skills />

        {/* Featured Projects Grid & Modals */}
        <Projects onSelectProject={(p) => setSelectedProject(p)} />

        {/* Internship Experience Timeline */}
        <Timeline />

        {/* Achievements & Competitions */}
        <Achievements />

        {/* Motherboard Education Card */}
        <Education />

        {/* Contact Form & Satellite Telemetry Link */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* Floating MCU Live Telemetry Dashboard Widget */}
      <TelemetryWidget isOpen={isTelemetryOpen} setIsOpen={setIsTelemetryOpen} />

      {/* Project Deep-Dive Hardware Specs Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Full Resume Preview & PDF Download Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

export default App;
