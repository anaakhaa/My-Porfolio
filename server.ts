import 'dotenv/config';
import http from 'node:http';
import path from 'node:path';
import express from 'express';
import { WebSocketServer, WebSocket } from 'ws';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import {
  createEndorsement,
  createInquiry,
  createTranslationLog,
  deleteEndorsementForUser,
  deleteInquiry,
  deleteTranslationLog,
  getPortfolioMetricsSummary,
  listEndorsements,
  listInquiries,
  listTranslationsForUser,
  updateInquiryStatus,
} from './src/db/portfolioRepo.ts';
import { OWNER_EMAIL, requireAuth, requireOwner, type AuthRequest } from './src/middleware/auth.ts';
import { getDailyAiPulse } from './src/services/aiPulseService.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Dedicated module-scope v1beta client required for Gemini Live API (BidiGenerateContent)
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const SUPPORTED_TARGET_LANGUAGES = new Set([
  'en',
  'ml',
  'hi',
  'es',
  'fr',
  'de',
  'ar',
  'ja',
  'ko',
  'ta',
  'zh',
  'pt',
  'it',
  'ru',
  'nl',
  'tr',
  'id',
  'th',
  'vi',
]);

const ALLOWED_PRESET_VOICES = new Set([
  'Kore',
  'Zephyr',
  'Puck',
  'Charon',
  'Fenrir',
  'Aoede',
  'Leda',
  'Orus',
]);

const ALLOWED_FOCUS_AREAS = new Set([
  'AI & Machine Learning',
  'NLP & LLM Systems',
  'IoT & Embedded Electronics',
  'Full-Stack Engineering',
  'Research & Collaboration',
]);

// Lightweight per-IP rate limiter for public inquiry submissions
const inquiryRateMap = new Map<string, { count: number; resetAt: number }>();
const INQUIRY_WINDOW_MS = 15 * 60 * 1000;
const INQUIRY_MAX_PER_WINDOW = 10;

function checkInquiryRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = inquiryRateMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    inquiryRateMap.set(ip, { count: 1, resetAt: now + INQUIRY_WINDOW_MS });
    return true;
  }
  if (entry.count >= INQUIRY_MAX_PER_WINDOW) {
    return false;
  }
  entry.count += 1;
  return true;
}

const app = express();
app.set('trust proxy', true);
app.use(express.json({ limit: '64kb' }));

// Public portfolio endorsements & count
app.get('/api/endorsements', async (_req, res) => {
  try {
    const [items, summary] = await Promise.all([
      listEndorsements(),
      getPortfolioMetricsSummary(),
    ]);
    res.json({
      endorsements: items,
      endorsementCount: summary.endorsementCount,
    });
  } catch (error) {
    console.error('GET /api/endorsements error:', error);
    res.status(500).json({ error: 'Unable to load endorsements right now.' });
  }
});

// Create verified endorsement (Firebase Auth required)
app.post('/api/endorsements', requireAuth, async (req: AuthRequest, res) => {
  if (!req.dbUser || !req.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const body = req.body as {
    authorName?: unknown;
    authorRole?: unknown;
    focusArea?: unknown;
    comment?: unknown;
  };

  const authorName =
    typeof body.authorName === 'string'
      ? body.authorName.trim().slice(0, 80)
      : '';
  const authorRole =
    typeof body.authorRole === 'string'
      ? body.authorRole.trim().slice(0, 100)
      : '';
  const rawFocus =
    typeof body.focusArea === 'string' ? body.focusArea.trim() : '';
  const focusArea = ALLOWED_FOCUS_AREAS.has(rawFocus)
    ? rawFocus
    : 'AI & Machine Learning';
  const comment =
    typeof body.comment === 'string' ? body.comment.trim().slice(0, 600) : '';

  if (authorName.length < 2 || authorRole.length < 2 || comment.length < 8) {
    return res.status(400).json({
      error: 'Please enter your name, role/company, and a brief note (at least 8 characters).',
    });
  }

  try {
    const created = await createEndorsement(
      req.dbUser.id,
      authorName,
      authorRole,
      focusArea,
      comment
    );
    res.status(201).json({
      endorsement: {
        id: created.id,
        authorName: created.authorName,
        authorRole: created.authorRole,
        focusArea: created.focusArea,
        comment: created.comment,
        createdAt: created.createdAt,
        authorUid: req.user.uid,
      },
    });
  } catch (error) {
    console.error('POST /api/endorsements error:', error);
    res.status(500).json({ error: 'Failed to save endorsement.' });
  }
});

// Delete own endorsement (or any by verified owner)
app.delete('/api/endorsements/:id', requireAuth, async (req: AuthRequest, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid endorsement ID.' });
  }

  const isOwner = Boolean(
    req.user.email_verified && req.user.email?.toLowerCase() === OWNER_EMAIL
  );

  try {
    const deleted = await deleteEndorsementForUser(id, req.user.uid, isOwner);
    if (!deleted) {
      return res.status(404).json({ error: 'Endorsement not found or not permitted.' });
    }
    res.json({ ok: true, id: deleted.id });
  } catch (error) {
    console.error('DELETE /api/endorsements/:id error:', error);
    res.status(500).json({ error: 'Failed to delete endorsement.' });
  }
});

