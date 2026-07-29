import React from 'react';
import { X, ExternalLink, Github, Cpu, CheckCircle2, Zap, Layers } from 'lucide-react';
import { playClickSound } from '../utils/audio';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative text-slate-800 dark:text-slate-100 p-6 sm:p-8">
        {/* Close Button */}
        <button
          onClick={() => {
            playClickSound();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider mb-2">
          <Cpu className="w-4 h-4" />
          <span>Project Architecture & Specs</span>
        </div>
        
        <h2 className="text-2xl font-bold font-heading text-slate-900 dark:text-white mb-4">
          {project.title}
        </h2>

        {/* Image banner */}
        <div className="relative rounded-xl overflow-hidden mb-6 h-56 border border-slate-200 dark:border-slate-800">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 text-xs font-mono rounded-md bg-navy-900/90 text-cyan-300 backdrop-blur-sm border border-cyan-500/30"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Detailed Description */}
        <div className="space-y-4 mb-6">
          <h3 className="font-heading font-semibold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-500" /> Executive Overview
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {project.fullDesc}
          </p>
        </div>

        {/* Key Highlights */}
        {project.highlights && (
          <div className="mb-6 bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
            <h4 className="font-heading font-semibold text-sm text-slate-900 dark:text-slate-200 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Key Hardware & Software Innovations
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
              {project.highlights.map((h, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-cyan-500 font-bold mt-0.5">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Hardware Schematic / Specs Table */}
        {project.schematic && (
          <div className="mb-6">
            <h4 className="font-heading font-semibold text-sm text-slate-900 dark:text-slate-200 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" /> Hardware Pinout & Peripheral Specs
            </h4>
            <div className="bg-slate-900 text-slate-200 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-2">
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Microcontroller / Core:</span>
                <span className="text-cyan-400">{project.schematic.mcu}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Power Supply Rail:</span>
                <span className="text-emerald-400">{project.schematic.power}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Sensors Interfaced:</span>
                <span className="text-amber-400">{project.schematic.sensors}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1">
                <span className="text-slate-400">Actuators / Displays:</span>
                <span className="text-purple-400">{project.schematic.actuators}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Communication Bus:</span>
                <span className="text-blue-400">{project.schematic.bus}</span>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClickSound}
            className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 shadow-md transition-all"
          >
            <Github className="w-4 h-4" />
            <span>View Source on GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
