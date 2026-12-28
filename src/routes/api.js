const express = require('express');
const crypto = require('node:crypto');
const { getDb } = require('../db/database');
const { sha1Hash, generateBookingCode, slugify, safeJsonParse } = require('../config');
const {
  createSession,
  destroySession,
  requireAuthApi,
  requireAdminApi,
} = require('../middleware/auth');

const router = express.Router();

const CABIN_MULTIPLIERS = {
  Economy: 1.0,
  Comfort: 1.18,
  Luxury: 1.48,
};

const ADDON_PRICES = {
  'Airport Transfer': 85,
  'Travel Insurance': 65,
  'Guided Tour': 120,
  'Priority Flights Bundle': 420,
};

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

// ---------- AUTH ----------
router.post('/auth/register', (req, res) => {
  const { name, email, contact, address, nearest_city, password } = req.body || {};

  if (!name || !name.trim() || name.trim().length < 2) {
    return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!contact || String(contact).trim().length < 6) {
    return res.status(400).json({ error: 'Please enter a valid contact phone number.' });
  }
  if (!address || String(address).trim().length < 4) {
    return res.status(400).json({ error: 'Please enter your residential address.' });
  }
  if (!nearest_city || String(nearest_city).trim().length < 2) {
    return res.status(400).json({ error: 'Please enter your nearest city.' });
  }
  if (!password || String(password).length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
  }

  const db = getDb();
  const normalizedEmail = String(email).trim().toLowerCase();
  const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail);
  if (exists) {
    return res.status(409).json({ error: 'An account with this email already exists. Please sign in.' });
  }

  const passwordHash = sha1Hash(password);
  const result = db.prepare(`
    INSERT INTO users (name, email, contact, address, nearest_city, password_hash, role)
    VALUES (?, ?, ?, ?, ?, ?, 'user')
  `).run(
    name.trim(),
    normalizedEmail,
    String(contact).trim(),
    String(address).trim(),
    String(nearest_city).trim(),
    passwordHash
  );

  const userId = Number(result.lastInsertRowid);
  createSession(res, userId);

  return res.status(201).json({
    ok: true,
    user: {
      id: userId,
      name: name.trim(),
      email: normalizedEmail,
      contact: String(contact).trim(),
      address: String(address).trim(),
      nearest_city: String(nearest_city).trim(),
      role: 'user',
    },
    redirect: '/dashboard',
  });
});

router.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!isValidEmail(email) || !password) {
    return res.status(400).json({ error: 'Please enter both email and password.' });
  }

  const db = getDb();
  const normalizedEmail = String(email).trim().toLowerCase();
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(normalizedEmail);
  const incomingHash = sha1Hash(password);

  if (!user || user.password_hash !== incomingHash) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  createSession(res, user.id);

  return res.json({
    ok: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      contact: user.contact,
      address: user.address,
      nearest_city: user.nearest_city,
      role: user.role,
    },
    redirect: user.role === 'admin' ? '/admin' : '/dashboard',
  });
});

router.post('/auth/logout', (req, res) => {
  destroySession(req, res);
  res.json({ ok: true });
});

router.get('/auth/me', (req, res) => {
  res.json({ user: req.user || null });
});

