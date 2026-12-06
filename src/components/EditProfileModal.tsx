import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { X, Save, RotateCcw, User as UserIcon, CheckCircle2, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { PersonalInfo, DEFAULT_PERSONAL_INFO } from '../data/portfolioData';
import {
  auth,
  db,
  OWNER_EMAIL,
  PROFILE_LIMITS,
  OperationType,
  isVerifiedOwnerUser,
  validateAndNormalizeProfile,
  handleFirestoreError,
} from '../firebase';
import { modalBackdropVariants, modalPanelVariants } from './motionPrimitives';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  personalInfo: PersonalInfo;
  onUpdate?: (updated: PersonalInfo) => void;
  user?: User | null;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  personalInfo,
  onUpdate,
  user,
}) => {
  const [formData, setFormData] = useState<PersonalInfo>(personalInfo);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeUser = user ?? auth.currentUser;
  const isOwner = isVerifiedOwnerUser(activeUser);

  useEffect(() => {
    if (isOpen) {
      setFormData(personalInfo);
      setErrorMsg(null);
      setSavedSuccess(false);
    }
  }, [isOpen, personalInfo]);

  const handleChange = (field: keyof PersonalInfo, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const persistToFirestore = async (candidate: PersonalInfo) => {
    if (!activeUser || !isOwner) {
      setErrorMsg(`Only the verified portfolio owner (${OWNER_EMAIL}) can publish live changes.`);
      return;
    }

    const validation = validateAndNormalizeProfile(candidate);
    if (!validation.valid || !validation.normalized) {
      setErrorMsg(validation.error || 'Please verify all fields before saving.');
      return;
    }

    setSaving(true);
    setErrorMsg(null);
    const normalized = validation.normalized;

    try {
      await setDoc(doc(db, 'portfolio', 'profile'), {
        ownerUid: activeUser.uid,
        ownerEmail: OWNER_EMAIL,
        ...normalized,
        updatedAt: serverTimestamp(),
      });
      onUpdate?.(normalized);
      setFormData(normalized);
      setSavedSuccess(true);
      setTimeout(() => {
        setSavedSuccess(false);
        onClose();
      }, 1400);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'portfolio/profile');
      } catch (structuredError) {
        setErrorMsg(
          structuredError instanceof Error
            ? structuredError.message
            : 'Failed to save changes to Firestore.'
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await persistToFirestore(formData);
  };

  const handleReset = async () => {
    await persistToFirestore(DEFAULT_PERSONAL_INFO);
  };

  const inputClass =
    'w-full surface border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-4 py-2.5 text-[#111317] dark:text-[#F8F9FA] placeholder:text-[#6B7280] dark:placeholder:text-[#9CA3AF] text-sm focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6]';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="edit-profile-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111317]/55 dark:bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="edit-profile-panel"
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden text-[#111317] dark:text-[#F8F9FA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] dark:border-[#222730] surface">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2563EB] dark:bg-[#3B82F6] text-white flex items-center justify-center font-bold">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-[#111317] dark:text-[#F8F9FA]">Edit Live Portfolio</h3>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#16A34A] dark:text-[#22C55E]">
                      <ShieldCheck className="w-3 h-3" />
                      Owner Sync
                    </span>
                  </div>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    Changes publish live to Firestore for all visitors immediately
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-[#FEE2E2] dark:bg-[#450A0A] border border-[#FECACA] dark:border-[#7F1D1D] flex items-start gap-2.5 text-[#DC2626] dark:text-[#EF4444] text-xs leading-relaxed">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span className="break-words">{errorMsg}</span>
                </div>
              )}

              {savedSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-[#DCFCE7] dark:bg-[#052E16] border border-[#BBF7D0] dark:border-[#14532D] flex items-center gap-3 text-[#111317] dark:text-[#F8F9FA] text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A] dark:text-[#22C55E] flex-shrink-0" />
                  <span>Published live! Visitors now see your updated portfolio.</span>
                </motion.div>
              )}

              <form onSubmit={handleSave} id="edit-profile-form" className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    maxLength={PROFILE_LIMITS.name.max}
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1">Professional Title (Hero Subtitle)</label>
                  <input
                    type="text"
                    required
                    maxLength={PROFILE_LIMITS.title.max}
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    placeholder="e.g., Artificial Intelligence Postgraduate"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1">Tagline / Domains</label>
                  <input
                    type="text"
                    required
                    maxLength={PROFILE_LIMITS.tagline.max}
                    value={formData.tagline}
                    onChange={(e) => handleChange('tagline', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3]">Professional Summary</label>
                    <span className="text-[10px] font-mono text-[#6B7280] dark:text-[#9CA3AF]">
                      {formData.summary.length}/{PROFILE_LIMITS.summary.max}
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    maxLength={PROFILE_LIMITS.summary.max}
                    value={formData.summary}
                    onChange={(e) => handleChange('summary', e.target.value)}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1">Email</label>
                    <input
                      type="email"
                      required
                      maxLength={PROFILE_LIMITS.email.max}
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1">Phone</label>
                    <input
                      type="text"
                      required
                      maxLength={PROFILE_LIMITS.phone.max}
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1">Location</label>
                    <input
                      type="text"
                      required
                      maxLength={PROFILE_LIMITS.location.max}
                      value={formData.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1">Availability</label>
                    <input
                      type="text"
                      required
                      maxLength={PROFILE_LIMITS.availability.max}
                      value={formData.availability}
                      onChange={(e) => handleChange('availability', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1">LinkedIn URL (https://)</label>
                    <input
                      type="url"
                      required
                      maxLength={PROFILE_LIMITS.linkedin.max}
                      value={formData.linkedin}
                      onChange={(e) => handleChange('linkedin', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1">GitHub URL (https://)</label>
                    <input
                      type="url"
                      required
                      maxLength={PROFILE_LIMITS.github.max}
                      value={formData.github}
                      onChange={(e) => handleChange('github', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </form>
            </div>

            <div className="px-6 py-4 border-t border-[#E5E7EB] dark:border-[#222730] surface flex items-center justify-between">
              <button
                type="button"
                onClick={handleReset}
                disabled={saving || !isOwner}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] hover:border-[#2563EB] dark:hover:border-[#3B82F6] disabled:opacity-50 text-xs font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] text-xs font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="edit-profile-form"
                  disabled={saving || !isOwner}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] disabled:opacity-50 text-white font-bold text-xs shadow-sm transition-all"
                >
                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  <span>{saving ? 'Publishing...' : 'Publish Live'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
