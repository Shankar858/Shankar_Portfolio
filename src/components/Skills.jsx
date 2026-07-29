import React, { useState, useEffect, useRef } from 'react';
import { skillCategories } from '../data/portfolioData';
import { playClickSound } from '../utils/audio';
import { Code, Cpu, Globe, Wrench, Terminal, CheckCircle2, Zap } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [animateBars, setAnimateBars] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setAnimateBars(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" ref={sectionRef} className="py-20 px-4 sm:px-8 relative">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Skill Inventory & Proficiency
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Hardware drivers, embedded C/C++, web technology stacks, and engineering toolsets.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => {
              playClickSound();
              setActiveCategory('all');
            }}
            className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all ${
              activeCategory === 'all'
                ? 'bg-navy-900 dark:bg-cyan-500 text-white dark:text-slate-950 shadow-md'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            ALL STACKS
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                playClickSound();
                setActiveCategory(cat.id);
              }}
              className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-navy-900 dark:bg-cyan-500 text-white dark:text-slate-950 shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat.title.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              className="glass-card p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xl space-y-6 relative overflow-hidden group hover:border-cyan-500/50 transition-all duration-300"
            >
              {/* Illuminating PCB Trace connection line indicator */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Category Header */}
              <div className="flex items-center justify-between border-b border-slate-200/70 dark:border-slate-800/70 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 flex items-center justify-center border border-navy-900/20 dark:border-cyan-500/30">
                    {cat.id === 'programming' && <Code className="w-5 h-5" />}
                    {cat.id === 'embedded' && <Cpu className="w-5 h-5" />}
                    {cat.id === 'web' && <Globe className="w-5 h-5" />}
                    {cat.id === 'tools' && <Wrench className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                      {cat.title}
                    </h3>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {cat.skills.length} MODULES READY
                    </span>
                  </div>
                </div>

                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981] animate-pulse"></span>
              </div>

              {/* Skill Bars */}
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2">
                        <Terminal className="w-3.5 h-3.5 text-cyan-500" />
                        {skill.name}
                      </span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-bold">
                        {animateBars ? `${skill.level}%` : '0%'}
                      </span>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="w-full bg-slate-200/80 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden p-0.5">
                      <div
                        className="bg-gradient-to-r from-navy-900 via-cyan-500 to-emerald-400 h-full rounded-full transition-all duration-1000 ease-out shadow-sm"
                        style={{
                          width: animateBars ? `${skill.level}%` : '0%',
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
