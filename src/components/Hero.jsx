import React, { useState, useEffect } from 'react';
import { personalDetails } from '../data/portfolioData';
import { playClickSound, playBeepSound } from '../utils/audio';
import { Download, FolderGit2, Mail, Cpu, Zap, Activity, Radio, Terminal, ArrowRight } from 'lucide-react';

const Hero = ({ onOpenResume }) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activePin, setActivePin] = useState('GPIO_04');

  const titles = personalDetails.roleTitles;

  // Typewriter effect loop
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timeout;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText(currentTitle.substring(0, displayText.length - 1));
      }, 40);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(currentTitle.substring(0, displayText.length + 1));
      }, 80);
    }

    if (!isDeleting && displayText === currentTitle) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex, titles]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-8 overflow-hidden bg-pcb-pattern"
    >
      {/* Radial glow background spot */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 space-y-6 text-left animate-in fade-in slide-in-from-bottom-6 duration-700">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-900/10 dark:bg-cyan-500/10 border border-navy-900/20 dark:border-cyan-500/30 text-navy-900 dark:text-cyan-400 font-mono text-xs font-semibold tracking-wider uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>SYSTEM STATUS: ONLINE • ECE 3RD YEAR</span>
          </div>

          {/* Name & Animated Title */}
          <div>
            <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight leading-tight">
              {personalDetails.name}
            </h1>
            
            {/* Dynamic Typewriter */}
            <div className="h-12 flex items-center mt-2">
              <span className="text-xl sm:text-3xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-navy-900 via-cyan-500 to-emerald-500 dark:from-cyan-400 dark:to-emerald-400">
                {displayText}
              </span>
              <span className="w-0.5 h-7 ml-1 bg-cyan-500 animate-pulse"></span>
            </div>
          </div>

          {/* Professional Introduction */}
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            {personalDetails.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {/* Download Resume */}
            <button
              onClick={() => {
                playClickSound();
                onOpenResume();
              }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-navy-900 hover:bg-navy-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 shadow-xl shadow-navy-900/20 dark:shadow-cyan-500/20 transition-all transform hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>

            {/* View Projects */}
            <a
              href="#projects"
              onClick={playClickSound}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 hover:border-cyan-500 dark:hover:border-cyan-400 shadow-md transition-all transform hover:-translate-y-0.5"
            >
              <FolderGit2 className="w-4 h-4 text-cyan-500" />
              <span>View Projects</span>
            </a>

            {/* Contact Me */}
            <a
              href="#contact"
              onClick={playClickSound}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm text-navy-900 dark:text-cyan-400 hover:bg-navy-900/10 dark:hover:bg-cyan-500/10 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Key Tech Specs Quick Chips */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-500" /> Arduino / ESP32
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" /> Embedded C / C++
            </span>
            <span className="flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-emerald-500" /> LoRa & Wi-Fi IoT
            </span>
          </div>
        </div>

        {/* Right Column: Floating 3D Microcontroller Unit Widget */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="w-full max-w-md pcb-border rounded-3xl glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-2xl relative animate-float">
            
            {/* MCU Chip Representation Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                <span className="font-mono text-xs text-slate-400 ml-2">MCU_SOC_V2.4</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium">
                CLK: 16MHz
              </span>
            </div>

            {/* Microcontroller Die Layout Visual */}
            <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 relative overflow-hidden border border-slate-800 shadow-inner">
              
              {/* Motherboard Grid Lines background */}
              <div className="absolute inset-0 bg-[radial-gradient(#06b6d415_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>

              {/* Silicon Chip Die Box */}
              <div className="relative z-10 bg-slate-950 p-5 rounded-xl border border-cyan-500/50 shadow-[0_0_25px_rgba(6,182,212,0.2)] text-center">
                
                {/* Embedded Logo on Chip */}
                <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-md">
                  <Cpu className="w-7 h-7 animate-pulse" />
                </div>
                
                <h4 className="font-mono font-bold text-sm text-cyan-300">SHANKAR_328P</h4>
                <p className="text-[10px] font-mono text-slate-400">RISC 8-BIT EMBEDDED ENGINE</p>

                {/* Blinking LEDs on MCU Board */}
                <div className="flex justify-center gap-4 mt-4 pt-3 border-t border-slate-800">
                  <div className="flex flex-col items-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06B6D4] animate-ping mb-1"></span>
                    <span className="text-[9px] font-mono text-slate-400">TX</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981] animate-pulse mb-1"></span>
                    <span className="text-[9px] font-mono text-slate-400">RX</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#F59E0B] animate-pulse mb-1"></span>
                    <span className="text-[9px] font-mono text-slate-400">PWR</span>
                  </div>
                </div>
              </div>

              {/* GPIO Pin Selectors around chip */}
              <div className="grid grid-cols-4 gap-2 mt-4 relative z-10 text-center">
                {['GPIO_04', 'PWM_09', 'ADC_01', 'I2C_SDA'].map((pin) => (
                  <button
                    key={pin}
                    onClick={() => {
                      playBeepSound();
                      setActivePin(pin);
                    }}
                    className={`py-1.5 px-1 rounded text-[10px] font-mono transition-all border ${
                      activePin === pin
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-md'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {pin}
                  </button>
                ))}
              </div>

              {/* Pin Status Readout */}
              <div className="mt-3 bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[11px] font-mono flex items-center justify-between text-slate-300">
                <span className="text-slate-400">SELECTED PIN:</span>
                <span className="text-cyan-400 font-bold">{activePin}</span>
                <span className="text-emerald-400">STATE: HIGH (3.3V)</span>
              </div>
            </div>

            {/* Sub-label */}
            <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Activity className="w-3 h-3 text-cyan-500" /> SENSOR NODE MATRIX
              </span>
              <span className="text-emerald-500 font-medium">PASS READOUT</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
