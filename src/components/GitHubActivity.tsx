import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GitBranch,
  GitCommitHorizontal,
  Star,
  GitFork,
  ExternalLink,
  RefreshCw,
  Code2,
  Calendar,
  AlertCircle,
  Flame,
  FolderGit2,
} from 'lucide-react';
import { PersonalInfo } from '../data/portfolioData';
import {
  sectionContainerVariants,
  fadeUpItemVariants,
  VIEWPORT_CONFIG,
  springTabTransition,
  STANDARD_EASE,
} from './motionPrimitives';
import { studioAudio } from '../utils/studioAudio';

interface GitHubActivityProps {
  personalInfo: PersonalInfo;
}

interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  updated_at: string;
  fork: boolean;
}

interface GitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: {
    name: string;
    url: string;
  };
  payload?: {
    size?: number;
    commits?: Array<{ message: string; sha: string }>;
    ref_type?: string;
    action?: string;
  };
}

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

type TimeRangeKey = 'lastYear' | string;

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function extractGitHubUsername(githubUrl: string): string {
  try {
    const cleaned = githubUrl.trim().replace(/\/+$/, '');
    const parts = cleaned.split('/');
    const last = parts[parts.length - 1];
    return last && !last.includes('.') ? last : 'anaakhaa';
  } catch {
    return 'anaakhaa';
  }
}

