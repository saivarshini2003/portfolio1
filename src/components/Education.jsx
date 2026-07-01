import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

const educationData = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Manonmaniam Sundaranar University, Tirunelveli',
    period: '2024 – 2026',
    grade: 'Grade: O',
    details: 'Specializing in advanced database systems, full-stack technologies, software project management, and exploring Generative AI.'
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Sarah Tucker College, Tirunelveli',
    period: '2021 – 2024',
    grade: 'CGPA: 9.0',
    details: 'Completed foundational coursework in Data Structures, Object-Oriented Programming, Database Management, and Web Technologies.'
  },
  {
    degree: 'Higher Secondary Certificate (HSC) & SSLC',
    institution: 'Hilton Matric Hr. Sec. School, Tenkasi',
    period: '2018 – 2021',
    grade: 'HSC: 91.6% | SSLC: 84.0%',
    details: 'Focused on Computer Science, Mathematics, Physics, and Chemistry. Developed initial interests in programming during school labs.'
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="p-3 bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 rounded-2xl mb-4 shadow-sm">
            <GraduationCap size={24} />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-100"
          >
            My <span className="bg-gradient-to-r from-teal-550 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 bg-clip-text text-transparent">Education</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Cards Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 gap-8">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="relative group bg-white dark:bg-slate-900/40 border border-slate-205 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl overflow-hidden shadow-xl hover:shadow-indigo-500/5 transition-all duration-350 flex flex-col md:flex-row gap-6 items-start text-left"
            >
              {/* Timeline Cap Icon Box */}
              <div className="flex-shrink-0 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-550/10 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400">
                <GraduationCap size={28} />
              </div>

              {/* Card Details */}
              <div className="flex-grow">
                {/* Year & Grade Meta */}
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-550 dark:text-slate-400 bg-slate-100 dark:bg-slate-950 py-1 px-3 rounded-full border border-slate-200 dark:border-slate-850">
                    <Calendar size={12} />
                    {edu.period}
                  </span>
                  
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-650 dark:text-teal-400 bg-teal-500/10 py-1 px-3 rounded-full border border-teal-555/10 dark:border-teal-500/20">
                    <Award size={12} />
                    {edu.grade}
                  </span>
                </div>

                {/* Degree Name */}
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-850 dark:text-slate-100 mb-1.5">
                  {edu.degree}
                </h3>

                {/* Institution */}
                <p className="font-display text-sm font-semibold text-slate-600 dark:text-slate-300 mb-4 flex items-center gap-1.5">
                  <BookOpen size={14} className="text-slate-555" />
                  {edu.institution}
                </p>

                {/* Course Details Text */}
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {edu.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
