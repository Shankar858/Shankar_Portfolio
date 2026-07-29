import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import { playClickSound } from '../utils/audio';
import { Github, ExternalLink, Cpu, Layers, Sparkles, Eye, ArrowUpRight } from 'lucide-react';

const Projects = ({ onSelectProject }) => {
  const [filter, setFilter] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 px-4 sm:px-8 relative bg-slate-50/50 dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Projects & Prototypes
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Arduino hardware systems, AI/ML digit recognition, natural language screeners, and IoT environmental safety networks.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-2">
          {['all', 'embedded', 'ai'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                playClickSound();
                setFilter(cat);
              }}
              className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all ${
                filter === cat
                  ? 'bg-navy-900 dark:bg-cyan-500 text-white dark:text-slate-950 shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat === 'all'
                ? 'ALL PROJECTS'
                : cat === 'embedded'
                ? 'EMBEDDED & IOT'
                : 'AI & ML'}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const isHovered = hoveredCard === project.id;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredCard(project.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`glass-card pcb-border rounded-2xl border transition-all duration-300 transform overflow-hidden flex flex-col justify-between ${
                  isHovered
                    ? '-translate-y-2 border-cyan-500/80 dark:border-cyan-400 shadow-2xl scale-[1.01]'
                    : 'border-slate-200/80 dark:border-slate-800/80 shadow-lg'
                }`}
              >
                {/* Top Image Container */}
                <div>
                  <div className="relative h-56 overflow-hidden rounded-t-2xl">
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        isHovered ? 'scale-110' : 'scale-100'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"></div>

                    {/* LED Indicator Light (Changes color on hover!) */}
                    <div className="absolute top-4 right-4 flex items-center gap-2 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full border border-slate-700">
                      <span
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                          isHovered
                            ? 'bg-emerald-400 shadow-[0_0_10px_#10B981] animate-ping'
                            : 'bg-cyan-400 shadow-[0_0_8px_#06B6D4]'
                        }`}
                      ></span>
                      <span className="text-[10px] font-mono text-slate-300">
                        {isHovered ? 'BUS_ACTIVE' : 'SYSTEM_READY'}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold font-heading text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                      {project.shortDesc}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs font-mono rounded-md bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 border border-navy-900/20 dark:border-cyan-500/20 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-200/60 dark:border-slate-800/60">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClickSound}
                    className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 hover:text-navy-900 dark:hover:text-cyan-400 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub Code</span>
                  </a>

                  <button
                    onClick={() => {
                      playClickSound();
                      onSelectProject(project);
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 shadow-md transition-all scale-100 hover:scale-105"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Learn More</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Projects;
