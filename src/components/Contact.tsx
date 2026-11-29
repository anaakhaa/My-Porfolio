import React, { useState } from 'react';
import { Mail, Linkedin, Github, Download, Send, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';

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
      className="py-20 relative bg-[#070d1d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] text-xs font-bold mb-3 shadow">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f4f1ea] tracking-tight">
            Let's Connect & <span className="underline decoration-[#f4f1ea]/40">Collaborate</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Interested in AI engineering, machine learning research, or enterprise technology? Reach out via email or LinkedIn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Info & Links */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-[#0f1a36]/80 backdrop-blur-md border border-[#f4f1ea]/15 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-[#f4f1ea]">Contact Information</h3>
              
              <div className="space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#16254a] border border-[#f4f1ea]/15 hover:border-[#f4f1ea]/50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea] group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Email Address</div>
                    <div className="text-sm font-semibold text-[#f4f1ea] group-hover:text-white transition-colors">
                      {personalInfo.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#16254a] border border-[#f4f1ea]/15">
                  <div className="w-12 h-12 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Phone & WhatsApp</div>
                    <div className="text-sm font-semibold text-[#f4f1ea]">
                      {personalInfo.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#16254a] border border-[#f4f1ea]/15">
                  <div className="w-12 h-12 rounded-xl bg-[#f4f1ea]/10 border border-[#f4f1ea]/25 flex items-center justify-center text-[#f4f1ea]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Current Location</div>
                    <div className="text-sm font-semibold text-[#f4f1ea]">
                      {personalInfo.location} ({personalInfo.availability})
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="pt-4 border-t border-[#f4f1ea]/15 flex items-center gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#f4f1ea] text-[#070d1d] font-bold text-xs hover:bg-slate-200 transition-colors shadow"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#16254a] border border-[#f4f1ea]/25 text-[#f4f1ea] font-bold text-xs hover:bg-[#1c2e5c] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>

              <button
                onClick={onOpenResume}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#16254a] hover:bg-[#1c2e5c] text-[#f4f1ea] font-medium text-xs border border-[#f4f1ea]/25 transition-colors"
              >
                <Download className="w-4 h-4 text-[#f4f1ea]" />
                <span>Download Full CV (PDF)</span>
              </button>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0f1a36]/80 backdrop-blur-md border border-[#f4f1ea]/15 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <h3 className="text-xl font-bold text-[#f4f1ea] mb-2">Send a Message</h3>
              <p className="text-slate-300 text-xs sm:text-sm mb-6">
                Fill out the form below to send a direct message. I'll get back to you promptly.
              </p>

              {formSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4 bg-[#f4f1ea]/10 border border-[#f4f1ea]/30 rounded-2xl p-6 animate-fadeIn">
                  <div className="w-14 h-14 rounded-full bg-[#f4f1ea] text-[#070d1d] flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-[#f4f1ea]">Message Sent Successfully!</h4>
                  <p className="text-xs text-slate-300 max-w-sm">
                    Thank you for reaching out. Your message has been transmitted to {personalInfo.name}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Recruiter or Collaborator"
                      className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#f4f1ea] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@organization.com"
                      className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#f4f1ea] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Your Message</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Discussing opportunities, projects, or collaborations..."
                      className="w-full bg-[#16254a] border border-[#f4f1ea]/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#f4f1ea] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#f4f1ea] hover:bg-slate-200 text-[#070d1d] font-bold text-sm shadow-lg transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
