import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { socialLinks } from '../config';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Fallback to simulation if key is not configured or placeholder is left unchanged
    if (!socialLinks.web3formsKey || socialLinks.web3formsKey === "YOUR_WEB3FORMS_ACCESS_KEY_HERE") {
      console.warn("Web3Forms access key is not set. Simulating form submission.");
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus(null), 5000);
      }, 1500);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: socialLinks.web3formsKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Message from ${formData.name}`,
          from_name: "Sai Varshini B Portfolio"
        })
      });

      const data = await response.json();
      if (data.success) {
        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        setIsSubmitting(false);
        setSubmitStatus('error');
        console.error("Web3Forms error:", data.message);
        setTimeout(() => setSubmitStatus(null), 5000);
      }
    } catch (error) {
      setIsSubmitting(false);
      setSubmitStatus('error');
      console.error("Web3Forms catch error:", error);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="p-3 bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 rounded-2xl mb-4 shadow-sm">
            <Mail size={24} />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-slate-100"
          >
            Get In <span className="bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 bg-clip-text text-transparent">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-555 to-indigo-500 dark:from-teal-400 dark:to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-start text-left space-y-8"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-850 dark:text-slate-100 mb-4">
                Let's discuss details!
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                I am interested in full-time roles, collaborative projects, or general tech conversations. Feel free to contact me using the form or reach out through my direct socials!
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-teal-600 dark:text-teal-400 shadow-sm">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold tracking-wider uppercase">Call Me</p>
                  <a href={`tel:${socialLinks.phoneRaw}`} className="text-sm sm:text-base font-semibold text-slate-850 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                    {socialLinks.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-teal-600 dark:text-teal-400 shadow-sm">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold tracking-wider uppercase">Email Me</p>
                  <a href={`mailto:${socialLinks.email}`} className="text-sm sm:text-base font-semibold text-slate-850 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors break-all">
                    {socialLinks.email}
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-teal-600 dark:text-teal-400 shadow-sm">
                  <Linkedin size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold tracking-wider uppercase">LinkedIn</p>
                  <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base font-semibold text-slate-850 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                    {socialLinks.linkedin.replace("https://www.", "")}
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-teal-600 dark:text-teal-400 shadow-sm">
                  <Github size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold tracking-wider uppercase">GitHub</p>
                  <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base font-semibold text-slate-850 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                    {socialLinks.github.replace("https://", "")}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white dark:bg-slate-900/40 border border-slate-205 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl shadow-xl text-left"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-955 border ${
                    errors.name ? 'border-rose-500' : 'border-slate-200 dark:border-slate-850'
                  } text-slate-800 dark:text-slate-100 text-sm focus:border-teal-500 dark:focus:border-teal-400 transition-colors`}
                />
                {errors.name && (
                  <span className="flex items-center gap-1 text-xs text-rose-500 mt-1">
                    <AlertCircle size={12} />
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email Input */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-955 border ${
                    errors.email ? 'border-rose-500' : 'border-slate-200 dark:border-slate-850'
                  } text-slate-800 dark:text-slate-100 text-sm focus:border-teal-500 dark:focus:border-teal-400 transition-colors`}
                />
                {errors.email && (
                  <span className="flex items-center gap-1 text-xs text-rose-500 mt-1">
                    <AlertCircle size={12} />
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Message Input */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="How can I help you?"
                  className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-955 border ${
                    errors.message ? 'border-rose-500' : 'border-slate-200 dark:border-slate-850'
                  } text-slate-800 dark:text-slate-100 text-sm focus:border-teal-500 dark:focus:border-teal-400 transition-colors resize-none`}
                />
                {errors.message && (
                  <span className="flex items-center gap-1 text-xs text-rose-500 mt-1">
                    <AlertCircle size={12} />
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Action and Status area */}
              <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white text-sm font-semibold shadow-lg shadow-teal-500/10 hover:shadow-teal-555/25 dark:hover:shadow-teal-500/25 transition-all hover:scale-105 active:scale-95 disabled:scale-100 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={14} />
                    </>
                  )}
                </button>

                {/* Submission status feedback message */}
                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm"
                    >
                      <CheckCircle size={16} />
                      Message sent successfully!
                    </motion.div>
                  )}
                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center gap-2 text-rose-500 font-semibold text-sm"
                    >
                      <AlertCircle size={16} />
                      Oops! Failed to send message.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
