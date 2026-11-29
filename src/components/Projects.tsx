import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Sparkles, FolderGit2, ArrowRight } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  springTabTransition,
  EXECUTIVE_EASE,
} from './motionPrimitives';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'AI & NLP', label: 'AI & NLP' },
    { id: 'IoT & Hardware', label: 'IoT & Hardware' },
    { id: 'Full-Stack & Web', label: 'Full-Stack & Web' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-20 relative bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <motion.div
            variants={fadeUpItemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] text-xs font-bold mb-3 shadow-sm"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[#245c3d]" />
            <span>Portfolio Showcase</span>
          </motion.div>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#132a1c] tracking-tight"
          >
            Featured <span className="text-[#245c3d] underline decoration-[#a8d5ba]">Projects</span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#3a5a46] text-sm sm:text-base"
          >
            Six practical engineering and AI applications built with Python, NLP transformers, IoT sensors, and modern web frameworks.
          </motion.p>
        </motion.div>

        {/* Category Filters with sliding active pill */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white font-bold'
                    : 'bg-[#f5faf6] text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#eef7f0] border border-[#cfe3d5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectsActiveTab"
                    transition={springTabTransition}
                    className="absolute inset-0 rounded-xl bg-[#245c3d] shadow-sm"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid with AnimatePresence layout transitions */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isFeatured = project.featured;
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32, delay: idx * 0.04, ease: EXECUTIVE_EASE }}
                  whileHover={{ y: -8, scale: 1.01, transition: { duration: 0.25, ease: EXECUTIVE_EASE } }}
                  whileTap={{ scale: 0.995 }}
                  className={`group rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-[0_18px_36px_-12px_rgba(36,92,61,0.16)] relative overflow-hidden border transition-[border-color,box-shadow] duration-300 ease-out ${
                    isFeatured
                      ? 'border-[#7ab893] hover:border-[#245c3d] bg-gradient-to-b from-[#f5faf6] to-white'
                      : 'bg-[#f5faf6] border-[#cfe3d5] hover:border-[#5b9a74]'
                  }`}
                >
                  {isFeatured && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-[#5b9a74]" />
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-white border border-[#cfe3d5] text-[#245c3d] text-xs font-semibold">
                        {project.category}
                      </span>
                      {isFeatured && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#d9efe0] border border-[#a8d5ba] text-[#132a1c] text-[11px] font-semibold flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#245c3d]" />
                          <span>Highlighted</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#132a1c] mb-3 group-hover:text-[#245c3d] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-[#3a5a46] text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                      {project.description}
                    </p>

                    {project.highlights && (
                      <div className="mb-6 p-3 rounded-xl bg-[#eef7f0] border border-[#cfe3d5] text-xs text-[#3a5a46]">
                        <span className="font-semibold text-[#132a1c]">Key Note: </span>
                        {project.highlights}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.slice(0, 4).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#cfe3d5] text-[#3a5a46] text-[11px] font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 rounded-lg bg-white border border-[#cfe3d5] text-[#587a64] text-[11px] font-mono">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#cfe3d5] flex items-center justify-between gap-2">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-semibold text-[#245c3d] hover:text-[#132a1c] flex items-center gap-1 group-hover:underline"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>

                    <div className="flex items-center gap-2">
                      <motion.a
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-white hover:bg-[#d9efe0] text-[#3a5a46] hover:text-[#132a1c] border border-[#cfe3d5] transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
