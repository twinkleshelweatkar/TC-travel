require('dotenv').config();
const path = require('node:path');
const express = require('express');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');

const { config, ROOT_DIR } = require('./config');
const { initDb } = require('./db/database');
const { seedDb } = require('./db/seed');
const { attachUser } = require('./middleware/auth');
const seoRoutes = require('./routes/seo');
const apiRoutes = require('./routes/api');
const pageRoutes = require('./routes/pages');
const { renderNotFoundPage } = require('./views/staticPages');

// Initialize SQLite database & run idempotent seeding
initDb();
seedDb();

const app = express();

// Trust Render's reverse proxy for accurate HTTPS protocol detection
app.set('trust proxy', 1);

// Security headers tuned for fonts, inline JSON-LD schema, and SVG assets
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(attachUser);

// Health check for Render zero-downtime deploys
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', brand: 'TC Travel', timestamp: new Date().toISOString() });
});

// Static assets with strong caching for Core Web Vitals
app.use(
  express.static(path.join(ROOT_DIR, 'public'), {
    maxAge: config.isProd ? '7d' : '0',
    etag: true,
  })
);

// SEO routes (/robots.txt, /sitemap.xml, /site.webmanifest)
app.use('/', seoRoutes);

// REST API
app.use('/api', apiRoutes);

// Server-rendered SEO pages
app.use('/', pageRoutes);

// 404 Handler (returns genuine HTTP 404 status for crawlers)
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found.' });
  }
  res.status(404).send(renderNotFoundPage(req));
});

// Global Error Handler
app.use((err, req, res, _next) => {
  console.error('Server error:', err);
  if (req.path.startsWith('/api/')) {
    return res.status(500).json({ error: 'Internal server error. Please try again.' });
  }
  res.status(500).send('<h1>Something went wrong</h1><p>Please return to <a href="/">TC Travel Home</a>.</p>');
});

app.listen(config.port, config.host, () => {
  console.log(`TC Travel running at http://${config.host === '0.0.0.0' ? 'localhost' : config.host}:${config.port}`);
});
