import React, { useState, useEffect } from 'react';
import { personalDetails } from '../data/portfolioData';
import { playClickSound, playSuccessTone } from '../utils/audio';
import { Cpu, Heart, ArrowUp, Zap, Radio } from 'lucide-react';

const Footer = ({ onOpenResume }) => {
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setUptime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUptime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-900 text-slate-300 border-t border-slate-800 overflow-hidden font-sans">
      
      {/* Small PCB Pattern Background Overlay */}
      <div className="absolute inset-0 bg-pcb-pattern opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 relative z-10 space-y-8">
        
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-900 text-cyan-400 border border-cyan-500/40 flex items-center justify-center shadow-lg">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white tracking-wide">
                M. SHANKAR
              </h3>
              <p className="text-xs font-mono text-cyan-400">
                Embedded Systems & IoT Hardware Engineer
              </p>
            </div>
          </div>

          {/* System Telemetry Specs */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>UPTIME: {formatUptime(uptime)}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <Radio className="w-3.5 h-3.5 text-cyan-400" />
              <span>BAUD: 115200 8N1</span>
            </div>
          </div>

          {/* Scroll to top button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 transition-colors shadow-md"
            title="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

        {/* Middle Footer Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs font-mono">
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-2">Navigation</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href="#home" className="hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">About Me</a></li>
              <li><a href="#skills" className="hover:text-cyan-400 transition-colors">Technical Skills</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-2">Projects</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Car Parking System</a></li>
              <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Resume Screener</a></li>
              <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Wildlife Poaching IoT</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-2">Socials</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href={personalDetails.github} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">GitHub</a></li>
              <li><a href={personalDetails.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">LinkedIn</a></li>
              <li><a href={`mailto:${personalDetails.email}`} className="hover:text-cyan-400 transition-colors">Email</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider mb-2">Quick Action</h4>
            <button
              onClick={onOpenResume}
              className="px-3.5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition-all"
            >
              Get Resume PDF
            </button>
          </div>
        </div>

        {/* Solder Pad Decorative Graphic & Copyright */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p>
            Designed & Developed by <strong className="text-white">M. Shankar</strong>
          </p>
          <div className="flex items-center gap-1.5 text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span>PCB Blueprints • Electronics & Communication Engineering</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
