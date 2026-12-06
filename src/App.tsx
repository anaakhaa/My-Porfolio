import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { Edit3, LogOut, ShieldCheck, Inbox } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { Hero } from './components/Hero';
import { MarqueeBanner } from './components/MarqueeBanner';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { GitHubActivity } from './components/GitHubActivity';
import { AILabSection } from './components/AILabSection';
import { Certifications } from './components/Certifications';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { EndorsementsSection } from './components/EndorsementsSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { EditProfileModal } from './components/EditProfileModal';
import { OwnerAuthModal } from './components/OwnerAuthModal';
import { ConnectFourGameModal } from './components/ConnectFourGameModal';
import { LiveTranslatorModal } from './components/LiveTranslatorModal';
import {
  DailyAIPulseModal,
  type AiPulseFilter,
  type AiPulsePayloadClient,
} from './components/DailyAIPulseModal';
import { OwnerInboxModal } from './components/OwnerInboxModal';
import { ProjectModal } from './components/ProjectModal';
import { FloatingGuideIsland } from './components/FloatingGuideIsland';
import { TheEndModal } from './components/TheEndModal';
import { TactileCursor } from './components/TactileCursor';
import { DEFAULT_PERSONAL_INFO, PersonalInfo, Project } from './data/portfolioData';
import {
  auth,
  db,
  OperationType,
  isVerifiedOwnerUser,
  handleFirestoreError,
} from './firebase';
import { useTheme } from './hooks/useTheme';
import { studioAudio } from './utils/studioAudio';