function formatDateLabel(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function formatRelativeDate(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return isoTimestamp;
  const diffMs = Date.now() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getLevelColorClass(level: 0 | 1 | 2 | 3 | 4): string {
  switch (level) {
    case 0:
      return 'bg-[#F8F9FA] dark:bg-[#12151A] border-[#E5E7EB] dark:border-[#222730]';
    case 1:
      return 'bg-[#DCFCE7] dark:bg-[#052E16] border-[#BBF7D0] dark:border-[#14532D]';
    case 2:
      return 'bg-[#86EFAC] dark:bg-[#166534] border-[#4ADE80] dark:border-[#15803D]';
    case 3:
      return 'bg-[#22C55E] dark:bg-[#16A34A] border-[#16A34A] dark:border-[#22C55E]';
    case 4:
      return 'bg-[#15803D] dark:bg-[#22C55E] border-[#166534] dark:border-[#4ADE80]';
  }
}

function getLanguageColor(language: string): string {
  const palette: Record<string, string> = {
    Python: '#2563EB',
    TypeScript: '#111317',
    JavaScript: '#EAB308',
    HTML: '#DC2626',
    CSS: '#16A34A',
    R: '#3B82F6',
    C: '#6B7280',
    'C++': '#4B5563',
    'Jupyter Notebook': '#22C55E',
  };
  return palette[language] ?? '#9CA3AF';
}

export const GitHubActivity: React.FC<GitHubActivityProps> = ({ personalInfo }) => {
  const username = useMemo(() => extractGitHubUsername(personalInfo.github), [personalInfo.github]);

  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [calendarData, setCalendarData] = useState<ContributionsResponse | null>(null);
  const [selectedRange, setSelectedRange] = useState<TimeRangeKey>('lastYear');
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastFetchedAt, setLastFetchedAt] = useState<string | null>(null);

  const fetchGitHubData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [userRes, reposRes, eventsRes, contribRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=30`),
        fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=all`).catch(() => null),
      ]);

      if (!userRes.ok) {
        if (userRes.status === 403) {
          throw new Error('GitHub public API rate limit temporarily reached. Please retry in a moment.');
        }
        throw new Error(`Unable to load GitHub profile for @${username} (HTTP ${userRes.status}).`);
      }

      const userData = (await userRes.json()) as GitHubUser;
      const reposData = reposRes.ok ? ((await reposRes.json()) as GitHubRepo[]) : [];
      const eventsData = eventsRes.ok ? ((await eventsRes.json()) as GitHubEvent[]) : [];

      let contribJson: ContributionsResponse | null = null;
      if (contribRes && contribRes.ok) {
        contribJson = (await contribRes.json()) as ContributionsResponse;
      }

      setUser(userData);
      setRepos(Array.isArray(reposData) ? reposData : []);
      setEvents(Array.isArray(eventsData) ? eventsData : []);
      setCalendarData(contribJson);
      setLastFetchedAt(
        new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch GitHub activity data.');
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    void fetchGitHubData();
  }, [fetchGitHubData]);

  const availableYears = useMemo(() => {
    if (!calendarData?.total) return [];
    return Object.keys(calendarData.total)
      .filter((k) => /^\d{4}$/.test(k))
      .sort((a, b) => Number(b) - Number(a));
  }, [calendarData]);

  const displayedDays = useMemo<ContributionDay[]>(() => {
    const all = calendarData?.contributions ?? [];
    if (all.length === 0) return [];

    if (selectedRange === 'lastYear') {
      const todayIso = new Date().toISOString().slice(0, 10);
      const endDate = new Date(`${todayIso}T00:00:00Z`);
      const startDate = new Date(endDate);
      startDate.setUTCDate(startDate.getUTCDate() - 364);
      const startIso = startDate.toISOString().slice(0, 10);

      return all.filter((d) => d.date >= startIso && d.date <= todayIso);
    }

    return all.filter((d) => d.date.startsWith(`${selectedRange}-`));
  }, [calendarData, selectedRange]);

  const heatmapMatrix = useMemo(() => {
    if (displayedDays.length === 0) {
      return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { label: string; colIndex: number }[] };
    }

    const firstDate = new Date(`${displayedDays[0].date}T00:00:00Z`);
    const leadingEmpty = firstDate.getUTCDay();

    const padded: (ContributionDay | null)[] = [
      ...Array<null>(leadingEmpty).fill(null),
      ...displayedDays,
    ];

    const weeks: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      weeks.push(slice);
    }

    const monthLabels: { label: string; colIndex: number }[] = [];
    let lastMonth = -1;
    weeks.forEach((week, colIndex) => {
      const firstValid = week.find((d): d is ContributionDay => d !== null);
      if (!firstValid) return;
      const monthIdx = Number(firstValid.date.slice(5, 7)) - 1;
      if (monthIdx !== lastMonth) {
        if (monthLabels.length === 0 || colIndex - monthLabels[monthLabels.length - 1].colIndex >= 2) {
          monthLabels.push({ label: MONTH_NAMES[monthIdx] ?? '', colIndex });
        }
        lastMonth = monthIdx;
      }
    });

    return { weeks, monthLabels };
  }, [displayedDays]);

  const metrics = useMemo(() => {
    const allTotals = calendarData?.total ?? {};
    const lifetimeContributions = Object.values(allTotals).reduce((sum, val) => sum + val, 0);
    const rangeContributions = displayedDays.reduce((sum, d) => sum + d.count, 0);
    const activeDaysCount = displayedDays.filter((d) => d.count > 0).length;

    let longestStreak = 0;
    let currentRun = 0;
    for (const day of calendarData?.contributions ?? []) {
      if (day.count > 0) {
        currentRun += 1;
        if (currentRun > longestStreak) longestStreak = currentRun;
      } else {
        currentRun = 0;
      }
    }

    const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);

    return {
      lifetimeContributions,
      rangeContributions,
      activeDaysCount,
      longestStreak,
      totalStars,
      totalForks,
    };
  }, [calendarData, displayedDays, repos]);

  const languageBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    const nonForks = repos.filter((r) => !r.fork && r.language);
    nonForks.forEach((r) => {
      if (r.language) {
        counts[r.language] = (counts[r.language] ?? 0) + 1;
      }
    });

    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    if (total === 0) return [];

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([language, count]) => ({
        language,
        count,
        percentage: Math.round((count / total) * 100),
        color: getLanguageColor(language),
      }));
  }, [repos]);

  const topRepositories = useMemo(() => {
    return [...repos]
      .filter((r) => !r.fork)
      .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
      .slice(0, 6);
  }, [repos]);

  const recentEvents = useMemo(() => {
    return events.slice(0, 5).map((ev) => {
      const repoShort = ev.repo.name.includes('/') ? ev.repo.name.split('/')[1] : ev.repo.name;
      let summary = ev.type.replace(/Event$/, '');
      if (ev.type === 'PushEvent') {
        const commitCount = ev.payload?.size ?? ev.payload?.commits?.length ?? 1;
        summary = `Pushed ${commitCount} ${commitCount === 1 ? 'commit' : 'commits'}`;
      } else if (ev.type === 'CreateEvent') {
        summary = `Created ${ev.payload?.ref_type ?? 'repository'}`;
      } else if (ev.type === 'WatchEvent') {
        summary = 'Starred repository';
      } else if (ev.type === 'PullRequestEvent') {
        summary = `${ev.payload?.action ?? 'Updated'} pull request`;
      }
      return {
        id: ev.id,
        summary,
        repoFull: ev.repo.name,
        repoShort,
        when: formatRelativeDate(ev.created_at),
      };
    });
  }, [events]);

  return (
    <section
      id="github-activity"
      className="py-20 relative surface border-y border-[#E5E7EB] dark:border-[#222730] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <motion.div variants={fadeUpItemVariants} className="max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#DC2626] dark:text-[#EF4444] mb-2">
              05 · Open Source &amp; Velocity
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111317] dark:text-[#F8F9FA] tracking-tight text-balance">
              GitHub Activity &amp;{' '}
              <span className="font-editorial italic font-normal text-[#2563EB] dark:text-[#3B82F6] underline decoration-[#EAB308] dark:decoration-[#FACC15] underline-offset-4">
                Contributions
              </span>
            </h2>
            <p className="mt-3 text-[#525866] dark:text-[#A1A8B3] text-sm sm:text-base">
              Live commit cadence, repository stack distribution, and recent development activity pulled directly from GitHub for{' '}
              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-[#2563EB] dark:text-[#3B82F6] hover:underline"
              >
                @{username}
              </a>
              .
            </p>
          </motion.div>

          <motion.div variants={fadeUpItemVariants} className="flex flex-wrap items-center gap-3 shrink-0">
            {lastFetchedAt && !loading && (
              <span className="text-xs font-mono tabular-nums text-[#16A34A] dark:text-[#22C55E]">
                Synced {lastFetchedAt}
              </span>
            )}
            <motion.button
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => {
                studioAudio.playTick();
                void fetchGitHubData();
              }}
              disabled={loading}
              data-cursor-label="Sync"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-[#111317] dark:text-[#F8F9FA] text-xs font-semibold transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6] ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Syncing...' : 'Refresh'}</span>
            </motion.button>
            <motion.a
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.97 }}
              href={user?.html_url ?? `https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => studioAudio.playTick()}
              data-cursor-label="Profile"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white text-xs font-bold shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>View GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Error State */}
        <AnimatePresence>
          {error && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white dark:bg-[#0B0D10] border border-[#FACC15] dark:border-[#CA8A04] rounded-2xl p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#CA8A04] dark:text-[#FACC15] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#111317] dark:text-[#F8F9FA]">Live GitHub Sync Interrupted</h3>
                  <p className="text-xs text-[#525866] dark:text-[#A1A8B3] mt-1">{error}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  studioAudio.playTick();
                  void fetchGitHubData();
                }}
                className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#60A5FA] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                Retry Sync
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4-Column KPI Strip */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={sectionContainerVariants}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {[
            {
              label: 'All-Time Contributions',
              icon: GitCommitHorizontal,
              value: metrics.lifetimeContributions,
              sub: `${metrics.rangeContributions} in selected view`,
              iconColor: 'text-[#16A34A] dark:text-[#22C55E]',
            },
            {
              label: 'Public Repositories',
              icon: FolderGit2,
              value: user?.public_repos ?? repos.length,
              sub: `${metrics.totalStars} stars · ${metrics.totalForks} forks`,
              iconColor: 'text-[#2563EB] dark:text-[#3B82F6]',
            },
            {
              label: 'Longest Streak',
              icon: Flame,
              value: `${metrics.longestStreak}d`,
              sub: `${metrics.activeDaysCount} active days in range`,
              iconColor: 'text-[#DC2626] dark:text-[#EF4444]',
            },
            {
              label: 'Primary Stack',
              icon: Code2,
              value: languageBreakdown[0]?.language ?? 'Python',
              sub: languageBreakdown[0]
                ? `${languageBreakdown[0].percentage}% across ${languageBreakdown[0].count} repos`
                : 'AI & Data Science',
              iconColor: 'text-[#CA8A04] dark:text-[#FACC15]',
            },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                variants={fadeUpItemVariants}
                whileHover={{ y: -3, transition: { duration: 0.2, ease: STANDARD_EASE } }}
                className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-2xl p-5 transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-2">
                  <span>{kpi.label}</span>
                  <Icon className={`w-4 h-4 ${kpi.iconColor}`} />
                </div>
                {loading ? (
                  <div className="h-8 w-20 bg-[#F8F9FA] dark:bg-[#12151A] rounded animate-pulse" />
                ) : (
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#111317] dark:text-[#F8F9FA] font-mono tabular-nums truncate">
                    {kpi.value}
                  </div>
                )}
                <p className="mt-1.5 text-xs text-[#525866] dark:text-[#A1A8B3] font-mono tabular-nums truncate">
                  {kpi.sub}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Interactive Contribution Heatmap Card (5-step Green nodes) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={fadeUpItemVariants}
          className="bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-8 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5E7EB] dark:border-[#222730]">
            <div>
              <h3 className="text-lg font-bold text-[#111317] dark:text-[#F8F9FA] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E]" />
                <span>Contribution Heatmap</span>
              </h3>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-1 font-mono tabular-nums min-h-[1rem]">
                {hoveredDay
                  ? `${formatDateLabel(hoveredDay.date)} · ${hoveredDay.count} ${hoveredDay.count === 1 ? 'contribution' : 'contributions'}`
                  : `${metrics.rangeContributions} contributions across ${displayedDays.length} days · Hover any square to inspect`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 surface border border-[#E5E7EB] dark:border-[#222730] rounded-xl self-start lg:self-auto">
              <button
                type="button"
                onClick={() => {
                  studioAudio.playTick();
                  setSelectedRange('lastYear');
                  setHoveredDay(null);
                }}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedRange === 'lastYear'
                    ? 'text-white font-semibold'
                    : 'text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA]'
                }`}
              >
                {selectedRange === 'lastYear' && (
                  <motion.span
                    layoutId="githubRangeTab"
                    transition={springTabTransition}
                    className="absolute inset-0 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6]"
                  />
                )}
                <span className="relative z-10">Last 12 Months</span>
              </button>
              {availableYears.map((yr) => {
                const isActive = selectedRange === yr;
                return (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      studioAudio.playTick();
                      setSelectedRange(yr);
                      setHoveredDay(null);
                    }}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-[#525866] dark:text-[#A1A8B3] hover:text-[#111317] dark:hover:text-[#F8F9FA]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="githubRangeTab"
                        transition={springTabTransition}
                        className="absolute inset-0 rounded-lg bg-[#2563EB] dark:bg-[#3B82F6]"
                      />
                    )}
                    <span className="relative z-10">{yr}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {loading ? (
            <div className="h-36 w-full surface border border-[#E5E7EB] dark:border-[#222730] rounded-2xl animate-pulse" />
          ) : heatmapMatrix.weeks.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#6B7280] dark:text-[#9CA3AF]">
              No contribution calendar records available for this period.
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedRange}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: STANDARD_EASE }}
                className="overflow-x-auto pb-2"
              >
                <div className="inline-block min-w-[720px] w-full">
                  <div className="flex items-center pl-8 mb-2 relative h-4">
                    {heatmapMatrix.monthLabels.map((m, idx) => (
                      <span
                        key={`${m.label}-${idx}`}
                        style={{ left: `${(m.colIndex / heatmapMatrix.weeks.length) * 100}%` }}
                        className="absolute text-[11px] font-mono text-[#6B7280] dark:text-[#9CA3AF]"
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <div className="flex flex-col justify-between py-0.5 text-[10px] font-mono text-[#6B7280] dark:text-[#9CA3AF] w-6 select-none">
                      <span>Mon</span>
                      <span>Wed</span>
                      <span>Fri</span>
                    </div>

                    <div
                      className="grid gap-[3px] flex-1"
                      style={{
                        gridTemplateColumns: `repeat(${heatmapMatrix.weeks.length}, minmax(10px, 1fr))`,
                      }}
                    >
                      {heatmapMatrix.weeks.map((week, wIdx) => (
                        <motion.div
                          key={wIdx}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.2, delay: wIdx * 0.008 }}
                          className="grid grid-rows-7 gap-[3px]"
                        >
                          {week.map((day, dIdx) =>
                            day ? (
                              <button
                                key={day.date}
                                type="button"
                                onMouseEnter={() => setHoveredDay(day)}
                                onFocus={() => setHoveredDay(day)}
                                aria-label={`${formatDateLabel(day.date)}: ${day.count} contributions`}
                                title={`${formatDateLabel(day.date)} — ${day.count} ${day.count === 1 ? 'contribution' : 'contributions'}`}
                                className={`aspect-square w-full min-w-[10px] rounded-[3px] border transition-transform duration-150 hover:scale-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] ${getLevelColorClass(
                                  day.level
                                )}`}
                              />
                            ) : (
                              <div key={`empty-${wIdx}-${dIdx}`} className="aspect-square w-full min-w-[10px]" />
                            )
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-[#6B7280] dark:text-[#9CA3AF]">
                    <span>
                      {selectedRange === 'lastYear' ? 'Rolling 52-week contribution window' : `Calendar year ${selectedRange}`}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span>Less</span>
                      {([0, 1, 2, 3, 4] as const).map((lvl) => (
                        <span
                          key={lvl}
                          className={`w-3 h-3 rounded-[3px] border inline-block ${getLevelColorClass(lvl)}`}
                          aria-hidden="true"
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </motion.div>

        {/* Bottom Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeUpItemVariants}
            className="lg:col-span-5 bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-base font-bold text-[#111317] dark:text-[#F8F9FA] mb-1">Language Footprint</h3>
              <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-4">
                Distribution across public non-fork repositories
              </p>

              {loading ? (
                <div className="h-3 w-full surface rounded-full animate-pulse mb-6" />
              ) : languageBreakdown.length > 0 ? (
                <>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.65, ease: STANDARD_EASE }}
                    className="h-3 w-full rounded-full overflow-hidden flex surface mb-4 origin-left"
                  >
                    {languageBreakdown.map((item) => (
                      <div
                        key={item.language}
                        style={{
                          width: `${Math.max(item.percentage, 3)}%`,
                          backgroundColor: item.color,
                        }}
                        title={`${item.language}: ${item.percentage}%`}
                      />
                    ))}
                  </motion.div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-6 pb-6 border-b border-[#E5E7EB] dark:border-[#222730]">
                    {languageBreakdown.slice(0, 6).map((item) => (
                      <div key={item.language} className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-[#111317] dark:text-[#F8F9FA] font-medium truncate">
                          <span
                            className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                            style={{ backgroundColor: item.color }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.language}</span>
                        </span>
                        <span className="font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF]">
                          {item.percentage}%
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF] mb-6 pb-6 border-b border-[#E5E7EB] dark:border-[#222730]">
                  Language metrics unavailable.
                </p>
              )}

              <h3 className="text-base font-bold text-[#111317] dark:text-[#F8F9FA] mb-3">Recent Public Activity</h3>
              {loading ? (
                <div className="space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-10 surface rounded-xl animate-pulse" />
                  ))}
                </div>
              ) : recentEvents.length === 0 ? (
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  No recent public events recorded in the past 90 days.
                </p>
              ) : (
                <ul className="divide-y divide-[#E5E7EB] dark:divide-[#222730]">
                  {recentEvents.map((ev, idx) => (
                    <motion.li
                      key={ev.id}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{ duration: 0.25, delay: idx * 0.05, ease: STANDARD_EASE }}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#111317] dark:text-[#F8F9FA] truncate">
                          {ev.summary}
                        </p>
                        <a
                          href={`https://github.com/${ev.repoFull}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-[#2563EB] dark:text-[#3B82F6] hover:underline truncate block"
                        >
                          {ev.repoShort}
                        </a>
                      </div>
                      <span className="text-[11px] font-mono tabular-nums text-[#6B7280] dark:text-[#9CA3AF] whitespace-nowrap shrink-0">
                        {ev.when}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeUpItemVariants}
            className="lg:col-span-7 bg-white dark:bg-[#0B0D10] border border-[#E5E7EB] dark:border-[#222730] rounded-3xl p-6 sm:p-7 flex flex-col"
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-base font-bold text-[#111317] dark:text-[#F8F9FA]">Recently Active Repositories</h3>
                <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  Sorted by most recent push on GitHub
                </p>
              </div>
              <GitBranch className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] flex-shrink-0" />
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="h-28 surface rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : topRepositories.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-sm text-[#6B7280] dark:text-[#9CA3AF] py-8">
                No public repositories found for @{username}.
              </div>
            ) : (
              <div className="divide-y divide-[#E5E7EB] dark:divide-[#222730]">
                {topRepositories.map((repo, idx) => (
                  <motion.div
                    key={repo.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_CONFIG}
                    transition={{ duration: 0.28, delay: idx * 0.04, ease: STANDARD_EASE }}
                    className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-bold text-[#111317] dark:text-[#F8F9FA] group-hover:text-[#2563EB] dark:group-hover:text-[#3B82F6] transition-colors truncate"
                        >
                          {repo.name}
                        </a>
                      </div>
                      <p className="text-xs text-[#525866] dark:text-[#A1A8B3] mt-1 line-clamp-1">
                        {repo.description || 'AI, machine learning, or software engineering repository.'}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#6B7280] dark:text-[#9CA3AF]">
                        <span>{repo.language ?? 'Documentation'}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">Updated {formatRelativeDate(repo.pushed_at)}</span>
                        {repo.stargazers_count > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 tabular-nums text-[#CA8A04] dark:text-[#FACC15]">
                              <Star className="w-3 h-3" />
                              {repo.stargazers_count}
                            </span>
                          </>
                        )}
                        {repo.forks_count > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <GitFork className="w-3 h-3" />
                              {repo.forks_count}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <motion.a
                      whileHover={{ x: 2 }}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => studioAudio.playTick()}
                      data-cursor-label="Code"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg surface hover:bg-[#EFF6FF] dark:hover:bg-[#172554]/40 border border-[#E5E7EB] dark:border-[#222730] hover:border-[#2563EB] dark:hover:border-[#3B82F6] text-xs font-medium text-[#111317] dark:text-[#F8F9FA] transition-colors self-start sm:self-center whitespace-nowrap shrink-0"
                    >
                      <span>Code</span>
                      <ExternalLink className="w-3 h-3 text-[#2563EB] dark:text-[#3B82F6]" />
                    </motion.a>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
