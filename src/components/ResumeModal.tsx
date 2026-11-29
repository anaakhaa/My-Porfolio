import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { modalBackdropVariants, modalPanelVariants } from './motionPrimitives';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const pdfUrl = "/assets/aistudio/CV_Anakha_R__3__e209bef5.pdf";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-modal-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#132a1c]/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="resume-modal-panel"
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white border border-[#cfe3d5] rounded-3xl max-w-4xl w-full h-[90vh] flex flex-col shadow-2xl relative overflow-hidden text-[#132a1c]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#cfe3d5] bg-[#f5faf6]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#245c3d] text-white flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#132a1c]">{PERSONAL_INFO.name} - Resume</h3>
                  <p className="text-xs text-[#587a64]">AI Postgraduate & Machine Learning Specialist</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={pdfUrl}
                  download="Anakha_R_Resume.pdf"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] text-white font-bold text-xs shadow-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white border border-[#cfe3d5] text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#d9efe0] transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#eef7f0] p-4 flex items-center justify-center overflow-hidden">
              <iframe
                src={`${pdfUrl}#view=FitH`}
                title="Anakha R. Resume"
                className="w-full h-full rounded-2xl border border-[#cfe3d5] bg-white"
              />
            </div>

            <div className="px-6 py-3 border-t border-[#cfe3d5] bg-[#f5faf6] flex items-center justify-between text-xs text-[#3a5a46]">
              <span>Source: Verified Professional Resume PDF</span>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#245c3d] hover:underline flex items-center gap-1 font-medium"
              >
                <span>Open in New Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
