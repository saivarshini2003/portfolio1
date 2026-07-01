import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Flame, BookOpen, X } from 'lucide-react';

const certifications = [
  {
    title: 'Claude AI Fundamentals Certification',
    issuer: 'Anthropic / Learning Platform',
    category: 'AI & ML',
    description: 'Deep-dive study covering large language models (LLMs), structural prompt engineering, and agentic paradigms.',
    icon: <Flame className="w-6 h-6 text-amber-500 dark:text-amber-400" />,
    image: '/cert_claude.jpg'
  },
  {
    title: 'MERN Stack Course Completion Certificate',
    issuer: '6-Month Comprehensive Course',
    category: 'Full-Stack',
    description: 'Acquired advanced expertise in MongoDB, Express.js, React.js, and Node.js backend/frontend integration.',
    icon: <ShieldCheck className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
    image: '/cert_fullstack.png'
  },
  {
    title: 'MongoDB Basics Certificate',
    issuer: 'MongoDB University',
    category: 'Database',
    description: 'Mastered NoSQL data modeling, CRUD queries, index operations, and aggregation pipeline frameworks.',
    icon: <Award className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    image: '/cert_mongodb.jpg'
  },
  {
    title: 'Internship in Web Development',
    issuer: 'Professional Training Program',
    category: 'Frontend',
    description: 'Hands-on practical development covering semantic HTML5 structures, CSS3 responsive grid layouts, and JavaScript (ES6+).',
    icon: <CheckCircle2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
    image: '/cert_website_dev.jpg'
  },
  {
    title: 'Certificate in Code Debugging',
    issuer: 'Intercollege Competitions',
    category: 'Competition',
    description: 'Awarded top ranks in tracing runtime issues, syntax errors, and refactoring performance bugs under strict timelines.',
    icon: <BookOpen className="w-6 h-6 text-rose-600 dark:text-rose-400" />,
    image: '/cert_debugging.jpg'
  }
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="p-3 bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 rounded-2xl mb-4 shadow-sm">
            <Award size={24} />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-100"
          >
            Certifications & <span className="bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 bg-clip-text text-transparent">Training</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedCert(cert)}
              className="group relative bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl overflow-hidden shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col h-full text-left cursor-pointer hover:border-teal-500/30 dark:hover:border-teal-400/30"
            >
              {/* Category Indicator Tag */}
              <div className="absolute top-6 right-6 text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 border border-indigo-550/10 dark:border-indigo-500/20">
                {cert.category}
              </div>

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 flex items-center justify-center mb-6 shadow-inner">
                {cert.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-850 dark:text-slate-100 mb-2 leading-tight group-hover:text-teal-655 dark:group-hover:text-teal-400 transition-colors">
                {cert.title}
              </h3>

              {/* Issuer */}
              <p className="font-display font-semibold text-xs text-slate-500 dark:text-slate-450 uppercase tracking-widest mb-4">
                {cert.issuer}
              </p>

              {/* Description */}
              <p className="text-slate-655 dark:text-slate-400 text-sm leading-relaxed mb-4 mt-auto">
                {cert.description}
              </p>

              {/* Click to view badge */}
              <span className="text-[10px] font-bold text-teal-655 dark:text-teal-400 uppercase tracking-wider mt-2 block border-t border-slate-100 dark:border-slate-800/80 pt-3">
                Click to View Image 📄
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal overlay */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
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
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-850 dark:hover:text-slate-100 transition-colors z-20 cursor-pointer shadow-md"
              >
                <X size={18} />
              </button>

              {/* Image Container */}
              <div className="rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800/80 max-h-[75vh] flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-2">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
                />
              </div>

              {/* Caption */}
              <div className="text-center mt-4">
                <p className="font-display font-bold text-slate-850 dark:text-slate-100 text-lg">
                  {selectedCert.title}
                </p>
                <p className="text-xs text-slate-555 dark:text-slate-400 mt-0.5">
                  {selectedCert.issuer}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
