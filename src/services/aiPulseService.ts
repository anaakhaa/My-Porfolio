import { GoogleGenAI } from '@google/genai';

export type AiPulseStream = 'research' | 'industry';

export interface AiPulseItem {
  id: string;
  title: string;
  url: string;
  source: string;
  stream: AiPulseStream;
  publishedAt: string;
}

export interface AiPulseResponse {
  items: AiPulseItem[];
  updatedAt: string;
  nextRefreshAt: string;
  sources: {
    researchCount: number;
    industryCount: number;
    groundingAvailable: boolean;
    partialNotice?: string;
  };
}

const CACHE_TTL_MS = 12 * 60 * 60 * 1000; // 12-hour daily refresh cadence
const MANUAL_REFRESH_COOLDOWN_MS = 3 * 60 * 1000; // 3-minute cooldown for manual refresh

let cachedPulse: AiPulseResponse | null = null;
let cachedAtMs = 0;
let lastManualRefreshMs = 0;
let inFlightFetch: Promise<AiPulseResponse> | null = null;

function sanitizeExternalUrl(rawUrl: unknown): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8211;/g, '-')
    .replace(/&#8212;/g, '—')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatShortDate(rawDate?: string): string {
  if (!rawDate) {
    return new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    return new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

function cleanHeadline(raw: string): string {
  return raw.replace(/\s+/g, ' ').replace(/^[\-*•\d.)\s]+/, '').trim().slice(0, 180);
}

async function fetchHuggingFaceDailyPapers(): Promise<AiPulseItem[]> {
  const res = await fetch('https://huggingface.co/api/daily_papers?limit=8', {
    signal: AbortSignal.timeout(6500),
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`Hugging Face API returned ${res.status}`);
  }
  const data = (await res.json()) as Array<{
    paper?: { id?: string; title?: string; publishedAt?: string };
    title?: string;
    publishedAt?: string;
  }>;

  if (!Array.isArray(data)) return [];
  const items: AiPulseItem[] = [];

  for (const entry of data) {
    const paperId = entry.paper?.id?.trim();
    const rawTitle = entry.paper?.title || entry.title || '';
    const title = cleanHeadline(rawTitle);
    const url = paperId ? sanitizeExternalUrl(`https://huggingface.co/papers/${encodeURIComponent(paperId)}`) : null;
    if (!title || !url) continue;

    items.push({
      id: `hf-${paperId}`,
      title,
      url,
      source: 'Hugging Face Papers',
      stream: 'research',
      publishedAt: formatShortDate(entry.paper?.publishedAt || entry.publishedAt),
    });
  }
  return items.slice(0, 5);
}

async function fetchArxivPapers(): Promise<AiPulseItem[]> {
  const endpoint =
    'https://export.arxiv.org/api/query?search_query=cat:cs.AI+OR+cat:cs.CL&sortBy=submittedDate&sortOrder=descending&max_results=6';
  const res = await fetch(endpoint, {
    signal: AbortSignal.timeout(6500),
    headers: { Accept: 'application/atom+xml, text/xml' },
  });
  if (!res.ok) {
    throw new Error(`arXiv API returned ${res.status}`);
  }
  const xml = await res.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const items: AiPulseItem[] = [];

  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i];
    const titleMatch = entry.match(/<title>([\s\S]*?)<\/title>/);
    const idMatch = entry.match(/<id>([\s\S]*?)<\/id>/);
    const pubMatch = entry.match(/<published>([\s\S]*?)<\/published>/);
    const title = titleMatch ? cleanHeadline(decodeXmlEntities(titleMatch[1])) : '';
    const url = idMatch ? sanitizeExternalUrl(idMatch[1].trim()) : null;
    if (!title || !url) continue;

    items.push({
      id: `arxiv-${i}-${Buffer.from(url).toString('base64url').slice(0, 10)}`,
      title,
      url,
      source: 'arXiv cs.AI',
      stream: 'research',
      publishedAt: formatShortDate(pubMatch?.[1]),
    });
  }
  return items.slice(0, 4);
}

