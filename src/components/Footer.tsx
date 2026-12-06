import React from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Lock,
  ShieldCheck,
  UserPlus,
  Volume2,
  VolumeX,
  Smile,
  MousePointer2,
} from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';
import { downloadVCard } from '../utils/vcard';
import { studioAudio } from '../utils/studioAudio';

interface FooterProps {
  personalInfo: PersonalInfo;
  isOwner: boolean;
  onOpenOwnerAuth: () => void;
  onOpenWrapUp: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  mascotEnabled: boolean;
  onToggleMascot: () => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  personalInfo,
  isOwner,
  onOpenOwnerAuth,
  onOpenWrapUp,
  soundEnabled,
  onToggleSound,
  mascotEnabled,
  onToggleMascot,
  cursorEnabled,
  onToggleCursor,
}) => {
  return (
    <footer className="surface border-t border-[#E5E7EB] dark:border-[#222730] py-12 text-[#525866] dark:text-[#A1A8B3] text-xs sm:text-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Pure typographic footer identity — No Logo */}
          <div className="text-center md:text-left">
            <span className="font-extrabold text-base tracking-tight text-[#111317] dark:text-[#F8F9FA] block">
              {personalInfo.name}
            </span>
            <span className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF] font-mono">
              Artificial Intelligence Postgraduate
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#525866] dark:text-[#A1A8B3]">
            <a href="#about" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium">About</a>
            <a href="#education" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium">Education</a>
            <a href="#skills" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium">Skills</a>
            <a href="#projects" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium">Projects</a>
            <a href="#github-activity" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium">Activity</a>
            <a href="#ai-lab" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium">AI Lab</a>
            <a href="#certifications" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium">Certifications</a>
            <a href="#experience" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium">Experience</a>
            <a href="#contact" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium">Contact</a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label="GitHub"
              className="p-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#2563EB] dark:hover:text-[#3B82F6] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label="LinkedIn"
              className="p-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#2563EB] dark:hover:text-[#3B82F6] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              data-cursor-label="Email"
              className="p-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#2563EB] dark:hover:text-[#3B82F6] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => {
                studioAudio.playPop();
                downloadVCard(personalInfo);
              }}
              data-cursor-label="Save VCF"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#2563EB] dark:text-[#3B82F6] hover:bg-[#EFF6FF] dark:hover:bg-[#172554]/50 hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-xs font-semibold transition-colors whitespace-nowrap"
              title="Download Contact (vCard)"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Save Contact</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#E5E7EB] dark:border-[#222730] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-[#6B7280] dark:text-[#9CA3AF] font-mono">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                studioAudio.playPing();
                onOpenWrapUp();
              }}
              data-cursor-label="Wrap-up"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#2563EB] dark:hover:text-[#3B82F6] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
            >
              <span>The end</span>
            </button>
            <button
              type="button"
              onClick={onToggleMascot}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
            >
              <Smile className={`w-3 h-3 ${mascotEnabled ? 'text-[#16A34A] dark:text-[#22C55E]' : ''}`} />
              <span>{mascotEnabled ? 'Mascot On' : 'Call Mascot'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleCursor}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
            >
              <MousePointer2 className={`w-3 h-3 ${cursorEnabled ? 'text-[#2563EB] dark:text-[#3B82F6]' : ''}`} />
              <span>{cursorEnabled ? 'Cursor On' : 'Cursor Off'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="w-3 h-3 text-[#2563EB] dark:text-[#3B82F6]" />
              ) : (
                <VolumeX className="w-3 h-3" />
              )}
              <span>{soundEnabled ? 'Sound On' : 'Sound Muted'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenOwnerAuth}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-colors ${
                isOwner
                  ? 'bg-[#EFF6FF] dark:bg-[#172554]/50 border-[#BFDBFE] dark:border-[#1E40AF] text-[#2563EB] dark:text-[#3B82F6] font-bold'
                  : 'bg-white dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222730] text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#2563EB] dark:hover:text-[#3B82F6] hover:border-[#2563EB] dark:hover:border-[#3B82F6]'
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
