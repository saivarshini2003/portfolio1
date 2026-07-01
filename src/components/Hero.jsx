import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, FileText, ChevronDown } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { socialLinks } from '../config';

const taglines = ["Full-Stack Developer", "MERN Stack Enthusiast", "Generative AI Explorer"];

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const fullText = taglines[taglineIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause before deleting
          setTypingSpeed(2000);
          setIsDeleting(true);
        } else {
          setTypingSpeed(100 + Math.random() * 80);
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % taglines.length);
          setTypingSpeed(500);
        } else {
          setTypingSpeed(50 + Math.random() * 40);
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, taglineIndex, typingSpeed]);

  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const targetPos = elementRect - bodyRect - offset;
      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Premium Background Blobs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-teal-500/10 blur-[80px] sm:blur-[120px] animate-blob-spin" />
        <div className="absolute bottom-[20%] right-[10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-indigo-500/10 blur-[80px] sm:blur-[120px] animate-blob-spin" style={{ animationDelay: '-8s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        {/* Intro Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-550/20 dark:border-teal-500/30 bg-teal-500/5 text-teal-650 dark:text-teal-400 font-semibold text-xs tracking-wider uppercase mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-teal-550 dark:bg-teal-400 animate-ping" />
          Available for Opportunities
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-display font-bold text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-none mb-6"
        >
          <span className="text-slate-800 dark:text-slate-200">Hi, I'm </span>
          <span className="bg-gradient-to-r from-teal-500 via-emerald-500 to-indigo-650 dark:from-teal-400 dark:via-emerald-400 dark:to-indigo-500 bg-clip-text text-transparent">
            Sai Varshini B
          </span>
        </motion.h1>

        {/* Rotating Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-12 sm:h-16 flex items-center justify-center font-display text-2xl sm:text-4xl font-semibold text-slate-700 dark:text-slate-300 mb-6"
        >
          <span className="relative">
            {currentText}
            <span className="inline-block w-1 h-8 sm:h-10 ml-1.5 bg-teal-500 dark:bg-teal-400 animate-pulse align-middle" />
          </span>
        </motion.div>

        {/* Short Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="max-w-2xl text-base sm:text-lg text-slate-655 dark:text-slate-400 leading-relaxed mb-10"
        >
          Building scalable web applications and exploring the future of Generative AI.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <button
            onClick={() => scrollToSection('#projects')}
            className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold shadow-lg shadow-teal-500/10 hover:shadow-teal-550/25 dark:hover:shadow-teal-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            View Projects
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => scrollToSection('#contact')}
            className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-slate-100 dark:bg-slate-900/60 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-305 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="flex items-center gap-4 sm:gap-6"
        >
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 shadow-md hover:scale-110 transition-all"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={20} />
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 shadow-md hover:scale-110 transition-all"
            aria-label="GitHub Profile"
          >
            <Github size={20} />
          </a>
          <a
            href={`mailto:${socialLinks.email}`}
            className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 shadow-md hover:scale-110 transition-all"
            aria-label="Send Email"
          >
            <Mail size={20} />
          </a>
          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); scrollToSection('#projects'); }}
            className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 shadow-md hover:scale-110 transition-all"
            aria-label="Portfolio Projects"
          >
            <FileText size={20} />
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 dark:text-slate-500 flex flex-col items-center gap-1 cursor-pointer"
          onClick={() => scrollToSection('#about')}
        >
          <span className="text-xs font-semibold tracking-widest uppercase">Scroll</span>
          <ChevronDown size={18} />
        </motion.div>
      </div>
    </section>
  );
}
