import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Github, Download, Send, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  fadeSlideLeftVariants,
  fadeSlideRightVariants,
  VIEWPORT_CONFIG,
  EXECUTIVE_EASE,
} from './motionPrimitives';

interface ContactProps {
  onOpenResume: () => void;
  personalInfo: PersonalInfo;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume, personalInfo }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="py-20 relative bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            variants={fadeUpItemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] text-xs font-bold mb-3 shadow-sm"
          >
            <Mail className="w-3.5 h-3.5 text-[#245c3d]" />
            <span>Get In Touch</span>
          </motion.div>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight"
          >
            Let's Connect & <span className="text-[#245c3d] underline decoration-[#a8d5ba]">Collaborate</span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#3a5a46] text-sm sm:text-base"
          >
            Interested in AI engineering, machine learning research, or enterprise technology? Reach out via email or LinkedIn.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Info & Links */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeSlideLeftVariants}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-[#f5faf6] border border-[#cfe3d5] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-[#132a1c]">Contact Information</h3>

              <div className="space-y-4">
                <motion.a
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.18, ease: EXECUTIVE_EASE }}
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#cfe3d5] hover:border-[#7ab893] transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d] group-hover:scale-110 transition-transform flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#587a64]">Email Address</div>
                    <div className="text-sm font-semibold text-[#132a1c] group-hover:text-[#245c3d] transition-colors truncate">
                      {personalInfo.email}
                    </div>
                  </div>
                </motion.a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#cfe3d5]">
                  <div className="w-12 h-12 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d] flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#587a64]">Phone & WhatsApp</div>
                    <div className="text-sm font-semibold text-[#132a1c]">
                      {personalInfo.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#cfe3d5]">
                  <div className="w-12 h-12 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center justify-center text-[#245c3d] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#587a64]">Current Location</div>
                    <div className="text-sm font-semibold text-[#132a1c]">
                      {personalInfo.location} ({personalInfo.availability})
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="pt-4 border-t border-[#cfe3d5] flex items-center gap-3">
                <motion.a
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#245c3d] text-white font-bold text-xs hover:bg-[#1c4a31] transition-colors shadow-sm"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </motion.a>
                <motion.a
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#f5faf6] border border-[#cfe3d5] text-[#132a1c] font-bold text-xs hover:bg-[#eef7f0] hover:border-[#7ab893] transition-colors"
                >
                  <Github className="w-4 h-4 text-[#245c3d]" />
                  <span>GitHub</span>
                </motion.a>
              </div>

              <motion.button
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenResume}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#d9efe0] hover:bg-[#c8e8d3] text-[#132a1c] font-semibold text-xs border border-[#a8d5ba] transition-colors"
              >
                <Download className="w-4 h-4 text-[#245c3d]" />
                <span>Download Full CV (PDF)</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeSlideRightVariants}
            className="lg:col-span-7"
          >
            <div className="bg-[#f5faf6] border border-[#cfe3d5] rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
              <h3 className="text-xl font-bold text-[#132a1c] mb-2">Send a Message</h3>
              <p className="text-[#3a5a46] text-xs sm:text-sm mb-6">
                Fill out the form below to send a direct message. I'll get back to you promptly.
              </p>

              <AnimatePresence mode="wait">
                {formSubmitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25, ease: EXECUTIVE_EASE }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4 bg-[#d9efe0]/70 border border-[#a8d5ba] rounded-2xl p-6"
                  >
                    <motion.div
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                      className="w-14 h-14 rounded-full bg-[#245c3d] text-white flex items-center justify-center font-bold"
                    >
                      <CheckCircle2 className="w-8 h-8" />
                    </motion.div>
                    <h4 className="text-lg font-bold text-[#132a1c]">Message Sent Successfully!</h4>
                    <p className="text-xs text-[#3a5a46] max-w-sm">
                      Thank you for reaching out. Your message has been transmitted to {personalInfo.name}.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-medium text-[#3a5a46] mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Recruiter or Collaborator"
                        className="w-full bg-white border border-[#cfe3d5] rounded-xl px-4 py-3 text-[#132a1c] placeholder-[#587a64]/60 text-sm focus:outline-none focus:border-[#245c3d] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#3a5a46] mb-1.5">Your Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@organization.com"
                        className="w-full bg-white border border-[#cfe3d5] rounded-xl px-4 py-3 text-[#132a1c] placeholder-[#587a64]/60 text-sm focus:outline-none focus:border-[#245c3d] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#3a5a46] mb-1.5">Your Message</label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Discussing opportunities, projects, or collaborations..."
                        className="w-full bg-white border border-[#cfe3d5] rounded-xl px-4 py-3 text-[#132a1c] placeholder-[#587a64]/60 text-sm focus:outline-none focus:border-[#245c3d] transition-colors resize-none"
                      />
                    </div>

                    <motion.button
                      whileHover={{ y: -1.5 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white font-bold text-sm shadow-sm transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
