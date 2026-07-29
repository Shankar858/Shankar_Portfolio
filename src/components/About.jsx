import React, { useState, useEffect, useRef } from 'react';
import { focusAreas, stats, personalDetails } from '../data/portfolioData';
import { Cpu, Wifi, Activity, Brain, Zap, Radio, CheckCircle, Award, Target, Sparkles } from 'lucide-react';

const iconMap = {
  Cpu: Cpu,
  Wifi: Wifi,
  Activity: Activity,
  Brain: Brain,
  Zap: Zap,
  Microchip: Radio,
};

const About = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          // Trigger number counter upward animation
          stats.forEach((stat, idx) => {
            let start = 0;
            const end = stat.value;
            const duration = 1500;
            const increment = Math.max(1, Math.ceil(end / (duration / 30)));
            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                start = end;
                clearInterval(timer);
              }
              setCounts((prev) => {
                const next = [...prev];
                next[idx] = start;
                return next;
              });
            }, 30);
          });
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 px-4 sm:px-8 relative bg-slate-50/50 dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Engineering Discipline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            About Me & Technical Core
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Bridging hardware architecture with intelligent software drivers to build real-world IoT systems, autonomous sensing networks, and embedded solutions.
          </p>
        </div>

        {/* Animated Count Up Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => (
            <div
              key={item.label}
              className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl text-center space-y-2 relative overflow-hidden group hover:scale-105 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-3xl pointer-events-none"></div>
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-navy-900 dark:text-cyan-400">
                {counts[idx]}
                <span className="text-emerald-500">{item.suffix}</span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 font-heading">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Core Specializations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {focusAreas.map((area) => {
            const IconComponent = iconMap[area.icon] || Cpu;
            return (
              <div
                key={area.title}
                className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl space-y-4 relative overflow-hidden group hover:border-cyan-500/50 dark:hover:border-cyan-400/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 flex items-center justify-center border border-navy-900/20 dark:border-cyan-500/30 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                    {area.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {area.desc}
                  </p>
                </div>
                <div className="pt-2 flex items-center gap-1.5 text-[11px] font-mono text-cyan-600 dark:text-cyan-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span>HARDWARE INTEGRATED</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Strengths & Academic Background Banner */}
        <div className="glass-card p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl bg-gradient-to-r from-navy-900/5 via-slate-50 to-cyan-500/5 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-500" /> Key Engineering Strengths
            </h3>
            <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium">
                <CheckCircle className="w-4 h-4 text-emerald-500" /> Rapid Troubleshooting & Hardware Debugging
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium">
                <CheckCircle className="w-4 h-4 text-emerald-500" /> Cross-Functional Teamwork
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium">
                <CheckCircle className="w-4 h-4 text-emerald-500" /> Fast Domain Adaptability
              </span>
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">INSTITUTION</div>
            <div className="font-heading font-bold text-sm text-slate-900 dark:text-slate-100 max-w-xs">
              M.P. Nachimuthu M. Jaganathan Engineering College
            </div>
            <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400 mt-1">B.E. ECE • CGPA 6.0</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
