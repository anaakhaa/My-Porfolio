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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#132a1c]/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white border border-[#cfe3d5] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8 text-[#132a1c]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#f5faf6] border border-[#cfe3d5] text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#d9efe0] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-[#245c3d] text-white font-bold text-xs">
                {project.category}
              </span>
              {project.featured && (
                <span className="px-3 py-1 rounded-full bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] font-semibold text-xs flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#245c3d]" />
                  <span>Featured Project</span>
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#132a1c] mb-4">
              {project.title}
            </h3>

            <div className="space-y-4 mb-6">
              <h4 className="text-xs font-mono uppercase text-[#587a64] tracking-wider">Project Overview</h4>
              <p className="text-[#3a5a46] text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.keyFunctionalities && project.keyFunctionalities.length > 0 && (
              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-mono uppercase text-[#587a64] tracking-wider">Key Functionalities & Architecture</h4>
                <div className="space-y-2">
                  {project.keyFunctionalities.map((func, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 bg-[#f5faf6] border border-[#cfe3d5] rounded-xl p-3">
                      <CheckCircle2 className="w-4 h-4 text-[#245c3d] flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#132a1c]">{func}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 mb-8">
              <h4 className="text-xs font-mono uppercase text-[#587a64] tracking-wider">Technologies & Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-[#eef7f0] border border-[#cfe3d5] text-[#132a1c] font-medium text-xs flex items-center gap-1.5"
                  >
                    <Code className="w-3.5 h-3.5 text-[#245c3d]" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#cfe3d5] flex items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-[#f5faf6] hover:bg-[#eef7f0] border border-[#cfe3d5] text-[#3a5a46] font-medium text-sm transition-colors"
              >
                Close
              </button>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white font-bold text-sm shadow-sm transition-all"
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
