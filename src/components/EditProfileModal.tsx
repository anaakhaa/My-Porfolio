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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="edit-profile-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#132a1c]/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="edit-profile-panel"
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white border border-[#cfe3d5] rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden text-[#132a1c]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#cfe3d5] bg-[#f5faf6]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#245c3d] text-white flex items-center justify-center font-bold">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-[#132a1c]">Edit Live Portfolio</h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#d9efe0] border border-[#a8d5ba] text-[#245c3d] text-[10px] font-bold">
                      <ShieldCheck className="w-3 h-3" />
                      Owner Sync
                    </span>
                  </div>
                  <p className="text-xs text-[#587a64]">
                    Changes publish live to Firestore for all visitors immediately
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white border border-[#cfe3d5] text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#d9efe0] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-red-800 text-xs leading-relaxed">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-600" />
                  <span className="break-words">{errorMsg}</span>
                </div>
              )}

              {savedSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-[#d9efe0] border border-[#a8d5ba] flex items-center gap-3 text-[#132a1c] text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#245c3d] flex-shrink-0" />
                  <span>Published live! Visitors now see your updated portfolio.</span>
                </motion.div>
              )}

              <form onSubmit={handleSave} id="edit-profile-form" className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#3a5a46] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    maxLength={PROFILE_LIMITS.name.max}
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#3a5a46] mb-1">Professional Title (Hero Subtitle)</label>
                  <input
                    type="text"
                    required
                    maxLength={PROFILE_LIMITS.title.max}
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    placeholder="e.g., Artificial Intelligence Postgraduate & Machine Learning Specialist"
                    className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#3a5a46] mb-1">Tagline / Domains</label>
                  <input
                    type="text"
                    required
                    maxLength={PROFILE_LIMITS.tagline.max}
                    value={formData.tagline}
                    onChange={(e) => handleChange('tagline', e.target.value)}
                    className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-medium text-[#3a5a46]">Professional Summary</label>
                    <span className="text-[10px] font-mono text-[#587a64]">
                      {formData.summary.length}/{PROFILE_LIMITS.summary.max}
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    maxLength={PROFILE_LIMITS.summary.max}
                    value={formData.summary}
                    onChange={(e) => handleChange('summary', e.target.value)}
                    className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d] resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#3a5a46] mb-1">Email</label>
                    <input
                      type="email"
                      required
                      maxLength={PROFILE_LIMITS.email.max}
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3a5a46] mb-1">Phone</label>
                    <input
                      type="text"
                      required
                      maxLength={PROFILE_LIMITS.phone.max}
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#3a5a46] mb-1">Location</label>
                    <input
                      type="text"
                      required
                      maxLength={PROFILE_LIMITS.location.max}
                      value={formData.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3a5a46] mb-1">Availability</label>
                    <input
                      type="text"
                      required
                      maxLength={PROFILE_LIMITS.availability.max}
                      value={formData.availability}
                      onChange={(e) => handleChange('availability', e.target.value)}
                      className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#3a5a46] mb-1">LinkedIn URL (https://)</label>
                    <input
                      type="url"
                      required
                      maxLength={PROFILE_LIMITS.linkedin.max}
                      value={formData.linkedin}
                      onChange={(e) => handleChange('linkedin', e.target.value)}
                      className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3a5a46] mb-1">GitHub URL (https://)</label>
                    <input
                      type="url"
                      required
                      maxLength={PROFILE_LIMITS.github.max}
                      value={formData.github}
                      onChange={(e) => handleChange('github', e.target.value)}
                      className="w-full bg-[#f5faf6] border border-[#cfe3d5] rounded-xl px-4 py-2.5 text-[#132a1c] text-sm focus:outline-none focus:border-[#245c3d]"
                    />
                  </div>
                </div>
              </form>
            </div>

            <div className="px-6 py-4 border-t border-[#cfe3d5] bg-[#f5faf6] flex items-center justify-between">
              <button
                type="button"
                onClick={handleReset}
                disabled={saving || !isOwner}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#cfe3d5] text-[#3a5a46] hover:text-[#132a1c] hover:bg-[#eef7f0] disabled:opacity-50 text-xs font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Default</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-white border border-[#cfe3d5] text-[#3a5a46] hover:text-[#132a1c] text-xs font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="edit-profile-form"
                  disabled={saving || !isOwner}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#245c3d] hover:bg-[#1c4a31] disabled:opacity-50 text-white font-bold text-xs shadow-sm transition-all"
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
