const express = require('express');
const { getDb } = require('../db/database');
const { requireAuthPage, requireAdminPage } = require('../middleware/auth');
const { renderHomePage } = require('../views/home');
const { renderPackagesCatalog, renderPackageDetail } = require('../views/packages');
const { renderBlogIndex, renderBlogDetail } = require('../views/blog');
const { renderLoginPage, renderRegisterPage } = require('../views/auth');
const { renderDashboardPage } = require('../views/dashboard');
const { renderAdminPage } = require('../views/admin');
const {
  renderTermsPage,
  renderPrivacyPage,
  renderCookiesPage,
  renderGdprPage,
} = require('../views/legal');
const {
  renderAboutPage,
  renderContactPage,
  renderNotFoundPage,
} = require('../views/staticPages');

const router = express.Router();

router.get('/', (req, res) => {
  const db = getDb();
  const featuredPackages = db
    .prepare("SELECT * FROM packages WHERE status = 'active' AND featured = 1 ORDER BY rating DESC LIMIT 6")
    .all();
  const allPackages = db
    .prepare("SELECT * FROM packages WHERE status = 'active' ORDER BY featured DESC, rating DESC")
    .all();
  const latestBlogs = db
    .prepare("SELECT * FROM blogs WHERE status = 'published' ORDER BY published_at DESC LIMIT 6")
    .all();

  res.send(renderHomePage({ req, featuredPackages, allPackages, latestBlogs }));
});

router.get('/packages', (req, res) => {
  const { q = '', category = 'All', sort = 'featured' } = req.query;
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

  let orderBy = 'featured DESC, rating DESC, reviews_count DESC';
  if (sort === 'price_asc') orderBy = 'price_per_person ASC';
  else if (sort === 'price_desc') orderBy = 'price_per_person DESC';
  else if (sort === 'rating') orderBy = 'rating DESC, reviews_count DESC';

  const packages = db
    .prepare(`SELECT * FROM packages WHERE ${where.join(' AND ')} ORDER BY ${orderBy}`)
    .all(...params);

  res.send(renderPackagesCatalog({ req, packages, query: { q, category, sort } }));
});

router.get('/packages/:slug', (req, res) => {
  const db = getDb();
  const pkg = db
    .prepare("SELECT * FROM packages WHERE slug = ? AND status = 'active'")
    .get(req.params.slug);

  if (!pkg) {
    return res.status(404).send(renderNotFoundPage(req));
  }

  const relatedPackages = db
    .prepare("SELECT * FROM packages WHERE status = 'active' AND id != ? ORDER BY (category = ?) DESC, rating DESC LIMIT 3")
    .all(pkg.id, pkg.category);

  res.send(renderPackageDetail({ req, pkg, relatedPackages }));
});

router.get('/blog', (req, res) => {
  const db = getDb();
  const blogs = db
    .prepare("SELECT * FROM blogs WHERE status = 'published' ORDER BY published_at DESC")
    .all();
  const selectedCategory = req.query.category ? String(req.query.category) : 'All';

  res.send(renderBlogIndex({ req, blogs, selectedCategory }));
});

router.get('/blog/:slug', (req, res) => {
  const db = getDb();
  const blog = db
    .prepare("SELECT * FROM blogs WHERE slug = ? AND status = 'published'")
    .get(req.params.slug);

  if (!blog) {
    return res.status(404).send(renderNotFoundPage(req));
  }

  db.prepare('UPDATE blogs SET views = views + 1 WHERE id = ?').run(blog.id);
  blog.views = Number(blog.views || 0) + 1;

  const relatedPackage = blog.related_package_slug
    ? db.prepare("SELECT * FROM packages WHERE slug = ? AND status = 'active'").get(blog.related_package_slug)
    : null;

  const otherBlogs = db
    .prepare("SELECT * FROM blogs WHERE status = 'published' AND id != ? ORDER BY published_at DESC LIMIT 3")
    .all(blog.id);

  res.send(renderBlogDetail({ req, blog, relatedPackage, otherBlogs }));
});

router.get('/login', (req, res) => {
  if (req.user) {
    return res.redirect(req.user.role === 'admin' ? '/admin' : '/dashboard');
  }
  const next = typeof req.query.next === 'string' && req.query.next.startsWith('/') ? req.query.next : '/dashboard';
  res.send(renderLoginPage({ req, next }));
});

router.get('/register', (req, res) => {
  if (req.user) {
    return res.redirect('/dashboard');
  }
  res.send(renderRegisterPage({ req }));
});

router.get('/dashboard', requireAuthPage, (req, res) => {
  const db = getDb();
  const bookings = db.prepare(`
    SELECT b.*, p.title AS package_title, p.destination, p.country, p.slug AS package_slug, p.image_url, p.duration_label
    FROM bookings b
    JOIN packages p ON p.id = b.package_id
    WHERE b.user_id = ?
    ORDER BY b.created_at DESC
  `).all(req.user.id);

  res.send(renderDashboardPage({ req, bookings }));
});

router.get('/admin', requireAdminPage, (req, res) => {
  res.send(renderAdminPage({ req }));
});

router.get('/about', (req, res) => res.send(renderAboutPage(req)));
router.get('/contact', (req, res) => res.send(renderContactPage(req)));
router.get('/terms', (req, res) => res.send(renderTermsPage(req)));
router.get('/privacy', (req, res) => res.send(renderPrivacyPage(req)));
router.get('/cookies', (req, res) => res.send(renderCookiesPage(req)));
router.get('/gdpr', (req, res) => res.send(renderGdprPage(req)));

module.exports = router;
