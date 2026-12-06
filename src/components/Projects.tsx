import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ArrowRight } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  springTabTransition,
  STANDARD_EASE,
} from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

interface ProjectsProps {
  onSelectProject?: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [localActiveProject, setLocalActiveProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'AI & NLP', label: 'AI & NLP' },
    { id: 'IoT & Hardware', label: 'IoT & Hardware' },
    { id: 'Full-Stack & Web', label: 'Full-Stack & Web' },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const handleOpenProject = (project: Project) => {
    if (onSelectProject) {
      onSelectProject(project);
    } else {
      setLocalActiveProject(project);
    }
  };

  return (
    <section
      id="projects"
      className="py-20 relative bg-white dark:bg-[#0B0D10] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <motion.p
            variants={fadeUpItemVariants}
            className="text-xs font-mono font-semibold uppercase tracking-wider text-[#DC2626] dark:text-[#EF4444] mb-2"
          >
            04 · Portfolio Showcase
          </motion.p>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance"
          >
            Featured{' '}
            <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
              Projects
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base"
          >
            Six practical engineering and AI applications built with Python, NLP transformers, IoT sensors, and modern web frameworks.
          </motion.p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  studioAudio.playTick();
                  setSelectedCategory(cat.id);
                }}
                data-cursor-label={cat.label}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white font-bold'
                    : 'surface text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] border border-[#E5E7EB] dark:border-[#222730]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectsActiveTab"
                    transition={springTabTransition}
                    className="absolute inset-0 rounded-xl bg-[#2563EB] dark:bg-[#3B82F6] shadow-sm"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFeatured = project.featured;
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.04, ease: STANDARD_EASE }}
                  whileHover={{ y: -6, transition: { duration: 0.24, ease: STANDARD_EASE } }}
                  whileTap={{ scale: 0.995 }}
                  className={`group rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.14)] dark:hover:shadow-[0_18px_36px_-12px_rgba(59,130,246,0.14)] relative overflow-hidden border transition-[border-color,box-shadow] duration-300 ease-out ${
                    isFeatured
                      ? 'border-[#BFDBFE] dark:border-[#1E3A8A] hover:border-[#2563EB] dark:hover:border-[#3B82F6] bg-white dark:bg-[#12151A]'
                      : 'surface border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6]'
                  }`}
                >
                  {isFeatured && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#2563EB] dark:bg-[#3B82F6]" />
                  )}

                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF] mb-3">
                      <span className="font-semibold text-[#2563EB] dark:text-[#3B82F6]">
                        {project.category}
                      </span>
                      {isFeatured && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#CA8A04] dark:text-[#FACC15] font-semibold">Featured</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#111317] dark:text-[#F8F9FA] mb-3 group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-[#525866] dark:text-[#A1A8B3] text-xs sm:text-sm leading-relaxed mb-5 line-clamp-3">
                      {project.description}
                    </p>

                    {project.highlights && (
                      <div className="mb-5 py-2.5 border-y border-[#E5E7EB] dark:border-[#222730] text-xs text-[#525866] dark:text-[#A1A8B3]">
                        <span className="font-semibold text-[#111317] dark:text-[#F8F9FA]">Key Note: </span>
                        {project.highlights}
                      </div>
                    )}

                    <div className="text-[11px] font-mono text-[#6B7280] dark:text-[#9CA3AF] mb-6 leading-relaxed">
                      {project.technologies.slice(0, 4).join(' · ')}
                      {project.technologies.length > 4 ? ` · +${project.technologies.length - 4} more` : ''}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#222730] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        studioAudio.playPop();
                        handleOpenProject(project);
                      }}
                      data-cursor-label="Inspect"
                      className="text-xs font-bold text-[#2563EB] dark:text-[#3B82F6] hover:text-[#111317] dark:hover:text-[#F8F9FA] flex items-center gap-1 group-hover:underline"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>

                    <motion.a
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.94 }}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => studioAudio.playTick()}
                      data-cursor-label="Code"
                      className="p-2 rounded-xl bg-white dark:bg-[#0B0D10] hover:bg-[#EFF6FF] dark:hover:bg-[#172554]/50 text-[#525866] dark:text-[#A1A8B3] hover:text-[#2563EB] dark:hover:text-[#3B82F6] border border-[#E5E7EB] dark:border-[#222730] transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </motion.a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {!onSelectProject && (
        <ProjectModal project={localActiveProject} onClose={() => setLocalActiveProject(null)} />
      )}
    </section>
  );
};