async function fetchGoogleAiBlogRss(): Promise<AiPulseItem[]> {
  const res = await fetch('https://blog.google/technology/ai/rss/', {
    signal: AbortSignal.timeout(6500),
    headers: { Accept: 'application/rss+xml, text/xml' },
  });
  if (!res.ok) {
    throw new Error(`Google AI Blog RSS returned ${res.status}`);
  }
  const xml = await res.text();
  const entries = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  const items: AiPulseItem[] = [];

  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i];
    const titleMatch = entry.match(/<title>([\s\S]*?)<\/title>/);
    const linkMatch = entry.match(/<link>([\s\S]*?)<\/link>/);
    const pubMatch = entry.match(/<pubDate>([\s\S]*?)<\/pubDate>/);
    const title = titleMatch ? cleanHeadline(decodeXmlEntities(titleMatch[1])) : '';
    const url = linkMatch ? sanitizeExternalUrl(decodeXmlEntities(linkMatch[1])) : null;
    if (!title || !url) continue;

    items.push({
      id: `google-ai-${i}-${Buffer.from(url).toString('base64url').slice(0, 10)}`,
      title,
      url,
      source: 'Google AI Blog',
      stream: 'industry',
      publishedAt: formatShortDate(pubMatch?.[1]),
    });
  }
  return items.slice(0, 4);
}

async function fetchHackerNewsAi(): Promise<AiPulseItem[]> {
  const endpoint =
    'https://hn.algolia.com/api/v1/search_by_date?query=LLM+OR+AI+OR+transformer&tags=story&hitsPerPage=8';
  const res = await fetch(endpoint, {
    signal: AbortSignal.timeout(6500),
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`Hacker News API returned ${res.status}`);
  }
  const data = (await res.json()) as {
    hits?: Array<{
      objectID?: string;
      title?: string;
      url?: string | null;
      created_at?: string;
    }>;
  };
  const hits = Array.isArray(data.hits) ? data.hits : [];
  const items: AiPulseItem[] = [];

  for (const hit of hits) {
    const title = hit.title ? cleanHeadline(hit.title) : '';
    const rawUrl = hit.url || (hit.objectID ? `https://news.ycombinator.com/item?id=${hit.objectID}` : null);
    const url = sanitizeExternalUrl(rawUrl);
    if (!title || !url) continue;

    let hostname = 'Hacker News';
    try {
      hostname = new URL(url).hostname.replace(/^www\./, '');
    } catch {
      hostname = 'Hacker News';
    }

    items.push({
      id: `hn-${hit.objectID || items.length}`,
      title,
      url,
      source: `HN · ${hostname}`,
      stream: 'industry',
      publishedAt: formatShortDate(hit.created_at),
    });
  }
  return items.slice(0, 4);
}

async function fetchGeminiGroundedTrends(): Promise<{
  items: AiPulseItem[];
  available: boolean;
}> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { items: [], available: false };
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const todayStr = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: [
      `Find the top 6 current artificial intelligence industry news headlines, frontier model updates, and applied AI engineering trends as of ${todayStr}.`,
      'Return ONLY a compact JSON array of objects with fields: "title" (concise headline max 110 chars), "source" (publisher name), and "publishedAt" (short date like "Dec 6").',
      'Do not include markdown code fences, commentary, or summaries.',
    ].join('\n'),
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
  const verifiedChunks: Array<{ uri: string; title: string; domain: string }> = [];

  for (const chunk of chunks) {
    const web = chunk.web;
    if (!web?.uri) continue;
    const safeUri = sanitizeExternalUrl(web.uri);
    if (!safeUri) continue;
    let domain = 'Web Source';
    try {
      domain = new URL(safeUri).hostname.replace(/^www\./, '');
    } catch {
      domain = 'Web Source';
    }
    verifiedChunks.push({
      uri: safeUri,
      title: cleanHeadline(web.title || domain),
      domain,
    });
  }

  const rawText = (response.text || '').trim();
  const stripped = rawText
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/i, '')
    .trim();

  let parsedHeadlines: Array<{ title?: string; source?: string; publishedAt?: string }> = [];
  const arrayMatch = stripped.match(/\[[\s\S]*\]/);
  if (arrayMatch) {
    try {
      const candidate = JSON.parse(arrayMatch[0]);
      if (Array.isArray(candidate)) {
        parsedHeadlines = candidate;
      }
    } catch {
      parsedHeadlines = [];
    }
  }

  const todayShort = formatShortDate();
  const items: AiPulseItem[] = [];

  if (parsedHeadlines.length > 0 && verifiedChunks.length > 0) {
    for (let i = 0; i < Math.min(parsedHeadlines.length, 6); i += 1) {
      const entry = parsedHeadlines[i];
      const title = typeof entry?.title === 'string' ? cleanHeadline(entry.title) : '';
      if (!title) continue;

      const sourceHint = typeof entry?.source === 'string' ? entry.source.trim().toLowerCase() : '';
      const matchedChunk =
        verifiedChunks.find(
          (c) =>
            (sourceHint && (c.domain.toLowerCase().includes(sourceHint) || c.title.toLowerCase().includes(sourceHint))) ||
            title.toLowerCase().split(' ').some((w) => w.length > 4 && c.title.toLowerCase().includes(w))
        ) || verifiedChunks[i % verifiedChunks.length];

      items.push({
        id: `gemini-trend-${i}`,
        title,
        url: matchedChunk.uri,
        source: typeof entry?.source === 'string' && entry.source.trim()
          ? entry.source.trim().slice(0, 40)
          : matchedChunk.domain,
        stream: 'industry',
        publishedAt:
          typeof entry?.publishedAt === 'string' && entry.publishedAt.trim()
            ? entry.publishedAt.trim().slice(0, 20)
            : todayShort,
      });
    }
  }

  if (items.length === 0 && verifiedChunks.length > 0) {
    for (let i = 0; i < Math.min(verifiedChunks.length, 6); i += 1) {
      const chunk = verifiedChunks[i];
      items.push({
        id: `grounding-${i}`,
        title: chunk.title,
        url: chunk.uri,
        source: chunk.domain,
        stream: 'industry',
        publishedAt: todayShort,
      });
    }
  }

  return { items, available: true };
}

