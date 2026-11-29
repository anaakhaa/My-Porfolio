import React from 'react';
import { Sparkles, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050914] border-t border-[#f4f1ea]/15 py-12 text-slate-300 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#f4f1ea] text-[#070d1d] flex items-center justify-center font-bold text-sm shadow">
              AR
            </div>
            <div>
              <span className="font-bold text-[#f4f1ea] block">{PERSONAL_INFO.name}</span>
              <span className="text-[11px] text-slate-400 font-mono">AI Postgraduate & ML Specialist</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
            <a href="#about" className="hover:text-[#f4f1ea] transition-colors">About</a>
            <a href="#education" className="hover:text-[#f4f1ea] transition-colors">Education</a>
            <a href="#skills" className="hover:text-[#f4f1ea] transition-colors">Skills</a>
            <a href="#projects" className="hover:text-[#f4f1ea] transition-colors">Projects</a>
            <a href="#certifications" className="hover:text-[#f4f1ea] transition-colors">Certifications</a>
            <a href="#experience" className="hover:text-[#f4f1ea] transition-colors">Experience</a>
            <a href="#contact" className="hover:text-[#f4f1ea] transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#0f1a36] border border-[#f4f1ea]/15 text-slate-300 hover:text-[#f4f1ea] transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#0f1a36] border border-[#f4f1ea]/15 text-slate-300 hover:text-[#f4f1ea] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 rounded-xl bg-[#0f1a36] border border-[#f4f1ea]/15 text-slate-300 hover:text-[#f4f1ea] transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-[#f4f1ea]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-slate-400 font-mono">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </div>
          <div>
            Built with precision for professional AI portfolios
          </div>
        </div>

      </div>
    </footer>
  );
};
