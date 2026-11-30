import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {
  hashPassword,
  issueAdminToken,
  requireAdmin,
  verifyConstantTimePlaintext,
  verifyPassword,
} from './src/server/auth.ts';
import {
  checkDbConnection,
  ensureDatabaseSchema,
  getPool,
  isDbConfigured,
} from './src/server/db.ts';

const PORT = Number(process.env.PORT || 3000);
const ALLOWED_STATUSES = new Set(['new', 'contacted', 'quoted', 'confirmed']);

// Fallback in-memory admin hash when DB is not yet configured in preview
let fallbackAdminCreds: { hash: string; salt: string } | null = null;

function sanitizeYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    let videoId = '';

    if (host === 'youtu.be' || host === 'www.youtu.be') {
      videoId = parsed.pathname.replace(/^\/+/, '').split('/')[0] || '';
    } else if (
      host === 'youtube.com' ||
      host === 'www.youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com' ||
      host === 'www.youtube-nocookie.com'
    ) {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v') || '';
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] || '';
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/shorts/')[1]?.split('/')[0] || '';
      }
    } else {
      return null;
    }

    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return null;
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
  } catch {
    return null;
  }
}

function asTrimmedString(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Initialize PostgreSQL schema if credentials are configured
  if (isDbConfigured()) {
    try {
      await ensureDatabaseSchema();
      console.log('Supabase PostgreSQL connected and schema verified.');
    } catch (err) {
      console.error(
        'PostgreSQL initialization warning:',
        err instanceof Error ? err.message : 'Connection failed'
      );
    }
  }

  // Health Check
  app.get('/api/health', async (_req, res) => {
    const configured = isDbConfigured();
    const connected = configured ? await checkDbConnection() : false;
    res.json({ ok: true, dbConfigured: configured, dbConnected: connected });
  });

  // Coordinator Admin Auth Status
  app.get('/api/admin/status', async (_req, res) => {
    const envPasscodeSet = Boolean(process.env.ADMIN_PASSCODE?.trim());
    const dbConfigured = isDbConfigured();
    const dbConnected = dbConfigured ? await checkDbConnection() : false;

    let hasStoredAdmin = false;
    if (dbConnected) {
      const db = getPool();
      if (db) {
        const result = await db.query('SELECT id FROM admin_credentials WHERE id = 1 LIMIT 1');
        hasStoredAdmin = result.rows.length > 0;
      }
    } else if (fallbackAdminCreds) {
      hasStoredAdmin = true;
    }

    res.json({
      dbConfigured,
      dbConnected,
      requiresSetup: !envPasscodeSet && !hasStoredAdmin,
    });
  });

  // One-time Admin Password Setup (only when ADMIN_PASSCODE is unset and no admin exists)
  app.post('/api/admin/setup', async (req, res) => {
    if (process.env.ADMIN_PASSCODE?.trim()) {
      res.status(403).json({ error: 'Admin passcode is already managed via environment secrets.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
      return;
    }

    const { hash, salt } = hashPassword(password);
    const dbConnected = isDbConfigured() ? await checkDbConnection() : false;

    if (dbConnected) {
      const db = getPool();
      if (!db) {
        res.status(503).json({ error: 'Database unavailable.' });
        return;
      }
      const insert = await db.query(
        `INSERT INTO admin_credentials (id, password_hash, salt)
         VALUES (1, $1, $2)
         ON CONFLICT (id) DO NOTHING
         RETURNING id`,
        [hash, salt]
      );
      if (insert.rows.length === 0) {
        res.status(403).json({ error: 'Coordinator password has already been set.' });
        return;
      }
    } else {
      if (fallbackAdminCreds) {
        res.status(403).json({ error: 'Coordinator password has already been set.' });
        return;
      }
      fallbackAdminCreds = { hash, salt };
    }

    res.status(201).json({ token: issueAdminToken() });
  });

  // Coordinator Admin Login
  app.post('/api/admin/login', async (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }

    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode) {
      if (!verifyConstantTimePlaintext(password, envPasscode)) {
        res.status(401).json({ error: 'Invalid coordinator password.' });
        return;
      }
      res.json({ token: issueAdminToken() });
      return;
    }

    const dbConnected = isDbConfigured() ? await checkDbConnection() : false;
    if (dbConnected) {
      const db = getPool();
      if (!db) {
        res.status(503).json({ error: 'Database unavailable.' });
        return;
      }
      const result = await db.query(
        'SELECT password_hash, salt FROM admin_credentials WHERE id = 1 LIMIT 1'
      );
      if (result.rows.length === 0) {
        res.status(400).json({ error: 'Coordinator password is not configured yet.' });
        return;
      }
      const row = result.rows[0];
      if (!verifyPassword(password, row.password_hash, row.salt)) {
        res.status(401).json({ error: 'Invalid coordinator password.' });
        return;
      }
      res.json({ token: issueAdminToken() });
      return;
    }

    if (!fallbackAdminCreds || !verifyPassword(password, fallbackAdminCreds.hash, fallbackAdminCreds.salt)) {
      res.status(401).json({ error: 'Invalid coordinator password.' });
      return;
    }

    res.json({ token: issueAdminToken() });
  });

  // Public: Submit Event Booking / Quotation Enquiry
  app.post('/api/enquiries', async (req, res) => {
    const fullName = asTrimmedString(req.body?.fullName, 140);
    const phone = asTrimmedString(req.body?.phone, 40);
    const whatsapp = asTrimmedString(req.body?.whatsapp, 40);
    const eventType = asTrimmedString(req.body?.eventType, 100);
    const eventDate = asTrimmedString(req.body?.eventDate, 40);
    const venue = asTrimmedString(req.body?.venue, 240);
    const decorationRequirements = asTrimmedString(req.body?.decorationRequirements, 1200);
    const cateringRequirements = asTrimmedString(req.body?.cateringRequirements, 1200);
    const estimatedBudget = asTrimmedString(req.body?.estimatedBudget, 120);
    const additionalMessage = asTrimmedString(req.body?.message, 1500);
    const guestCount = Number(req.body?.guestCount);

    if (
      fullName.length < 2 ||
      phone.replace(/\D/g, '').length < 10 ||
      whatsapp.replace(/\D/g, '').length < 10 ||
      !eventType ||
      !eventDate ||
      !Number.isInteger(guestCount) ||
      guestCount <= 0 ||
      guestCount > 50000 ||
      !venue
    ) {
      res.status(400).json({ error: 'Please complete all required booking fields accurately.' });
      return;
    }

    if (!isDbConfigured()) {
      res.status(503).json({
        saved: false,
        error: 'Database credentials are not configured yet.',
      });
      return;
    }

    try {
      await ensureDatabaseSchema();
      const db = getPool();
      if (!db) {
        res.status(503).json({ saved: false, error: 'Database pool unavailable.' });
        return;
      }

      const result = await db.query(
        `INSERT INTO event_enquiries (
          full_name, phone, whatsapp, event_type, event_date, guest_count,
          venue, decoration_requirements, catering_requirements, estimated_budget, additional_message
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        RETURNING id, created_at`,
        [
          fullName,
          phone,
          whatsapp,
          eventType,
          eventDate,
          guestCount,
          venue,
          decorationRequirements,
          cateringRequirements,
          estimatedBudget,
          additionalMessage,
        ]
      );

      res.status(201).json({
        saved: true,
        id: result.rows[0].id,
        createdAt: result.rows[0].created_at,
      });
    } catch (err) {
      console.error('Failed to save enquiry:', err instanceof Error ? err.message : 'Unknown error');
      res.status(500).json({ saved: false, error: 'Unable to save enquiry right now.' });
    }
  });

  // Protected: List Event Enquiries for Coordinator Desk
  app.get('/api/enquiries', requireAdmin, async (_req, res) => {
    try {
      const connected = await checkDbConnection();
      if (!connected) {
        res.status(503).json({ error: 'Database is not connected.' });
        return;
      }
      const db = getPool();
      if (!db) {
        res.status(503).json({ error: 'Database pool unavailable.' });
        return;
      }

      const result = await db.query(
        `SELECT id, full_name, phone, whatsapp, event_type, event_date, guest_count,
                venue, decoration_requirements, catering_requirements, estimated_budget,
                additional_message, status, created_at
         FROM event_enquiries
         ORDER BY created_at DESC
         LIMIT 200`
      );
      res.json({ enquiries: result.rows });
    } catch (err) {
      console.error('Failed to load enquiries:', err instanceof Error ? err.message : 'Unknown error');
      res.status(500).json({ error: 'Failed to load enquiries.' });
    }
  });

  // Protected: Update Enquiry Status
  app.patch('/api/enquiries/:id/status', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const status = typeof req.body?.status === 'string' ? req.body.status.trim() : '';

    if (!Number.isInteger(id) || id <= 0 || !ALLOWED_STATUSES.has(status)) {
      res.status(400).json({ error: 'Invalid enquiry ID or status.' });
      return;
    }

    try {
      const db = getPool();
      if (!db) {
        res.status(503).json({ error: 'Database unavailable.' });
        return;
      }
      const result = await db.query(
        'UPDATE event_enquiries SET status = $1 WHERE id = $2 RETURNING id, status',
        [status, id]
      );
      if (result.rows.length === 0) {
        res.status(404).json({ error: 'Enquiry not found.' });
        return;
      }
      res.json({ enquiry: result.rows[0] });
    } catch (err) {
      console.error('Failed to update enquiry status:', err instanceof Error ? err.message : 'Unknown error');
      res.status(500).json({ error: 'Failed to update enquiry status.' });
    }
  });

  // Protected: Delete Enquiry
  app.delete('/api/enquiries/:id', requireAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid enquiry ID.' });
      return;
    }

    try {
      const db = getPool();
      if (!db) {
        res.status(503).json({ error: 'Database unavailable.' });
        return;
      }
      await db.query('DELETE FROM event_enquiries WHERE id = $1', [id]);
      res.json({ deleted: true });
    } catch (err) {
      console.error('Failed to delete enquiry:', err instanceof Error ? err.message : 'Unknown error');
      res.status(500).json({ error: 'Failed to delete enquiry.' });
    }
  });

  // Public: Fetch Stored Videos
  app.get('/api/videos', async (_req, res) => {
    try {
      const connected = await checkDbConnection();
      if (!connected) {
        res.json({ videos: [], dbConnected: false });
        return;
      }
      const db = getPool();
      if (!db) {
        res.json({ videos: [], dbConnected: false });
        return;
      }
      const result = await db.query(
        `SELECT id, title, category, duration_label, thumbnail, description, youtube_url, is_placeholder
         FROM showcase_videos
         ORDER BY created_at DESC`
      );

      const videos = result.rows.map((row) => ({
        id: row.id,
        title: row.title,
        category: row.category,
        durationLabel: row.duration_label,
        thumbnail: row.thumbnail,
        description: row.description,
        youtubeUrl: row.youtube_url,
        isPlaceholder: Boolean(row.is_placeholder),
      }));

      res.json({ videos, dbConnected: true });
    } catch (err) {
      console.error('Failed to fetch videos:', err instanceof Error ? err.message : 'Unknown error');
      res.json({ videos: [], dbConnected: false });
    }
  });

  // Protected: Add YouTube Showcase Video
  app.post('/api/videos', requireAdmin, async (req, res) => {
    const title = asTrimmedString(req.body?.title, 140);
    const category = asTrimmedString(req.body?.category, 80) || 'Wedding Decoration';
    const description =
      asTrimmedString(req.body?.description, 500) ||
      'Added via the Gulshan Decorators & Caterers video showcase manager.';
    const rawYoutubeUrl = asTrimmedString(req.body?.youtubeUrl, 400);
    const safeEmbedUrl = sanitizeYouTubeEmbedUrl(rawYoutubeUrl);

    if (!title || !safeEmbedUrl) {
      res.status(400).json({ error: 'Please provide a valid title and YouTube video URL.' });
      return;
    }

    try {
      const connected = await checkDbConnection();
      if (!connected) {
        res.status(503).json({ error: 'Database is not connected.' });
        return;
      }
      const db = getPool();
      if (!db) {
        res.status(503).json({ error: 'Database unavailable.' });
        return;
      }

      const id = `db-vid-${Date.now()}`;
      const thumbnail = '/src/assets/images/hero_wedding_stage_1796064721814.jpg';

      await db.query(
        `INSERT INTO showcase_videos (
          id, title, category, duration_label, thumbnail, description, youtube_url, is_placeholder
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, FALSE)`,
        [id, title, category, 'YouTube Video', thumbnail, description, safeEmbedUrl]
      );

      res.status(201).json({
        video: {
          id,
          title,
          category,
          durationLabel: 'YouTube Video',
          thumbnail,
          description,
          youtubeUrl: safeEmbedUrl,
          isPlaceholder: false,
        },
      });
    } catch (err) {
      console.error('Failed to save video:', err instanceof Error ? err.message : 'Unknown error');
      res.status(500).json({ error: 'Unable to save video.' });
    }
  });

  // Protected: Delete Showcase Video
  app.delete('/api/videos/:id', requireAdmin, async (req, res) => {
    const id = asTrimmedString(req.params.id, 100);
    if (!id) {
      res.status(400).json({ error: 'Invalid video ID.' });
      return;
    }

    try {
      const db = getPool();
      if (!db) {
        res.status(503).json({ error: 'Database unavailable.' });
        return;
      }
      await db.query('DELETE FROM showcase_videos WHERE id = $1', [id]);
      res.json({ deleted: true });
    } catch (err) {
      console.error('Failed to delete video:', err instanceof Error ? err.message : 'Unknown error');
      res.status(500).json({ error: 'Failed to delete video.' });
    }
  });

  // Frontend Vite / Static Assets Serving
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build assets not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
