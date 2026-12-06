import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { signInWithPopup, User } from 'firebase/auth';
import { MessageSquarePlus, Trash2, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { auth, googleProvider, isVerifiedOwnerUser } from '../firebase';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
} from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

interface EndorsementsSectionProps {
  user: User | null;
}

interface EndorsementItem {
  id: number;
  authorName: string;
  authorRole: string;
  focusArea: string;
  comment: string;
  createdAt: string;
  authorUid: string;
}

const FOCUS_AREAS = [
  'AI & Machine Learning',
  'NLP & LLM Systems',
  'IoT & Embedded Electronics',
  'Full-Stack Engineering',
  'Research & Collaboration',
];

export const EndorsementsSection: React.FC<EndorsementsSectionProps> = ({ user }) => {
  const [items, setItems] = useState<EndorsementItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [focusArea, setFocusArea] = useState(FOCUS_AREAS[0]);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const isOwner = isVerifiedOwnerUser(user);

  const fetchEndorsements = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/endorsements');
      if (!res.ok) return;
      const data = (await res.json()) as { endorsements?: EndorsementItem[] };
      if (Array.isArray(data.endorsements)) {
        setItems(data.endorsements);
      }
    } catch {
      // Fail gracefully without exposing raw errors
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchEndorsements();
  }, [fetchEndorsements]);

  useEffect(() => {
    if (user?.displayName && !authorName) {
      setAuthorName(user.displayName);
    }
  }, [user, authorName]);

  const handleOpenEndorseForm = async () => {
    setError(null);
    setSuccessMsg(null);
    if (!user) {
      try {
        const result = await signInWithPopup(auth, googleProvider);
        if (result.user.displayName) {
          setAuthorName(result.user.displayName);
        }
        setShowForm(true);
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        if (!msg.includes('popup-closed-by-user')) {
          setError('Unable to complete Google verification right now.');
        }
      }
      return;
    }
    setShowForm((prev) => !prev);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setError(null);
    setSubmitting(true);

    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/endorsements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          authorName: authorName.trim(),
          authorRole: authorRole.trim(),
          focusArea,
          comment: comment.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        endorsement?: EndorsementItem;
        error?: string;
      };
      if (!res.ok || !data.endorsement) {
        setError(data.error || 'Could not publish your note. Please check all fields.');
        return;
      }

      setItems((prev) => [data.endorsement!, ...prev]);
      setComment('');
      setAuthorRole('');
      setShowForm(false);
      setSuccessMsg('Thank you! Your verified endorsement is now published.');
      window.setTimeout(() => setSuccessMsg(null), 4000);
    } catch {
      setError('Network error while publishing endorsement.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const res = await fetch(`/api/endorsements/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setItems((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // Ignore
    }
  };

  return (
    <section
      id="endorsements"
      className="py-16 relative bg-white dark:bg-[#0B0D10] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <motion.div variants={fadeUpItemVariants} className="max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#DC2626] dark:text-[#EF4444] mb-2">
              10 · Peer &amp; Recruiter Endorsements
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance">
              Verified Collaboration{' '}
              <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
                Notes
              </span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#525866] dark:text-[#A1A8B3]">
              Colleagues, mentors, and recruiters can sign in with Google to leave a verified endorsement across AI, NLP, or Electronics work.
            </p>
          </motion.div>

          <motion.div variants={fadeUpItemVariants} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                studioAudio.playPop();
                void handleOpenEndorseForm();
              }}
              data-cursor-label="Endorse"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white text-xs font-bold shadow-sm transition-colors whitespace-nowrap"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>
                {user ? (showForm ? 'Close Form' : 'Leave an Endorsement') : 'Sign in with Google to Endorse'}
              </span>
            </button>
          </motion.div>
        </motion.div>

        {successMsg && (
          <div className="mb-6 p-3.5 rounded-2xl bg-[#DCFCE7] dark:bg-[#052E16] border border-[#BBF7D0] dark:border-[#14532D] flex items-center gap-2.5 text-xs font-semibold text-[#111317] dark:text-[#F8F9FA]">
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E] flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {error && (
          <div className="mb-6 p-3.5 rounded-2xl bg-[#FEE2E2] dark:bg-[#450A0A] border border-[#FECACA] dark:border-[#7F1D1D] flex items-center gap-2.5 text-xs text-[#DC2626] dark:text-[#EF4444]">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {showForm && user && (
          <form
            onSubmit={(e) => void handleSubmit(e)}
            className="mb-8 surface border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 shadow-sm space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-3.5 py-2.5 text-sm text-[#111317] dark:text-[#F8F9FA] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1.5">
                  Role / Organization
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  placeholder="e.g. ML Lead, Tech Corp"
                  className="w-full bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-3.5 py-2.5 text-sm text-[#111317] dark:text-[#F8F9FA] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1.5">
                  Focus Area
                </label>
                <select
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="w-full bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-3.5 py-2.5 text-sm text-[#111317] dark:text-[#F8F9FA] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6]"
                >
                  {FOCUS_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1.5">
                Endorsement Note
              </label>
              <textarea
                required
                rows={3}
                maxLength={600}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share a brief note on collaborating with Anakha..."
                className="w-full bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-3.5 py-2.5 text-sm text-[#111317] dark:text-[#F8F9FA] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] resize-none"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-xs font-semibold text-[#525866] dark:text-[#A1A8B3]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                onClick={() => studioAudio.playPop()}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white text-xs font-bold disabled:opacity-60 transition-colors"
              >
                {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Publish Endorsement</span>
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="py-10 flex items-center justify-center text-xs text-[#6B7280] dark:text-[#9CA3AF] gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading verified endorsements...</span>
          </div>
        ) : items.length === 0 ? (
          <div className="p-8 rounded-3xl surface border border-[#E5E7EB] dark:border-[#222730] text-center text-xs sm:text-sm text-[#525866] dark:text-[#A1A8B3]">
            No endorsements published yet. Be the first collaborator or recruiter to leave a verified note!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item) => {
              const canDelete = Boolean(user && (user.uid === item.authorUid || isOwner));
              return (
                <article
                  key={item.id}
                  className="surface border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-2xl p-6 flex flex-col justify-between gap-4 shadow-sm transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-semibold text-[#2563EB] dark:text-[#3B82F6]">
                        {item.focusArea}
                      </span>
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => void handleDelete(item.id)}
                          className="p-1 rounded-lg text-[#6B7280] hover:text-[#DC2626] dark:text-[#9CA3AF] dark:hover:text-[#EF4444] transition-colors"
                          aria-label="Remove endorsement"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p className="text-sm text-[#111317] dark:text-[#F8F9FA] leading-relaxed">
                      “{item.comment}”
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5E7EB] dark:border-[#222730]">
                    <div className="text-xs font-bold text-[#111317] dark:text-[#F8F9FA]">
                      {item.authorName}
                    </div>
                    <div className="text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                      {item.authorRole}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
