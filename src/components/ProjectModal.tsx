import React from 'react';
import { X, Github, ExternalLink, Sparkles, CheckCircle2, Code, Cpu } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-[#0f1a36] border border-[#f4f1ea]/25 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8 text-[#f4f1ea]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#16254a] text-slate-300 hover:text-white hover:bg-[#1c2e5c] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full bg-[#f4f1ea] text-[#070d1d] font-bold text-xs">
            {project.category}
          </span>
          {project.featured && (
            <span className="px-3 py-1 rounded-full bg-[#f4f1ea]/20 border border-[#f4f1ea]/30 text-[#f4f1ea] font-medium text-xs flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Featured Project</span>
            </span>
          )}
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#f4f1ea] mb-4">
          {project.title}
        </h3>

        <div className="space-y-4 mb-6">
          <h4 className="text-xs font-mono uppercase text-slate-300 tracking-wider">Project Overview</h4>
          <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>
        </div>

        {project.keyFunctionalities && project.keyFunctionalities.length > 0 && (
          <div className="space-y-3 mb-6">
            <h4 className="text-xs font-mono uppercase text-slate-300 tracking-wider">Key Functionalities & Architecture</h4>
            <div className="space-y-2">
              {project.keyFunctionalities.map((func, idx) => (
                <div key={idx} className="flex items-start gap-2.5 bg-[#16254a] border border-[#f4f1ea]/15 rounded-xl p-3">
                  <CheckCircle2 className="w-4 h-4 text-[#f4f1ea] flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-200">{func}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-3 mb-8">
          <h4 className="text-xs font-mono uppercase text-slate-300 tracking-wider">Technologies & Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-[#16254a] border border-[#f4f1ea]/20 text-[#f4f1ea] font-medium text-xs flex items-center gap-1.5"
              >
                <Code className="w-3.5 h-3.5 text-[#f4f1ea]" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#f4f1ea]/25 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#16254a] hover:bg-[#1c2e5c] text-slate-200 font-medium text-sm transition-colors"
          >
            Close
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#f4f1ea] hover:bg-slate-200 text-[#070d1d] font-bold text-sm shadow-lg transition-all"
          >
            <Github className="w-4 h-4" />
            <span>View Source Code</span>
            <ExternalLink className="w-3.5 h-3.5 ml-0.5" />
          </a>
        </div>

      </div>
    </div>
  );
};
