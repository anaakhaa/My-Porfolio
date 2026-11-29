import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBanner } from './components/MarqueeBanner';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { EditProfileModal } from './components/EditProfileModal';
import { getStoredPersonalInfo, PersonalInfo } from './data/portfolioData';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const } 
  }
};

export default function App() {
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(getStoredPersonalInfo());
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#070d1d] text-slate-100 selection:bg-[#f4f1ea] selection:text-[#070d1d]">
      {/* Navigation Bar */}
      <Navbar 
        onOpenResume={() => setResumeModalOpen(true)} 
        onOpenEditProfile={() => setEditProfileModalOpen(true)} 
      />

      {/* Main Content Sections with Framer Motion scroll-triggered fade-up animations */}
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
          viewport={{ once: true, margin: '-100px' }}
        >
          <About />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <Education />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <Skills />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <Projects />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <Certifications />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <Experience />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <Achievements />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <Contact 
            onOpenResume={() => setResumeModalOpen(true)} 
            personalInfo={personalInfo} 
          />
        </motion.div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume PDF Modal */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />

      {/* Edit Profile Details Modal */}
      <EditProfileModal 
        isOpen={editProfileModalOpen} 
        onClose={() => setEditProfileModalOpen(false)} 
        personalInfo={personalInfo}
        onUpdate={(updated) => setPersonalInfo(updated)}
      />
    </div>
  );
}