// Public contact inquiry archive endpoint
app.post('/api/inquiries', async (req, res) => {
  const clientIp = req.ip || 'unknown';
  if (!checkInquiryRateLimit(clientIp)) {
    return res.status(429).json({
      error: 'Too many messages sent recently. Please wait a few minutes or use Gmail directly.',
    });
  }

  const body = req.body as {
    name?: unknown;
    email?: unknown;
    message?: unknown;
    website?: unknown;
  };

  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 100) : '';
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 120) : '';
  const message =
    typeof body.message === 'string' ? body.message.trim().slice(0, 3000) : '';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || !emailRegex.test(email) || message.length < 2) {
    return res.status(400).json({
      error: 'Please provide a valid name, email address, and message.',
    });
  }

  try {
    const saved = await createInquiry(name, email, message);
    res.status(201).json({ ok: true, id: saved.id });
  } catch (error) {
    console.error('POST /api/inquiries error:', error);
    res.status(500).json({ error: 'Unable to record inquiry.' });
  }
});

// Owner-only Recruiter Inquiry Inbox
app.get('/api/admin/inquiries', requireAuth, requireOwner, async (_req, res) => {
  try {
    const rows = await listInquiries();
    res.json({ inquiries: rows });
  } catch (error) {
    console.error('GET /api/admin/inquiries error:', error);
    res.status(500).json({ error: 'Unable to load inquiries.' });
  }
});

app.patch('/api/admin/inquiries/:id', requireAuth, requireOwner, async (req, res) => {
  const id = Number(req.params.id);
  const status = (req.body as { status?: unknown })?.status;
  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    (status !== 'new' && status !== 'reviewed' && status !== 'replied')
  ) {
    return res.status(400).json({ error: 'Invalid inquiry update request.' });
  }

  try {
    const updated = await updateInquiryStatus(id, status);
    if (!updated) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    res.json({ inquiry: updated });
  } catch (error) {
    console.error('PATCH /api/admin/inquiries/:id error:', error);
    res.status(500).json({ error: 'Unable to update inquiry status.' });
  }
});

app.delete('/api/admin/inquiries/:id', requireAuth, requireOwner, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid inquiry ID.' });
  }

  try {
    const deleted = await deleteInquiry(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Inquiry not found.' });
    }
    res.json({ ok: true, id: deleted.id });
  } catch (error) {
    console.error('DELETE /api/admin/inquiries/:id error:', error);
    res.status(500).json({ error: 'Unable to delete inquiry.' });
  }
});

// User-scoped Saved Translation Phrasebook
app.get('/api/translations', requireAuth, async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const rows = await listTranslationsForUser(req.user.uid);
    res.json({ translations: rows });
  } catch (error) {
    console.error('GET /api/translations error:', error);
    res.status(500).json({ error: 'Unable to load saved translations.' });
  }
});

app.post('/api/translations', requireAuth, async (req: AuthRequest, res) => {
  if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });

  const body = req.body as {
    targetLanguage?: unknown;
    sourceText?: unknown;
    translatedText?: unknown;
  };

  const targetLanguage =
    typeof body.targetLanguage === 'string'
      ? body.targetLanguage.trim().slice(0, 40)
      : '';
  const sourceText =
    typeof body.sourceText === 'string'
      ? body.sourceText.trim().slice(0, 1000)
      : '';
  const translatedText =
    typeof body.translatedText === 'string'
      ? body.translatedText.trim().slice(0, 1000)
      : '';

  if (!targetLanguage || !sourceText || !translatedText) {
    return res.status(400).json({ error: 'Translation phrase fields are required.' });
  }

  try {
    const saved = await createTranslationLog(
      req.dbUser.id,
      targetLanguage,
      sourceText,
      translatedText
    );
    res.status(201).json({ translation: saved });
  } catch (error) {
    console.error('POST /api/translations error:', error);
    res.status(500).json({ error: 'Unable to save translation note.' });
  }
});

