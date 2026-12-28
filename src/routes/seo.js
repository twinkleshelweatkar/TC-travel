const express = require('express');
const { config } = require('../config');
const { getDb } = require('../db/database');

const router = express.Router();

function resolveBaseUrl(req) {
  if (process.env.BASE_URL) return config.baseUrl;
  const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
  const host = req.get('host');
  if (host) return `${proto}://${host}`.replace(/\/+$/, '');
  return config.baseUrl;
}

// Robots.txt — explicitly allow ALL bots (Googlebot, Bingbot, etc.) as required
router.get('/robots.txt', (req, res) => {
  const base = resolveBaseUrl(req);
  const content = [
    '# TC Travel — robots.txt (Allow All Search Engine & AI Crawlers)',
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    'User-agent: Slurp',
    'Allow: /',
    '',
    'User-agent: DuckDuckBot',
    'Allow: /',
    '',
    `Sitemap: ${base}/sitemap.xml`,
    '',
  ].join('\n');

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(content);
});

// Dynamic XML Sitemap covering all static pages, active packages, and published blogs
router.get('/sitemap.xml', (req, res) => {
  const base = resolveBaseUrl(req);
  const db = getDb();
  const today = new Date().toISOString().split('T')[0];

  const staticPages = [
    { path: '/', priority: '1.0', changefreq: 'daily', lastmod: today },
    { path: '/packages', priority: '0.95', changefreq: 'daily', lastmod: today },
    { path: '/blog', priority: '0.90', changefreq: 'weekly', lastmod: today },
    { path: '/about', priority: '0.70', changefreq: 'monthly', lastmod: today },
    { path: '/contact', priority: '0.70', changefreq: 'monthly', lastmod: today },
    { path: '/terms', priority: '0.40', changefreq: 'yearly', lastmod: today },
    { path: '/privacy', priority: '0.40', changefreq: 'yearly', lastmod: today },
    { path: '/cookies', priority: '0.40', changefreq: 'yearly', lastmod: today },
    { path: '/gdpr', priority: '0.45', changefreq: 'yearly', lastmod: today },
  ];

  const packages = db
    .prepare("SELECT slug, updated_at, image_url, title FROM packages WHERE status = 'active' ORDER BY featured DESC, id ASC")
    .all();

  const blogs = db
    .prepare("SELECT slug, updated_at, published_at, image_url, title FROM blogs WHERE status = 'published' ORDER BY published_at DESC")
    .all();

  const xmlEsc = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');

  const urls = [];

  for (const p of staticPages) {
    urls.push(`  <url>
    <loc>${xmlEsc(base + p.path)}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`);
  }

  for (const pkg of packages) {
    const lastmod = (pkg.updated_at || today).split(' ')[0].split('T')[0];
    urls.push(`  <url>
    <loc>${xmlEsc(`${base}/packages/${pkg.slug}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.88</priority>
    <image:image>
      <image:loc>${xmlEsc(base + pkg.image_url)}</image:loc>
      <image:title>${xmlEsc(pkg.title)}</image:title>
    </image:image>
  </url>`);
  }

  for (const blog of blogs) {
    const lastmod = (blog.updated_at || blog.published_at || today).split(' ')[0].split('T')[0];
    urls.push(`  <url>
    <loc>${xmlEsc(`${base}/blog/${blog.slug}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>${xmlEsc(base + blog.image_url)}</image:loc>
      <image:title>${xmlEsc(blog.title)}</image:title>
    </image:image>
  </url>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800');
  res.send(xml);
});

// Web App Manifest (great for SEO signals, mobile installability, and Bing/Google checks)
router.get('/site.webmanifest', (_req, res) => {
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  res.json({
    name: 'TC Travel — Curated Travel Booking',
    short_name: 'TC Travel',
    description: config.defaultSeo.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FBF9F5',
    theme_color: '#09212E',
    icons: [
      {
        src: '/images/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any maskable',
      },
    ],
  });
});

module.exports = router;