// ---------- USER PROFILE ----------
router.put('/profile', requireAuthApi, (req, res) => {
  const { name, contact, address, nearest_city, new_password } = req.body || {};
  if (!name || name.trim().length < 2) {
    return res.status(400).json({ error: 'Name must be at least 2 characters.' });
  }

  const db = getDb();
  if (new_password && String(new_password).trim().length > 0) {
    if (String(new_password).length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters.' });
    }
    db.prepare(`
      UPDATE users
      SET name = ?, contact = ?, address = ?, nearest_city = ?, password_hash = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(
      name.trim(),
      String(contact || '').trim(),
      String(address || '').trim(),
      String(nearest_city || '').trim(),
      sha1Hash(new_password),
      req.user.id
    );
  } else {
    db.prepare(`
      UPDATE users
      SET name = ?, contact = ?, address = ?, nearest_city = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(
      name.trim(),
      String(contact || '').trim(),
      String(address || '').trim(),
      String(nearest_city || '').trim(),
      req.user.id
    );
  }

  const updated = db
    .prepare('SELECT id, name, email, contact, address, nearest_city, role FROM users WHERE id = ?')
    .get(req.user.id);
  res.json({ ok: true, user: updated });
});

// ---------- PUBLIC PACKAGES & BLOGS ----------
router.get('/packages', (req, res) => {
  const { q, category, maxPrice, sort } = req.query;
  const db = getDb();
  const where = ["status = 'active'"];
  const params = [];

  if (q && String(q).trim()) {
    const term = `%${String(q).trim()}%`;
    where.push('(title LIKE ? OR destination LIKE ? OR country LIKE ? OR region LIKE ? OR short_description LIKE ?)');
    params.push(term, term, term, term, term);
  }
  if (category && category !== 'All') {
    where.push('category = ?');
    params.push(String(category));
  }
  if (maxPrice && Number(maxPrice) > 0) {
    where.push('price_per_person <= ?');
    params.push(Number(maxPrice));
  }

  let orderBy = 'featured DESC, rating DESC, reviews_count DESC';
  if (sort === 'price_asc') orderBy = 'price_per_person ASC';
  else if (sort === 'price_desc') orderBy = 'price_per_person DESC';
  else if (sort === 'rating') orderBy = 'rating DESC, reviews_count DESC';
  else if (sort === 'duration') orderBy = 'duration_days ASC';

  const rows = db
    .prepare(`SELECT * FROM packages WHERE ${where.join(' AND ')} ORDER BY ${orderBy}`)
    .all(...params)
    .map((p) => ({
      ...p,
      highlights: safeJsonParse(p.highlights, []),
      inclusions: safeJsonParse(p.inclusions, []),
      exclusions: safeJsonParse(p.exclusions, []),
      itinerary: safeJsonParse(p.itinerary, []),
    }));

  res.json({ packages: rows });
});

router.get('/blogs', (_req, res) => {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM blogs WHERE status = 'published' ORDER BY published_at DESC")
    .all()
    .map((b) => ({
      ...b,
      tags: safeJsonParse(b.tags, []),
      faqs: safeJsonParse(b.faqs, []),
    }));
  res.json({ blogs: rows });
});

// ---------- BOOKINGS ----------
router.post('/bookings', requireAuthApi, (req, res) => {
  const {
    package_id,
    travel_date,
    adults,
    children,
    cabin_class,
    addons,
    special_requests,
    contact_name,
    contact_email,
    contact_phone,
  } = req.body || {};

  const db = getDb();
  const pkg = db.prepare("SELECT * FROM packages WHERE id = ? AND status = 'active'").get(Number(package_id));
  if (!pkg) {
    return res.status(404).json({ error: 'Selected travel package was not found.' });
  }
  if (!travel_date) {
    return res.status(400).json({ error: 'Please select a departure date.' });
  }

  const numAdults = Math.max(1, Math.min(20, Number(adults) || 1));
  const numChildren = Math.max(0, Math.min(12, Number(children) || 0));
  const totalGuests = numAdults + numChildren;
  const chosenClass = Object.hasOwn(CABIN_MULTIPLIERS, cabin_class) ? cabin_class : 'Comfort';
  const mult = CABIN_MULTIPLIERS[chosenClass];

  const selectedAddons = Array.isArray(addons)
    ? addons.filter((a) => Object.hasOwn(ADDON_PRICES, a))
    : [];

  const baseTravelersCost = pkg.price_per_person * (numAdults + numChildren * 0.65) * mult;
  const addonsCost = selectedAddons.reduce((sum, name) => sum + ADDON_PRICES[name] * (name === 'Travel Insurance' ? totalGuests : 1), 0);
  const totalPrice = Math.round(baseTravelersCost + addonsCost);

  // Compute return date from package duration
  const startDt = new Date(travel_date);
  let returnDate = '';
  if (!Number.isNaN(startDt.getTime())) {
    const endDt = new Date(startDt);
    endDt.setDate(endDt.getDate() + (pkg.duration_days || 5));
    returnDate = endDt.toISOString().split('T')[0];
  }

  let bookingCode = generateBookingCode();
  while (db.prepare('SELECT id FROM bookings WHERE booking_code = ?').get(bookingCode)) {
    bookingCode = generateBookingCode();
  }

  const result = db.prepare(`
    INSERT INTO bookings (
      booking_code, user_id, package_id, travel_date, return_date,
      adults, children, cabin_class, addons, special_requests,
      contact_name, contact_email, contact_phone, total_price, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed')
  `).run(
    bookingCode,
    req.user.id,
    pkg.id,
    String(travel_date),
    returnDate,
    numAdults,
    numChildren,
    chosenClass,
    JSON.stringify(selectedAddons),
    String(special_requests || '').trim(),
    String(contact_name || req.user.name).trim(),
    String(contact_email || req.user.email).trim(),
    String(contact_phone || req.user.contact).trim(),
    totalPrice
  );

  return res.status(201).json({
    ok: true,
    booking: {
      id: Number(result.lastInsertRowid),
      booking_code: bookingCode,
      package_title: pkg.title,
      destination: pkg.destination,
      travel_date,
      return_date: returnDate,
      adults: numAdults,
      children: numChildren,
      cabin_class: chosenClass,
      addons: selectedAddons,
      total_price: totalPrice,
      status: 'confirmed',
    },
  });
});

router.get('/bookings/my', requireAuthApi, (req, res) => {
  const db = getDb();
  const rows = db.prepare(`
    SELECT b.*, p.title AS package_title, p.destination, p.country, p.slug AS package_slug, p.image_url, p.duration_label
    FROM bookings b
    JOIN packages p ON p.id = b.package_id
    WHERE b.user_id = ?
    ORDER BY b.created_at DESC
  `).all(req.user.id).map((r) => ({ ...r, addons: safeJsonParse(r.addons, []) }));

  res.json({ bookings: rows });
});

router.post('/bookings/:id/cancel', requireAuthApi, (req, res) => {
  const db = getDb();
  const booking = db
    .prepare('SELECT * FROM bookings WHERE id = ? AND user_id = ?')
    .get(Number(req.params.id), req.user.id);

  if (!booking) {
    return res.status(404).json({ error: 'Booking not found.' });
  }
  if (booking.status === 'cancelled') {
    return res.status(400).json({ error: 'This booking is already cancelled.' });
  }

  db.prepare("UPDATE bookings SET status = 'cancelled', updated_at = datetime('now') WHERE id = ?").run(booking.id);
  res.json({ ok: true });
});

// ---------- NEWSLETTER, CONTACT, GDPR, COOKIE CONSENT ----------
router.post('/newsletter', (req, res) => {
  const { email } = req.body || {};
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  const db = getDb();
  db.prepare('INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)').run(String(email).trim().toLowerCase());
  res.json({ ok: true, message: 'You are subscribed! Watch your inbox for curated travel deals.' });
});

router.post('/inquiries', (req, res) => {
  const { type, name, email, subject, message } = req.body || {};
  if (!name || !isValidEmail(email) || !message) {
    return res.status(400).json({ error: 'Please complete your name, valid email, and message.' });
  }
  const db = getDb();
  const safeType = type === 'gdpr' ? 'gdpr' : 'contact';
  db.prepare('INSERT INTO inquiries (type, name, email, subject, message) VALUES (?, ?, ?, ?, ?)').run(
    safeType,
    String(name).trim(),
    String(email).trim().toLowerCase(),
    String(subject || (safeType === 'gdpr' ? 'GDPR Data Request' : 'General Inquiry')).trim(),
    String(message).trim()
  );
  res.status(201).json({
    ok: true,
    message:
      safeType === 'gdpr'
        ? 'Your GDPR data request has been logged. Our Data Protection Officer will reply within 30 days (usually within 48 hours).'
        : 'Thank you for reaching out! Our TC Travel concierge will respond shortly.',
  });
});

router.post('/consent', (req, res) => {
  const { consent_id, analytics, marketing, preferences } = req.body || {};
  const db = getDb();
  const cid = String(consent_id || crypto.randomUUID()).slice(0, 80);
  db.prepare(`
    INSERT INTO cookie_consents (consent_id, essential, analytics, marketing, preferences, user_agent)
    VALUES (?, 1, ?, ?, ?, ?)
  `).run(
    cid,
    analytics ? 1 : 0,
    marketing ? 1 : 0,
    preferences ? 1 : 0,
    String(req.get('user-agent') || '').slice(0, 200)
  );
  res.json({ ok: true, consent_id: cid });
});

// ---------- ADMIN API ----------
router.get('/admin/overview', requireAdminApi, (_req, res) => {
  const db = getDb();
  const stats = {
    totalRevenue: db.prepare("SELECT COALESCE(SUM(total_price), 0) AS total FROM bookings WHERE status != 'cancelled'").get().total,
    totalBookings: db.prepare('SELECT COUNT(*) AS cnt FROM bookings').get().cnt,
    confirmedBookings: db.prepare("SELECT COUNT(*) AS cnt FROM bookings WHERE status = 'confirmed'").get().cnt,
    totalUsers: db.prepare("SELECT COUNT(*) AS cnt FROM users WHERE role = 'user'").get().cnt,
    totalPackages: db.prepare('SELECT COUNT(*) AS cnt FROM packages').get().cnt,
    totalBlogs: db.prepare('SELECT COUNT(*) AS cnt FROM blogs').get().cnt,
    totalBlogViews: db.prepare('SELECT COALESCE(SUM(views), 0) AS total FROM blogs').get().total,
    subscribers: db.prepare('SELECT COUNT(*) AS cnt FROM newsletter_subscribers').get().cnt,
    openInquiries: db.prepare("SELECT COUNT(*) AS cnt FROM inquiries WHERE status = 'open'").get().cnt,
    consentCount: db.prepare('SELECT COUNT(*) AS cnt FROM cookie_consents').get().cnt,
  };

  const revenueByRegion = db.prepare(`
    SELECT p.region, COALESCE(SUM(b.total_price), 0) AS revenue, COUNT(b.id) AS bookings
    FROM packages p
    LEFT JOIN bookings b ON b.package_id = p.id AND b.status != 'cancelled'
    GROUP BY p.region
    ORDER BY revenue DESC
  `).all();

  res.json({ stats, revenueByRegion });
});

router.get('/admin/bookings', requireAdminApi, (_req, res) => {
  const db = getDb();
  const rows = db.prepare(`
    SELECT b.*, p.title AS package_title, p.destination, u.name AS user_name, u.email AS user_email
    FROM bookings b
    JOIN packages p ON p.id = b.package_id
    JOIN users u ON u.id = b.user_id
    ORDER BY b.created_at DESC
  `).all().map((b) => ({ ...b, addons: safeJsonParse(b.addons, []) }));
  res.json({ bookings: rows });
});

router.patch('/admin/bookings/:id/status', requireAdminApi, (req, res) => {
  const { status } = req.body || {};
  if (!['pending', 'confirmed', 'completed', 'cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Invalid booking status.' });
  }
  const db = getDb();
  db.prepare("UPDATE bookings SET status = ?, updated_at = datetime('now') WHERE id = ?").run(status, Number(req.params.id));
  res.json({ ok: true });
});

