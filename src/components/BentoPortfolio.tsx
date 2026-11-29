import React, { useState } from 'react';
import { 
  Github, Linkedin, Mail, ExternalLink, Download, Sparkles, 
  Award, BookOpen, Cpu, Brain, CheckCircle2, FileText, 
  Settings, ArrowUpRight, Code, Database, Trophy, Globe, MapPin, Send, MessageSquare 
} from 'lucide-react';
import { PERSONAL_INFO, EDUCATION, EXPERIENCE, SKILLS_CATEGORIES, CERTIFICATIONS, PROJECTS, ACHIEVEMENTS, LANGUAGES, PersonalInfo } from '../data/portfolioData';
import { ResumeModal } from './ResumeModal';
import { EditProfileModal } from './EditProfileModal';
import { ProjectModal } from './ProjectModal';
import { MarqueeBanner } from './MarqueeBanner';

interface BentoPortfolioProps {
  personalInfo: PersonalInfo;
  onUpdatePersonalInfo: (info: PersonalInfo) => void;
}

export const BentoPortfolio: React.FC<BentoPortfolioProps> = ({ personalInfo, onUpdatePersonalInfo }) => {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#f4f4f6] selection:bg-[#ccff00] selection:text-[#070709] pb-24">
      
      {/* Top Floating Editorial Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#070709]/80 border-b border-white/10 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-[#ccff00] text-[#070709] flex items-center justify-center font-extrabold text-lg shadow-lg shadow-[#ccff00]/20 group-hover:scale-105 transition-transform">
              AR
            </div>
            <div>
              <span className="font-bold tracking-tight text-white block leading-tight">{personalInfo.name}</span>
              <span className="text-[11px] text-[#ccff00] font-mono">AI Postgraduate & ML Specialist</span>
            </div>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setEditProfileOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#121216] border border-white/10 text-slate-300 hover:text-white hover:border-[#ccff00]/50 text-xs font-medium transition-all"
              title="Edit Profile Details"
            >
              <Settings className="w-3.5 h-3.5 text-[#ccff00]" />
              <span className="hidden sm:inline">Edit Details</span>
            </button>
            <button
              onClick={() => setResumeModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#ccff00] text-[#070709] font-bold text-xs hover:bg-[#b3e000] shadow-lg shadow-[#ccff00]/20 transition-all transform hover:-translate-y-0.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Marquee Ticker */}
      <MarqueeBanner />

      {/* Main Bento Grid Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
        
        {/* ROW 1: Hero Spotlight & Quick Bio Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Bento Cell A: Main Hero Intro */}
          <div className="lg:col-span-8 bg-[#121216] border border-white/10 rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between shadow-2xl group">
            {/* Absolute Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#ccff00]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ccff00] text-[#070709] text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{personalInfo.title}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#070709] animate-ping" />
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Engineering <span className="text-[#ccff00]">Intelligent Systems</span> & AI Applications.
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                "{personalInfo.summary}"
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <MapPin className="w-4 h-4 text-[#ccff00]" />
                  {personalInfo.location}
                </span>
                <span>•</span>
                <span className="text-[#ccff00]">Available Worldwide</span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#1f1f26] border border-white/10 text-slate-200 hover:text-[#ccff00] hover:border-[#ccff00]/40 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#1f1f26] border border-white/10 text-slate-200 hover:text-[#ccff00] hover:border-[#ccff00]/40 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#ccff00] text-[#070709] font-bold text-xs hover:bg-[#b3e000] shadow-lg transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Get in Touch</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bento Cell B: Academic Honors & Ranks */}
          <div className="lg:col-span-4 bg-[#121216] border border-white/10 rounded-3xl p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center gap-2 text-[#ccff00] font-mono text-xs font-bold uppercase tracking-wider mb-6">
                <Award className="w-4 h-4" />
                <span>Academic Excellence</span>
              </div>

              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-[#1f1f26] border border-white/10">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-[#ccff00] font-bold">MSc AI</span>
                    <span className="px-2 py-0.5 rounded bg-[#ccff00]/20 text-[#ccff00] text-[10px] font-bold">3rd Rank</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">Saintgits College of Applied Sciences</h4>
                  <p className="text-[11px] text-slate-400 mt-1">2023 – 2025</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#1f1f26] border border-white/10">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-[#ccff00] font-bold">BSc Electronics</span>
                    <span className="px-2 py-0.5 rounded bg-[#ccff00]/20 text-[#ccff00] text-[10px] font-bold">7th Rank</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">College of Applied Sciences (CAS)</h4>
                  <p className="text-[11px] text-slate-400 mt-1">2020 – 2023</p>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-6 border-t border-white/10 text-xs text-slate-400 font-mono">
              ✦ Dual University Rank Holder
            </div>
          </div>

        </div>

        {/* ROW 2: Technical Skills Bento Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Programming */}
          <div className="bg-[#121216] border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#ccff00] font-mono text-xs font-bold uppercase tracking-wider mb-4">
                <Code className="w-4 h-4" />
                <span>Programming</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS_CATEGORIES.programming.map((item, idx) => (
                  <span key={idx} className="px-3 py-1.5 rounded-xl bg-[#1f1f26] border border-white/10 text-slate-200 text-xs font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-400 font-mono">
              Core Languages
            </div>
          </div>

          {/* AI & Machine Learning */}
          <div className="bg-[#121216] border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#ccff00] font-mono text-xs font-bold uppercase tracking-wider mb-4">
                <Brain className="w-4 h-4" />
                <span>AI & Machine Learning</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS_CATEGORIES.aiMl.map((item, idx) => (
                  <span key={idx} className="px-3 py-1.5 rounded-xl bg-[#1f1f26] border border-white/10 text-slate-200 text-xs font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-400 font-mono">
              Transformers & NLP
            </div>
          </div>

          {/* Data & Analytics */}
          <div className="bg-[#121216] border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#ccff00] font-mono text-xs font-bold uppercase tracking-wider mb-4">
                <Database className="w-4 h-4" />
                <span>Data & Analytics</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS_CATEGORIES.dataAnalytics.map((item, idx) => (
                  <span key={idx} className="px-3 py-1.5 rounded-xl bg-[#1f1f26] border border-white/10 text-slate-200 text-xs font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-400 font-mono">
              Advanced Operations
            </div>
          </div>

          {/* Frameworks & Tools */}
          <div className="bg-[#121216] border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#ccff00] font-mono text-xs font-bold uppercase tracking-wider mb-4">
                <Cpu className="w-4 h-4" />
                <span>Tools & Hardware</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS_CATEGORIES.additionalTech.slice(0, 8).map((item, idx) => (
                  <span key={idx} className="px-3 py-1.5 rounded-xl bg-[#1f1f26] border border-white/10 text-slate-200 text-xs font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-400 font-mono">
              Streamlit, PyTorch, Arduino
            </div>
          </div>

        </div>

        {/* ROW 3: Featured Projects Bento (All 6 Projects) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Featured Project Portfolio</h2>
              <p className="text-slate-400 text-xs sm:text-sm">Six practical applications spanning IoT telemetry, ML prediction, and advanced NLP.</p>
            </div>
            <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#121216] border border-white/10 text-[#ccff00] font-mono text-xs">
              6 Verified Repositories
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="bg-[#121216] border border-white/10 rounded-3xl p-7 flex flex-col justify-between hover:border-[#ccff00]/50 transition-all duration-300 shadow-xl group relative overflow-hidden"
              >
                {project.featured && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ccff00] to-emerald-400" />
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#1f1f26] border border-white/10 text-[#ccff00] text-xs font-mono font-bold">
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#ccff00]/20 text-[#ccff00] text-[11px] font-bold">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#ccff00] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.slice(0, 4).map((tech, tIdx) => (
                      <span key={tIdx} className="px-2.5 py-1 rounded-lg bg-[#1f1f26] text-slate-300 text-[11px] font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-bold text-[#ccff00] hover:underline flex items-center gap-1"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#1f1f26] hover:bg-[#2a2a35] text-slate-300 hover:text-white border border-white/10 transition-colors"
                    title="View Source"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 4: Certifications & Experience Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Certifications (8 exact certs) */}
          <div className="lg:col-span-7 bg-[#121216] border border-white/10 rounded-3xl p-8 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-[#ccff00] font-mono text-xs font-bold uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>Verified Certifications ({CERTIFICATIONS.length})</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="p-4 rounded-2xl bg-[#1f1f26] border border-white/10 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-[#ccff00] block mb-1">{cert.year} • {cert.issuer}</span>
                      <h4 className="text-xs font-bold text-white line-clamp-2">{cert.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 font-mono flex items-center justify-between">
              <span>All 8 Credentials Verified</span>
              <span className="text-[#ccff00]">Dubai Future Foundation, Coursera, Infosys, Intel, TCS</span>
            </div>
          </div>

          {/* Experience & Achievements */}
          <div className="lg:col-span-5 bg-[#121216] border border-white/10 rounded-3xl p-8 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2 text-[#ccff00] font-mono text-xs font-bold uppercase tracking-wider mb-6">
                <Trophy className="w-4 h-4" />
                <span>Experience & Honors</span>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#1f1f26] border border-white/10">
                  <span className="text-[10px] font-mono text-[#ccff00] block mb-1">2024 – 2025 • Saintgits College</span>
                  <h4 className="text-sm font-bold text-white">Resource Person</h4>
                  <p className="text-xs text-slate-300 mt-1">Conducted specialized student workshops on IoT, AI, and Machine Learning.</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#1f1f26] border border-white/10">
                  <span className="text-[10px] font-mono text-[#ccff00] block mb-1">State Level</span>
                  <h4 className="text-sm font-bold text-white">K-DISC Young Innovators Winner</h4>
                  <p className="text-xs text-slate-300 mt-1">District and State Winner for RFID Bus Monitoring collaborative system.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Languages: English (C1), Hindi (A1-A2)</span>
            </div>
          </div>

        </div>

        {/* ROW 5: Contact Bento & Direct Form */}
        <div className="bg-[#121216] border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ccff00] text-[#070709] text-xs font-bold">
              <Mail className="w-3.5 h-3.5" />
              <span>Let's Connect</span>
            </div>

            <h3 className="text-3xl font-extrabold text-white">Ready for Global AI Opportunities.</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Whether you have an inquiry about my master's research, ML projects, or want to hire an AI postgraduate eager to contribute globally, my inbox is open.
            </p>

            <div className="space-y-3 pt-2">
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 p-4 rounded-2xl bg-[#1f1f26] border border-white/10 hover:border-[#ccff00] transition-colors">
                <Mail className="w-5 h-5 text-[#ccff00]" />
                <span className="text-sm font-semibold text-white">{personalInfo.email}</span>
              </a>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#1f1f26] border border-white/10">
                <Globe className="w-5 h-5 text-[#ccff00]" />
                <span className="text-sm font-semibold text-white">{personalInfo.location}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#1f1f26] border border-white/10 rounded-2xl p-6 sm:p-8">
              <h4 className="text-lg font-bold text-white mb-4">Send a Direct Message</h4>

              {contactSubmitted ? (
                <div className="py-10 text-center space-y-3 bg-[#ccff00]/10 border border-[#ccff00]/30 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-full bg-[#ccff00] text-[#070709] flex items-center justify-center mx-auto font-bold text-lg">✓</div>
                  <h5 className="text-base font-bold text-white">Message Transmitted Successfully</h5>
                  <p className="text-xs text-slate-300">Thank you for reaching out. Anakha will respond promptly.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Recruiter or Engineering Lead"
                      className="w-full bg-[#070709] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#ccff00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Your Email</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full bg-[#070709] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#ccff00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Discussion about AI roles or collaboration..."
                      className="w-full bg-[#070709] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#ccff00] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#ccff00] text-[#070709] font-bold text-sm hover:bg-[#b3e000] shadow-lg transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

      </main>

      {/* Modals */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
      <EditProfileModal 
        isOpen={editProfileOpen} 
        onClose={() => setEditProfileOpen(false)} 
        personalInfo={personalInfo}
        onUpdate={onUpdatePersonalInfo}
      />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

    </div>
  );
};
