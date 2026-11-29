import React, { useState } from 'react';
import { Github, Sparkles, FolderGit2, ArrowRight } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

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
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-20 relative bg-[#070d1d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] text-xs font-bold mb-3 shadow">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Portfolio Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f4f1ea] tracking-tight">
            Featured <span className="underline decoration-[#f4f1ea]/40">Projects</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Six practical engineering and AI applications built with Python, NLP transformers, IoT sensors, and modern web frameworks.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#f4f1ea] text-[#070d1d] font-bold shadow-lg'
                  : 'bg-[#0f1a36] text-slate-300 hover:text-[#f4f1ea] hover:bg-[#16254a] border border-[#f4f1ea]/15'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const isFeatured = project.featured;
            return (
              <div
                key={project.id}
                className={`group bg-[#0f1a36]/80 backdrop-blur-md border rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl relative overflow-hidden ${
                  isFeatured 
                    ? 'border-[#f4f1ea]/50 bg-gradient-to-b from-[#0f1a36]/90 to-[#16254a]/80 shadow-black/50' 
                    : 'border-[#f4f1ea]/15 hover:border-[#f4f1ea]/40'
                }`}
              >
                {isFeatured && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#f4f1ea]" />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#16254a] border border-[#f4f1ea]/15 text-[#f4f1ea] text-xs font-semibold">
                      {project.category}
                    </span>
                    {isFeatured && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#f4f1ea]/20 border border-[#f4f1ea]/30 text-[#f4f1ea] text-[11px] font-medium flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#f4f1ea]" />
                        <span>Highlighted</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#f4f1ea] mb-3 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>

                  {project.highlights && (
                    <div className="mb-6 p-3 rounded-xl bg-[#16254a]/60 border border-[#f4f1ea]/20 text-xs text-slate-200">
                      <span className="font-semibold text-[#f4f1ea]">Key Note: </span>
                      {project.highlights}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-[#16254a] border border-[#f4f1ea]/15 text-slate-300 text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-1 rounded-lg bg-[#16254a] text-slate-400 text-[11px] font-mono">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#f4f1ea]/15 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveProject(project)}
                    className="text-xs font-semibold text-[#f4f1ea] hover:text-white flex items-center gap-1 group-hover:underline"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-[#16254a] hover:bg-[#1c2e5c] text-slate-300 hover:text-white border border-[#f4f1ea]/15 transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
