import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { socialLinks } from '../config';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        {/* Logo/Name */}
        <div className="flex flex-col gap-1.5">
          <span className="font-display font-bold text-lg text-slate-850 dark:text-slate-200">
            Sai Varshini B
          </span>
          <p className="text-xs text-slate-500">
            Full-Stack Developer & Generative AI Explorer
          </p>
        </div>

        {/* Built By details */}
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
          Built with ❤️ by Sai Varshini B &copy; {new Date().getFullYear()} All rights reserved.
        </p>

        {/* Social Icons & Scroll Top */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-slate-550 dark:text-slate-400 hover:text-teal-605 dark:hover:text-teal-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-slate-550 dark:text-slate-400 hover:text-teal-655 dark:hover:text-teal-400 transition-colors"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={`mailto:${socialLinks.email}`}
              className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-slate-550 dark:text-slate-400 hover:text-teal-655 dark:hover:text-teal-400 transition-colors"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>

          {/* Vertical Separator */}
          <div className="h-4 w-px bg-slate-200 dark:bg-slate-850" />

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-205 dark:border-slate-850 text-slate-550 dark:text-slate-400 hover:text-teal-655 dark:hover:text-teal-400 transition-colors cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