function deduplicateAndInterleave(
  researchItems: AiPulseItem[],
  industryItems: AiPulseItem[]
): AiPulseItem[] {
  const seen = new Set<string>();
  const unique = (list: AiPulseItem[]) =>
    list.filter((item) => {
      const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  const resClean = unique(researchItems);
  const indClean = unique(industryItems);
  const combined: AiPulseItem[] = [];
  const maxLen = Math.max(resClean.length, indClean.length);

  for (let i = 0; i < maxLen; i += 1) {
    if (i < indClean.length) combined.push(indClean[i]);
    if (i < resClean.length) combined.push(resClean[i]);
  }
  return combined.slice(0, 14);
}

async function buildDailyAiPulse(): Promise<AiPulseResponse> {
  const notices: string[] = [];

  const [hfRes, arxivRes, googleAiRes, hnRes, geminiRes] = await Promise.allSettled([
    fetchHuggingFaceDailyPapers(),
    fetchArxivPapers(),
    fetchGoogleAiBlogRss(),
    fetchHackerNewsAi(),
    fetchGeminiGroundedTrends(),
  ]);

  const researchItems: AiPulseItem[] = [];
  if (hfRes.status === 'fulfilled') {
    researchItems.push(...hfRes.value);
  } else {
    notices.push('Hugging Face Daily Papers feed temporarily unavailable');
  }
  if (arxivRes.status === 'fulfilled') {
    researchItems.push(...arxivRes.value);
  } else {
    notices.push('arXiv feed temporarily unavailable');
  }

  const industryItems: AiPulseItem[] = [];
  let groundingAvailable = false;
  if (geminiRes.status === 'fulfilled' && geminiRes.value.items.length > 0) {
    industryItems.push(...geminiRes.value.items);
    groundingAvailable = geminiRes.value.available;
  }
  if (googleAiRes.status === 'fulfilled') {
    industryItems.push(...googleAiRes.value);
  }
  if (hnRes.status === 'fulfilled') {
    industryItems.push(...hnRes.value);
  }

  if (industryItems.length === 0) {
    notices.push('Industry trends feeds temporarily unavailable');
  }

  const items = deduplicateAndInterleave(researchItems, industryItems);
  const now = Date.now();

  return {
    items,
    updatedAt: new Date(now).toISOString(),
    nextRefreshAt: new Date(now + CACHE_TTL_MS).toISOString(),
    sources: {
      researchCount: items.filter((item) => item.stream === 'research').length,
      industryCount: items.filter((item) => item.stream === 'industry').length,
      groundingAvailable,
      ...(notices.length > 0 ? { partialNotice: notices[0] } : {}),
    },
  };
}

export async function getDailyAiPulse(forceRefresh = false): Promise<AiPulseResponse> {
  const now = Date.now();
  const cacheFresh = cachedPulse !== null && now - cachedAtMs < CACHE_TTL_MS;

  if (cacheFresh && !forceRefresh) {
    return cachedPulse!;
  }

  if (forceRefresh && cachedPulse !== null && now - lastManualRefreshMs < MANUAL_REFRESH_COOLDOWN_MS) {
    return cachedPulse;
  }

  if (inFlightFetch) {
    return inFlightFetch;
  }

  if (forceRefresh) {
    lastManualRefreshMs = now;
  }

  inFlightFetch = buildDailyAiPulse()
    .then((result) => {
      if (result.items.length > 0) {
        cachedPulse = result;
        cachedAtMs = Date.now();
      }
      return result;
    })
    .finally(() => {
      inFlightFetch = null;
    });

  return inFlightFetch;
}
