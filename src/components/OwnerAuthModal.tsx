import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithPopup, signOut, User } from 'firebase/auth';
import { X, ShieldCheck, LogOut, Edit3, AlertCircle, Lock } from 'lucide-react';
import { auth, googleProvider, isVerifiedOwnerUser, OWNER_EMAIL } from '../firebase';
import { modalBackdropVariants, modalPanelVariants } from './motionPrimitives';

interface OwnerAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  authError: string | null;
  onClearAuthError: () => void;
  onOpenEditor: () => void;
}

export const OwnerAuthModal: React.FC<OwnerAuthModalProps> = ({
  isOpen,
  onClose,
  user,
  authError,
  onClearAuthError,
  onOpenEditor,
}) => {
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const isOwner = isVerifiedOwnerUser(user);
  const displayError = localError || authError;

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setLocalError(null);
    onClearAuthError();
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!isVerifiedOwnerUser(result.user)) {
        const attemptedEmail = result.user.email || 'this account';
        await signOut(auth);
        setLocalError(
          `Access denied for ${attemptedEmail}. Only the portfolio owner (${OWNER_EMAIL}) can unlock live editing.`
        );
      } else {
        onClose();
        onOpenEditor();
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to complete Google sign-in.';
      if (!message.includes('popup-closed-by-user')) {
        setLocalError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setLocalError(null);
      onClearAuthError();
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="owner-auth-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111317]/55 dark:bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="owner-auth-panel"
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl max-w-md w-full shadow-2xl overflow-hidden text-[#111317] dark:text-[#F8F9FA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] dark:border-[#222730] surface">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2563EB] dark:bg-[#3B82F6] text-white flex items-center justify-center">
                  {isOwner ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111317] dark:text-[#F8F9FA]">Owner Studio Access</h3>
                  <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                    Protected live portfolio management
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {displayError && (
                <div className="p-3.5 rounded-xl bg-[#FEE2E2] dark:bg-[#450A0A] border border-[#FECACA] dark:border-[#7F1D1D] flex items-start gap-2.5 text-[#DC2626] dark:text-[#EF4444] text-xs leading-relaxed">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{displayError}</span>
                </div>
              )}

              {isOwner && user ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl surface border border-[#E5E7EB] dark:border-[#222730] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#EFF6FF] dark:bg-[#172554] border border-[#BFDBFE] dark:border-[#1E40AF] flex items-center justify-center text-[#2563EB] dark:text-[#3B82F6] font-bold text-sm">
                      {user.displayName?.[0]?.toUpperCase() || 'A'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-[#111317] dark:text-[#F8F9FA] truncate">
                        {user.displayName || 'Portfolio Owner'}
                      </div>
                      <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF] truncate">{user.email}</div>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#16A34A] dark:text-[#22C55E]">
                      Verified
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <button
                      onClick={() => {
                        onClose();
                        onOpenEditor();
                      }}
                      className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white font-bold text-xs shadow-sm transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Edit Live Portfolio Details</span>
                    </button>
                    <button
                      onClick={handleSignOut}
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-[#525866] dark:text-[#A1A8B3] font-semibold text-xs transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-[#525866] dark:text-[#A1A8B3] leading-relaxed">
                    Sign in with your verified Google account to edit your live portfolio headline, summary, and contact details directly from the browser. Visitors cannot access or modify these settings.
                  </p>

                  <button
                    onClick={handleGoogleSignIn}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] disabled:opacity-60 text-white font-bold text-xs shadow-sm transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                      />
                    </svg>
                    <span>{loading ? 'Verifying Google Account...' : 'Sign in with Google'}</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
