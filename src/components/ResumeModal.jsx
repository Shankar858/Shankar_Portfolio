import React from 'react';
import { X, Download, Printer, ExternalLink, FileText, CheckCircle2 } from 'lucide-react';
import { personalDetails, projects, internships, achievements, education } from '../data/portfolioData';
import { playClickSound, playSuccessTone } from '../utils/audio';
import confetti from 'canvas-confetti';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    playSuccessTone();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });
    // Trigger browser print/pdf saving window
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto relative text-slate-800 dark:text-slate-100 p-6 sm:p-10 print:p-0 print:border-none print:shadow-none">
        
        {/* Header Controls (Hidden during print) */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-6 print:hidden">
          <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <FileText className="w-5 h-5" />
            <span>Official Engineering Resume</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-navy-900 hover:bg-navy-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 shadow-md transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={() => {
                playClickSound();
                onClose();
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Container (Printable Document) */}
        <div className="space-y-6 text-slate-800 dark:text-slate-200 font-sans leading-relaxed">
          {/* Resume Name Header */}
          <div className="text-center border-b border-slate-300 dark:border-slate-700 pb-4">
            <h1 className="text-3xl font-bold font-heading text-navy-900 dark:text-cyan-400 tracking-wide">
              {personalDetails.name}
            </h1>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">
              Embedded Systems Engineer | IoT Developer
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-600 dark:text-slate-400 mt-2">
              <span>Phone: {personalDetails.phone}</span>
              <span>•</span>
              <span>Email: {personalDetails.email}</span>
              <span>•</span>
              <span>GitHub: github.com/Shankar858</span>
            </div>
          </div>

          {/* OBJECTIVE */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900 dark:text-cyan-400 border-b border-navy-900/20 dark:border-cyan-500/20 pb-1 mb-2 font-heading">
              Career Objective
            </h2>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-normal">
              {personalDetails.bio}
            </p>
          </div>

          {/* EDUCATION */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900 dark:text-cyan-400 border-b border-navy-900/20 dark:border-cyan-500/20 pb-1 mb-2 font-heading">
              Education
            </h2>
            <div className="flex justify-between items-start text-xs">
              <div>
                <strong className="text-slate-900 dark:text-slate-100">{education.degree}</strong>
                <div className="text-slate-600 dark:text-slate-400">{education.institution}</div>
              </div>
              <div className="text-right">
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">CGPA: {education.cgpa}</span>
                <div className="text-slate-500">{education.status}</div>
              </div>
            </div>
          </div>

          {/* TECHNICAL SKILLS */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900 dark:text-cyan-400 border-b border-navy-900/20 dark:border-cyan-500/20 pb-1 mb-2 font-heading">
              Technical Skills
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              <li><strong className="text-slate-900 dark:text-slate-100">Languages:</strong> C, C++, Python</li>
              <li><strong className="text-slate-900 dark:text-slate-100">Web Technologies:</strong> HTML, CSS, JavaScript, React</li>
              <li><strong className="text-slate-900 dark:text-slate-100">Embedded Core:</strong> Microcontroller Programming, Arduino, Sensors, Real-Time Systems</li>
              <li><strong className="text-slate-900 dark:text-slate-100">Tools:</strong> GitHub, VS Code, Figma, Antigravity</li>
            </ul>
          </div>

          {/* PROJECTS */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900 dark:text-cyan-400 border-b border-navy-900/20 dark:border-cyan-500/20 pb-1 mb-2 font-heading">
              Key Projects
            </h2>
            <div className="space-y-2 text-xs">
              {projects.map((p) => (
                <div key={p.id} className="border-l-2 border-cyan-500 pl-3">
                  <strong className="text-slate-900 dark:text-slate-100">{p.title}</strong>
                  <p className="text-slate-600 dark:text-slate-300">{p.shortDesc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* INTERNSHIP EXPERIENCE */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900 dark:text-cyan-400 border-b border-navy-900/20 dark:border-cyan-500/20 pb-1 mb-2 font-heading">
              Internship Experience
            </h2>
            <div className="space-y-2 text-xs">
              {internships.map((intern, idx) => (
                <div key={idx}>
                  <div className="flex justify-between font-semibold">
                    <span className="text-slate-900 dark:text-slate-100">{intern.company} — {intern.role}</span>
                    <span className="text-slate-500">{intern.period}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300">{intern.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ACHIEVEMENTS */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy-900 dark:text-cyan-400 border-b border-navy-900/20 dark:border-cyan-500/20 pb-1 mb-2 font-heading">
              Achievements & Competitions
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300">
              {achievements.map((a, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                  <span><strong>{a.title}:</strong> {a.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