export default function App() {
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(DEFAULT_PERSONAL_INFO);
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [ownerAuthModalOpen, setOwnerAuthModalOpen] = useState(false);
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);
  const [ownerInboxModalOpen, setOwnerInboxModalOpen] = useState(false);
  const [gameModalOpen, setGameModalOpen] = useState(false);
  const [translatorModalOpen, setTranslatorModalOpen] = useState(false);
  const [aiPulseModalOpen, setAiPulseModalOpen] = useState(false);
  const [aiPulseInitialFilter, setAiPulseInitialFilter] = useState<AiPulseFilter>('all');
  const [aiPulseData, setAiPulseData] = useState<AiPulsePayloadClient | null>(null);
  const [aiPulseLoading, setAiPulseLoading] = useState(true);
  const [aiPulseRefreshing, setAiPulseRefreshing] = useState(false);
  const [aiPulseError, setAiPulseError] = useState<string | null>(null);
  const [theEndModalOpen, setTheEndModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { isDark, toggleTheme } = useTheme();
  const isOwner = isVerifiedOwnerUser(currentUser);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem('portfolio_sound') !== 'false';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('portfolio_reduced_motion') === 'true';
  });

  const [mascotEnabled, setMascotEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem('portfolio_mascot') !== 'false';
  });

  const [cursorEnabled, setCursorEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem('portfolio_cursor') !== 'false';
  });

  useEffect(() => {
    studioAudio.setEnabled(soundEnabled);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('portfolio_sound', String(soundEnabled));
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('portfolio_reduced_motion', String(reducedMotion));
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('portfolio_mascot', String(mascotEnabled));
    }
  }, [mascotEnabled]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('portfolio_cursor', String(cursorEnabled));
    }
  }, [cursorEnabled]);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      studioAudio.setEnabled(next);
      if (next) studioAudio.playPop();
      return next;
    });
  };

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => !prev);
  };

  const toggleMascot = () => {
    setMascotEnabled((prev) => {
      const next = !prev;
      if (next) studioAudio.playPing();
      else studioAudio.playTick();
      return next;
    });
  };

  const toggleCursor = () => {
    setCursorEnabled((prev) => {
      const next = !prev;
      studioAudio.playTick();
      return next;
    });
  };

  const loadAiPulse = async (forceRefresh = false) => {
    if (forceRefresh) {
      setAiPulseRefreshing(true);
    } else {
      setAiPulseLoading(true);
    }
    setAiPulseError(null);

    try {
      const response = await fetch(forceRefresh ? '/api/ai-pulse?refresh=1' : '/api/ai-pulse');
      if (!response.ok) {
        throw new Error('Unable to load today’s AI pulse right now.');
      }
      const payload = (await response.json()) as AiPulsePayloadClient;
      setAiPulseData(payload);
    } catch (err) {
      setAiPulseError(
        err instanceof Error ? err.message : 'Unable to load today’s AI pulse right now.'
      );
    } finally {
      setAiPulseLoading(false);
      setAiPulseRefreshing(false);
    }
  };

  useEffect(() => {
    void loadAiPulse(false);
  }, []);

  // Track Firebase Google Auth state (visitors can sign in for endorsements/phrasebook; owner unlocks studio tools)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  // Open owner login prompt cleanly if ?owner=1 or #owner is visited
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('owner') === '1' || window.location.hash === '#owner') {
      setOwnerAuthModalOpen(true);
    }
  }, []);

  // Subscribe to live Firestore portfolio profile updates once auth initializes
  useEffect(() => {
    if (!authReady) return;

    const profileRef = doc(db, 'portfolio', 'profile');
    const unsubscribe = onSnapshot(
      profileRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          const legacyTitles = new Set([
            'Artificial Intelligence Postgraduate & Machine Learning Specialist',
            'Artificial Intelligence Postgraduate & Intelligent Systems Developer',
          ]);
          const resolvedTitle =
            typeof data.title === 'string' && !legacyTitles.has(data.title.trim())
              ? data.title
              : DEFAULT_PERSONAL_INFO.title;

          setPersonalInfo({
            name: typeof data.name === 'string' ? data.name : DEFAULT_PERSONAL_INFO.name,
            title: resolvedTitle,
            tagline: typeof data.tagline === 'string' ? data.tagline : DEFAULT_PERSONAL_INFO.tagline,
            summary: typeof data.summary === 'string' ? data.summary : DEFAULT_PERSONAL_INFO.summary,
            email: typeof data.email === 'string' ? data.email : DEFAULT_PERSONAL_INFO.email,
            phone: typeof data.phone === 'string' ? data.phone : DEFAULT_PERSONAL_INFO.phone,
            location: typeof data.location === 'string' ? data.location : DEFAULT_PERSONAL_INFO.location,
            nationality:
              typeof data.nationality === 'string'
                ? data.nationality
                : DEFAULT_PERSONAL_INFO.nationality,
            dob: typeof data.dob === 'string' ? data.dob : DEFAULT_PERSONAL_INFO.dob,
            availability:
              typeof data.availability === 'string'
                ? data.availability
                : DEFAULT_PERSONAL_INFO.availability,
            linkedin: typeof data.linkedin === 'string' ? data.linkedin : DEFAULT_PERSONAL_INFO.linkedin,
            github: typeof data.github === 'string' ? data.github : DEFAULT_PERSONAL_INFO.github,
            resumePath:
              typeof data.resumePath === 'string'
                ? data.resumePath
                : DEFAULT_PERSONAL_INFO.resumePath,
          });
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, 'portfolio/profile');
      }
    );

    return () => unsubscribe();
  }, [authReady]);

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="min-h-screen bg-white dark:bg-[#0B0D10] text-[#111317] dark:text-[#F8F9FA] selection:bg-[#DBEAFE] selection:text-[#111317] dark:selection:bg-[#2563EB] dark:selection:text-white transition-colors duration-300">
        {/* Desktop Tactile Cursor Ring */}
        <TactileCursor disabled={reducedMotion || !cursorEnabled} />

        {/* Top-of-Viewport Section Scroll Progress Indicator */}
        <ScrollProgressBar />

        {/* Navigation Bar */}
        <Navbar
          onOpenResume={() => setResumeModalOpen(true)}
          personalInfo={personalInfo}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={toggleReducedMotion}
          mascotEnabled={mascotEnabled}
          onToggleMascot={toggleMascot}
          cursorEnabled={cursorEnabled}
          onToggleCursor={toggleCursor}
        />

        {/* Main Content Sections with native scroll-triggered choreography */}
        <main>
          <Hero
            onOpenResume={() => setResumeModalOpen(true)}
            personalInfo={personalInfo}
            soundEnabled={soundEnabled}
            onToggleSound={toggleSound}
            reducedMotion={reducedMotion}
            onToggleReducedMotion={toggleReducedMotion}
            mascotEnabled={mascotEnabled}
            onToggleMascot={toggleMascot}
            cursorEnabled={cursorEnabled}
            onToggleCursor={toggleCursor}
          />

          <MarqueeBanner />

          <About />

          <Education />

          <Skills />

          <Projects onSelectProject={setSelectedProject} />

          <GitHubActivity personalInfo={personalInfo} />

          <AILabSection
            onLaunchGame={() => setGameModalOpen(true)}
            onLaunchTranslator={() => setTranslatorModalOpen(true)}
            aiPulseData={aiPulseData}
            aiPulseLoading={aiPulseLoading}
            aiPulseError={aiPulseError}
            onOpenAiPulse={(filter = 'all') => {
              setAiPulseInitialFilter(filter);
              setAiPulseModalOpen(true);
            }}
            onRetryAiPulse={() => {
              void loadAiPulse(true);
            }}
          />

          <Certifications />

          <Experience />

          <Achievements />

          <EndorsementsSection user={currentUser} />

          <Contact
            onOpenResume={() => setResumeModalOpen(true)}
            personalInfo={personalInfo}
          />
        </main>

        {/* Footer */}
        <Footer
          personalInfo={personalInfo}
          isOwner={isOwner}
          onOpenOwnerAuth={() => setOwnerAuthModalOpen(true)}
          onOpenWrapUp={() => setTheEndModalOpen(true)}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          mascotEnabled={mascotEnabled}
          onToggleMascot={toggleMascot}
          cursorEnabled={cursorEnabled}
          onToggleCursor={toggleCursor}
        />

        {/* Floating Dynamic-Island Portfolio Guide */}
        <FloatingGuideIsland
          personalInfo={personalInfo}
          soundEnabled={soundEnabled}
          mascotEnabled={mascotEnabled}
          reducedMotion={reducedMotion}
          onOpenResume={() => setResumeModalOpen(true)}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* Floating Scroll-to-Top Button (appears after scrolling past Hero) */}
        <ScrollToTopButton elevateAboveOwnerBar={isOwner} />

        {/* Floating Owner Studio Bar (visible strictly to authenticated owner) */}
        {isOwner && (
          <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-white/95 dark:bg-[#12151A]/95 backdrop-blur-md border border-[#E5E7EB] dark:border-[#222730] rounded-2xl p-2 shadow-xl">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 text-xs font-semibold text-[#16A34A] dark:text-[#22C55E]">
              <ShieldCheck className="w-4 h-4" />
              <span>Owner Mode</span>
            </div>
            <button
              onClick={() => setOwnerInboxModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8F9FA] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#111317] dark:text-[#F8F9FA] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-xs font-bold transition-colors"
            >
              <Inbox className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
              <span>Inbox</span>
            </button>
            <button
              onClick={() => setEditProfileModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white text-xs font-bold shadow-sm transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Live Portfolio</span>
            </button>
            <button
              onClick={() => void signOut(auth)}
              className="p-2 rounded-xl bg-[#F8F9FA] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#DC2626] dark:hover:text-[#EF4444] hover:border-[#FECACA] dark:hover:border-[#991B1B] transition-colors"
              title="Sign Out"
              aria-label="Sign out owner session"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Resume PDF Modal */}
        <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />

        {/* Owner Google Auth Modal */}
        <OwnerAuthModal
          isOpen={ownerAuthModalOpen}
          onClose={() => setOwnerAuthModalOpen(false)}
          user={currentUser}
          authError={authError}
          onClearAuthError={() => setAuthError(null)}
          onOpenEditor={() => setEditProfileModalOpen(true)}
        />

        {/* Owner-Only Live Profile Editor Modal */}
        {isOwner && (
          <>
            <EditProfileModal
              isOpen={editProfileModalOpen}
              onClose={() => setEditProfileModalOpen(false)}
              personalInfo={personalInfo}
              onUpdate={(updated) => setPersonalInfo(updated)}
              user={currentUser}
            />
            <OwnerInboxModal
              isOpen={ownerInboxModalOpen}
              onClose={() => setOwnerInboxModalOpen(false)}
              user={currentUser}
            />
          </>
        )}

        {/* Minimax Connect-4 Interactive AI Arena */}
        <ConnectFourGameModal
          isOpen={gameModalOpen}
          onClose={() => setGameModalOpen(false)}
        />

        {/* Live Speech-to-Speech Recruiter Translator */}
        <LiveTranslatorModal
          isOpen={translatorModalOpen}
          onClose={() => setTranslatorModalOpen(false)}
          user={currentUser}
        />

        {/* Daily AI Pulse Digest Modal */}
        <DailyAIPulseModal
          isOpen={aiPulseModalOpen}
          onClose={() => setAiPulseModalOpen(false)}
          data={aiPulseData}
          loading={aiPulseLoading}
          refreshing={aiPulseRefreshing}
          error={aiPulseError}
          initialFilter={aiPulseInitialFilter}
          onRefresh={() => {
            void loadAiPulse(true);
          }}
        />

        {/* Shared Project Detail Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        {/* End-of-Page Wrap-Up Modal */}
        <TheEndModal
          isOpen={theEndModalOpen}
          onOpenAuto={() => setTheEndModalOpen(true)}
          onClose={() => setTheEndModalOpen(false)}
          reducedMotion={reducedMotion}
          onOpenResume={() => setResumeModalOpen(true)}
          onSelectProject={(project) => setSelectedProject(project)}
          onLaunchGame={() => setGameModalOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}
