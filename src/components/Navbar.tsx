import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  FileText,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Sparkles,
  Smile,
  MousePointer2,
  Accessibility,
} from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';
import { springTabTransition, STANDARD_EASE } from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';
import { ComfortSettingsPopover } from './ComfortSettingsPopover';

interface NavbarProps {
  onOpenResume: () => void;
  personalInfo: PersonalInfo;
  isDark: boolean;
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  mascotEnabled: boolean;
  onToggleMascot: () => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  personalInfo,
  isDark,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleReducedMotion,
  mascotEnabled,
  onToggleMascot,
  cursorEnabled,
  onToggleCursor,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [comfortOpen, setComfortOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = [
        'home',
        'about',
        'education',
        'skills',
        'projects',
        'github-activity',
        'ai-lab',
        'certifications',
        'experience',
        'achievements',
        'endorsements',
        'contact',
      ];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'AI Lab', href: '#ai-lab' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  const allMobileLinks = [
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Activity', href: '#github-activity' },
    { name: 'AI Lab', href: '#ai-lab' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-[#0B0D10]/95 backdrop-blur-md border-b border-[#E5E7EB] dark:border-[#222730] shadow-sm py-3'
          : 'bg-white/85 dark:bg-[#0B0D10]/85 backdrop-blur-sm border-b border-[#E5E7EB]/70 dark:border-[#222730]/70 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-[520px]:grid min-[520px]:grid-cols-[1fr_auto_1fr] min-[520px]:items-center gap-3 sm:gap-4">
          {/* Zone 1: Pure Typographic Wordmark + Left Nav Links on lg+ */}
          <div className="flex items-center gap-5 shrink-0 min-[520px]:justify-self-start">
            <a
              href="#home"
              onClick={() => studioAudio.playTick()}
              data-cursor-label="Home"
              className="inline-flex items-baseline gap-1.5 group whitespace-nowrap shrink-0"
            >
              <span className="font-extrabold text-base tracking-tight text-[#111317] dark:text-[#F8F9FA] group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors whitespace-nowrap shrink-0">
                {personalInfo.name}
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-4" aria-label="Primary sections">
              {navLinks.slice(0, 3).map((link) => {
                const sectionKey = link.href.substring(1);
                const isActive = activeSection === sectionKey;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => studioAudio.playTick()}
                    data-cursor-label={link.name}
                    className={`relative py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#2563EB] dark:text-[#3B82F6]'
                        : 'text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        transition={springTabTransition}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#2563EB] dark:bg-[#3B82F6]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Zone 2: Mathematically centered spacer for top-center Chico Dynamic Island */}
          <div className="hidden min-[520px]:block w-[150px] sm:w-[172px] shrink-0" aria-hidden="true" />

          {/* Zone 3: Right Navigation Links + Accessibility + Theme + Resume + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0 min-[520px]:justify-self-end">
            <nav className="hidden lg:flex items-center gap-3.5 mr-1" aria-label="Secondary sections">
              {navLinks.slice(3).map((link) => {
                const sectionKey = link.href.substring(1);
                const isActive = activeSection === sectionKey;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => studioAudio.playTick()}
                    data-cursor-label={link.name}
                    className={`relative py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#2563EB] dark:text-[#3B82F6]'
                        : 'text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        transition={springTabTransition}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#2563EB] dark:bg-[#3B82F6]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              data-accessibility-trigger="true"
              onClick={() => {
                studioAudio.playTick();
                setComfortOpen((prev) => !prev);
              }}
              aria-expanded={comfortOpen}
              aria-label="Accessibility and comfort settings"
              data-cursor-label="Comfort"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                comfortOpen
                  ? 'bg-[#DBEAFE] dark:bg-[#1E3A8A]/70 border-[#2563EB] dark:border-[#3B82F6] text-[#1D4ED8] dark:text-[#93C5FD]'
                  : 'bg-[#EFF6FF] dark:bg-[#172554]/50 border-[#BFDBFE] dark:border-[#1E40AF] text-[#1D4ED8] dark:text-[#60A5FA] hover:bg-[#DBEAFE] dark:hover:bg-[#1E3A8A]/60'
              }`}
            >
              <Accessibility className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden md:inline">Accessibility</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                studioAudio.playWhoosh();
                onToggleTheme();
              }}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              data-cursor-label={isDark ? 'Light' : 'Dark'}
              className="p-2 rounded-full bg-[#F8F9FA] dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#2563EB] dark:hover:text-[#3B82F6] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                studioAudio.playPop();
                onOpenResume();
              }}
              data-cursor-label="Open CV"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white font-bold text-xs shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </motion.button>

            <button
              type="button"
              onClick={() => {
                studioAudio.playTick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 rounded-xl bg-[#F8F9FA] dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] text-[#111317] dark:text-[#F8F9FA] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: STANDARD_EASE }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white/98 dark:bg-[#0B0D10]/98 backdrop-blur-xl border-b border-[#E5E7EB] dark:border-[#222730] p-5 shadow-xl"
          >
            <div className="grid grid-cols-2 gap-2">
              {allMobileLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      studioAudio.playTick();
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#2563EB] dark:bg-[#3B82F6] text-white font-bold'
                        : 'text-[#525866] dark:text-[#A1A8B3] hover:bg-[#F8F9FA] dark:hover:bg-[#12151A] hover:text-[#111317] dark:hover:text-[#F8F9FA]'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            <div className="pt-4 mt-4 border-t border-[#E5E7EB] dark:border-[#222730] grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onToggleMascot}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8F9FA] dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] text-xs font-semibold text-[#525866] dark:text-[#A1A8B3]"
              >
                <Smile className={`w-3.5 h-3.5 ${mascotEnabled ? 'text-[#16A34A] dark:text-[#22C55E]' : ''}`} />
                <span>{mascotEnabled ? 'Mascot On' : 'Mascot Off'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleCursor}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8F9FA] dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] text-xs font-semibold text-[#525866] dark:text-[#A1A8B3]"
              >
                <MousePointer2 className={`w-3.5 h-3.5 ${cursorEnabled ? 'text-[#2563EB] dark:text-[#3B82F6]' : ''}`} />
                <span>{cursorEnabled ? 'Cursor On' : 'Cursor Off'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8F9FA] dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] text-xs font-semibold text-[#525866] dark:text-[#A1A8B3]"
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
                <span>{soundEnabled ? 'Sound On' : 'Sound Muted'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleReducedMotion}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8F9FA] dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] text-xs font-semibold text-[#525866] dark:text-[#A1A8B3]"
              >
                <Sparkles className={`w-3.5 h-3.5 ${!reducedMotion ? 'text-[#CA8A04] dark:text-[#FACC15]' : ''}`} />
                <span>{reducedMotion ? 'Motion Off' : 'Motion On'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="mt-2.5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] dark:bg-[#3B82F6] text-white font-bold text-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Accessibility Comfort Settings Popover */}
      <ComfortSettingsPopover
        isOpen={comfortOpen}
        onClose={() => setComfortOpen(false)}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={onToggleReducedMotion}
        mascotEnabled={mascotEnabled}
        onToggleMascot={onToggleMascot}
        cursorEnabled={cursorEnabled}
        onToggleCursor={onToggleCursor}
      />
    </header>
  );
};
