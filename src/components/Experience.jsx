import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Briefcase, X } from 'lucide-react';

const experiences = [
  {
    role: 'Node.js Developer Intern',
    company: 'Zeeyes AI (Smack Coders)',
    location: 'Tirunelveli, Tamil Nadu, India',
    period: '3-Month Internship',
    highlights: [
      'Developed and maintained backend services using Node.js and Express.js.',
      'Designed and implemented RESTful APIs for full-stack applications.',
      'Worked with PostgreSQL for database design, schema design, and query optimization.',
      'Collaborated with team members on feature development, code reviews, and git branching flows.'
    ],
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'REST APIs', 'Git', 'Backend Development']
  }
];

export default function Experience() {
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="p-3 bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 rounded-2xl mb-4 shadow-sm">
            <Briefcase size={24} />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-100"
          >
            Work <span className="bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 bg-clip-text text-transparent">Experience</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Landscape Experience Container */}
        <div className="max-w-5xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onClick={() => setShowCertificate(true)}
              className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl overflow-hidden cursor-pointer hover:border-teal-500/30 dark:hover:border-teal-400/30 hover:shadow-2xl transition-all duration-300 group/card text-left"
            >
              {/* Outer grid splits role details and highlights */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Left landscape panel (Role metadata) */}
                <div className="md:col-span-5 bg-slate-50/50 dark:bg-slate-950/40 p-8 sm:p-10 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between text-left">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400 bg-teal-500/10 py-1.5 px-3.5 rounded-full">
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                      <span className="text-[10px] font-bold text-indigo-650 dark:text-indigo-400 uppercase tracking-widest bg-indigo-500/10 py-1 px-2.5 rounded-full group-hover/card:scale-105 transition-transform duration-300">
                        Click to View Certificate 📄
                      </span>
                    </div>
                    
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-850 dark:text-slate-100 leading-tight group-hover/card:text-teal-600 dark:group-hover/card:text-teal-400 transition-colors">
                      {exp.role}
                    </h3>
                    
                    <div className="space-y-2">
                      <p className="font-display font-semibold text-base text-slate-655 dark:text-slate-300">
                        {exp.company}
                      </p>
                      <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin size={14} className="text-teal-500 dark:text-teal-400" />
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  {/* Decorative Briefcase element */}
                  <div className="hidden md:flex items-center gap-2.5 text-slate-400 dark:text-slate-555 mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                    <Briefcase size={18} className="text-teal-650 dark:text-teal-400" />
                    <span className="text-xs font-medium uppercase tracking-wider">Professional Development</span>
                  </div>
                </div>

                {/* Right landscape panel (Tasks and badging) */}
                <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between text-left">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-550 uppercase tracking-widest mb-4">Key Responsibilities</h4>
                    <ul className="space-y-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 list-none pl-0 leading-relaxed">
                      {exp.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex gap-3 items-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-550 dark:bg-teal-400 mt-2 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack badges */}
                  <div className="mt-8 pt-6 border-t border-slate-205 dark:border-slate-800/60">
                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-550 uppercase tracking-widest mb-3">Technologies Applied</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-850 shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal Lightbox */}
      <AnimatePresence>
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCertificate(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowCertificate(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-850 dark:hover:text-slate-100 transition-colors z-20 cursor-pointer shadow-md"
              >
                <X size={18} />
              </button>

              {/* Image Container */}
              <div className="rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800/80 max-h-[75vh] flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-2">
                <img
                  src="/internship_certificate.jpg"
                  alt="Node.js Developer Intern Certificate"
                  className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
                />
              </div>

              {/* Caption */}
              <div className="text-center mt-4">
                <p className="font-display font-bold text-slate-850 dark:text-slate-100 text-lg">
                  Internship Certificate
                </p>
                <p className="text-xs text-slate-555 dark:text-slate-400 mt-0.5">
                  Zeeyes AI Labs (Smack Coders) — 90 Days Training
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
