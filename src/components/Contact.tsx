import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Linkedin,
  Github,
  Download,
  Send,
  CheckCircle2,
  MapPin,
  Phone,
  Loader2,
  AlertCircle,
  ExternalLink,
  UserPlus,
  Check,
} from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';
import { VCardQrCard } from './VCardQrCard';
import { downloadVCard, PUBLIC_CONTACT_EMAIL_SECONDARY } from '../utils/vcard';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  fadeSlideLeftVariants,
  fadeSlideRightVariants,
  VIEWPORT_CONFIG,
  STANDARD_EASE,
  SPRING_EASE,
} from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

interface ContactProps {
  onOpenResume: () => void;
  personalInfo: PersonalInfo;
}

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'needs-activation' | 'error';

const EMAILJS_SERVICE_ID = (import.meta.env.VITE_EMAILJS_SERVICE_ID || '').trim();
const EMAILJS_TEMPLATE_ID = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim();
const EMAILJS_PUBLIC_KEY = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '').trim();
const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);

export const Contact: React.FC<ContactProps> = ({ onOpenResume, personalInfo }) => {
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [contactSaved, setContactSaved] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });

  const handleSaveContact = () => {
    studioAudio.playPop();
    downloadVCard(personalInfo);
    setContactSaved(true);
    window.setTimeout(() => setContactSaved(false), 2600);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const buildGmailHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=${subject}&body=${body}`;
  };

  const sendViaFormSubmit = async (name: string, email: string, message: string) => {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(personalInfo.email)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: `Portfolio Inquiry from ${name}`,
          _template: 'table',
          message,
        }),
      }
    );

    const data = (await response.json().catch(() => ({}))) as {
      success?: boolean | string;
      message?: string;
    };

    const isSuccess = data.success === true || data.success === 'true';
    const msgText = typeof data.message === 'string' ? data.message : '';

    if (response.ok && isSuccess) {
      return { ok: true as const };
    }
    if (msgText.toLowerCase().includes('activat')) {
      return { ok: false as const, needsActivation: true, message: msgText };
    }
    return { ok: false as const, needsActivation: false, message: msgText };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.website.trim()) {
      setSubmitStatus('sent');
      setStatusMessage(`Your message has been delivered directly to ${personalInfo.email}.`);
      setFormData({ name: '', email: '', message: '', website: '' });
      return;
    }

    const name = formData.name.trim().slice(0, 100);
    const email = formData.email.trim().slice(0, 120);
    const message = formData.message.trim().slice(0, 3000);

    if (!name || !email || !message) {
      setSubmitStatus('error');
      setStatusMessage('Please enter your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setSubmitStatus('error');
      setStatusMessage('Please enter a valid email address so Anakha can reply to you.');
      return;
    }

    setSubmitStatus('sending');
    setStatusMessage(null);

    const archivePromise = fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message, website: formData.website }),
    })
      .then((res) => res.ok)
      .catch(() => false);

    if (isEmailJsConfigured) {
      try {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: name,
            from_email: email,
            reply_to: email,
            to_name: personalInfo.name,
            to_email: personalInfo.email,
            subject: `Portfolio Inquiry from ${name}`,
            message,
            name,
            email,
          },
          { publicKey: EMAILJS_PUBLIC_KEY }
        );

        await archivePromise;
        setSubmitStatus('sent');
        setStatusMessage(`Your message has been delivered directly to ${personalInfo.email}.`);
        setFormData({ name: '', email: '', message: '', website: '' });
        return;
      } catch {
        // Fall through to secondary AJAX mail relay / inbox archive if EmailJS fails
      }
    }

    try {
      const [archivedOk, relayResult] = await Promise.all([
        archivePromise,
        sendViaFormSubmit(name, email, message).catch(() => ({
          ok: false as const,
          needsActivation: false,
          message: '',
        })),
      ]);

      if (relayResult.ok || archivedOk) {
        setSubmitStatus('sent');
        setStatusMessage(
          relayResult.ok
            ? `Your message has been delivered directly to ${personalInfo.email}.`
            : `Your message has been saved directly to ${personalInfo.name}'s portfolio inbox.`
        );
        setFormData({ name: '', email: '', message: '', website: '' });
      } else if (relayResult.needsActivation) {
        setSubmitStatus('needs-activation');
        setStatusMessage(
          `One-time verification email sent to ${personalInfo.email}. Please click the "Activate Form" link in your inbox (check Spam if needed) so messages deliver automatically.`
        );
      } else {
        setSubmitStatus('error');
        setStatusMessage(
          relayResult.message ||
            'Direct mail delivery was blocked by the browser or network. Use Gmail or your mail app below to send immediately.'
        );
      }
    } catch {
      const archivedOk = await archivePromise;
      if (archivedOk) {
        setSubmitStatus('sent');
        setStatusMessage(`Your message has been saved directly to ${personalInfo.name}'s portfolio inbox.`);
        setFormData({ name: '', email: '', message: '', website: '' });
      } else {
        setSubmitStatus('error');
        setStatusMessage(
          'Unable to reach the mail relay from this network. You can send your message directly via Gmail or your email app below.'
        );
      }
    }
  };

  return (
    <section
      id="contact"
      className="py-20 relative surface border-t border-[#E5E7EB] dark:border-[#222730] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.p
            variants={fadeUpItemVariants}
            className="text-xs font-mono font-semibold uppercase tracking-wider text-[#DC2626] dark:text-[#EF4444] mb-2"
          >
            11 · Get In Touch
          </motion.p>
          <motion.h2
            variants={fadeUpItemVariants}
            className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance"
          >
            Let&apos;s Connect &amp;{' '}
            <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
              Collaborate
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUpItemVariants}
            className="mt-3 text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base"
          >
            Interested in AI engineering, machine learning research, or enterprise technology? Reach out via email or LinkedIn.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Info & Links */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeSlideLeftVariants}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-[#111317] dark:text-[#F8F9FA]">Contact Information</h3>

              <div className="space-y-4">
                <motion.a
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.18, ease: STANDARD_EASE }}
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl surface border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center text-[#2563EB] dark:text-[#3B82F6] group-hover:scale-110 transition-transform flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Professional Emails</div>
                    <div className="text-sm font-semibold text-[#111317] dark:text-[#F8F9FA] group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors truncate">
                      {personalInfo.email}
                    </div>
                    {personalInfo.email.toLowerCase() !== PUBLIC_CONTACT_EMAIL_SECONDARY && (
                      <div className="text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF] truncate mt-0.5">
                        {PUBLIC_CONTACT_EMAIL_SECONDARY}
                      </div>
                    )}
                  </div>
                </motion.a>

                <div className="flex items-center gap-4 p-4 rounded-2xl surface border border-[#E5E7EB] dark:border-[#222730]">
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center text-[#16A34A] dark:text-[#22C55E] flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Phone &amp; WhatsApp</div>
                    <div className="text-sm font-semibold text-[#111317] dark:text-[#F8F9FA]">
                      {personalInfo.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl surface border border-[#E5E7EB] dark:border-[#222730]">
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] flex items-center justify-center text-[#DC2626] dark:text-[#EF4444] flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">Current Location</div>
                    <div className="text-sm font-semibold text-[#111317] dark:text-[#F8F9FA]">
                      {personalInfo.location} ({personalInfo.availability})
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#222730] flex items-center gap-3">
                <motion.a
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => studioAudio.playTick()}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] text-[#111317] dark:text-[#F8F9FA] font-bold text-xs hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                  <span>LinkedIn</span>
                </motion.a>
                <motion.a
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => studioAudio.playTick()}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl surface border border-[#E5E7EB] dark:border-[#222730] text-[#111317] dark:text-[#F8F9FA] font-bold text-xs hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
                >
                  <Github className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                  <span>GitHub</span>
                </motion.a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveContact}
                  data-cursor-label="Save VCF"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white font-bold text-xs shadow-sm transition-colors whitespace-nowrap"
                >
                  {contactSaved ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Contact Saved (.vcf)</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      <span>Save Contact</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    studioAudio.playPop();
                    onOpenResume();
                  }}
                  data-cursor-label="Open CV"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl surface hover:bg-[#EFF6FF] dark:hover:bg-[#172554]/40 text-[#111317] dark:text-[#F8F9FA] font-semibold text-xs border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                  <span>Download Full CV</span>
                </motion.button>
              </div>

              <VCardQrCard personalInfo={personalInfo} />
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeSlideRightVariants}
            className="lg:col-span-7"
          >
            <div className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
              <h3 className="text-xl font-bold text-[#111317] dark:text-[#F8F9FA] mb-2">Send a Message</h3>
              <p className="text-[#525866] dark:text-[#A1A8B3] text-xs sm:text-sm mb-6">
                Fill out the form below to send a direct message. I&apos;ll get back to you promptly.
              </p>

              <AnimatePresence mode="wait">
                {submitStatus === 'sent' ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25, ease: STANDARD_EASE }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4 bg-[#DCFCE7]/50 dark:bg-[#052E16]/40 border border-[#BBF7D0] dark:border-[#14532D] rounded-2xl p-6"
                  >
                    <motion.div
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.35, ease: SPRING_EASE }}
                      className="w-14 h-14 rounded-full bg-[#16A34A] dark:bg-[#22C55E] text-white dark:text-[#0B0D10] flex items-center justify-center font-bold"
                    >
                      <CheckCircle2 className="w-8 h-8" />
                    </motion.div>
                    <h4 className="text-lg font-bold text-[#111317] dark:text-[#F8F9FA]">Message Sent Successfully!</h4>
                    <p className="text-xs text-[#525866] dark:text-[#A1A8B3] max-w-sm">
                      {statusMessage || `Thank you for reaching out. Your message has been transmitted to ${personalInfo.name}.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        studioAudio.playTick();
                        setSubmitStatus('idle');
                        setStatusMessage(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-xs font-semibold text-[#111317] dark:text-[#F8F9FA] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {(submitStatus === 'needs-activation' || submitStatus === 'error') && statusMessage && (
                      <div className="p-4 rounded-2xl surface border border-[#FACC15] dark:border-[#CA8A04] text-xs text-[#111317] dark:text-[#F8F9FA] space-y-3">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 text-[#DC2626] dark:text-[#EF4444] flex-shrink-0 mt-0.5" />
                          <p className="leading-relaxed text-[#525866] dark:text-[#A1A8B3]">{statusMessage}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <a
                            href={buildGmailHref()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white font-semibold transition-colors"
                          >
                            <span>Send via Gmail</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-[#111317] dark:text-[#F8F9FA] font-semibold transition-colors"
                          >
                            <Mail className="w-3 h-3 text-[#2563EB] dark:text-[#3B82F6]" />
                            <span>Open Email App</span>
                          </a>
                        </div>
                      </div>
                    )}

                    <input
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    <div>
                      <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Recruiter or Collaborator"
                        className="w-full surface border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-4 py-3 text-[#111317] dark:text-[#F8F9FA] placeholder-[#6B7280]/70 dark:placeholder-[#9CA3AF]/70 text-sm focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1.5">Your Email</label>
                      <input
                        type="email"
                        required
                        maxLength={120}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@organization.com"
                        className="w-full surface border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-4 py-3 text-[#111317] dark:text-[#F8F9FA] placeholder-[#6B7280]/70 dark:placeholder-[#9CA3AF]/70 text-sm focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#525866] dark:text-[#A1A8B3] mb-1.5">Your Message</label>
                      <textarea
                        required
                        rows={5}
                        maxLength={3000}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Discussing opportunities, projects, or collaborations..."
                        className="w-full surface border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-4 py-3 text-[#111317] dark:text-[#F8F9FA] placeholder-[#6B7280]/70 dark:placeholder-[#9CA3AF]/70 text-sm focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] transition-colors resize-none"
                      />
                    </div>

                    <motion.button
                      whileHover={{ y: -1.5 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={submitStatus === 'sending'}
                      onClick={() => studioAudio.playPop()}
                      data-cursor-label="Send"
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] disabled:opacity-60 text-white font-bold text-sm shadow-sm transition-colors"
                    >
                      {submitStatus === 'sending' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
