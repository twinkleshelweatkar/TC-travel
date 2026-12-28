const crypto = require('node:crypto');
const { getDb } = require('../db/database');
const { config, generateSessionToken } = require('../config');

function signToken(token) {
  const sig = crypto
    .createHmac('sha256', config.sessionSecret)
    .update(token)
    .digest('hex');
  return `${token}.${sig}`;
}

function verifySignedToken(cookieValue) {
  if (!cookieValue || typeof cookieValue !== 'string') return null;
  const parts = cookieValue.split('.');
  if (parts.length !== 2) return null;
  const [token, sig] = parts;
  const expected = crypto
    .createHmac('sha256', config.sessionSecret)
    .update(token)
    .digest('hex');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  return token;
}

function createSession(res, userId) {
  const db = getDb();
  const token = generateSessionToken();
  const expiresAt = new Date(
    Date.now() + config.sessionMaxAgeDays * 24 * 60 * 60 * 1000
  ).toISOString();

  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(
    token,
    userId,
    expiresAt
  );

  // Opportunistic cleanup of expired sessions
  db.prepare("DELETE FROM sessions WHERE expires_at < datetime('now')").run();

  res.cookie(config.sessionCookieName, signToken(token), {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd && process.env.COOKIE_SECURE === 'true',
    maxAge: config.sessionMaxAgeDays * 24 * 60 * 60 * 1000,
    path: '/',
  });
}

function destroySession(req, res) {
  const raw = req.cookies?.[config.sessionCookieName];
  const token = verifySignedToken(raw);
  if (token) {
    const db = getDb();
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  }
  res.clearCookie(config.sessionCookieName, { path: '/' });
}

function attachUser(req, _res, next) {
  req.user = null;
  try {
    const raw = req.cookies?.[config.sessionCookieName];
    const token = verifySignedToken(raw);
    if (!token) return next();

    const db = getDb();
    const row = db.prepare(`
      SELECT u.id, u.name, u.email, u.contact, u.address, u.nearest_city, u.role, u.created_at, s.expires_at
      FROM sessions s
      JOIN users u ON u.id = s.user_id
      WHERE s.token = ?
    `).get(token);

    if (row && new Date(row.expires_at).getTime() > Date.now()) {
      delete row.expires_at;
      req.user = row;
    }
  } catch (err) {
    console.error('Auth middleware error:', err);
  }
  next();
}

function requireAuthPage(req, res, next) {
  if (!req.user) {
    const nextUrl = encodeURIComponent(req.originalUrl || '/dashboard');
    return res.redirect(`/login?next=${nextUrl}`);
  }
  next();
}

function requireAdminPage(req, res, next) {
  if (!req.user) {
    return res.redirect('/login?next=/admin');
  }
  if (req.user.role !== 'admin') {
    return res.status(403).redirect('/dashboard');
  }
  next();
}

function requireAuthApi(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Please sign in to continue.' });
  }
  next();
}

function requireAdminApi(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Administrator privileges required.' });
  }
  next();
}

module.exports = {
  createSession,
  destroySession,
  attachUser,
  requireAuthPage,
  requireAdminPage,
  requireAuthApi,
  requireAdminApi,
};
