import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, LayoutGrid, Server, Database, Wrench, Settings, Cpu } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <Terminal className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    skills: ['Python']
  },
  {
    title: 'Frontend Development',
    icon: <LayoutGrid className="w-5 h-5 text-indigo-650 dark:text-indigo-400" />,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js']
  },
  {
    title: 'Backend Development',
    icon: <Server className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
    skills: ['Node.js', 'Express.js', 'PHP', '.NET (ASP.NET)', 'C#', 'Web API']
  },
  {
    title: 'Databases',
    icon: <Database className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
    skills: ['MongoDB', 'MySQL', 'PostgreSQL']
  },
  {
    title: 'Tools & Version Control',
    icon: <Wrench className="w-5 h-5 text-purple-650 dark:text-purple-400" />,
    skills: ['GitHub', 'Postman', 'Docker']
  },
  {
    title: 'Core Concepts',
    icon: <Settings className="w-5 h-5 text-rose-605 dark:text-rose-400" />,
    skills: ['OOP', 'Software Engineering', 'RESTful APIs', 'Generative AI']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="p-3 bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 rounded-2xl mb-4 shadow-sm">
            <Cpu size={24} />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-100"
          >
            Technical <span className="bg-gradient-to-r from-teal-500 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 bg-clip-text text-transparent">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="group bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/60 p-6 rounded-3xl hover:border-teal-550/20 dark:hover:border-teal-500/20 shadow-xl transition-all duration-300 flex flex-col justify-start text-left"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-205 dark:border-slate-800/60">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 shadow-md">
                  {category.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-200 group-hover:text-teal-650 dark:group-hover:text-teal-400 transition-colors">
                  {category.title}
                </h3>
              </div>

              {/* Skill Chips */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-xs sm:text-sm font-medium px-4 py-2 rounded-xl bg-white dark:bg-slate-950/70 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800/80 hover:border-teal-500/30 hover:text-teal-600 dark:hover:text-teal-400 hover:shadow-md hover:shadow-teal-500/5 transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
