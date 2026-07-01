import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Database, Brain, Code2, Users2, User } from 'lucide-react';

const coreHighlights = [
  {
    icon: <Layout className="w-6 h-6 text-teal-500 dark:text-teal-400" />,
    title: 'Frontend Development',
    desc: 'Creating interactive, accessible, and fast UIs using React.js and modern styling libraries.',
  },
  {
    icon: <Server className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />,
    title: 'Backend Engineering',
    desc: 'Building robust, secure RESTful APIs and background services with Node.js & Express.js.',
  },
  {
    icon: <Database className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />,
    title: 'Database Architecture',
    desc: 'Designing optimized data schemas and queries in MongoDB, MySQL, and PostgreSQL.',
  },
  {
    icon: <Brain className="w-6 h-6 text-purple-500 dark:text-purple-400" />,
    title: 'Generative AI',
    desc: 'Exploring AI integration, large language models (LLMs), and prompt engineering.',
  },
  {
    icon: <Code2 className="w-6 h-6 text-amber-500 dark:text-amber-400" />,
    title: 'Clean Architecture',
    desc: 'Adhering to OOP, SOLID principles, and building clean, modular, and maintainable codebases.',
  },
  {
    icon: <Users2 className="w-6 h-6 text-rose-500 dark:text-rose-400" />,
    title: 'Team Collaboration',
    desc: 'Contributing effectively to agile environments, git workflows, and cross-functional reviews.',
  },
];

export default function About() {
  const [imageError, setImageError] = React.useState(false);

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="p-3 bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 rounded-2xl mb-4 shadow-sm">
            <User size={24} />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-100"
          >
            About <span className="bg-gradient-to-r from-teal-500 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 bg-clip-text text-transparent">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-500 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Illustration/Avatar Area */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-64 h-64 sm:w-80 sm:h-80">
              {/* Animated rings */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-teal-500 to-indigo-650 opacity-20 blur-lg group-hover:opacity-40 transition duration-500 group-hover:scale-105" />
              
              {/* Outer frame */}
              <div className="relative w-full h-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden p-3 shadow-2xl flex items-center justify-center">
                {/* Fallback pattern inside avatar frame if image is loading */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-indigo-500/5 opacity-50 z-0" />
                {!imageError ? (
                  <img
                    src="/developer_avatar.jpg"
                    alt="Sai Varshini B"
                    className="w-full h-full object-cover rounded-2xl relative z-10 hover:scale-105 transition-transform duration-500"
                    onError={() => {
                      console.warn("Avatar image failed to load. Showing placeholder fallback.");
                      setImageError(true);
                    }}
                  />
                ) : (
                  /* Fallback Graphic */
                  <div className="absolute inset-3 rounded-2xl bg-white dark:bg-slate-950 flex flex-col items-center justify-center border border-slate-200 dark:border-slate-850 p-6 text-center z-10">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-500 to-indigo-500 flex items-center justify-center text-white mb-4 shadow-lg shadow-indigo-500/10">
                      <span className="font-display font-bold text-3xl">SV</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-850 dark:text-slate-205">Sai Varshini B</h3>
                    <p className="text-xs text-teal-655 dark:text-teal-400 font-semibold mt-1">Full-Stack Developer</p>
                  </div>
                )}
              </div>

              {/* Floating micro badges */}
              <div className="absolute -top-3 -right-3 p-3 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg animate-float">
                <span className="text-xl">💻</span>
              </div>
              <div className="absolute -bottom-3 -left-3 p-3 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg animate-float" style={{ animationDelay: '-3s' }}>
                <span className="text-xl">🚀</span>
              </div>
            </div>
          </motion.div>

          {/* About Text & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-6 leading-tight">
              Designing scalability, coding functionality, and implementing AI.
            </h3>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base sm:text-lg mb-8">
              Full-Stack Developer with hands-on experience in building scalable web applications and exploring Generative AI technologies. Demonstrated expertise in React.js, Node.js, Express.js, and MongoDB. Passionate about solving complex problems, contributing to collaborative team environments, and staying updated with emerging technologies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {coreHighlights.map((hl, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 p-4 rounded-2xl bg-slate-100/50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/40 hover:border-teal-500/20 dark:hover:border-teal-555/20 hover:bg-slate-100/80 dark:hover:bg-slate-900/60 transition-all duration-300"
                >
                  <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 shadow-sm">
                    {hl.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-slate-800 dark:text-slate-200 text-sm mb-1">
                      {hl.title}
                    </h4>
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-normal">
                      {hl.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
