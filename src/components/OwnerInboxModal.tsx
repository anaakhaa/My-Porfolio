import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from 'firebase/auth';
import { X, Inbox, Trash2, Mail, Loader2, CheckCircle2, Clock } from 'lucide-react';
import { modalBackdropVariants, modalPanelVariants } from './motionPrimitives';

interface OwnerInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

interface InquiryRecord {
  id: number;
  senderName: string;
  senderEmail: string;
  message: string;
  status: 'new' | 'reviewed' | 'replied';
  createdAt: string;
}

export const OwnerInboxModal: React.FC<OwnerInboxModalProps> = ({
  isOpen,
  onClose,
  user,
}) => {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadInbox = useCallback(async () => {
    if (!isOpen || !user) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/admin/inquiries', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json().catch(() => ({}))) as {
        inquiries?: InquiryRecord[];
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || 'Unable to load recruiter inbox.');
        return;
      }
      if (Array.isArray(data.inquiries)) {
        setInquiries(data.inquiries);
      }
    } catch {
      setError('Network error while loading inquiries.');
    } finally {
      setLoading(false);
    }
  }, [isOpen, user]);

  useEffect(() => {
    void loadInbox();
  }, [loadInbox]);

  const handleStatusChange = async (id: number, status: 'new' | 'reviewed' | 'replied') => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      }
    } catch {
      // Ignore
    }
  };

  const handleDelete = async (id: number) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // Ignore
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="owner-inbox-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111317]/55 dark:bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="owner-inbox-panel"
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden text-[#111317] dark:text-[#F8F9FA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] dark:border-[#222730] surface">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2563EB] dark:bg-[#3B82F6] text-white flex items-center justify-center">
                  <Inbox className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111317] dark:text-[#F8F9FA]">
                    Recruiter &amp; Visitor Inquiries
                  </h3>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    Archived contact messages delivered via your portfolio
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
                aria-label="Close inbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
              {loading ? (
                <div className="py-12 flex items-center justify-center gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Loading inquiries...</span>
                </div>
              ) : error ? (
                <div className="p-4 rounded-2xl bg-[#FEE2E2] dark:bg-[#450A0A] border border-[#FECACA] dark:border-[#7F1D1D] text-xs text-[#DC2626] dark:text-[#EF4444]">
                  {error}
                </div>
              ) : inquiries.length === 0 ? (
                <div className="py-12 text-center text-xs sm:text-sm text-[#6B7280] dark:text-[#9CA3AF]">
                  Your portfolio inbox is empty. Messages submitted via the Contact form will appear here automatically.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-5 rounded-2xl surface border border-[#E5E7EB] dark:border-[#222730] space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-[#111317] dark:text-[#F8F9FA]">
                          {inq.senderName}
                        </div>
                        <a
                          href={`mailto:${inq.senderEmail}?subject=${encodeURIComponent('Re: Portfolio Inquiry')}`}
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#2563EB] dark:text-[#3B82F6] hover:underline"
                        >
                          <Mail className="w-3 h-3" />
                          <span>{inq.senderEmail}</span>
                        </a>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#6B7280] dark:text-[#9CA3AF]">
                          <Clock className="w-3 h-3" />
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </span>

                        <select
                          value={inq.status}
                          onChange={(e) =>
                            void handleStatusChange(
                              inq.id,
                              e.target.value as 'new' | 'reviewed' | 'replied'
                            )
                          }
                          aria-label="Inquiry status"
                          className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-lg px-2.5 py-1 text-[11px] font-semibold text-[#111317] dark:text-[#F8F9FA]"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="replied">Replied</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => void handleDelete(inq.id)}
                          className="p-1.5 rounded-lg bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#6B7280] hover:text-[#DC2626] dark:hover:text-[#EF4444] transition-colors"
                          aria-label="Delete inquiry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#525866] dark:text-[#A1A8B3] leading-relaxed whitespace-pre-wrap">
                      {inq.message}
                    </p>

                    <div className="flex items-center justify-end gap-2 pt-1">
                      {inq.status !== 'replied' && (
                        <button
                          type="button"
                          onClick={() => void handleStatusChange(inq.id, 'replied')}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16A34A] dark:text-[#22C55E] hover:underline"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Mark as Replied</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
