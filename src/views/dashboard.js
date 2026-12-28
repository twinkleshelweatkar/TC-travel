const { renderLayout } = require('./layout');
const { escapeHtml, formatPrice, formatDate, safeJsonParse } = require('../config');

function statusBadge(status) {
  const styles = {
    confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    completed: 'bg-sky-50 text-sky-700 border-sky-200',
    pending: 'bg-amber-50 text-amber-700 border-amber-200',
    cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
  };
  return `<span class="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${styles[status] || styles.pending}">${escapeHtml(status)}</span>`;
}

function renderDashboardPage({ req, bookings }) {
  const user = req.user;
  const activeCount = bookings.filter((b) => b.status === 'confirmed' || b.status === 'pending').length;
  const totalSpent = bookings.filter((b) => b.status !== 'cancelled').reduce((s, b) => s + Number(b.total_price || 0), 0);

  const bodyHtml = `
  <section class="pt-32 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
      <div>
        <span class="eyebrow">Traveler Portal</span>
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950">Welcome back, ${escapeHtml(user.name)}</h1>
        <p class="text-sm text-slate-600 mt-1">Manage your upcoming holidays, print confirmation receipts, and keep your profile current.</p>
      </div>
      <a href="/packages" class="btn-primary shadow-glow shrink-0">Book New Trip</a>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
      <div class="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft">
        <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Active Trips</span>
        <span class="block font-display text-3xl font-bold text-ocean-950 mt-1">${activeCount}</span>
      </div>
      <div class="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft">
        <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Total Bookings</span>
        <span class="block font-display text-3xl font-bold text-lagoon-700 mt-1">${bookings.length}</span>
      </div>
      <div class="bg-white rounded-3xl p-6 border border-sand-200 shadow-soft">
        <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Lifetime Travel Value</span>
        <span class="block font-display text-3xl font-bold text-coral-600 mt-1">${formatPrice(totalSpent)}</span>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Bookings List -->
      <div class="lg:col-span-8 space-y-5">
        <h2 class="font-display text-2xl font-bold text-ocean-950">My Bookings</h2>
        ${
          bookings.length
            ? bookings
                .map((b) => {
                  const addons = safeJsonParse(b.addons, []);
                  return `
                  <article class="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden flex flex-col sm:flex-row">
                    <img src="${escapeHtml(b.image_url)}" alt="${escapeHtml(b.package_title)}" class="w-full sm:w-48 h-44 sm:h-auto object-cover bg-ocean-950" />
                    <div class="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span class="text-xs font-bold text-lagoon-700 tracking-wider">REF: ${escapeHtml(b.booking_code)}</span>
                          ${statusBadge(b.status)}
                        </div>
                        <h3 class="font-display text-xl font-bold text-ocean-950 mb-1">
                          <a href="/packages/${escapeHtml(b.package_slug)}" class="hover:text-coral-600 transition-colors">${escapeHtml(b.package_title)}</a>
                        </h3>
                        <p class="text-xs text-slate-500 mb-3">${escapeHtml(b.destination)}, ${escapeHtml(b.country)} · ${escapeHtml(b.duration_label)} · ${escapeHtml(b.cabin_class)} Tier</p>
                        <div class="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-700">
                          <span><strong>Departure:</strong> ${escapeHtml(formatDate(b.travel_date))}</span>
                          <span><strong>Travelers:</strong> ${b.adults} Adult${b.adults > 1 ? 's' : ''}${b.children ? `, ${b.children} Child` : ''}</span>
                          ${addons.length ? `<span><strong>Add-ons:</strong> ${escapeHtml(addons.join(', '))}</span>` : ''}
                        </div>
                      </div>
                      <div class="mt-4 pt-4 border-t border-sand-100 flex flex-wrap items-center justify-between gap-3">
                        <span class="text-xl font-extrabold text-ocean-950">${formatPrice(b.total_price)}</span>
                        <div class="flex items-center gap-2">
                          <button type="button" onclick="window.print()" class="px-3.5 py-2 rounded-full bg-sand-100 hover:bg-sand-200 text-ocean-950 text-xs font-bold transition-colors cursor-pointer">Print Receipt</button>
                          ${
                            b.status === 'confirmed' || b.status === 'pending'
                              ? `<button type="button" data-cancel-booking="${b.id}" class="px-3.5 py-2 rounded-full border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors cursor-pointer">Cancel</button>`
                              : ''
                          }
                        </div>
                      </div>
                    </div>
                  </article>`;
                })
                .join('')
            : `<div class="bg-white rounded-3xl border border-sand-200 p-12 text-center">
                <h3 class="font-display text-2xl font-bold text-ocean-950 mb-2">No trips booked yet</h3>
                <p class="text-sm text-slate-500 mb-6">Explore our handpicked destinations and start building your travel story.</p>
                <a href="/packages" class="btn-primary">Discover Packages</a>
              </div>`
        }
      </div>

      <!-- Profile Editor -->
      <aside class="lg:col-span-4 bg-white rounded-3xl border border-sand-200 shadow-soft p-6 sm:p-7">
        <h2 class="font-display text-xl font-bold text-ocean-950 mb-1">Traveler Profile</h2>
        <p class="text-xs text-slate-500 mb-5">${escapeHtml(user.email)}</p>

        <form id="profile-form" class="space-y-3.5">
          <div>
            <label for="prof-name" class="form-label">Full Name</label>
            <input id="prof-name" name="name" type="text" required value="${escapeHtml(user.name)}" class="form-input" />
          </div>
          <div>
            <label for="prof-contact" class="form-label">Contact Number</label>
            <input id="prof-contact" name="contact" type="text" value="${escapeHtml(user.contact)}" class="form-input" />
          </div>
          <div>
            <label for="prof-city" class="form-label">Nearest City</label>
            <input id="prof-city" name="nearest_city" type="text" value="${escapeHtml(user.nearest_city)}" class="form-input" />
          </div>
          <div>
            <label for="prof-address" class="form-label">Address</label>
            <input id="prof-address" name="address" type="text" value="${escapeHtml(user.address)}" class="form-input" />
          </div>
          <div>
            <label for="prof-pass" class="form-label">New Password (leave blank to keep)</label>
            <input id="prof-pass" name="new_password" type="password" minlength="6" placeholder="••••••••" class="form-input" />
          </div>
          <button type="submit" class="w-full btn-primary justify-center cursor-pointer mt-2">Save Profile</button>
        </form>

        <div class="mt-6 pt-5 border-t border-sand-100 text-xs text-slate-500">
          Need a GDPR data export or account deletion? Visit our <a href="/gdpr" class="underline text-lagoon-700 font-semibold">GDPR Portal</a>.
        </div>
      </aside>
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title: 'My Trips Dashboard | TC Travel',
    description: 'Manage your TC Travel bookings, receipts, and traveler profile.',
    canonicalPath: '/dashboard',
    robots: 'noindex, nofollow',
    bodyHtml,
    extraScripts: ['/js/dashboard.js'],
  });
}

module.exports = { renderDashboardPage };
