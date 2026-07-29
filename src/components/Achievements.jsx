import React from 'react';
import { achievements } from '../data/portfolioData';
import { Trophy, FileText, Zap, Award, Cog, Sparkles } from 'lucide-react';

const iconMap = {
  Trophy: Trophy,
  FileText: FileText,
  Zap: Zap,
  Award: Award,
};

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-4 sm:px-8 relative bg-slate-50/50 dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors & Competitions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Engineering Achievements
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            National hackathons, paper presentations, and domain competition awards.
          </p>
        </div>

        {/* Achievement Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((item) => {
            const IconComponent = iconMap[item.icon] || Award;
            return (
              <div
                key={item.title}
                className="glass-card pcb-border p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xl space-y-4 relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Header row with gear rotating icon on hover */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 flex items-center justify-center border border-navy-900/20 dark:border-cyan-500/30 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 font-semibold uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Rotating Gear Icon on Hover */}
                  <div className="text-slate-400 group-hover:text-cyan-400 transition-colors">
                    <Cog className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {item.description}
                </p>

                {/* Footer LED glow indicator */}
                <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-500 dark:text-slate-400">VERIFIED ENTRY</span>
                  <span className="flex items-center gap-1.5 text-emerald-500 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>PASS_CHECK</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
