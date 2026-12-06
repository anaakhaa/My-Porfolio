import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Sparkles, CheckCircle2, Code } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { modalBackdropVariants, modalPanelVariants } from './motionPrimitives';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111317]/55 dark:bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8 text-[#111317] dark:text-[#F8F9FA]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full surface border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-mono mb-3">
              <span className="font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#3B82F6]">
                {project.category}
              </span>
              {project.featured && (
                <>
                  <span className="text-[#E5E7EB] dark:text-[#222730]" aria-hidden="true">·</span>
                  <span className="text-[#CA8A04] dark:text-[#FACC15] font-semibold inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Featured Project</span>
                  </span>
                </>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111317] dark:text-[#F8F9FA] mb-4">
              {project.title}
            </h3>

            <div className="space-y-4 mb-6">
              <h4 className="text-xs font-mono uppercase text-[#6B7280] dark:text-[#9CA3AF] tracking-wider">Project Overview</h4>
              <p className="text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.keyFunctionalities && project.keyFunctionalities.length > 0 && (
              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-mono uppercase text-[#6B7280] dark:text-[#9CA3AF] tracking-wider">Key Functionalities &amp; Architecture</h4>
                <div className="space-y-2">
                  {project.keyFunctionalities.map((func, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 surface border border-[#E5E7EB] dark:border-[#222730] rounded-xl p-3">
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E] flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#111317] dark:text-[#F8F9FA]">{func}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 mb-8">
              <h4 className="text-xs font-mono uppercase text-[#6B7280] dark:text-[#9CA3AF] tracking-wider">Technologies &amp; Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] text-[#111317] dark:text-[#F8F9FA] font-medium text-xs flex items-center gap-1.5"
                  >
                    <Code className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#222730] flex items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl surface hover:bg-[#E5E7EB]/50 dark:hover:bg-[#1E232B] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] font-medium text-sm transition-colors"
              >
                Close
              </button>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white font-bold text-sm shadow-sm transition-all"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
                <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
