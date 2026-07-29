import React, { useState, useEffect, useRef } from 'react';
import { internships } from '../data/portfolioData';
import { Briefcase, Calendar, CheckCircle2, ChevronDown, Cpu, Sparkles } from 'lucide-react';

const Timeline = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate timeline scroll fill percentage
      const total = rect.height;
      const current = windowHeight - rect.top;
      const pct = Math.max(0, Math.min(100, (current / total) * 100));
      setScrollProgress(pct);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="internship" className="py-20 px-4 sm:px-8 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Practical Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Internship Timeline
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Hands-on hardware testing, firmware development, and circuit schematic validation.
          </p>
        </div>

        {/* Vertical Engineering Timeline Container */}
        <div ref={containerRef} className="relative pl-6 sm:pl-10 space-y-12">
          
          {/* Background Gray Bus Line */}
          <div className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-1 bg-slate-200 dark:bg-slate-800 rounded-full"></div>

          {/* Animated Illuminated Glowing Bus Line */}
          <div
            className="absolute left-2.5 sm:left-4 top-2 w-1 bg-gradient-to-b from-navy-900 via-cyan-500 to-emerald-400 rounded-full shadow-[0_0_12px_#06B6D4] transition-all duration-200"
            style={{ height: `${scrollProgress}%` }}
          ></div>

          {internships.map((intern, idx) => (
            <div key={intern.company} className="relative group">
              
              {/* Glowing Node Dot on Timeline */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border-2 border-navy-900 dark:border-cyan-400 flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform duration-300">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
              </div>

              {/* Internship Card */}
              <div className="glass-card p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xl space-y-4 group-hover:border-cyan-500/50 transition-all duration-300">
                
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 dark:border-slate-800/60 pb-3">
                  <div>
                    <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                      {intern.company}
                    </h3>
                    <span className="text-sm font-mono text-cyan-600 dark:text-cyan-400 font-semibold">
                      {intern.role}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-cyan-500" />
                    <span>{intern.type}</span>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {intern.description}
                </p>

                {/* Specific Responsibilities */}
                {intern.highlights && (
                  <ul className="space-y-2 pt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {intern.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Timeline;
