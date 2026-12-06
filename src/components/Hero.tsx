import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Award,
  Cpu,
  Brain,
  CheckCircle2,
  UserPlus,
  Volume2,
  VolumeX,
  PauseCircle,
  PlayCircle,
  Smile,
  MousePointer2,
  MapPin,
  Copy,
  Check,
} from 'lucide-react';
import { CERTIFICATIONS, PROJECTS, PersonalInfo } from '../data/portfolioData';
import { DECELERATE_EASE, STANDARD_EASE } from './motionPrimitives';
import { StudioCompanion } from './StudioCompanion';
import { downloadVCard } from '../utils/vcard';
import { studioAudio } from '../utils/studioAudio';

interface HeroProps {
  onOpenResume: () => void;
  personalInfo: PersonalInfo;
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  mascotEnabled: boolean;
  onToggleMascot: () => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
}

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: DECELERATE_EASE },
  },
};

export const Hero: React.FC<HeroProps> = ({
  onOpenResume,
  personalInfo,
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleReducedMotion,
  mascotEnabled,
  onToggleMascot,
  cursorEnabled,
  onToggleCursor,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [robotPoked, setRobotPoked] = useState(false);
  const [robotSparks, setRobotSparks] = useState(false);

  useEffect(() => {
    const sparkInterval = window.setInterval(() => {
      setRobotSparks(true);
      window.setTimeout(() => setRobotSparks(false), 900);
    }, 4600);
    return () => window.clearInterval(sparkInterval);
  }, []);

  const handlePokeRobot = () => {
    studioAudio.playPop();
    setRobotPoked(true);
    setRobotSparks(true);
    window.setTimeout(() => setRobotPoked(false), 650);
    window.setTimeout(() => setRobotSparks(false), 1100);
  };

  useEffect(() => {
    const quotes = [
      { q: "The question of whether a computer can think is no more interesting than the question of whether a submarine can swim.", a: "Edsger W. Dijkstra" },
      { q: "Artificial intelligence is the new electricity.", a: "Andrew Ng" },
      { q: "Intelligence is the ability to adapt to change.", a: "Stephen Hawking" },
      { q: "The development of full artificial intelligence could spell the end of the human race.", a: "Stephen Hawking" },
      { q: "Everything is theoretically impossible, until it is done.", a: "Robert A. Heinlein" },
      { q: "Prediction is very difficult, especially if it's about the future.", a: "Niels Bohr" },
      { q: "Any sufficiently advanced technology is indistinguishable from magic.", a: "Arthur C. Clarke" },
      { q: "Computers are incredibly fast, accurate, and stupid. Human beings are incredibly slow, inaccurate, and brilliant. Together they are powerful beyond imagination.", a: "Albert Einstein" }
    ];

    const timerId = window.setInterval(() => {
      const currentEl = document.getElementById('ai-quote-text');
      const currentAuthorEl = document.getElementById('ai-quote-author');
      if (currentEl && currentAuthorEl) {
        const randomItem = quotes[Math.floor(Math.random() * quotes.length)];
        currentEl.textContent = `“${randomItem.q}”`;
        currentAuthorEl.textContent = `— ${randomItem.a}`;
      }
    }, 15000); // 15 seconds

    return () => window.clearInterval(timerId);
  }, []);

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(personalInfo.email).catch(() => undefined);
    }
    studioAudio.playPing();
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-white dark:bg-[#0B0D10] transition-colors duration-300"
    >
      {/* Clean Architectural Dot-Grid Backdrop (No 3D WebGL clutter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#D1D5DB_1px,transparent_1px)] dark:bg-[radial-gradient(#222730_1px,transparent_1px)] [background-size:24px_24px] opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_60%,transparent_100%)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Pure Typographic Entrance (No Logo) */}
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Inspector tag badge matching video style */}
            <motion.div variants={heroItem} className="flex items-center justify-center lg:justify-start">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/95 dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] shadow-xs text-xs font-mono text-[#525866] dark:text-[#A1A8B3] select-none">
                <span className="w-3.5 h-3.5 rounded-xs border border-[#CBD5E1] dark:border-[#374151] flex items-center justify-center bg-white dark:bg-[#0B0D10]">
                  <span className="w-1.5 h-1.5 rounded-xs bg-[#2563EB] dark:bg-[#3B82F6]" />
                </span>
                <span className="font-semibold text-[#111317] dark:text-[#F8F9FA]">#F8F9FA</span>
                <span className="text-[#9CA3AF]">·</span>
                <span>surface</span>
              </div>
            </motion.div>

            {/* Main Interactive Blueprint Headline */}
            <motion.div variants={heroItem} className="space-y-2">
              <div className="relative inline-block">
                <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.08] text-[#111317] dark:text-[#F8F9FA]">
                  {personalInfo.name}
                </h1>
                <div className="mt-1 h-0.5 w-full border-b-2 border-dotted border-[#93C5FD] dark:border-[#1E3A8A]" />
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-2 pt-1">
                <span className="text-3xl sm:text-5xl lg:text-[3.75rem] font-normal text-[#525866] dark:text-[#A1A8B3] tracking-tight">
                  builds
                </span>

                {/* Interactive Blueprint Bounding Box with Robot Mascot on top */}
                <div className="relative inline-block my-1">
                  {/* Animated Pixel AI Robot Mascot standing on top edge */}
                  <motion.div
                    animate={robotPoked ? { y: [-6, 0], rotate: [-4, 4, 0] } : { y: [0, -2, 0] }}
                    transition={robotPoked ? { duration: 0.4 } : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                    onClick={handlePokeRobot}
                    data-cursor-label="Tinker"
                    className="absolute -top-10 right-4 sm:right-8 z-20 flex flex-col items-center cursor-pointer group"
                    title="Anakha's AI Systems companion · Click to tinker"
                  >
                    {/* Hover tooltip */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-6 whitespace-nowrap px-2 py-0.5 rounded-full bg-[#111317] text-white text-[10px] font-mono pointer-events-none shadow-md">
                      ↗ Building AI
                    </div>

                    {/* Antenna */}
                    <div className="w-0.5 h-2.5 bg-[#78350F] dark:bg-[#FCD34D] flex flex-col items-center">
                      <div className="w-1.5 h-1.5 -mt-1 rounded-full bg-[#EF4444] animate-ping" />
                    </div>

                    {/* Robot Head/Body with two expressive eyes */}
                    <div className="relative w-8 h-6 rounded-xs bg-[#E06C43] border border-[#9A3412] shadow-xs flex flex-col items-center justify-between p-1">
                      {/* Two Eyes */}
                      <div className="flex items-center justify-between w-full px-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0F172A] flex items-center justify-center">
                          <span className="w-0.5 h-0.5 bg-white rounded-full" />
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0F172A] flex items-center justify-center">
                          <span className="w-0.5 h-0.5 bg-white rounded-full" />
                        </span>
                      </div>

                      {/* Tool belt */}
                      <div className="w-full h-1 bg-[#1E293B] flex items-center justify-around px-0.5">
                        <span className="w-0.5 h-1 bg-[#22C55E]" />
                        <span className="w-0.5 h-1 bg-[#38BDF8]" />
                      </div>

                      {/* Right Hand / Tool */}
                      <motion.div
                        animate={robotSparks ? { rotate: [0, -15, 15, 0] } : {}}
                        transition={{ duration: 0.3, repeat: robotSparks ? 2 : 0 }}
                        className="absolute -right-2 bottom-0 w-2 h-3 flex items-center"
                      >
                        <div className="w-2.5 h-1 bg-[#475569] rotate-45" />
                        {robotSparks && (
                          <div className="absolute -right-1 -bottom-1 w-2 h-2 rounded-full bg-[#FACC15] animate-ping" />
                        )}
                      </motion.div>
                    </div>

                    {/* Two Little Feet standing on the line */}
                    <div className="flex justify-between w-5 px-0.5">
                      <span className="w-1 h-1.5 bg-[#9A3412]" />
                      <span className="w-1 h-1.5 bg-[#9A3412]" />
                    </div>
                  </motion.div>

                  {/* Bounding Box wrapper */}
                  <div className="relative px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-lg border-2 border-[#2563EB] dark:border-[#3B82F6] bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 shadow-xs select-none">
                    {/* 4 Corner Handles */}
                    <span className="absolute -top-1 -left-1 w-2 h-2 bg-white dark:bg-[#0B0D10] border-2 border-[#2563EB] dark:border-[#3B82F6]" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-white dark:bg-[#0B0D10] border-2 border-[#2563EB] dark:border-[#3B82F6]" />
                    <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-white dark:bg-[#0B0D10] border-2 border-[#2563EB] dark:border-[#3B82F6]" />
                    <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-white dark:bg-[#0B0D10] border-2 border-[#2563EB] dark:border-[#3B82F6]" />
                    {/* Middle handles */}
                    <span className="hidden sm:block absolute top-1/2 -left-1 -translate-y-1/2 w-1.5 h-1.5 bg-white dark:bg-[#0B0D10] border border-[#2563EB] dark:border-[#3B82F6]" />
                    <span className="hidden sm:block absolute top-1/2 -right-1 -translate-y-1/2 w-1.5 h-1.5 bg-white dark:bg-[#0B0D10] border border-[#2563EB] dark:border-[#3B82F6]" />

                    <span className="text-3xl sm:text-5xl lg:text-[3.75rem] font-bold text-[#111317] dark:text-[#F8F9FA] tracking-tight whitespace-nowrap">
                      intelligent systems
                    </span>

                    {/* Dimension Tag at bottom right */}
                    <div className="absolute -bottom-3 right-2 sm:right-4 px-1.5 py-0.5 rounded-xs bg-[#2563EB] dark:bg-[#3B82F6] text-white text-[10px] font-mono font-bold tracking-wider shadow-sm flex items-center gap-1 select-none">
                      <span>340 × 52</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-2.5 pt-1 text-3xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-[#111317] dark:text-[#F8F9FA]">
                <span>that bridge</span>
                <span className="font-editorial italic font-normal text-[#111317] dark:text-[#F8F9FA] bg-[#FEF08A] dark:bg-[#854D0E]/60 px-2.5 py-0.5 rounded-xs">
                  data &amp; intelligence.
                </span>
              </div>
            </motion.div>

            <motion.p
              variants={heroItem}
              className="text-[#525866] dark:text-[#A1A8B3] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal"
            >
              {personalInfo.summary}
            </motion.p>

            <motion.div
              variants={heroItem}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                onClick={() => studioAudio.playPop()}
                data-cursor-label="Explore"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white font-bold text-sm shadow-sm transition-colors whitespace-nowrap"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  studioAudio.playTick();
                  onOpenResume();
                }}
                data-cursor-label="Resume"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#12151A] hover:bg-[#EFF6FF] dark:hover:bg-[#172554]/40 text-[#111317] dark:text-[#F8F9FA] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>Download Resume</span>
              </motion.button>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs sm:text-sm text-[#525866] dark:text-[#A1A8B3]"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#111317] dark:text-[#F8F9FA] whitespace-nowrap">
                <MapPin className="w-3.5 h-3.5 text-[#DC2626] dark:text-[#EF4444]" />
                <span>{personalInfo.location}</span>
              </span>
              <span aria-hidden="true" className="text-[#D1D5DB] dark:text-[#2E3440]">·</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor-label={copiedEmail ? 'Copied!' : 'Copy Email'}
                className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium whitespace-nowrap"
                title={`Copy ${personalInfo.email}`}
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#22C55E]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                )}
                <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
              </button>
              <span aria-hidden="true" className="text-[#D1D5DB] dark:text-[#2E3440]">·</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => studioAudio.playTick()}
                data-cursor-label="LinkedIn"
                className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium whitespace-nowrap"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-[#D1D5DB] dark:text-[#2E3440]">·</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => studioAudio.playTick()}
                data-cursor-label="GitHub"
                className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium whitespace-nowrap"
              >
                <Github className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-[#D1D5DB] dark:text-[#2E3440]">·</span>
              <button
                type="button"
                onClick={() => {
                  studioAudio.playPop();
                  downloadVCard(personalInfo);
                }}
                data-cursor-label="Save VCF"
                className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors font-medium whitespace-nowrap"
                title="Download Contact (vCard)"
              >
                <UserPlus className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                <span>Save My Info</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Clean Professional Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: DECELERATE_EASE }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: STANDARD_EASE }}
              className="relative w-full max-w-md surface border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-7 shadow-xl shadow-[#111317]/5 dark:shadow-black/50 flex flex-col text-left overflow-hidden"
            >
              {/* Interactive AI Quotes & Theories Card */}
              <div className="relative w-full aspect-[4/3] rounded-2xl p-6 sm:p-7 flex flex-col justify-center mb-5 border border-[#E5E7EB] dark:border-[#222730] bg-[#F8F9FA] dark:bg-[#12151A] overflow-hidden group">
                {/* Background decorative grid */}
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(#2563EB_1px,transparent_1px)] dark:bg-[radial-gradient(#3B82F6_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

                <div className="relative z-10 my-auto py-2">
                  <blockquote
                    id="ai-quote-text"
                    className="font-editorial text-lg sm:text-xl font-normal leading-relaxed text-[#111317] dark:text-[#F8F9FA] mb-3"
                  >
                    &ldquo;The question of whether a computer can think is no more interesting than the question of whether a submarine can swim.&rdquo;
                  </blockquote>
                  <div
                    id="ai-quote-author"
                    className="text-xs font-mono text-[#525866] dark:text-[#A1A8B3]"
                  >
                    — Edsger W. Dijkstra
                  </div>
                </div>
              </div>

              {/* Typographic Profile Snapshot + Academic Ranks */}
              <div className="grid grid-cols-2 gap-3 w-full mb-4">
                <motion.div
                  whileHover={{ y: -2 }}
                  className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-xl p-3 text-left transition-colors hover:border-[#2563EB] dark:hover:border-[#3B82F6]"
                >
                  <div className="flex items-center gap-1.5 text-[#DC2626] dark:text-[#EF4444] font-bold text-sm mb-0.5 font-mono tabular-nums">
                    <Award className="w-4 h-4 text-[#CA8A04] dark:text-[#FACC15]" />
                    <span>3rd Rank</span>
                  </div>
                  <p className="text-[11px] text-[#525866] dark:text-[#A1A8B3]">MSc Artificial Intelligence</p>
                </motion.div>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-xl p-3 text-left transition-colors hover:border-[#2563EB] dark:hover:border-[#3B82F6]"
                >
                  <div className="flex items-center gap-1.5 text-[#DC2626] dark:text-[#EF4444] font-bold text-sm mb-0.5 font-mono tabular-nums">
                    <Award className="w-4 h-4 text-[#CA8A04] dark:text-[#FACC15]" />
                    <span>7th Rank</span>
                  </div>
                  <p className="text-[11px] text-[#525866] dark:text-[#A1A8B3]">BSc Electronics</p>
                </motion.div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#222730] w-full flex items-center justify-between text-xs text-[#525866] dark:text-[#A1A8B3] font-mono tabular-nums">
                <span>Projects: {PROJECTS.length} Featured</span>
                <span className="text-[#2563EB] dark:text-[#3B82F6] font-bold">
                  {CERTIFICATIONS.length} Certifications
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom KPI Strip */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.06, delayChildren: 0.22 },
            },
          }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Postgraduate Degree', value: 'MSc AI (3rd Rank)', icon: Brain, accent: 'text-[#2563EB] dark:text-[#3B82F6]' },
            { label: 'Undergraduate Degree', value: 'BSc Electronics (7th Rank)', icon: Cpu, accent: 'text-[#DC2626] dark:text-[#EF4444]' },
            { label: 'State Innovation', value: 'K-DISC State Winner', icon: Award, accent: 'text-[#CA8A04] dark:text-[#FACC15]' },
            { label: 'Relocation Status', value: 'Open Worldwide', icon: CheckCircle2, accent: 'text-[#16A34A] dark:text-[#22C55E]' },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                variants={heroItem}
                whileHover={{ y: -3 }}
                className="surface border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-2xl p-4 flex items-center gap-3 transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center flex-shrink-0 ${stat.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">{stat.label}</div>
                  <div className="text-sm font-bold text-[#111317] dark:text-[#F8F9FA] truncate">{stat.value}</div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
