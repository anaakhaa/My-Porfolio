import React from 'react';
import { Github, Linkedin, Mail, Lock, ShieldCheck } from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';

interface FooterProps {
  personalInfo: PersonalInfo;
  isOwner: boolean;
  onOpenOwnerAuth: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  personalInfo,
  isOwner,
  onOpenOwnerAuth,
}) => {
  return (
    <footer className="bg-[#f5faf6] border-t border-[#cfe3d5] py-12 text-[#3a5a46] text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#cfe3d5] overflow-hidden flex items-center justify-center shadow-sm flex-shrink-0">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_tb6qcmtb6qcmtb6q_8b9a4057.png"
                alt="Anakha R. monogram"
                className="w-full h-full object-cover object-[50%_44%] scale-[2.6]"
              />
            </div>
            <div>
              <span className="font-bold text-[#132a1c] block">{personalInfo.name}</span>
              <span className="text-[11px] text-[#587a64] font-mono">AI Postgraduate & ML Specialist</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#3a5a46]">
            <a href="#about" className="hover:text-[#245c3d] transition-colors font-medium">About</a>
            <a href="#education" className="hover:text-[#245c3d] transition-colors font-medium">Education</a>
            <a href="#skills" className="hover:text-[#245c3d] transition-colors font-medium">Skills</a>
            <a href="#projects" className="hover:text-[#245c3d] transition-colors font-medium">Projects</a>
            <a href="#github-activity" className="hover:text-[#245c3d] transition-colors font-medium">Activity</a>
            <a href="#ai-lab" className="hover:text-[#245c3d] transition-colors font-medium">AI Lab</a>
            <a href="#certifications" className="hover:text-[#245c3d] transition-colors font-medium">Certifications</a>
            <a href="#experience" className="hover:text-[#245c3d] transition-colors font-medium">Experience</a>
            <a href="#contact" className="hover:text-[#245c3d] transition-colors font-medium">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white border border-[#cfe3d5] text-[#3a5a46] hover:text-[#245c3d] hover:border-[#7ab893] transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white border border-[#cfe3d5] text-[#3a5a46] hover:text-[#245c3d] hover:border-[#7ab893] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2 rounded-xl bg-white border border-[#cfe3d5] text-[#3a5a46] hover:text-[#245c3d] hover:border-[#7ab893] transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#cfe3d5] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-[#587a64] font-mono">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Built with precision for professional AI portfolios</span>
            <button
              type="button"
              onClick={onOpenOwnerAuth}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-colors ${
                isOwner
                  ? 'bg-[#d9efe0] border-[#a8d5ba] text-[#245c3d] font-bold'
                  : 'bg-white/70 border-[#cfe3d5] text-[#587a64] hover:text-[#245c3d] hover:border-[#7ab893]'
              }`}
              title="Owner Google Sign-In"
            >
              {isOwner ? <ShieldCheck className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
              <span>{isOwner ? 'Owner Active' : 'Owner Access'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
