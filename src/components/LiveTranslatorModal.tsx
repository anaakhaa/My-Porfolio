import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithPopup, User } from 'firebase/auth';
import {
  X,
  Mic,
  Square,
  Languages,
  Volume2,
  BookmarkPlus,
  Trash2,
  Loader2,
  AlertCircle,
  Check,
  Sparkles,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { modalBackdropVariants, modalPanelVariants } from './motionPrimitives';

interface LiveTranslatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

interface SavedTranslation {
  id: number;
  targetLanguage: string;
  sourceText: string;
  translatedText: string;
  createdAt: string;
}

const TARGET_LANGUAGES = [
  { code: 'ml', label: 'Malayalam (മലയാളം)' },
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'Hindi (हिन्दी)' },
  { code: 'ar', label: 'Arabic (العربية)' },
  { code: 'de', label: 'German (Deutsch)' },
  { code: 'fr', label: 'French (Français)' },
  { code: 'es', label: 'Spanish (Español)' },
  { code: 'ja', label: 'Japanese (日本語)' },
  { code: 'ta', label: 'Tamil (தமிழ்)' },
  { code: 'ko', label: 'Korean (한국어)' },
];

const VOICE_OPTIONS = [
  { value: '', label: "Mirror Speaker's Voice" },
  { value: 'Kore', label: 'Kore (Clear & Calm)' },
  { value: 'Zephyr', label: 'Zephyr (Warm & Natural)' },
  { value: 'Puck', label: 'Puck (Expressive)' },
  { value: 'Charon', label: 'Charon (Deep & Formal)' },
  { value: 'Fenrir', label: 'Fenrir (Grounded)' },
];

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export const LiveTranslatorModal: React.FC<LiveTranslatorModalProps> = ({
  isOpen,
  onClose,
  user,
}) => {
  const [targetLang, setTargetLang] = useState('ml');
  const [voice, setVoice] = useState('');
  const [status, setStatus] = useState<'idle' | 'connecting' | 'live' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [inputTranscript, setInputTranscript] = useState('');
  const [outputTranscript, setOutputTranscript] = useState('');
  const [savedItems, setSavedItems] = useState<SavedTranslation[]>([]);
  const [loadingSaved, setLoadingSaved] = useState(false);
  const [savingPhrase, setSavingPhrase] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const wsRef = useRef<WebSocket | null>(null);
  const captureCtxRef = useRef<AudioContext | null>(null);
  const playbackCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const isStreamingRef = useRef<boolean>(false);

  const stopSession = useCallback(() => {
    isStreamingRef.current = false;

    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // Ignore already stopped sources
      }
    });
    activeSourcesRef.current = [];
    nextStartTimeRef.current = 0;

    if (processorRef.current) {
      processorRef.current.onaudioprocess = null;
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore
      }
      processorRef.current = null;
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (captureCtxRef.current) {
      void captureCtxRef.current.close().catch(() => undefined);
      captureCtxRef.current = null;
    }

    if (playbackCtxRef.current) {
      void playbackCtxRef.current.close().catch(() => undefined);
      playbackCtxRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore
      }
      wsRef.current = null;
    }

    setStatus((prev) => (prev === 'error' ? 'error' : 'idle'));
  }, []);

  // Tear down cleanly whenever modal closes or unmounts
  useEffect(() => {
    if (!isOpen) {
      stopSession();
    }
    return () => {
      stopSession();
    };
  }, [isOpen, stopSession]);

  // Load saved phrasebook entries when signed in
  const loadSavedTranslations = useCallback(async () => {
    if (!user || !isOpen) {
      setSavedItems([]);
      return;
    }
    setLoadingSaved(true);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/translations', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = (await res.json()) as { translations?: SavedTranslation[] };
      if (Array.isArray(data.translations)) {
        setSavedItems(data.translations);
      }
    } catch {
      // Ignore transient fetch failure
    } finally {
      setLoadingSaved(false);
    }
  }, [user, isOpen]);

  useEffect(() => {
    void loadSavedTranslations();
  }, [loadSavedTranslations]);

  const schedulePlaybackAudio = useCallback((base64Audio: string) => {
    const ctx = playbackCtxRef.current;
    if (!ctx) return;

    try {
      const pcmBytes = base64ToUint8Array(base64Audio);
      const sampleCount = Math.floor(pcmBytes.byteLength / 2);
      if (sampleCount <= 0) return;

      const int16 = new Int16Array(pcmBytes.buffer, pcmBytes.byteOffset, sampleCount);
      const float32 = new Float32Array(sampleCount);
      for (let i = 0; i < sampleCount; i++) {
        float32[i] = int16[i] / 32768;
      }

      const buffer = ctx.createBuffer(1, sampleCount, 24000);
      buffer.copyToChannel(float32, 0);

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);

      const now = ctx.currentTime;
      const startAt = Math.max(now + 0.02, nextStartTimeRef.current);
      nextStartTimeRef.current = startAt + buffer.duration;

      source.onended = () => {
        activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== source);
      };
      activeSourcesRef.current.push(source);
      source.start(startAt);
    } catch {
      // Skip malformed audio chunk
    }
  }, []);

  const startSession = async () => {
    stopSession();
    setErrorMessage(null);
    setInputTranscript('');
    setOutputTranscript('');
    setStatus('connecting');

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Microphone input is not supported in this browser.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      mediaStreamRef.current = stream;

      const captureCtx = new AudioContext({ sampleRate: 16000 });
      const playbackCtx = new AudioContext({ sampleRate: 24000 });
      await captureCtx.resume();
      await playbackCtx.resume();
      captureCtxRef.current = captureCtx;
      playbackCtxRef.current = playbackCtx;

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const query = new URLSearchParams({ targetLang });
      if (voice) query.set('voice', voice);

      const ws = new WebSocket(`${protocol}//${window.location.host}/api/live-translate?${query.toString()}`);
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data as string) as {
            ready?: boolean;
            audio?: string;
            inputTranscript?: string;
            outputTranscript?: string;
            interrupted?: boolean;
            error?: string;
          };

          if (payload.error) {
            setErrorMessage(payload.error);
            setStatus('error');
            stopSession();
            return;
          }

          if (payload.ready) {
            isStreamingRef.current = true;
            setStatus('live');
          }

          if (payload.interrupted) {
            activeSourcesRef.current.forEach((src) => {
              try {
                src.stop();
              } catch {
                // Ignore
              }
            });
            activeSourcesRef.current = [];
            nextStartTimeRef.current = 0;
          }

          if (payload.inputTranscript) {
            setInputTranscript((prev) =>
              prev ? `${prev.trim()} ${payload.inputTranscript}` : payload.inputTranscript || ''
            );
          }

          if (payload.outputTranscript) {
            setOutputTranscript((prev) =>
              prev ? `${prev.trim()} ${payload.outputTranscript}` : payload.outputTranscript || ''
            );
          }

          if (payload.audio) {
            schedulePlaybackAudio(payload.audio);
          }
        } catch {
          // Ignore malformed frame
        }
      };

      ws.onerror = () => {
        setErrorMessage('Unable to reach the live speech interpreter stream.');
        setStatus('error');
        stopSession();
      };

      ws.onclose = () => {
        if (isStreamingRef.current) {
          stopSession();
        }
      };

      // Wire 16kHz Int16 PCM capture
      const source = captureCtx.createMediaStreamSource(stream);
      const processor = captureCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (ev) => {
        if (!isStreamingRef.current) return;
        const activeWs = wsRef.current;
        if (!activeWs || activeWs.readyState !== WebSocket.OPEN) return;

        const inputData = ev.inputBuffer.getChannelData(0);
        const int16 = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          const clamped = Math.max(-1, Math.min(1, inputData[i]));
          int16[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
        }
        activeWs.send(JSON.stringify({ audio: arrayBufferToBase64(int16.buffer) }));
      };

      source.connect(processor);
      processor.connect(captureCtx.destination);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Microphone permission was denied or audio setup failed.';
      setErrorMessage(msg);
      setStatus('error');
      stopSession();
    }
  };

  const handleSaveCurrentPhrase = async () => {
    const cleanSource = inputTranscript.trim();
    const cleanOutput = outputTranscript.trim();
    if (!cleanSource || !cleanOutput) return;

    let activeUser = user;
    if (!activeUser) {
      try {
        const res = await signInWithPopup(auth, googleProvider);
        activeUser = res.user;
      } catch {
        return;
      }
    }

    setSavingPhrase(true);
    try {
      const token = await activeUser.getIdToken();
      const langLabel = TARGET_LANGUAGES.find((l) => l.code === targetLang)?.label || targetLang;
      const res = await fetch('/api/translations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          targetLanguage: langLabel,
          sourceText: cleanSource,
          translatedText: cleanOutput,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { translation?: SavedTranslation };
        if (data.translation) {
          setSavedItems((prev) => [data.translation!, ...prev]);
          setSavedBanner(true);
          window.setTimeout(() => setSavedBanner(false), 2200);
        }
      }
    } finally {
      setSavingPhrase(false);
    }
  };

  const handleDeletePhrase = async (id: number) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const res = await fetch(`/api/translations/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setSavedItems((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // Ignore
    }
  };

  const handleClose = () => {
    stopSession();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="live-translator-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111317]/55 dark:bg-black/75 backdrop-blur-sm overflow-y-auto"
          onClick={handleClose}
        >
          <motion.div
            key="live-translator-panel"
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden text-[#111317] dark:text-[#F8F9FA] my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] dark:border-[#222730] bg-[#F8F9FA] dark:bg-[#0B0D10]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2563EB] dark:bg-[#3B82F6] text-white flex items-center justify-center">
                  <Languages className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111317] dark:text-[#F8F9FA]">
                    Live Recruiter Speech Interpreter
                  </h3>
                  <p className="text-xs text-[#525866] dark:text-[#A1A8B3]">
                    Real-time voice-to-voice portfolio translation for global teams
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="p-2 rounded-xl bg-white dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] text-[#525866] dark:text-[#A1A8B3] hover:text-[#2563EB] dark:hover:text-[#3B82F6] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
                aria-label="Close live interpreter"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
              {/* Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#525866] dark:text-[#A1A8B3] mb-1.5">
                    Translate Speech Into
                  </label>
                  <select
                    value={targetLang}
                    disabled={status === 'live' || status === 'connecting'}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="w-full bg-[#F8F9FA] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-3.5 py-2.5 text-sm text-[#111317] dark:text-[#F8F9FA] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] disabled:opacity-60"
                  >
                    {TARGET_LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#525866] dark:text-[#A1A8B3] mb-1.5">
                    Voice Style
                  </label>
                  <select
                    value={voice}
                    disabled={status === 'live' || status === 'connecting'}
                    onChange={(e) => setVoice(e.target.value)}
                    className="w-full bg-[#F8F9FA] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-xl px-3.5 py-2.5 text-sm text-[#111317] dark:text-[#F8F9FA] focus:outline-none focus:border-[#2563EB] dark:focus:border-[#3B82F6] disabled:opacity-60"
                  >
                    {VOICE_OPTIONS.map((opt) => (
                      <option key={opt.value || 'mirror'} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-[#FEF2F2] dark:bg-[#450A0A]/50 border border-[#FECACA] dark:border-[#991B1B]/70 flex items-start gap-2.5 text-[#DC2626] dark:text-[#F87171] text-xs">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Primary Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730]">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      status === 'live'
                        ? 'bg-[#16A34A] dark:bg-[#22C55E] text-white dark:text-[#0B0D10]'
                        : 'bg-[#EFF6FF] dark:bg-[#172554]/60 border border-[#BFDBFE] dark:border-[#1E40AF] text-[#2563EB] dark:text-[#3B82F6]'
                    }`}
                  >
                    {status === 'connecting' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : status === 'live' ? (
                      <Volume2 className="w-4 h-4" />
                    ) : (
                      <Mic className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#111317] dark:text-[#F8F9FA] flex items-center gap-2">
                      <span>
                        {status === 'connecting'
                          ? 'Connecting audio stream...'
                          : status === 'live'
                          ? 'Listening & translating live'
                          : 'Ready to interpret'}
                      </span>
                      {status === 'live' && (
                        <span className="inline-block w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#22C55E] animate-pulse" />
                      )}
                    </div>
                    <div className="text-[11px] text-[#525866] dark:text-[#A1A8B3]">
                      Speak naturally in any language for real-time audio &amp; transcript output
                    </div>
                  </div>
                </div>

                {status === 'live' || status === 'connecting' ? (
                  <button
                    type="button"
                    onClick={stopSession}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold shadow-sm transition-colors"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Interpreter</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void startSession()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white text-xs font-bold shadow-sm transition-colors"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Start Microphone</span>
                  </button>
                )}
              </div>

              {/* Dual Live Transcripts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] min-h-[120px] flex flex-col">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#525866] dark:text-[#A1A8B3] mb-2">
                    Spoken Input
                  </div>
                  <p className="text-sm text-[#111317] dark:text-[#F8F9FA] leading-relaxed flex-1 whitespace-pre-wrap">
                    {inputTranscript || 'Your spoken words will appear here...'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#EFF6FF]/75 dark:bg-[#172554]/35 border border-[#BFDBFE] dark:border-[#1E40AF] min-h-[120px] flex flex-col">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#2563EB] dark:text-[#3B82F6] mb-2 font-semibold">
                    Translated Voice Output
                  </div>
                  <p className="text-sm text-[#111317] dark:text-[#F8F9FA] leading-relaxed flex-1 whitespace-pre-wrap">
                    {outputTranscript || 'Translated speech & transcript appear here...'}
                  </p>
                </div>
              </div>

              {/* Save Exchange to Personal Phrasebook */}
              {inputTranscript.trim() && outputTranscript.trim() && (
                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-[#525866] dark:text-[#A1A8B3]">
                    {user
                      ? 'Save this translated exchange to your personal phrasebook.'
                      : 'Sign in with Google to keep a personal phrasebook of translated exchanges.'}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleSaveCurrentPhrase()}
                    disabled={savingPhrase}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-bold transition-colors whitespace-nowrap ${
                      savedBanner
                        ? 'bg-[#DCFCE7] dark:bg-[#14532D]/50 border-[#86EFAC] dark:border-[#166534] text-[#16A34A] dark:text-[#22C55E]'
                        : 'bg-white dark:bg-[#0B0D10] border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-[#2563EB] dark:text-[#3B82F6]'
                    }`}
                  >
                    {savedBanner ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Saved</span>
                      </>
                    ) : savingPhrase ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="w-3.5 h-3.5" />
                        <span>{user ? 'Save Phrase' : 'Sign in & Save'}</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Saved Phrasebook List (when signed in) */}
              {user && (
                <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#222730] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#111317] dark:text-[#F8F9FA]">
                      <Sparkles className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                      <span>Your Saved Phrasebook</span>
                    </div>
                    {loadingSaved && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#525866]" />}
                  </div>

                  {savedItems.length === 0 ? (
                    <p className="text-xs text-[#525866] dark:text-[#A1A8B3]">
                      No saved phrases yet. Translate an introduction or question above and click Save Phrase.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                      {savedItems.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] flex items-start justify-between gap-3 text-xs"
                        >
                          <div className="space-y-1 min-w-0">
                            <span className="inline-block font-mono text-[10px] text-[#2563EB] dark:text-[#3B82F6]">
                              {item.targetLanguage}
                            </span>
                            <p className="text-[#525866] dark:text-[#A1A8B3] truncate">
                              {item.sourceText}
                            </p>
                            <p className="font-semibold text-[#111317] dark:text-[#F8F9FA]">
                              {item.translatedText}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => void handleDeletePhrase(item.id)}
                            className="p-1.5 rounded-lg text-[#525866] hover:text-[#DC2626] dark:text-[#A1A8B3] dark:hover:text-[#EF4444] transition-colors flex-shrink-0"
                            aria-label="Delete saved translation"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
