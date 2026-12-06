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
  const pdfUrl = '/assets/aistudio/CV_Anakha_R__3__e209bef5.pdf';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-modal-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111317]/55 dark:bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="resume-modal-panel"
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl max-w-4xl w-full h-[90vh] flex flex-col shadow-2xl relative overflow-hidden text-[#111317] dark:text-[#F8F9FA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] dark:border-[#222730] surface">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2563EB] dark:bg-[#3B82F6] text-white flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#111317] dark:text-[#F8F9FA]">{PERSONAL_INFO.name} - Resume</h3>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Artificial Intelligence Postgraduate</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={pdfUrl}
                  download="Anakha_R_Resume.pdf"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white font-bold text-xs shadow-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 surface p-4 flex items-center justify-center overflow-hidden">
              <iframe
                src={`${pdfUrl}#view=FitH`}
                title="Anakha R. Resume"
                className="w-full h-full rounded-2xl border border-[#E5E7EB] dark:border-[#222730] bg-white"
              />
            </div>

            <div className="px-6 py-3 border-t border-[#E5E7EB] dark:border-[#222730] surface flex items-center justify-between text-xs text-[#525866] dark:text-[#A1A8B3]">
              <span>Source: Verified Professional Resume PDF</span>
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563EB] dark:text-[#3B82F6] hover:underline flex items-center gap-1 font-medium"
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
