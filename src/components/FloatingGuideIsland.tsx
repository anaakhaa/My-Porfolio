import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Mail,
  Check,
  ChevronRight,
  ChevronLeft,
  X,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import {
  PersonalInfo,
  PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  ACHIEVEMENTS,
  SKILLS_CATEGORIES,
  Project,
} from '../data/portfolioData';
import { STANDARD_EASE } from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

interface FloatingGuideIslandProps {
  personalInfo: PersonalInfo;
  soundEnabled?: boolean;
  mascotEnabled: boolean;
  reducedMotion: boolean;
  onOpenResume: () => void;
  onSelectProject: (project: Project) => void;
}

interface SectionDescriptor {
  id: string;
  shortLabel: string;
  prompt: string;
  tourTitle: string;
  tourSummary: string;
}

const PORTFOLIO_SECTIONS: SectionDescriptor[] = [
  {
    id: 'home',
    shortLabel: 'Intro',
    prompt: 'Ask Chico about Anakha’s AI projects, university ranks, or skills.',
    tourTitle: '01 · Overview',
    tourSummary:
      'MSc AI postgraduate (University 3rd Rank) bridging Electronics foundations with applied ML & NLP.',
  },
  {
    id: 'about',
    shortLabel: 'About',
    prompt: 'Explore how Electronics hardware rigor powers Anakha’s AI systems.',
    tourTitle: '02 · Interdisciplinary Profile',
    tourSummary:
      'Hands-on research spanning real-time IoT telemetry, transformer risk detection, and full-stack platforms.',
  },
  {
    id: 'education',
    shortLabel: 'Path',
    prompt: 'Two university ranks across AI postgraduate & Electronics degrees.',
    tourTitle: '03 · Academic Path',
    tourSummary:
      'University 3rd Rank in MSc Artificial Intelligence & 7th Rank in BSc Electronics.',
  },
  {
    id: 'skills',
    shortLabel: 'Stack',
    prompt: 'Ask about Python, Transformers, BERT, LoRa, Flask, or React.',
    tourTitle: '04 · Technical Stack',
    tourSummary:
      'Core stack spanning Python, scikit-learn, Hugging Face Transformers, spaCy, Arduino, and React.',
  },
  {
    id: 'projects',
    shortLabel: 'Works',
    prompt: 'Ask about ContextIQ, QuadBite, or K-DISC winning IoT builds.',
    tourTitle: '05 · Featured Projects',
    tourSummary:
      '6 real-world AI, NLP, IoT telemetry, and hyperlocal web platforms with full GitHub repositories.',
  },
  {
    id: 'github-activity',
    shortLabel: 'GitHub',
    prompt: 'Live repository activity and open-source code from @anaakhaa.',
    tourTitle: '06 · GitHub Activity',
    tourSummary:
      'Live commit metrics and public repositories synced directly from GitHub.',
  },
  {
    id: 'ai-lab',
    shortLabel: 'AI Lab',
    prompt: 'Try the Minimax Connect-4 AI or Live Speech Translator.',
    tourTitle: '07 · Interactive AI Lab',
    tourSummary:
      'Interactive Alpha-Beta Connect-4 search engine and real-time multilingual speech translator.',
  },
  {
    id: 'certifications',
    shortLabel: 'Certs',
    prompt: `${CERTIFICATIONS.length} verified badges & certifications from Google, Infosys, and more.`,
    tourTitle: '08 · Certifications',
    tourSummary:
      'Google Generative AI badges, Infosys Springboard courses, Coursera ML specializations, and more.',
  },
  {
    id: 'experience',
    shortLabel: 'Teaching',
    prompt: 'Academic workshops delivered on IoT trends, AI, and ML.',
    tourTitle: '09 · Academic Experience',
    tourSummary:
      'Resource Person leading hands-on undergraduate workshops in IoT and Artificial Intelligence.',
  },
  {
    id: 'achievements',
    shortLabel: 'Honors',
    prompt: 'K-DISC District & State Winner, NASA Space Apps, and NSS leadership.',
    tourTitle: '10 · Honors & Awards',
    tourSummary:
      'State-level innovation awards, global hackathon participation, and university academic honors.',
  },
  {
    id: 'endorsements',
    shortLabel: 'Notes',
    prompt: 'Read mentor and peer endorsements or leave feedback.',
    tourTitle: '11 · Endorsements',
    tourSummary:
      'Verified colleague, mentor, and collaborator feedback stored securely in Firestore.',
  },
  {
    id: 'contact',
    shortLabel: 'Contact',
    prompt: 'Open to remote AI/ML roles & global relocation—say hello.',
    tourTitle: '12 · Connect & vCard',
    tourSummary:
      'Send an inquiry, copy email, or download Anakha’s vCard (.vcf) and QR code.',
  },
];

