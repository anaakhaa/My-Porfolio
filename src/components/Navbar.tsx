import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, FileText, Github, Linkedin, Edit3 } from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';
import { springTabTransition, EXECUTIVE_EASE } from './motionPrimitives';

interface NavbarProps {
  onOpenResume: () => void;
  personalInfo: PersonalInfo;
  isOwner: boolean;
  onOpenEditProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenResume,
  personalInfo,
  isOwner,
  onOpenEditProfile,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'education', 'skills', 'projects', 'github-activity', 'ai-lab', 'certifications', 'experience', 'achievements', 'contact'];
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
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Activity', href: '#github-activity' },
    { name: 'AI Lab', href: '#ai-lab' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Experience', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#cfe3d5] shadow-sm py-3'
          : 'bg-white/80 backdrop-blur-sm border-b border-[#cfe3d5]/50 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ scale: 1.06, rotate: -2 }}
              whileTap={{ scale: 0.96 }}
              className="w-10 h-10 rounded-xl bg-white border border-[#cfe3d5] overflow-hidden flex items-center justify-center shadow-sm flex-shrink-0"
            >
              <img
                src="/assets/aistudio/Gemini_Generated_Image_tb6qcmtb6qcmtb6q_8b9a4057.png"
                alt="Anakha R. monogram"
                className="w-full h-full object-cover object-[50%_44%] scale-[2.6]"
              />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-[#132a1c] group-hover:text-[#245c3d] transition-colors">
                {personalInfo.name}
              </span>
              <span className="text-xs text-[#587a64] hidden sm:inline-block font-mono">
                AI Postgraduate
              </span>
            </div>
          </a>

          {/* Desktop Nav Links with sliding active pill */}
          <nav className="hidden xl:flex items-center gap-1 bg-[#f5faf6] border border-[#cfe3d5] rounded-full px-3 py-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-[#3a5a46] hover:text-[#132a1c]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={springTabTransition}
                      className="absolute inset-0 rounded-full bg-[#245c3d] shadow-sm -z-0"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {isOwner && (
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenEditProfile}
                className="p-2 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] hover:bg-[#c8e8d3] transition-colors flex items-center gap-1.5 text-xs font-bold px-3"
                title="Edit Live Portfolio"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#245c3d]" />
                <span className="hidden md:inline">Edit Live</span>
              </motion.button>
            )}
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#f5faf6] border border-[#cfe3d5] text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#eef7f0] transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#f5faf6] border border-[#cfe3d5] text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#eef7f0] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>
            <motion.button
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenResume}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#245c3d] text-white font-bold text-xs hover:bg-[#1c4a31] shadow-sm transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl bg-[#f5faf6] border border-[#cfe3d5] text-[#132a1c] hover:bg-[#eef7f0]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Scroll Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#7ab893] via-[#245c3d] to-[#5b9a74] origin-left pointer-events-none"
      />

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: EXECUTIVE_EASE }}
            className="xl:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-[#cfe3d5] p-5 shadow-xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#245c3d] text-white font-bold'
                        : 'text-[#3a5a46] hover:bg-[#f5faf6] hover:text-[#132a1c]'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <div className="pt-4 mt-2 border-t border-[#cfe3d5] flex items-center gap-3">
                {isOwner && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenEditProfile();
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] text-xs font-bold"
                  >
                    <Edit3 className="w-4 h-4 text-[#245c3d]" />
                    <span>Edit Live</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white font-bold text-sm shadow-sm flex-1 justify-center"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
