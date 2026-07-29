import React from 'react';
import { education } from '../data/portfolioData';
import { GraduationCap, Award, BookOpen, MapPin, Cpu, CheckCircle2 } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-8 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Qualifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Education & Core Foundation
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Undergraduate ECE curriculum covering embedded system design, signal processing, and communication networks.
          </p>
        </div>

        {/* Motherboard CPU Socket Styled Education Card */}
        <div className="relative pcb-border rounded-3xl glass-card p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800/80 shadow-2xl space-y-8 overflow-hidden group">
          
          {/* Animated SVG Trace Boundary around Card */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-cyan-500/30 fill-none stroke-[2]">
            <rect
              x="2"
              y="2"
              width="99%"
              height="99%"
              rx="24"
              className="animate-waveform"
              strokeDasharray="12 12"
            />
          </svg>

          {/* Top Banner Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-800/70 pb-6 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-navy-900 dark:bg-slate-900 text-cyan-400 flex items-center justify-center border border-cyan-500/40 shadow-lg group-hover:scale-105 transition-transform">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-heading text-slate-900 dark:text-white">
                  {education.degree}
                </h3>
                <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 mt-0.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{education.institution}</span>
                </p>
              </div>
            </div>

            {/* CGPA Badge */}
            <div className="bg-navy-900/10 dark:bg-cyan-500/10 border border-navy-900/20 dark:border-cyan-500/30 px-5 py-3 rounded-2xl text-right flex-shrink-0">
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase">CUMULATIVE CGPA</div>
              <div className="text-2xl font-extrabold font-mono text-navy-900 dark:text-cyan-400">
                {education.cgpa} <span className="text-xs font-normal text-slate-500">/ 10.0</span>
              </div>
              <div className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{education.status}</div>
            </div>
          </div>

          {/* Coursework & Competencies */}
          <div className="space-y-4 relative z-10">
            <h4 className="font-heading font-semibold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-500" /> Key ECE Coursework & Labs
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {education.coursework.map((course, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800/80"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Pin Specs */}
          <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 relative z-10">
            <span>LOCATION: CHENNIMALAI, ERODE, TAMIL NADU</span>
            <span className="text-cyan-600 dark:text-cyan-400 font-semibold">STATUS: ENROLLED (3RD YEAR)</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;
