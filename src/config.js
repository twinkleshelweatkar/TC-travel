const crypto = require('node:crypto');
const path = require('node:path');

const ROOT_DIR = path.resolve(__dirname, '..');

const config = {
  brandName: 'TC',
  brandFullName: 'TC Travel',
  tagline: 'Your Travel Compass. Effortless Booking.',
  port: Number(process.env.PORT) || 3000,
  host: process.env.HOST || '0.0.0.0',
  baseUrl: (process.env.BASE_URL || 'https://tc-travel.onrender.com').replace(/\/+$/, ''),
  dbPath: process.env.DB_PATH || path.join(ROOT_DIR, 'data', 'tc-travel.sqlite'),
  sessionSecret: process.env.SESSION_SECRET || 'tc-travel-dev-secret-change-in-production-2026',
  sessionCookieName: 'tc_session',
  sessionMaxAgeDays: 7,
  contactEmail: process.env.CONTACT_EMAIL || 'concierge@tctravel.com',
  contactPhone: process.env.CONTACT_PHONE || '+1 (800) 555-0194',
  hqAddress: '450 Harbor Boulevard, Suite 800, San Francisco, CA 94105',
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION || '',
  bingVerification: process.env.BING_SITE_VERIFICATION || '',
  isProd: process.env.NODE_ENV === 'production',
  defaultSeo: {
    title: 'TC Travel | Book Holiday Packages, Flights, Hotels & Curated Tours',
    description:
      'Book unforgettable holiday packages, luxury resorts, adventure tours, honeymoon getaways, and affordable international trips with TC Travel. Instant confirmation, transparent pricing, and 24/7 concierge support.',
    keywords:
      'TC Travel, travel booking website, holiday packages, cheap flights and hotels, luxury vacation deals, honeymoon packages, international tour packages, adventure tours, family vacations, best travel agency online, curated travel itineraries, last minute travel deals, beach resorts, cultural tours',
    ogImage: '/images/hero-santorini.jpg',
  },
};

/**
 * SHA-1 password hashing as explicitly specified by project requirements.
 * Note: For strict production hardening beyond this specification,
 * consider migrating to bcrypt or Argon2id with per-user salts.
 */
function sha1Hash(password) {
  return crypto.createHash('sha1').update(String(password), 'utf8').digest('hex');
}

function generateBookingCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(6);
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[bytes[i] % chars.length];
  }
  return `TC-${code}`;
}

function generateSessionToken() {
  return crypto.randomBytes(32).toString('hex');
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function safeJsonParse(value, fallback) {
  if (typeof value !== 'string') return value ?? fallback;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function formatPrice(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(num);
}

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

module.exports = {
  ROOT_DIR,
  config,
  sha1Hash,
  generateBookingCode,
  generateSessionToken,
  escapeHtml,
  slugify,
  safeJsonParse,
  formatPrice,
  formatDate,
};
