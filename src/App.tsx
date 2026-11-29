import React, { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { Edit3, LogOut, ShieldCheck } from 'lucide-react';
import { Navbar } from './components/Navbar';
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
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { EditProfileModal } from './components/EditProfileModal';
import { OwnerAuthModal } from './components/OwnerAuthModal';
import { ConnectFourGameModal } from './components/ConnectFourGameModal';
import { DEFAULT_PERSONAL_INFO, PersonalInfo } from './data/portfolioData';
import {
  auth,
  db,
  OWNER_EMAIL,
  OperationType,
  isVerifiedOwnerUser,
  handleFirestoreError,
} from './firebase';
import { EXECUTIVE_EASE } from './components/motionPrimitives';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EXECUTIVE_EASE },
  },
};

export default function App() {
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(DEFAULT_PERSONAL_INFO);
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [ownerAuthModalOpen, setOwnerAuthModalOpen] = useState(false);
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);
  const [gameModalOpen, setGameModalOpen] = useState(false);

  const isOwner = isVerifiedOwnerUser(currentUser);

  // Track Firebase Google Auth state and enforce strict owner-only access
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user && !isVerifiedOwnerUser(user)) {
        const email = user.email || 'this account';
        setAuthError(
          `Access denied for ${email}. Only the verified owner (${OWNER_EMAIL}) can edit this site.`
        );
        setCurrentUser(null);
        setAuthReady(true);
        await signOut(auth);
        return;
      }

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
          setPersonalInfo({
            name: typeof data.name === 'string' ? data.name : DEFAULT_PERSONAL_INFO.name,
            title: typeof data.title === 'string' ? data.title : DEFAULT_PERSONAL_INFO.title,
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#132a1c] selection:bg-[#a8d5ba] selection:text-[#132a1c]">
        {/* Navigation Bar */}
        <Navbar
          onOpenResume={() => setResumeModalOpen(true)}
          personalInfo={personalInfo}
          isOwner={isOwner}
          onOpenEditProfile={() => setEditProfileModalOpen(true)}
        />

        {/* Main Content Sections with Framer Motion scroll-triggered choreography */}
        <main>
          <Hero
            onOpenResume={() => setResumeModalOpen(true)}
            personalInfo={personalInfo}
          />

          <MarqueeBanner />

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <About />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <Education />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <Skills />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <Projects />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <GitHubActivity personalInfo={personalInfo} />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <AILabSection onLaunchGame={() => setGameModalOpen(true)} />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.06 }}
          >
            <Certifications />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <Experience />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <Achievements />
          </motion.div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            <Contact
              onOpenResume={() => setResumeModalOpen(true)}
              personalInfo={personalInfo}
            />
          </motion.div>
        </main>

        {/* Footer */}
        <Footer
          personalInfo={personalInfo}
          isOwner={isOwner}
          onOpenOwnerAuth={() => setOwnerAuthModalOpen(true)}
        />

        {/* Floating Owner Studio Bar (visible strictly to authenticated owner) */}
        {isOwner && (
          <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-white/95 backdrop-blur-md border border-[#a8d5ba] rounded-2xl p-2 shadow-xl">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 text-xs font-semibold text-[#245c3d]">
              <ShieldCheck className="w-4 h-4" />
              <span>Owner Mode</span>
            </div>
            <button
              onClick={() => setEditProfileModalOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white text-xs font-bold shadow-sm transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Live Portfolio</span>
            </button>
            <button
              onClick={() => void signOut(auth)}
              className="p-2 rounded-xl bg-[#f5faf6] border border-[#cfe3d5] text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#eef7f0] transition-colors"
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
          <EditProfileModal
            isOpen={editProfileModalOpen}
            onClose={() => setEditProfileModalOpen(false)}
            personalInfo={personalInfo}
            onUpdate={(updated) => setPersonalInfo(updated)}
            user={currentUser}
          />
        )}

        {/* Minimax Connect-4 Interactive AI Arena */}
        <ConnectFourGameModal
          isOpen={gameModalOpen}
          onClose={() => setGameModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