app.delete('/api/translations/:id', requireAuth, async (req: AuthRequest, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid translation ID.' });
  }

  try {
    const deleted = await deleteTranslationLog(id, req.user.uid);
    if (!deleted) {
      return res.status(404).json({ error: 'Saved translation not found.' });
    }
    res.json({ ok: true, id: deleted.id });
  } catch (error) {
    console.error('DELETE /api/translations/:id error:', error);
    res.status(500).json({ error: 'Unable to delete translation note.' });
  }
});

// Cached Daily AI Pulse (Research & Builder Feeds + Gemini Search-Grounded Trends)
app.get('/api/ai-pulse', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === '1';
    const payload = await getDailyAiPulse(forceRefresh);
    res.json(payload);
  } catch (error) {
    console.error('GET /api/ai-pulse error:', error);
    res.status(502).json({ error: 'Unable to fetch daily AI pulse right now.' });
  }
});

async function startServer() {
  if (IS_PRODUCTION) {
    const distDir = path.resolve(import.meta.dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    try {
      const parsedUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
      if (parsedUrl.pathname !== '/api/live-translate') {
        return;
      }

      wss.handleUpgrade(request, socket, head, (clientWs) => {
        wss.emit('connection', clientWs, request);
      });
    } catch {
      socket.destroy();
    }
  });

  wss.on('connection', async (clientWs: WebSocket, request: http.IncomingMessage) => {
    if (!process.env.GEMINI_API_KEY) {
      clientWs.send(
        JSON.stringify({
          error: 'Gemini API key is not configured on the server yet.',
        })
      );
      clientWs.close();
      return;
    }

    const parsedUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
    const rawLang = (parsedUrl.searchParams.get('targetLang') || 'ml').trim().toLowerCase();
    const targetLanguageCode = SUPPORTED_TARGET_LANGUAGES.has(rawLang) ? rawLang : 'ml';

    const rawVoice = (parsedUrl.searchParams.get('voice') || '').trim();
    const presetVoice = ALLOWED_PRESET_VOICES.has(rawVoice) ? rawVoice : null;

    let session: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
    let isClosing = false;

    const cleanup = () => {
      if (isClosing) return;
      isClosing = true;
      try {
        session?.close();
      } catch {
        // Ignore close errors
      }
      session = null;
    };

    clientWs.on('close', cleanup);
    clientWs.on('error', cleanup);

    try {
      session = await liveAi.live.connect({
        model: 'gemini-4-live-translate',
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          translationConfig: {
            targetLanguageCode,
            echoTargetLanguage: false,
          },
          ...(presetVoice
            ? {
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: {
                      voiceName: presetVoice,
                    },
                  },
                },
              }
            : {}),
        },
        callbacks: {
          onopen: () => {
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ ready: true, targetLanguageCode }));
            }
          },
          onmessage: (message: LiveServerMessage) => {
            if (clientWs.readyState !== WebSocket.OPEN) return;
            const content = message.serverContent;

            if (content?.inputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ inputTranscript: content.inputTranscription.text })
              );
            }
            if (content?.outputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ outputTranscript: content.outputTranscription.text })
              );
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
              }
            }
            if (content?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
          },
          onerror: (err: unknown) => {
            console.error('Gemini Live Translate session error:', err);
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(
                JSON.stringify({
                  error: 'Live translation stream encountered a connection error.',
                })
              );
              clientWs.close();
            }
            cleanup();
          },
          onclose: () => {
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.close();
            }
            cleanup();
          },
        },
      });

      clientWs.on('message', (raw) => {
        if (!session || isClosing) return;
        try {
          const parsed = JSON.parse(raw.toString()) as { audio?: unknown };
          if (typeof parsed.audio === 'string' && parsed.audio.length > 0) {
            session.sendRealtimeInput({
              audio: {
                data: parsed.audio,
                mimeType: 'audio/pcm;rate=16000',
              },
            });
          }
        } catch {
          // Ignore malformed audio frames
        }
      });
    } catch (error) {
      console.error('Failed to connect Gemini Live Translate:', error);
      if (clientWs.readyState === WebSocket.OPEN) {
        const msg =
          error instanceof Error
            ? error.message
            : 'Unable to initialize live speech translation session.';
        clientWs.send(JSON.stringify({ error: msg }));
        clientWs.close();
      }
      cleanup();
    }
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
