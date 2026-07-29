import React, { useState } from 'react';
import { personalDetails } from '../data/portfolioData';
import { playClickSound, playSuccessTone } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Mail, Phone, Github, Linkedin, Send, Radio, CheckCircle, Sparkles, Satellite, MapPin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    playClickSound();
    setSending(true);

    // Simulate satellite telemetry packet transmission
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
      playSuccessTone();

      // Confetti celebration
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 }
      });

      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-8 relative bg-slate-50/50 dark:bg-slate-950/50">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900/10 dark:bg-cyan-500/10 text-navy-900 dark:text-cyan-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-500" />
            <span>Telemetry Link</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 dark:text-white">
            Get In Touch
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Open to internship opportunities, embedded hardware projects, and engineering collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Details Cards & Satellite Signal Waves */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Satellite Transmission Visual Card */}
            <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl relative overflow-hidden text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-navy-900/10 dark:bg-cyan-500/10 text-cyan-500 flex items-center justify-center border border-cyan-500/30">
                <Satellite className="w-7 h-7 animate-bounce" />
              </div>
              <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base">
                RF & Digital Signal Connection
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Direct channel open for recruiters & engineering teams.
              </p>

              {/* Signal Waves Animation */}
              <div className="flex justify-center items-center gap-1.5 py-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                <span className="w-2 h-4 rounded-full bg-cyan-500 animate-pulse"></span>
                <span className="w-2 h-6 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="w-2 h-4 rounded-full bg-cyan-500 animate-pulse"></span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              </div>
            </div>

            {/* Direct Contact Links */}
            <div className="glass-card p-6 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl space-y-4">
              
              {/* Phone */}
              <a
                href={`tel:${personalDetails.phone}`}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-500">PHONE NUMBER</div>
                  <div className="text-sm font-semibold font-mono text-slate-900 dark:text-slate-100">
                    {personalDetails.phone}
                  </div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${personalDetails.email}`}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center border border-cyan-500/20 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-500">EMAIL ADDRESS</div>
                  <div className="text-sm font-semibold font-mono text-slate-900 dark:text-slate-100">
                    {personalDetails.email}
                  </div>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={personalDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center border border-purple-500/20 group-hover:scale-110 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-500">GITHUB REPOSITORIES</div>
                  <div className="text-sm font-semibold font-mono text-slate-900 dark:text-slate-100">
                    github.com/Shankar858
                  </div>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={personalDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-500">LINKEDIN PROFILE</div>
                  <div className="text-sm font-semibold font-mono text-slate-900 dark:text-slate-100">
                    linkedin.com/in/m-shankar-mohan
                  </div>
                </div>
              </a>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xl">
              
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-2">
                Send Message Data Packet
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Fill out the fields below to initiate communication.
              </p>

              {submitted ? (
                <div className="p-8 text-center bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-3 animate-in fade-in duration-300">
                  <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h4 className="font-heading font-bold text-lg text-emerald-600 dark:text-emerald-400">
                    Data Packet Delivered!
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out, Shankar will respond to your email promptly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-xs font-mono font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Alex Recruiter"
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Embedded Systems Opportunity / Project Inquiry"
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hello Shankar, I came across your embedded portfolio..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-3.5 px-6 rounded-xl font-semibold text-sm bg-navy-900 hover:bg-navy-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 shadow-xl transition-all flex items-center justify-center gap-2 group"
                  >
                    {sending ? (
                      <>
                        <Radio className="w-4 h-4 animate-spin text-cyan-300" />
                        <span>Transmitting Packet...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        <span>Transmit Message Payload</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