const TOUR_STOP_IDS = [
  'home',
  'about',
  'education',
  'projects',
  'ai-lab',
  'experience',
  'contact',
];

interface GuideTopic {
  id: string;
  label: string;
  answer: string;
  actionLabel: string;
  keywords: string;
  onAction: () => void;
}

type IslandMode = 'menu' | 'tour' | 'ask';

function scrollToSection(sectionId: string, reducedMotion: boolean) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}

export const FloatingGuideIsland: React.FC<FloatingGuideIslandProps> = ({
  personalInfo,
  soundEnabled = true,
  mascotEnabled,
  reducedMotion,
  onOpenResume,
  onSelectProject,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState<IslandMode>('menu');
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tourStep, setTourStep] = useState(0);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [isSleeping, setIsSleeping] = useState(false);
  const [collapsedWidth, setCollapsedWidth] = useState(148);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const pillSizerRef = useRef<HTMLDivElement | null>(null);
  const eyesRef = useRef<HTMLDivElement | null>(null);
  const leftPupilRef = useRef<HTMLSpanElement | null>(null);
  const rightPupilRef = useRef<HTMLSpanElement | null>(null);
  const isSleepingRef = useRef(false);
  const hoverCloseTimerRef = useRef<number | undefined>(undefined);

  const currentSection = PORTFOLIO_SECTIONS[activeSectionIndex] || PORTFOLIO_SECTIONS[0];

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.clearTimeout(hoverCloseTimerRef.current);
    };
  }, []);

  useLayoutEffect(() => {
    if (!pillSizerRef.current) return;
    const measured = Math.ceil(pillSizerRef.current.getBoundingClientRect().width) + 2;
    if (measured > 100) {
      setCollapsedWidth(measured);
    }
  }, [currentSection.shortLabel]);

  // Idle sleep detector: after 1 minute (60,000ms) without mouse movement, scrolling, or interaction,
  // eyes smoothly close into sleeping slits with floating 'z' indicators and cartoon snore mimimi sound.
  useEffect(() => {
    if (!mascotEnabled || reducedMotion || typeof window === 'undefined') {
      isSleepingRef.current = false;
      setIsSleeping(false);
      return;
    }

    const IDLE_SLEEP_MS = 60_000; // 1 minute
    let idleTimer: number | undefined;

    const enterSleep = () => {
      if (!isSleepingRef.current) {
        isSleepingRef.current = true;
        setIsSleeping(true);
        if (soundEnabled) {
          studioAudio.playSleep();
        }
      }
    };

    const wakeUp = () => {
      if (isSleepingRef.current) {
        isSleepingRef.current = false;
        setIsSleeping(false);
        if (soundEnabled) {
          studioAudio.playWake();
        }
      }
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(enterSleep, IDLE_SLEEP_MS);
    };

    idleTimer = window.setTimeout(enterSleep, IDLE_SLEEP_MS);

    const events = ['mousemove', 'scroll', 'keydown', 'touchstart', 'click'];
    events.forEach((evt) => window.addEventListener(evt, wakeUp, { passive: true }));

    return () => {
      window.clearTimeout(idleTimer);
      events.forEach((evt) => window.removeEventListener(evt, wakeUp));
    };
  }, [mascotEnabled, reducedMotion, soundEnabled]);

  // Periodic cartoon "*Snore* Mimimimimimimi" audio while in sleep state
  useEffect(() => {
    if (!isSleeping || !mascotEnabled || reducedMotion || !soundEnabled) return;
    const snoozeTimer = window.setInterval(() => {
      studioAudio.playSnooze();
    }, 5500);
    return () => window.clearInterval(snoozeTimer);
  }, [isSleeping, mascotEnabled, reducedMotion, soundEnabled]);

  // Track scroll position -> current section label + circular progress ring
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);

      const probe = scrollTop + window.innerHeight * 0.32;
      let matchedIndex = 0;
      for (let i = 0; i < PORTFOLIO_SECTIONS.length; i++) {
        const el = document.getElementById(PORTFOLIO_SECTIONS[i].id);
        if (el && probe >= el.offsetTop) {
          matchedIndex = i;
        }
      }
      setActiveSectionIndex(matchedIndex);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  // Cursor-tracking pupils
  useEffect(() => {
    if (!mascotEnabled || reducedMotion || typeof window === 'undefined') {
      if (leftPupilRef.current) leftPupilRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      if (rightPupilRef.current) rightPupilRef.current.style.transform = 'translate3d(0px, 0px, 0)';
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      const el = eyesRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(Math.hypot(dx, dy) / 70, 1) * 2.8;
      targetX = Math.cos(angle) * dist;
      targetY = Math.sin(angle) * dist;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.2;
      curY += (targetY - curY) * 0.2;
      const tx = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = tx;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = tx;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [mascotEnabled, reducedMotion]);

  // Organic blink
  useEffect(() => {
    if (!mascotEnabled || reducedMotion) return;
    const intervalId = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 130);
    }, 4200);
    return () => window.clearInterval(intervalId);
  }, [mascotEnabled, reducedMotion]);

  // Collapse on Escape or outside click
  useEffect(() => {
    if (!expanded) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false);
        setMode('menu');
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setExpanded(false);
        setMode('menu');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [expanded]);

  const guideTopics = useMemo<GuideTopic[]>(() => {
    const contextIq = PROJECTS.find((p) => p.id === 'project-5');
    const quadBite = PROJECTS.find((p) => p.id === 'project-6');
    const kdiscBus = PROJECTS.find((p) => p.id === 'project-3');

    return [
      {
        id: 'topic-ranks',
        label: 'Education & Ranks',
        answer: `${EDUCATION[0].degree} (${EDUCATION[0].rank}, ${EDUCATION[0].period}) at ${EDUCATION[0].institution}, plus ${EDUCATION[1].degree} (${EDUCATION[1].rank}).`,
        actionLabel: 'Go to Education',
        keywords: 'education degree rank university msc bsc saintgits electronics ai',
        onAction: () => {
          scrollToSection('education', reducedMotion);
          setExpanded(false);
          setMode('menu');
        },
      },
      {
        id: 'topic-contextiq',
        label: 'ContextIQ (NLP)',
        answer:
          contextIq?.description ||
          'Transformer-based risk & contextual harm detection using BERT, RoBERTa, and Stanza.',
        actionLabel: 'Inspect ContextIQ',
        keywords: 'contextiq nlp bert roberta transformers risk detection featured',
        onAction: () => {
          if (contextIq) onSelectProject(contextIq);
          setExpanded(false);
          setMode('menu');
        },
      },
      {
        id: 'topic-quadbite',
        label: 'QuadBite Platform',
        answer:
          quadBite?.description ||
          'Hyperlocal campus food & tiffin delivery platform built with React, TypeScript, Firebase, and Google Maps.',
        actionLabel: 'Inspect QuadBite',
        keywords: 'quadbite firebase react typescript google maps campus delivery',
        onAction: () => {
          if (quadBite) onSelectProject(quadBite);
          setExpanded(false);
          setMode('menu');
        },
      },
      {
        id: 'topic-iot',
        label: 'IoT & K-DISC Award',
        answer: `${ACHIEVEMENTS[2].title} (${ACHIEVEMENTS[2].organization}) for the RFID Bus Monitoring System, alongside LoRa agriculture and air pollution ML telemetry.`,
        actionLabel: 'Inspect Bus System',
        keywords: 'iot hardware lora arduino rfid k-disc winner flask bus sensors',
        onAction: () => {
          if (kdiscBus) onSelectProject(kdiscBus);
          else scrollToSection('projects', reducedMotion);
          setExpanded(false);
          setMode('menu');
        },
      },
      {
        id: 'topic-stack',
        label: 'Core AI Stack',
        answer: `Languages: ${SKILLS_CATEGORIES.programming.join(', ')}. AI/ML & Tech: ${SKILLS_CATEGORIES.aiMl.slice(0, 4).join(', ')}, ${SKILLS_CATEGORIES.additionalTech.slice(0, 5).join(', ')}.`,
        actionLabel: 'View All Skills',
        keywords: 'skills stack python pytorch tensorflow spacy huggingface react',
        onAction: () => {
          scrollToSection('skills', reducedMotion);
          setExpanded(false);
          setMode('menu');
        },
      },
      {
        id: 'topic-experience',
        label: 'Academic Experience',
        answer: `${EXPERIENCE[0].role} at ${EXPERIENCE[0].institution} (${EXPERIENCE[0].period}) delivering workshops on IoT, AI, and Machine Learning.`,
        actionLabel: 'View Experience',
        keywords: 'academic experience workshops resource person teaching',
        onAction: () => {
          scrollToSection('experience', reducedMotion);
          setExpanded(false);
          setMode('menu');
        },
      },
      {
        id: 'topic-availability',
        label: 'Roles & Relocation',
        answer: `Based in ${personalInfo.location} · Availability: ${personalInfo.availability}. Open to AI, ML, NLP, and Intelligent Systems roles worldwide.`,
        actionLabel: 'Open Resume',
        keywords: 'relocation availability notice period location remote hire',
        onAction: () => {
          onOpenResume();
          setExpanded(false);
          setMode('menu');
        },
      },
    ];
  }, [onOpenResume, onSelectProject, personalInfo.availability, personalInfo.location, reducedMotion]);

  const activeTopic =
    guideTopics.find((t) => t.id === selectedTopicId) || guideTopics[0];

  const tourSection =
    PORTFOLIO_SECTIONS.find((s) => s.id === TOUR_STOP_IDS[tourStep]) ||
    PORTFOLIO_SECTIONS[0];

  const handleOpenIsland = () => {
    window.clearTimeout(hoverCloseTimerRef.current);
    if (isSleepingRef.current) {
      isSleepingRef.current = false;
      setIsSleeping(false);
      if (soundEnabled) studioAudio.playWake();
    } else if (!expanded && soundEnabled) {
      studioAudio.playPop();
    }
    if (!expanded) {
      setExpanded(true);
      setMode('menu');
    }
  };

  const handleScheduleClose = () => {
    window.clearTimeout(hoverCloseTimerRef.current);
    if (mode !== 'menu') return;
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setExpanded(false);
    }, 140);
  };

  const handleStartTour = () => {
    if (soundEnabled) studioAudio.playPop();
    setMode('tour');
    setTourStep(0);
    scrollToSection(TOUR_STOP_IDS[0], reducedMotion);
  };

  const handleTourMove = (delta: number) => {
    if (soundEnabled) studioAudio.playTick();
    const nextStep =
      (tourStep + delta + TOUR_STOP_IDS.length) % TOUR_STOP_IDS.length;
    setTourStep(nextStep);
    scrollToSection(TOUR_STOP_IDS[nextStep], reducedMotion);
  };

  const handleEmailQuickAction = () => {
    if (soundEnabled) studioAudio.playPing();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(personalInfo.email).catch(() => undefined);
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
    scrollToSection('contact', reducedMotion);
  };

  if (!mascotEnabled) return null;

  const ringRadius = 11;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset =
    ringCircumference * (1 - Math.max(0.08, scrollProgress));
  const expandedWidth = Math.min(366, Math.max(296, viewportWidth - 24));

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 min-[520px]:bottom-auto min-[520px]:top-2 z-[55] print:hidden"
    >
      {/* Hidden natural-width sizer for exact collapsed pill width across all section labels */}
      <div
        ref={pillSizerRef}
        aria-hidden="true"
        className="fixed -top-40 left-0 invisible pointer-events-none inline-flex items-center justify-between gap-2.5 px-2.5 py-1.5 whitespace-nowrap"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1 px-2 py-1.5 rounded-full border border-transparent shrink-0">
            <span className="w-4 h-4" />
            <span className="w-4 h-4" />
          </div>
          <span className="text-[13px] font-bold tracking-tight pr-1">
            {currentSection.shortLabel}
          </span>
        </div>
        <span className="w-7 h-7 shrink-0" />
      </div>

      <motion.div
        initial={false}
        animate={{
          width: expanded ? expandedWidth : collapsedWidth,
          borderRadius: expanded ? 26 : 22,
          paddingLeft: expanded ? 16 : 10,
          paddingRight: expanded ? 16 : 10,
          paddingTop: expanded ? 14 : 6,
          paddingBottom: expanded ? 16 : 6,
        }}
        transition={
          reducedMotion
            ? { duration: 0.01 }
            : {
                type: 'spring',
                stiffness: 440,
                damping: 32,
                mass: 0.85,
              }
        }
        style={{ transformOrigin: 'top center' }}
        onMouseEnter={handleOpenIsland}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'touch') handleOpenIsland();
        }}
        onMouseLeave={handleScheduleClose}
        onClick={() => {
          if (!expanded) handleOpenIsland();
        }}
        role={expanded ? 'region' : 'button'}
        tabIndex={expanded ? -1 : 0}
        onKeyDown={(e) => {
          if (!expanded && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            handleOpenIsland();
          }
        }}
        aria-expanded={expanded}
        aria-label={
          expanded
            ? "Chico · Anakha's interactive portfolio guide"
            : `Chico · Currently viewing ${currentSection.shortLabel}`
        }
        data-cursor-label="Chico"
        className={`bg-[#0B0B0D] text-white border border-black/25 dark:border-white/15 select-none ${
          expanded
            ? 'shadow-[0_24px_60px_-14px_rgba(0,0,0,0.65)]'
            : 'cursor-pointer shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] hover:shadow-[0_16px_36px_-8px_rgba(37,99,235,0.35)]'
        }`}
      >
        {/* Top Row: Persistent Eyes Capsule + Title (Intro / Chico) + Progress Ring */}
        <div
          className={`flex items-center justify-between gap-2.5 ${
            expanded ? 'mb-3' : ''
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Expressive Cursor-Tracking Eyes Capsule with Smooth Sleep Slits */}
            <div
              ref={eyesRef}
              title={
                isSleeping
                  ? 'Chico is sleeping · Move cursor or scroll to wake'
                  : 'Chico · Active guide'
              }
              className="relative flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#191A1F] border border-white/10 shrink-0"
            >
              {/* Animated Floating 'z' Sleep Indicators */}
              <AnimatePresence>
                {isSleeping && (
                  <>
                    <motion.span
                      key="sleep-z-1"
                      initial={{ opacity: 0, y: 2, scale: 0.6 }}
                      animate={{
                        opacity: [0, 1, 1, 0],
                        y: [0, -4, -8, -12],
                        x: [0, 4, 7, 10],
                        scale: [0.65, 0.95, 1.15, 1.25],
                      }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      className="absolute -top-1.5 left-7 text-[11px] font-mono font-bold text-[#FACC15] select-none pointer-events-none z-10"
                    >
                      z
                    </motion.span>
                    <motion.span
                      key="sleep-z-2"
                      initial={{ opacity: 0, y: 2, scale: 0.5 }}
                      animate={{
                        opacity: [0, 0.9, 0.9, 0],
                        y: [1, -3, -7, -10],
                        x: [2, 5, 9, 12],
                        scale: [0.5, 0.8, 1.0, 1.1],
                      }}
                      transition={{
                        duration: 2.4,
                        delay: 1.15,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                      className="absolute -top-1 left-8 text-[9px] font-mono font-bold text-[#FDE047] select-none pointer-events-none z-10"
                    >
                      z
                    </motion.span>
                  </>
                )}
              </AnimatePresence>

              {/* Left Eye smoothly closing into sleeping slit */}
              <span className="w-4 h-4 flex items-center justify-center">
                <span
                  className={`rounded-full flex items-center justify-center relative overflow-hidden transition-all duration-300 ease-in-out ${
                    isSleeping
                      ? 'w-3.5 h-[2.5px] bg-[#9CA3AF]'
                      : 'w-4 h-4 bg-white'
                  }`}
                >
                  <span
                    ref={leftPupilRef}
                    className={`w-2 rounded-full bg-[#0E172A] relative flex items-start justify-end p-[1.5px] transition-all duration-150 ${
                      isSleeping
                        ? 'opacity-0 h-0 scale-y-0'
                        : blinking
                        ? 'opacity-100 h-0.5'
                        : 'opacity-100 h-2'
                    }`}
                  >
                    <span className="w-0.5 h-0.5 rounded-full bg-white" />
                  </span>
                </span>
              </span>

              {/* Right Eye smoothly closing into sleeping slit */}
              <span className="w-4 h-4 flex items-center justify-center">
                <span
                  className={`rounded-full flex items-center justify-center relative overflow-hidden transition-all duration-300 ease-in-out ${
                    isSleeping
                      ? 'w-3.5 h-[2.5px] bg-[#9CA3AF]'
                      : 'w-4 h-4 bg-white'
                  }`}
                >
                  <span
                    ref={rightPupilRef}
                    className={`w-2 rounded-full bg-[#0E172A] relative flex items-start justify-end p-[1.5px] transition-all duration-150 ${
                      isSleeping
                        ? 'opacity-0 h-0 scale-y-0'
                        : blinking
                        ? 'opacity-100 h-0.5'
                        : 'opacity-100 h-2'
                    }`}
                  >
                    <span className="w-0.5 h-0.5 rounded-full bg-white" />
                  </span>
                </span>
              </span>
            </div>

            {/* Title: Section label when collapsed, Chico + subtitle when expanded */}
            <div className="min-w-0">
              {!expanded ? (
                <span className="text-[13px] font-bold tracking-tight text-white pr-1 whitespace-nowrap">
                  {currentSection.shortLabel}
                </span>
              ) : (
                <div>
                  <div className="text-sm font-bold leading-tight text-white whitespace-nowrap">
                    Chico
                  </div>
                  <div className="text-xs text-[#9CA3AF] truncate">
                    Anakha&apos;s guide · {currentSection.shortLabel}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Top-Right Circular Progress Ring (acts as close button when expanded) */}
          <div className="flex items-center shrink-0">
            {expanded ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (soundEnabled) studioAudio.playTick();
                  setExpanded(false);
                  setMode('menu');
                }}
                aria-label="Collapse Chico"
                title="Collapse"
                className="relative w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <svg
                  className="w-7 h-7 -rotate-90"
                  viewBox="0 0 28 28"
                  aria-hidden="true"
                >
                  <circle
                    cx="14"
                    cy="14"
                    r={ringRadius}
                    fill="none"
                    stroke="#27272A"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="14"
                    cy="14"
                    r={ringRadius}
                    fill="none"
                    stroke="#FDE047"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringDashOffset}
                    style={{ transition: 'stroke-dashoffset 140ms linear' }}
                  />
                </svg>
                {mode !== 'menu' && (
                  <X className="w-3 h-3 text-[#9CA3AF] absolute" />
                )}
              </button>
            ) : (
              <span className="relative w-7 h-7 flex items-center justify-center shrink-0">
                <svg
                  className="w-7 h-7 -rotate-90"
                  viewBox="0 0 28 28"
                  aria-hidden="true"
                >
                  <circle
                    cx="14"
                    cy="14"
                    r={ringRadius}
                    fill="none"
                    stroke="#27272A"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="14"
                    cy="14"
                    r={ringRadius}
                    fill="none"
                    stroke="#FDE047"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringDashOffset}
                    style={{ transition: 'stroke-dashoffset 140ms linear' }}
                  />
                </svg>
              </span>
            )}
          </div>
        </div>

        {/* Expanded Body Content */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="island-expanded-body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0.01 }
                  : {
                      height: { duration: 0.22, ease: STANDARD_EASE },
                      opacity: { duration: 0.16, ease: STANDARD_EASE },
                    }
              }
              className="overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {mode === 'menu' && (
                  <motion.div
                    key="island-menu"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: STANDARD_EASE }}
                  >
                    <p className="text-[13px] text-[#E5E7EB] leading-snug mb-3.5 px-0.5">
                      {currentSection.prompt}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleStartTour}
                        data-cursor-label="Tour"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#F3F4F6] text-[#0E0E10] text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Take the tour</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (soundEnabled) studioAudio.playPop();
                          setMode('ask');
                          setSelectedTopicId(guideTopics[0].id);
                        }}
                        data-cursor-label="Ask"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Ask Chico</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleEmailQuickAction}
                        data-cursor-label="Email"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#23252A] hover:bg-[#2E3138] text-white text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        {copiedEmail ? (
                          <Check className="w-3 h-3 text-[#22C55E]" />
                        ) : (
                          <Mail className="w-3 h-3" />
                        )}
                        <span>{copiedEmail ? 'Copied!' : 'Email'}</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {mode === 'tour' && (
                  <motion.div
                    key="island-tour"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: STANDARD_EASE }}
                    className="space-y-3"
                  >
                    <div className="rounded-2xl bg-[#16181D] border border-white/10 p-3">
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#FACC15] mb-1">
                        <span>{tourSection.tourTitle}</span>
                        <span className="tabular-nums text-[#9CA3AF]">
                          {tourStep + 1} / {TOUR_STOP_IDS.length}
                        </span>
                      </div>
                      <p className="text-xs text-[#E5E7EB] leading-relaxed">
                        {tourSection.tourSummary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleTourMove(-1)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#23252A] hover:bg-[#2E3138] text-xs font-semibold text-white transition-colors"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                          <span>Prev</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTourMove(1)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F3F4F6] text-[#0E0E10] text-xs font-bold transition-colors"
                        >
                          <span>Next stop</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (soundEnabled) studioAudio.playTick();
                          setMode('menu');
                        }}
                        className="text-xs font-medium text-[#9CA3AF] hover:text-white px-2 py-1 transition-colors"
                      >
                        Back
                      </button>
                    </div>
                  </motion.div>
                )}

                {mode === 'ask' && (
                  <motion.div
                    key="island-ask"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: STANDARD_EASE }}
                    className="space-y-2.5"
                  >
                    {/* Topic selector buttons */}
                    <div className="flex flex-wrap gap-1.5">
                      {guideTopics.map((topic) => {
                        const isActive = activeTopic.id === topic.id;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => {
                              if (soundEnabled) studioAudio.playTick();
                              setSelectedTopicId(topic.id);
                            }}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                              isActive
                                ? 'bg-[#2563EB] text-white'
                                : 'bg-[#191A1F] text-[#D1D5DB] hover:bg-[#23252A] border border-white/10'
                            }`}
                          >
                            {topic.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected topic answer */}
                    <div className="rounded-2xl bg-[#16181D] border border-white/10 p-3 space-y-2">
                      <p className="text-xs text-[#E5E7EB] leading-relaxed">
                        {activeTopic.answer}
                      </p>
                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (soundEnabled) studioAudio.playPop();
                            activeTopic.onAction();
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#60A5FA] hover:text-white transition-colors"
                        >
                          <span>{activeTopic.actionLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (soundEnabled) studioAudio.playTick();
                            setMode('menu');
                          }}
                          className="text-[11px] text-[#9CA3AF] hover:text-white transition-colors"
                        >
                          Back
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

