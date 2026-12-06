import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, RefreshCw, AlertCircle } from 'lucide-react';
import { modalBackdropVariants, modalPanelVariants } from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

export type AiPulseFilter = 'all' | 'research' | 'industry';

export interface AiPulseItemClient {
  id: string;
  title: string;
  url: string;
  source: string;
  stream: 'research' | 'industry';
  publishedAt: string;
}

export interface AiPulsePayloadClient {
  items: AiPulseItemClient[];
  updatedAt: string;
  nextRefreshAt: string;
  sources: {
    researchCount: number;
    industryCount: number;
    groundingAvailable: boolean;
    partialNotice?: string;
  };
}

interface DailyAIPulseModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: AiPulsePayloadClient | null;
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  onRefresh: () => void;
  initialFilter?: AiPulseFilter;
}

export const DailyAIPulseModal: React.FC<DailyAIPulseModalProps> = ({
  isOpen,
  onClose,
  data,
  loading,
  refreshing,
  error,
  onRefresh,
  initialFilter = 'all',
}) => {
  const [filter, setFilter] = useState<AiPulseFilter>(initialFilter);

  useEffect(() => {
    if (isOpen) {
      setFilter(initialFilter);
    }
  }, [isOpen, initialFilter]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredItems = useMemo(() => {
    const all = data?.items ?? [];
    if (filter === 'all') return all;
    return all.filter((item) => item.stream === filter);
  }, [data, filter]);

  const updatedLabel = useMemo(() => {
    if (!data?.updatedAt) return '';
    const d = new Date(data.updatedAt);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }, [data?.updatedAt]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="ai-pulse-backdrop"
          variants={modalBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Daily AI Pulse Headlines"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/60 dark:bg-black/75 backdrop-blur-md"
        >
          <motion.div
            key="ai-pulse-panel"
            variants={modalPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[86vh] flex flex-col rounded-3xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E5E7EB] dark:border-[#222730] flex items-start justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-mono font-semibold text-[#2563EB] dark:text-[#3B82F6]">
                  Daily AI Pulse · Hugging Face · arXiv · Google Search
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight">
                  Current AI Trends &amp; Research Headlines
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    studioAudio.playTick();
                    onRefresh();
                  }}
                  disabled={loading || refreshing}
                  aria-label="Refresh Daily AI Pulse"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8F9FA] dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-xs font-semibold text-[#111317] dark:text-[#F8F9FA] transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                  <span>{refreshing ? 'Updating' : 'Refresh'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    studioAudio.playTick();
                    onClose();
                  }}
                  aria-label="Close Daily AI Pulse"
                  className="w-9 h-9 rounded-xl bg-[#F8F9FA] dark:bg-[#12151A] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] flex items-center justify-center text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Filter Bar & Metadata Line */}
            <div className="px-6 py-3 border-b border-[#E5E7EB] dark:border-[#222730] bg-[#F8F9FA]/70 dark:bg-[#12151A]/70 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Filter AI headlines"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730]"
              >
                {[
                  { id: 'all' as const, label: 'All Headlines' },
                  { id: 'research' as const, label: 'Research & Builder' },
                  { id: 'industry' as const, label: 'Industry Trends' },
                ].map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        studioAudio.playTick();
                        setFilter(tab.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#2563EB] dark:bg-[#3B82F6] text-white'
                          : 'text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF] tabular-nums">
                {data ? (
                  <span>
                    {filteredItems.length} headlines
                    {updatedLabel ? ` · Cached ${updatedLabel}` : ''}
                  </span>
                ) : (
                  <span>Syncing live feeds</span>
                )}
              </div>
            </div>

            {/* Scrollable Headlines List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E5E7EB]/80 dark:divide-[#222730]/80">
              {loading && !data && (
                <div className="space-y-4 py-2">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <div key={idx} className="space-y-2 py-2">
                      <div className="h-4 w-4/5 rounded bg-[#E5E7EB] dark:bg-[#222730]" />
                      <div className="h-3 w-1/3 rounded bg-[#F3F4F6] dark:bg-[#12151A]" />
                    </div>
                  ))}
                </div>
              )}

              {!loading && error && (!data || data.items.length === 0) && (
                <div className="py-10 text-center space-y-3">
                  <AlertCircle className="w-6 h-6 text-[#DC2626] dark:text-[#EF4444] mx-auto" />
                  <p className="text-sm text-[#525866] dark:text-[#A1A8B3]">{error}</p>
                  <button
                    type="button"
                    onClick={onRefresh}
                    className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-bold hover:bg-[#1D4ED8] transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {data?.sources.partialNotice && filteredItems.length > 0 && (
                <div className="pb-3 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  Note: {data.sources.partialNotice}.
                </div>
              )}

              {!loading && data && filteredItems.length === 0 && (
                <div className="py-10 text-center text-sm text-[#525866] dark:text-[#A1A8B3]">
                  No headlines available in this category right now. Try switching to All Headlines or refreshing.
                </div>
              )}

              {filteredItems.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  onClick={() => studioAudio.playTick()}
                  className="group py-4 flex items-start justify-between gap-4 hover:bg-[#F8F9FA]/70 dark:hover:bg-[#12151A]/60 -mx-3 px-3 rounded-xl transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#111317] dark:text-[#F8F9FA] group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                      <span className="font-medium text-[#525866] dark:text-[#A1A8B3]">
                        {item.source}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.stream === 'industry' ? 'Industry Trend' : 'Research & Builder'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.publishedAt}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 mt-0.5 text-[#9CA3AF] group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
