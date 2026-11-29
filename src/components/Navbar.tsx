import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Github, Linkedin, Settings } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenEditProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenEditProfile }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = ['home', 'about', 'education', 'skills', 'projects', 'certifications', 'experience', 'achievements', 'contact'];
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

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Experience', href: '#experience' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#070d1d]/90 backdrop-blur-md border-b border-[#f4f1ea]/15 shadow-lg shadow-black/40 py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-[#f4f1ea] text-[#070d1d] flex items-center justify-center font-bold text-lg shadow-lg group-hover:scale-105 transition-transform">
              AR
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-[#f4f1ea] group-hover:text-slate-200 transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-xs text-[#f4f1ea]/70 hidden sm:inline-block font-mono">
                AI Postgraduate
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-[#0f1a36]/80 border border-[#f4f1ea]/15 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive 
                      ? 'bg-[#f4f1ea] text-[#070d1d] font-bold' 
                      : 'text-slate-300 hover:text-[#f4f1ea] hover:bg-[#16254a]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={onOpenEditProfile}
              className="p-2 rounded-xl bg-[#0f1a36] border border-[#f4f1ea]/15 text-slate-300 hover:text-[#f4f1ea] hover:border-[#f4f1ea]/40 transition-all flex items-center gap-1.5 text-xs font-medium px-3"
              title="Edit Profile & Details"
            >
              <Settings className="w-4 h-4 text-[#f4f1ea]" />
              <span className="hidden md:inline">Edit Details</span>
            </button>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#0f1a36] border border-[#f4f1ea]/15 text-slate-300 hover:text-[#f4f1ea] transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#0f1a36] border border-[#f4f1ea]/15 text-slate-300 hover:text-[#f4f1ea] transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              onClick={onOpenResume}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f4f1ea] text-[#070d1d] font-bold text-xs hover:bg-slate-200 shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-xl bg-[#0f1a36] border border-[#f4f1ea]/15 text-slate-300 hover:text-[#f4f1ea]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-[#070d1d]/95 backdrop-blur-xl border-b border-[#f4f1ea]/15 p-5 shadow-2xl animate-fadeIn">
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
                      ? 'bg-[#f4f1ea] text-[#070d1d] font-bold' 
                      : 'text-slate-300 hover:bg-[#0f1a36] hover:text-[#f4f1ea]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-4 mt-2 border-t border-[#f4f1ea]/15 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEditProfile();
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0f1a36] border border-[#f4f1ea]/15 text-slate-300 hover:text-[#f4f1ea] text-xs font-medium"
              >
                <Settings className="w-4 h-4 text-[#f4f1ea]" />
                <span>Edit Profile</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f4f1ea] text-[#070d1d] font-bold text-sm shadow-lg flex-1 justify-center"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
