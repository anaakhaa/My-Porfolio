import React from 'react';
import { X, Download, FileText, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const pdfUrl = "/assets/aistudio/CV_Anakha_R__3__e209bef5.pdf";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-[#0f1a36] border border-[#f4f1ea]/25 rounded-3xl max-w-4xl w-full h-[90vh] flex flex-col shadow-2xl relative overflow-hidden text-[#f4f1ea]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f4f1ea]/20 bg-[#070d1d]/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#f4f1ea] text-[#070d1d] flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#f4f1ea]">{PERSONAL_INFO.name} - Resume</h3>
              <p className="text-xs text-slate-300">AI Postgraduate & Machine Learning Specialist</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={pdfUrl}
              download="Anakha_R_Resume.pdf"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f4f1ea] hover:bg-slate-200 text-[#070d1d] font-bold text-xs shadow-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#16254a] text-slate-300 hover:text-white hover:bg-[#1c2e5c] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#050914] p-4 flex items-center justify-center overflow-hidden">
          <iframe
            src={`${pdfUrl}#view=FitH`}
            title="Anakha R. Resume"
            className="w-full h-full rounded-2xl border border-[#f4f1ea]/15"
          />
        </div>

        <div className="px-6 py-3 border-t border-[#f4f1ea]/20 bg-[#070d1d]/90 flex items-center justify-between text-xs text-slate-300">
          <span>Source: Verified Professional Resume PDF</span>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f4f1ea] hover:underline flex items-center gap-1 font-medium"
          >
            <span>Open in New Tab</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </div>
  );
};