router.get('/admin/users', requireAdminApi, (_req, res) => {
  const db = getDb();
  const rows = db.prepare(`
    SELECT u.id, u.name, u.email, u.contact, u.address, u.nearest_city, u.role, u.created_at,
           COUNT(b.id) AS booking_count
    FROM users u
    LEFT JOIN bookings b ON b.user_id = u.id
    GROUP BY u.id
    ORDER BY u.created_at DESC
  `).all();
  res.json({ users: rows });
});

router.get('/admin/packages', requireAdminApi, (_req, res) => {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM packages ORDER BY id DESC').all();
  res.json({ packages: rows });
});

router.post('/admin/packages', requireAdminApi, (req, res) => {
  const p = req.body || {};
  if (!p.title || !p.destination || !p.country || !p.price_per_person) {
    return res.status(400).json({ error: 'Title, destination, country, and price are required.' });
  }
  const db = getDb();
  const baseSlug = slugify(p.slug || p.title);
  let finalSlug = baseSlug || `package-${Date.now()}`;
  if (db.prepare('SELECT id FROM packages WHERE slug = ?').get(finalSlug)) {
    finalSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
  }

  const days = Math.max(1, Number(p.duration_days) || 5);
  const info = db.prepare(`
    INSERT INTO packages (
      slug, title, destination, country, region, category, duration_days, duration_label,
      price_per_person, original_price, rating, reviews_count, image_url, badge,
      short_description, description, highlights, inclusions, exclusions, itinerary,
      meta_title, meta_description, meta_keywords, best_season, featured, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    finalSlug,
    String(p.title).trim(),
    String(p.destination).trim(),
    String(p.country).trim(),
    String(p.region || 'Europe').trim(),
    String(p.category || 'Adventure').trim(),
    days,
    String(p.duration_label || `${days} Days / ${Math.max(1, days - 1)} Nights`).trim(),
    Math.max(1, Number(p.price_per_person)),
    p.original_price ? Number(p.original_price) : Math.round(Number(p.price_per_person) * 1.2),
    Number(p.rating) || 4.8,
    Number(p.reviews_count) || 24,
    String(p.image_url || '/images/hero-santorini.jpg').trim(),
    String(p.badge || '').trim(),
    String(p.short_description || p.title).trim(),
    String(p.description || p.short_description || p.title).trim(),
    JSON.stringify(Array.isArray(p.highlights) ? p.highlights : String(p.highlights || '').split('\n').map((s) => s.trim()).filter(Boolean)),
    JSON.stringify(['Boutique accommodation with daily breakfast', 'Airport transfers', '24/7 TC Travel concierge']),
    JSON.stringify(['International flights', 'Personal expenses']),
    JSON.stringify([{ day: 1, title: 'Arrival & Welcome', detail: 'Transfer to your hotel and unwind.' }, { day: days, title: 'Departure', detail: 'Smooth airport drop-off.' }]),
    String(p.meta_title || `${p.title} | Book with TC Travel`).trim(),
    String(p.meta_description || p.short_description || p.title).trim(),
    String(p.meta_keywords || `${p.destination}, ${p.country}, travel package, TC Travel`).trim(),
    String(p.best_season || 'Year-round').trim(),
    p.featured ? 1 : 0,
    p.status === 'draft' ? 'draft' : 'active'
  );

  res.status(201).json({ ok: true, id: Number(info.lastInsertRowid), slug: finalSlug });
});

router.delete('/admin/packages/:id', requireAdminApi, (req, res) => {
  const db = getDb();
  db.prepare('DELETE FROM packages WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

router.get('/admin/blogs', requireAdminApi, (_req, res) => {
  const db = getDb();
  const rows = db.prepare('SELECT * FROM blogs ORDER BY published_at DESC, id DESC').all();
  res.json({ blogs: rows });
});

router.post('/admin/blogs', requireAdminApi, (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.excerpt || !b.content) {
    return res.status(400).json({ error: 'Title, excerpt, and article content are required.' });
  }
  const db = getDb();
  const baseSlug = slugify(b.slug || b.title);
  let finalSlug = baseSlug || `post-${Date.now()}`;
  if (db.prepare('SELECT id FROM blogs WHERE slug = ?').get(finalSlug)) {
    finalSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
  }

  const today = new Date().toISOString().split('T')[0];
  const info = db.prepare(`
    INSERT INTO blogs (
      slug, title, excerpt, content, category, tags, author_name, author_role,
      reading_time, image_url, meta_title, meta_description, meta_keywords,
      faqs, related_package_slug, status, published_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '[]', ?, ?, ?)
  `).run(
    finalSlug,
    String(b.title).trim(),
    String(b.excerpt).trim(),
    String(b.content).trim(),
    String(b.category || 'Travel Tips').trim(),
    JSON.stringify(String(b.tags || b.category || 'Travel').split(',').map((t) => t.trim()).filter(Boolean)),
    String(b.author_name || 'TC Editorial Team').trim(),
    String(b.author_role || 'Travel Specialist').trim(),
    String(b.reading_time || '5 min read').trim(),
    String(b.image_url || '/images/blog-travel-guide.jpg').trim(),
    String(b.meta_title || `${b.title} | TC Travel Blog`).trim(),
    String(b.meta_description || b.excerpt).trim(),
    String(b.meta_keywords || `${b.category}, travel blog, TC Travel`).trim(),
    String(b.related_package_slug || '').trim(),
    b.status === 'draft' ? 'draft' : 'published',
    String(b.published_at || today)
  );

  res.status(201).json({ ok: true, id: Number(info.lastInsertRowid), slug: finalSlug });
});

router.delete('/admin/blogs/:id', requireAdminApi, (req, res) => {
  const db = getDb();
  db.prepare('DELETE FROM blogs WHERE id = ?').run(Number(req.params.id));
  res.json({ ok: true });
});

router.get('/admin/inquiries', requireAdminApi, (_req, res) => {
  const db = getDb();
  const inquiries = db.prepare('SELECT * FROM inquiries ORDER BY created_at DESC').all();
  const subscribers = db.prepare('SELECT * FROM newsletter_subscribers ORDER BY created_at DESC').all();
  const consents = db.prepare('SELECT * FROM cookie_consents ORDER BY created_at DESC LIMIT 50').all();
  res.json({ inquiries, subscribers, consents });
});

router.patch('/admin/inquiries/:id/resolve', requireAdminApi, (req, res) => {
  const db = getDb();
  db.prepare("UPDATE inquiries SET status = 'resolved' WHERE id = ?").run(Number(req.params.id));
  res.json({ ok: true });
});

module.exports = router;
