const { renderLayout } = require('./layout');
const { escapeHtml } = require('../config');

function renderAdminPage({ req }) {
  const bodyHtml = `
  <section class="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div>
        <span class="eyebrow">Administration Console</span>
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950">TC Travel Operations Hub</h1>
        <p class="text-sm text-slate-600 mt-1">Signed in as <strong>${escapeHtml(req.user.email)}</strong> · Real-time SQLite metrics, bookings, users, packages &amp; SEO blog publishing.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <a href="/sitemap.xml" target="_blank" class="px-4 py-2 rounded-full bg-white border border-sand-200 text-xs font-bold text-ocean-950 hover:border-coral-500 transition-colors">View Sitemap ↗</a>
        <a href="/robots.txt" target="_blank" class="px-4 py-2 rounded-full bg-white border border-sand-200 text-xs font-bold text-ocean-950 hover:border-coral-500 transition-colors">View Robots.txt ↗</a>
      </div>
    </div>

    <!-- Navigation Tabs -->
    <div class="flex flex-wrap gap-2 mb-8 border-b border-sand-200 pb-4" role="tablist">
      ${[
        ['overview', 'Overview & Analytics'],
        ['bookings', 'Bookings'],
        ['packages', 'Travel Packages'],
        ['blogs', 'SEO Blogs'],
        ['users', 'Registered Users'],
        ['inquiries', 'Inquiries & GDPR'],
      ]
        .map(
          ([key, label], i) => `<button type="button" data-admin-tab="${key}" role="tab" class="admin-tab px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${i === 0 ? 'bg-ocean-950 text-white shadow-soft' : 'bg-white text-ocean-900 border border-sand-200 hover:border-coral-500'}">${label}</button>`
        )
        .join('')}
    </div>

    <!-- Overview Tab -->
    <div id="tab-overview" class="admin-panel space-y-6">
      <div id="admin-kpi-grid" class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"></div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 bg-white rounded-3xl border border-sand-200 p-6 shadow-soft">
          <h2 class="font-display text-xl font-bold text-ocean-950 mb-4">Revenue by Region (USD)</h2>
          <canvas id="revenue-chart" width="600" height="240" class="w-full h-auto"></canvas>
        </div>
        <div class="lg:col-span-5 bg-ocean-950 text-white rounded-3xl p-6 shadow-elevated flex flex-col justify-between">
          <div>
            <span class="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">SEO &amp; Compliance Health</span>
            <h2 class="font-display text-2xl font-bold mt-2 mb-4">Ready for Google &amp; Bing</h2>
            <ul class="space-y-3 text-sm text-ivory-100/85">
              <li class="flex items-center justify-between"><span>XML Sitemap</span><span class="text-emerald-300 font-bold">Active</span></li>
              <li class="flex items-center justify-between"><span>robots.txt (Allow All Bots)</span><span class="text-emerald-300 font-bold">Active</span></li>
              <li class="flex items-center justify-between"><span>JSON-LD Schema Markup</span><span class="text-emerald-300 font-bold">5 Types</span></li>
              <li class="flex items-center justify-between"><span>Cookie Consent Logs</span><span id="stat-consents" class="text-amber-300 font-bold">—</span></li>
              <li class="flex items-center justify-between"><span>Newsletter Subscribers</span><span id="stat-subs" class="text-amber-300 font-bold">—</span></li>
            </ul>
          </div>
          <p class="text-[11px] text-ivory-100/60 mt-6">Passwords hashed via SHA-1 as specified. Sessions persisted in SQLite with HttpOnly signed cookies.</p>
        </div>
      </div>
    </div>

    <!-- Bookings Tab -->
    <div id="tab-bookings" class="admin-panel hidden">
      <div class="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-sand-50 text-xs uppercase tracking-wider text-slate-500 border-b border-sand-200">
              <tr>
                <th class="px-5 py-3.5">Ref</th>
                <th class="px-5 py-3.5">Traveler</th>
                <th class="px-5 py-3.5">Package</th>
                <th class="px-5 py-3.5">Departure</th>
                <th class="px-5 py-3.5">Guests</th>
                <th class="px-5 py-3.5">Total</th>
                <th class="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody id="admin-bookings-body" class="divide-y divide-sand-100"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Packages Tab -->
    <div id="tab-packages" class="admin-panel hidden space-y-6">
      <div class="bg-white rounded-3xl border border-sand-200 p-6 shadow-soft">
        <h2 class="font-display text-xl font-bold text-ocean-950 mb-4">Add New Travel Package</h2>
        <form id="admin-pkg-form" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <input name="title" required placeholder="Package Title (e.g. Cappadocia Hot Air Retreat)" class="form-input" />
          <input name="destination" required placeholder="Destination (e.g. Göreme)" class="form-input" />
          <input name="country" required placeholder="Country (e.g. Turkey)" class="form-input" />
          <select name="region" class="form-input">
            <option>Europe</option><option>Asia</option><option>Middle East</option><option>Americas</option><option>Africa</option><option>Oceania</option>
          </select>
          <select name="category" class="form-input">
            <option>Adventure</option><option>Honeymoon</option><option>Beach</option><option>Mountain</option><option>Heritage</option><option>Luxury</option>
          </select>
          <input name="price_per_person" type="number" required min="50" placeholder="Price per person (USD)" class="form-input" />
          <input name="duration_days" type="number" min="1" value="5" placeholder="Days" class="form-input" />
          <input name="badge" placeholder="Badge (e.g. New, Hot Deal)" class="form-input" />
          <input name="image_url" placeholder="Image URL (/images/dest-bali.jpg)" value="/images/dest-amalfi.jpg" class="form-input" />
          <input name="short_description" required placeholder="Short SEO summary" class="form-input sm:col-span-2 lg:col-span-2" />
          <button type="submit" class="btn-primary justify-center cursor-pointer">+ Publish Package</button>
        </form>
      </div>

      <div class="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-sand-50 text-xs uppercase tracking-wider text-slate-500 border-b border-sand-200">
              <tr><th class="px-5 py-3.5">Package</th><th class="px-5 py-3.5">Category</th><th class="px-5 py-3.5">Region</th><th class="px-5 py-3.5">Price</th><th class="px-5 py-3.5">Rating</th><th class="px-5 py-3.5">Action</th></tr>
            </thead>
            <tbody id="admin-packages-body" class="divide-y divide-sand-100"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- SEO Blogs Tab -->
    <div id="tab-blogs" class="admin-panel hidden space-y-6">
      <div class="bg-white rounded-3xl border border-sand-200 p-6 shadow-soft">
        <h2 class="font-display text-xl font-bold text-ocean-950 mb-4">Publish New SEO Blog Post</h2>
        <form id="admin-blog-form" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input name="title" required placeholder="SEO Blog Title" class="form-input sm:col-span-2" />
          <input name="category" required placeholder="Category (e.g. Budget Travel)" class="form-input" />
          <input name="author_name" placeholder="Author Name" value="Maya Lin" class="form-input" />
          <input name="meta_keywords" placeholder="Meta Keywords (comma separated)" class="form-input sm:col-span-2" />
          <input name="excerpt" required placeholder="Meta Description / Excerpt" class="form-input sm:col-span-2" />
          <textarea name="content" rows="4" required placeholder="Article HTML content (<h2>, <p>, <ul>...)" class="form-input sm:col-span-2"></textarea>
          <button type="submit" class="btn-primary justify-center cursor-pointer sm:w-fit px-8">+ Publish SEO Blog</button>
        </form>
      </div>

      <div class="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-sand-50 text-xs uppercase tracking-wider text-slate-500 border-b border-sand-200">
              <tr><th class="px-5 py-3.5">Title</th><th class="px-5 py-3.5">Category</th><th class="px-5 py-3.5">Published</th><th class="px-5 py-3.5">Views</th><th class="px-5 py-3.5">Action</th></tr>
            </thead>
            <tbody id="admin-blogs-body" class="divide-y divide-sand-100"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Users Tab -->
    <div id="tab-users" class="admin-panel hidden">
      <div class="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-sand-50 text-xs uppercase tracking-wider text-slate-500 border-b border-sand-200">
              <tr><th class="px-5 py-3.5">Name</th><th class="px-5 py-3.5">Email</th><th class="px-5 py-3.5">Contact</th><th class="px-5 py-3.5">Nearest City</th><th class="px-5 py-3.5">Address</th><th class="px-5 py-3.5">Role</th><th class="px-5 py-3.5">Bookings</th></tr>
            </thead>
            <tbody id="admin-users-body" class="divide-y divide-sand-100"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Inquiries & GDPR Tab -->
    <div id="tab-inquiries" class="admin-panel hidden space-y-6">
      <div class="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div class="px-6 py-4 border-b border-sand-100 font-bold text-ocean-950">Contact &amp; GDPR Data Requests</div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-sand-50 text-xs uppercase tracking-wider text-slate-500 border-b border-sand-200">
              <tr><th class="px-5 py-3.5">Type</th><th class="px-5 py-3.5">Name / Email</th><th class="px-5 py-3.5">Subject</th><th class="px-5 py-3.5">Message</th><th class="px-5 py-3.5">Status</th></tr>
            </thead>
            <tbody id="admin-inquiries-body" class="divide-y divide-sand-100"></tbody>
          </table>
        </div>
      </div>
      <div class="bg-white rounded-3xl border border-sand-200 p-6 shadow-soft">
        <h3 class="font-bold text-ocean-950 mb-3">Recent Newsletter Subscribers</h3>
        <div id="admin-subs-list" class="flex flex-wrap gap-2 text-xs"></div>
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title: 'Admin Console | TC Travel',
    description: 'TC Travel internal operations dashboard.',
    canonicalPath: '/admin',
    robots: 'noindex, nofollow',
    bodyHtml,
    extraScripts: ['/js/admin.js'],
  });
}

module.exports = { renderAdminPage };
