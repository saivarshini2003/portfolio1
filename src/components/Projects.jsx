import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronDown, ChevronUp, FolderGit2 } from 'lucide-react';
import { Github } from './BrandIcons';

const projects = [
  {
    title: 'Construction E-Monitoring System',
    tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
    desc: 'A real-time web application designed to monitor and manage construction project operations from a single dashboard.',
    features: [
      'Centralized admin dashboard for tracking overall project status, worker details, and task completions.',
      'Robust admin portal to assign roles/tasks, adjust project scope, and set custom deadline alerts.',
      'Improved stakeholder communications through clean structure, automatic update streams, and data reporting.'
    ],
    github: 'https://github.com/saivarshini2003/MyProject',
    demo: '#'
  },
  {
    title: 'Digital Blogging & Article System',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    desc: 'A full-featured responsive blogging platform with authentication, category management, and CRUD article flows.',
    features: [
      'JWT-based user authentication and dashboard permissions for creators.',
      'Interactive category tagging, article searching, and paginated dynamic grids.',
      'Robust admin panel facilitating instant blog creation, modification, deletion, and comment moderation.'
    ],
    github: 'https://github.com/saivarshini2003/Blogging-Management-System',
    demo: '#'
  }
];

export default function Projects() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="p-3 bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 rounded-2xl mb-4 shadow-sm">
            <FolderGit2 size={24} />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-100"
          >
            Featured <span className="bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 bg-clip-text text-transparent">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Landscape Projects Container */}
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl overflow-hidden text-left"
            >
              {/* Decorative top gradient band */}
              <div className="h-2 bg-gradient-to-r from-teal-500 via-indigo-500 to-purple-650" />

              <div className="grid grid-cols-1 md:grid-cols-12">
                
                {/* Left panel: Title, description, tech stack, and links */}
                <div className="md:col-span-5 bg-slate-50/50 dark:bg-slate-950/40 p-8 sm:p-10 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-teal-500/10 text-teal-655 dark:text-teal-400 border border-teal-555/10 dark:border-teal-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-850 dark:text-slate-100 leading-tight">
                      {project.title}
                    </h3>

                    <p className="text-slate-655 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                      {project.desc}
                    </p>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-4 pt-6 mt-8 border-t border-slate-200 dark:border-slate-800">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-650 dark:hover:text-teal-400 transition-colors"
                    >
                      <Github size={16} />
                      Source Code
                    </a>
                    <a
                      href={project.demo}
                      className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-655 dark:hover:text-teal-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>

                {/* Right panel: Core functionalities list */}
                <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-slate-405 dark:text-slate-550 uppercase tracking-widest">Core Functionality</h4>
                    <ul className="space-y-3.5 text-sm sm:text-base text-slate-600 dark:text-slate-450 list-none pl-0 leading-relaxed">
                      {project.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex gap-3 items-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-550 dark:bg-teal-400 mt-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
