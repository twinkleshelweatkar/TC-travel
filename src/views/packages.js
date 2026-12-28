const { renderLayout } = require('./layout');
const { renderPackageCard, renderBreadcrumbs, renderStars } = require('./components');
const { escapeHtml, formatPrice, safeJsonParse, config } = require('../config');

function renderPackagesCatalog({ req, packages, query = {} }) {
  const { q = '', category = 'All', sort = 'featured' } = query;
  const categories = ['All', 'Honeymoon', 'Beach', 'Mountain', 'Heritage', 'Adventure', 'Luxury'];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${config.baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Holiday Packages', item: `${config.baseUrl}/packages` },
    ],
  };

  const bodyHtml = `
  <section class="pt-32 pb-10 bg-gradient-to-b from-sand-100/80 to-ivory-50 border-b border-sand-200/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Destinations & Packages' }])}
      <div class="max-w-3xl">
        <span class="eyebrow">Curated Catalog</span>
        <h1 class="font-display text-4xl sm:text-5xl font-bold text-ocean-950 tracking-tight leading-tight mb-3">Explore World-Class Holiday Packages</h1>
        <p class="text-slate-600 text-sm sm:text-base">Handpicked boutique hotels, guided experiences, and private transfers across Europe, Asia, and the Middle East.</p>
      </div>

      <!-- Search & Filters -->
      <form action="/packages" method="GET" class="mt-8 bg-white rounded-3xl p-3 sm:p-4 border border-sand-200 shadow-soft grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div class="md:col-span-5 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-ivory-50 border border-sand-200">
          <svg class="w-4 h-4 text-coral-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 12a7.5 7.5 0 0012.15 4.65z"/></svg>
          <input type="text" name="q" value="${escapeHtml(q)}" placeholder="Search destination, country, or experience..." class="w-full bg-transparent text-sm font-medium text-ocean-950 focus:outline-none" aria-label="Search destinations" />
        </div>
        <div class="md:col-span-3 px-4 py-2.5 rounded-2xl bg-ivory-50 border border-sand-200">
          <select name="category" class="w-full bg-transparent text-sm font-semibold text-ocean-950 focus:outline-none cursor-pointer" aria-label="Filter by category">
            ${categories.map((c) => `<option value="${escapeHtml(c)}" ${category === c ? 'selected' : ''}>${c === 'All' ? 'All Trip Styles' : escapeHtml(c)}</option>`).join('')}
          </select>
        </div>
        <div class="md:col-span-2 px-4 py-2.5 rounded-2xl bg-ivory-50 border border-sand-200">
          <select name="sort" class="w-full bg-transparent text-sm font-semibold text-ocean-950 focus:outline-none cursor-pointer" aria-label="Sort packages">
            <option value="featured" ${sort === 'featured' ? 'selected' : ''}>Recommended</option>
            <option value="price_asc" ${sort === 'price_asc' ? 'selected' : ''}>Price: Low → High</option>
            <option value="price_desc" ${sort === 'price_desc' ? 'selected' : ''}>Price: High → Low</option>
            <option value="rating" ${sort === 'rating' ? 'selected' : ''}>Highest Rated</option>
          </select>
        </div>
        <div class="md:col-span-2">
          <button type="submit" class="w-full btn-primary justify-center py-3 cursor-pointer">Apply</button>
        </div>
      </form>
    </div>
  </section>

  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex items-center justify-between mb-6 text-sm text-slate-600">
      <p>Showing <strong class="text-ocean-950">${packages.length}</strong> curated package${packages.length === 1 ? '' : 's'}${q ? ` matching “${escapeHtml(q)}”` : ''}${category && category !== 'All' ? ` in <strong>${escapeHtml(category)}</strong>` : ''}</p>
      ${q || (category && category !== 'All') ? `<a href="/packages" class="text-xs font-bold text-coral-600 hover:underline">Clear filters</a>` : ''}
    </div>

    ${
      packages.length
        ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">${packages.map((p, i) => renderPackageCard(p, i)).join('')}</div>`
        : `<div class="text-center py-20 bg-white rounded-3xl border border-sand-200">
            <h2 class="font-display text-2xl font-bold text-ocean-950 mb-2">No packages match your filters</h2>
            <p class="text-slate-600 text-sm mb-6">Try searching for Bali, Greece, Japan, Alps, or browse every destination.</p>
            <a href="/packages" class="btn-primary">Reset Filters</a>
          </div>`
    }
  </section>
  `;

  return renderLayout({
    req,
    title: 'All Holiday Packages & Travel Deals | TC Travel',
    description:
      'Compare and book affordable international holiday packages, honeymoon getaways, beach resorts, scenic rail tours, and adventure trips worldwide with TC Travel.',
    keywords:
      'holiday packages list, international tour deals, honeymoon vacations, beach resort packages, adventure travel tours, book cheap holidays online, TC Travel',
    canonicalPath: '/packages',
    schemas: [breadcrumbSchema],
    bodyHtml,
  });
}

function renderPackageDetail({ req, pkg, relatedPackages }) {
  const highlights = safeJsonParse(pkg.highlights, []);
  const inclusions = safeJsonParse(pkg.inclusions, []);
  const exclusions = safeJsonParse(pkg.exclusions, []);
  const itinerary = safeJsonParse(pkg.itinerary, []);
  const user = req.user;

  const baseUrl = process.env.BASE_URL ? config.baseUrl : `${req.get('x-forwarded-proto') || req.protocol}://${req.get('host')}`;
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: pkg.title,
    description: pkg.meta_description,
    image: `${baseUrl}${pkg.image_url}`,
    touristType: pkg.category,
    offers: {
      '@type': 'Offer',
      price: pkg.price_per_person,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${baseUrl}/packages/${pkg.slug}`,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: pkg.rating,
      reviewCount: pkg.reviews_count,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Packages', item: `${baseUrl}/packages` },
      { '@type': 'ListItem', position: 3, name: pkg.title, item: `${baseUrl}/packages/${pkg.slug}` },
    ],
  };

  const defaultDate = new Date(Date.now() + 21 * 86400000).toISOString().split('T')[0];

  const bodyHtml = `
  <section class="pt-28 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    ${renderBreadcrumbs([
      { label: 'Home', href: '/' },
      { label: 'Holiday Packages', href: '/packages' },
      { label: pkg.title },
    ])}

    <!-- Hero Visual -->
    <div class="relative aspect-[21/9] min-h-[280px] sm:min-h-[380px] rounded-[2rem] overflow-hidden bg-ocean-950 shadow-elevated mb-10">
      <img src="${escapeHtml(pkg.image_url)}" alt="${escapeHtml(pkg.title + ' — ' + pkg.destination)}" width="1280" height="600" fetchpriority="high" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-t from-ocean-950/85 via-ocean-950/25 to-transparent"></div>
      <div class="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 text-white">
        <div class="flex flex-wrap items-center gap-2 mb-3">
          ${pkg.badge ? `<span class="px-3 py-1 rounded-full bg-coral-600 text-xs font-bold uppercase tracking-wider">${escapeHtml(pkg.badge)}</span>` : ''}
          <span class="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">${escapeHtml(pkg.category)}</span>
          <span class="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">${escapeHtml(pkg.duration_label)}</span>
        </div>
        <h1 class="font-display text-3xl sm:text-5xl font-bold leading-tight max-w-3xl mb-2">${escapeHtml(pkg.title)}</h1>
        <div class="flex flex-wrap items-center gap-4 text-sm text-ivory-100/90">
          <span class="inline-flex items-center gap-1.5">
            <svg class="w-4 h-4 text-amber-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-7-4.5-7-10.5A7 7 0 0119 10.5C19 16.5 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/></svg>
            ${escapeHtml(pkg.destination)}, ${escapeHtml(pkg.country)}
          </span>
          <span class="inline-flex items-center gap-1.5">
            ${renderStars(pkg.rating)}
            <strong>${Number(pkg.rating).toFixed(1)}</strong> (${Number(pkg.reviews_count)} reviews)
          </span>
          <span>Best Season: <strong>${escapeHtml(pkg.best_season)}</strong></span>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      <!-- Left Content -->
      <div class="lg:col-span-7 space-y-10">
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200/80 shadow-soft">
          <h2 class="font-display text-2xl font-bold text-ocean-950 mb-4">Trip Overview</h2>
          <p class="text-slate-600 leading-relaxed text-sm sm:text-base">${escapeHtml(pkg.description)}</p>

          <h3 class="font-bold text-ocean-950 text-base mt-7 mb-3">Signature Highlights</h3>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${highlights
              .map(
                (h) => `<li class="flex items-start gap-2.5 text-sm text-slate-700 bg-ivory-50 rounded-2xl p-3.5 border border-sand-200/60">
                  <span class="shrink-0 w-5 h-5 rounded-full bg-coral-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">✓</span>
                  <span>${escapeHtml(h)}</span>
                </li>`
              )
              .join('')}
          </ul>
        </div>

        <!-- Day-by-Day Itinerary -->
        <div class="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200/80 shadow-soft">
          <h2 class="font-display text-2xl font-bold text-ocean-950 mb-6">Day-by-Day Itinerary</h2>
          <ol class="relative border-l-2 border-sand-200 ml-3 space-y-6">
            ${itinerary
              .map(
                (item) => `<li class="pl-6 relative">
                  <span class="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-ocean-950 text-white text-[10px] font-bold flex items-center justify-center ring-4 ring-white">${escapeHtml(item.day)}</span>
                  <h3 class="font-bold text-ocean-950 text-base mb-1">Day ${escapeHtml(item.day)}: ${escapeHtml(item.title)}</h3>
                  <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(item.detail)}</p>
                </li>`
              )
              .join('')}
          </ol>
        </div>

        <!-- Inclusions / Exclusions -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div class="bg-emerald-50/70 rounded-3xl p-6 border border-emerald-200/70">
            <h3 class="font-bold text-emerald-950 text-base mb-4">What’s Included</h3>
            <ul class="space-y-2.5 text-sm text-emerald-900">
              ${inclusions.map((i) => `<li class="flex items-start gap-2"><span class="text-emerald-600 font-bold">✓</span><span>${escapeHtml(i)}</span></li>`).join('')}
            </ul>
          </div>
          <div class="bg-sand-50 rounded-3xl p-6 border border-sand-200/90">
            <h3 class="font-bold text-ocean-950 text-base mb-4">Not Included</h3>
            <ul class="space-y-2.5 text-sm text-slate-600">
              ${exclusions.map((e) => `<li class="flex items-start gap-2"><span class="text-slate-400 font-bold">–</span><span>${escapeHtml(e)}</span></li>`).join('')}
            </ul>
          </div>
        </div>
      </div>

      <!-- Sticky Live Booking Card -->
      <aside class="lg:col-span-5 lg:sticky lg:top-28">
        <div class="bg-white rounded-3xl border border-sand-200 shadow-elevated p-6 sm:p-7">
          <div class="flex items-baseline justify-between gap-3 pb-5 border-b border-sand-100">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Starting From</span>
              <div class="flex items-baseline gap-2">
                <span class="text-3xl font-extrabold text-ocean-950">${formatPrice(pkg.price_per_person)}</span>
                <span class="text-xs text-slate-500">/ guest</span>
              </div>
            </div>
            ${pkg.original_price > pkg.price_per_person ? `<span class="px-3 py-1 rounded-full bg-coral-50 text-coral-600 text-xs font-bold">Save ${formatPrice(pkg.original_price - pkg.price_per_person)}</span>` : ''}
          </div>

          <form
            id="booking-form"
            data-package-id="${pkg.id}"
            data-base-price="${pkg.price_per_person}"
            data-logged-in="${user ? 'true' : 'false'}"
            data-package-slug="${escapeHtml(pkg.slug)}"
            class="mt-5 space-y-4"
          >
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label for="book-date" class="form-label">Departure Date</label>
                <input id="book-date" name="travel_date" type="date" required value="${defaultDate}" min="${new Date().toISOString().split('T')[0]}" class="form-input" />
              </div>
              <div>
                <label for="book-class" class="form-label">Travel Tier</label>
                <select id="book-class" name="cabin_class" class="form-input cursor-pointer">
                  <option value="Economy">Essential (1.0×)</option>
                  <option value="Comfort" selected>Comfort (+18%)</option>
                  <option value="Luxury">Luxury Suite (+48%)</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label for="book-adults" class="form-label">Adults</label>
                <input id="book-adults" name="adults" type="number" min="1" max="${pkg.max_guests}" value="2" required class="form-input" />
              </div>
              <div>
                <label for="book-children" class="form-label">Children (35% off)</label>
                <input id="book-children" name="children" type="number" min="0" max="8" value="0" class="form-input" />
              </div>
            </div>

            <div>
              <span class="form-label mb-2 block">Optional Add-Ons</span>
              <div class="grid grid-cols-1 gap-2 text-xs">
                <label class="flex items-center justify-between gap-2 p-3 rounded-2xl border border-sand-200 hover:border-coral-500 cursor-pointer transition-colors">
                  <span class="flex items-center gap-2 font-semibold text-ocean-950"><input type="checkbox" name="addons" value="Airport Transfer" class="accent-coral-600" /> VIP Airport Transfer</span>
                  <span class="font-bold text-lagoon-700">+$85</span>
                </label>
                <label class="flex items-center justify-between gap-2 p-3 rounded-2xl border border-sand-200 hover:border-coral-500 cursor-pointer transition-colors">
                  <span class="flex items-center gap-2 font-semibold text-ocean-950"><input type="checkbox" name="addons" value="Travel Insurance" class="accent-coral-600" /> Full Travel Insurance</span>
                  <span class="font-bold text-lagoon-700">+$65 / guest</span>
                </label>
                <label class="flex items-center justify-between gap-2 p-3 rounded-2xl border border-sand-200 hover:border-coral-500 cursor-pointer transition-colors">
                  <span class="flex items-center gap-2 font-semibold text-ocean-950"><input type="checkbox" name="addons" value="Guided Tour" class="accent-coral-600" /> Private Local Guide Day</span>
                  <span class="font-bold text-lagoon-700">+$120</span>
                </label>
                <label class="flex items-center justify-between gap-2 p-3 rounded-2xl border border-sand-200 hover:border-coral-500 cursor-pointer transition-colors">
                  <span class="flex items-center gap-2 font-semibold text-ocean-950"><input type="checkbox" name="addons" value="Priority Flights Bundle" class="accent-coral-600" /> Round-Trip Flights Bundle</span>
                  <span class="font-bold text-lagoon-700">+$420</span>
                </label>
              </div>
            </div>

            ${
              user
                ? `<div class="pt-2 space-y-3">
                    <div>
                      <label for="book-name" class="form-label">Lead Traveler Name</label>
                      <input id="book-name" name="contact_name" type="text" required value="${escapeHtml(user.name)}" class="form-input" />
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label for="book-email" class="form-label">Email</label>
                        <input id="book-email" name="contact_email" type="email" required value="${escapeHtml(user.email)}" class="form-input" />
                      </div>
                      <div>
                        <label for="book-phone" class="form-label">Contact</label>
                        <input id="book-phone" name="contact_phone" type="text" required value="${escapeHtml(user.contact)}" class="form-input" />
                      </div>
                    </div>
                    <div>
                      <label for="book-notes" class="form-label">Special Requests (Optional)</label>
                      <textarea id="book-notes" name="special_requests" rows="2" placeholder="Honeymoon setup, dietary needs, window seats..." class="form-input"></textarea>
                    </div>
                  </div>`
                : `<div class="rounded-2xl bg-sand-50 border border-sand-200 p-4 text-xs text-slate-600">
                    Sign in or create a free account to complete your reservation and track confirmation codes inside your dashboard.
                  </div>`
            }

            <!-- Live Price Breakdown -->
            <div class="rounded-2xl bg-ocean-950 text-white p-4 space-y-1.5 text-sm">
              <div class="flex justify-between text-ivory-100/75 text-xs">
                <span>Travelers &amp; tier subtotal</span>
                <span id="price-subtotal">$0</span>
              </div>
              <div class="flex justify-between text-ivory-100/75 text-xs">
                <span>Selected add-ons</span>
                <span id="price-addons">$0</span>
              </div>
              <div class="flex justify-between items-baseline pt-2 border-t border-white/15">
                <span class="font-semibold">Estimated Total</span>
                <span id="price-total" class="text-2xl font-extrabold text-amber-300">$0</span>
              </div>
            </div>

            <button type="submit" id="booking-submit-btn" class="w-full btn-primary justify-center py-4 text-sm shadow-glow cursor-pointer">
              ${user ? 'Confirm Instant Booking' : 'Sign In to Book This Trip'}
            </button>
            <p class="text-center text-[11px] text-slate-400">Free cancellation / rescheduling up to 72 hours before departure.</p>
          </form>

          <!-- Confirmation Card (shown after booking) -->
          <div id="booking-confirmation" class="hidden mt-4 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
            <div class="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-3 text-xl">✓</div>
            <h3 class="font-display text-2xl font-bold text-emerald-950 mb-1">Booking Confirmed!</h3>
            <p class="text-xs text-emerald-800 mb-3">Confirmation Code: <strong id="conf-code" class="text-base tracking-wider"></strong></p>
            <p class="text-xs text-slate-600 mb-5" id="conf-summary"></p>
            <a href="/dashboard" class="btn-primary justify-center w-full">View in My Trips Dashboard</a>
          </div>
        </div>
      </aside>
    </div>

    ${
      relatedPackages.length
        ? `<div class="mt-20 pt-12 border-t border-sand-200">
            <h2 class="font-display text-3xl font-bold text-ocean-950 mb-8">You May Also Love</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">${relatedPackages.map((r, i) => renderPackageCard(r, i)).join('')}</div>
          </div>`
        : ''
    }
  </section>
  `;

  return renderLayout({
    req,
    title: pkg.meta_title,
    description: pkg.meta_description,
    keywords: pkg.meta_keywords,
    ogImage: pkg.image_url,
    canonicalPath: `/packages/${pkg.slug}`,
    schemas: [productSchema, breadcrumbSchema],
    bodyHtml,
    extraScripts: ['/js/booking.js'],
  });
}

module.exports = { renderPackagesCatalog, renderPackageDetail };
