const { renderLayout } = require('./layout');
const { renderPackageCard, renderBlogCard, renderFaqAccordion } = require('./components');
const { escapeHtml } = require('../config');

const HOME_FAQS = [
  {
    q: 'How does booking a travel package with TC Travel work?',
    a: 'Choose any destination, customize your travel dates, traveler count, cabin class, and optional add-ons (like airport transfers or insurance), and submit your booking for instant confirmation with a unique TC-XXXXXX booking reference.',
  },
  {
    q: 'Are flights, hotels, and airport transfers included?',
    a: 'Every TC Travel package clearly lists what is included — typically boutique 4- to 5-star accommodation, daily breakfasts, private transfers, and signature guided experiences. Optional flight bundles and insurance can be added at checkout.',
  },
  {
    q: 'Can I modify or cancel my booking online?',
    a: 'Yes! Sign in to your TC Travel dashboard anytime to view your itinerary, download or print your booking receipt, or cancel eligible bookings in a single click.',
  },
  {
    q: 'How does TC Travel protect my personal data under GDPR?',
    a: 'We collect only the information needed to fulfill your trips and account, honor granular cookie consent preferences, and support full data access, export, and deletion requests through our GDPR Compliance portal.',
  },
];

const TESTIMONIALS = [
  {
    quote: 'TC Travel planned our Santorini honeymoon down to the sunset catamaran champagne toast. Every transfer waited on time, and the caldera cave suite left us speechless.',
    name: 'Ananya & Rohan Kulkarni',
    trip: 'Santorini Cliffside Escape',
    location: 'Mumbai, India',
  },
  {
    quote: 'We rode first-class across the Swiss Alps without touching a single confusing timetable app. Easily the smoothest international booking experience our family has ever had.',
    name: 'Marcus & Claire Vance',
    trip: 'Swiss Alps Rail Grand Tour',
    location: 'Toronto, Canada',
  },
  {
    quote: 'Found their Kyoto budget blog on Google, booked the 9-day itinerary two weeks later, and saved nearly $600 compared to piecing together hotels and rail tickets separately.',
    name: 'Sophia Bennett',
    trip: 'Kyoto & Tokyo Discovery',
    location: 'London, UK',
  },
];

function renderHomePage({ req, featuredPackages, allPackages, latestBlogs }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const categories = [
    { name: 'All', label: 'All Escapes', icon: '✦' },
    { name: 'Honeymoon', label: 'Honeymoon', icon: '♥' },
    { name: 'Beach', label: 'Beach & Islands', icon: '≈' },
    { name: 'Mountain', label: 'Alps & Peaks', icon: '△' },
    { name: 'Heritage', label: 'Heritage', icon: '❖' },
    { name: 'Adventure', label: 'Adventure', icon: '↗' },
    { name: 'Luxury', label: 'Luxury', icon: '◆' },
  ];

  const marqueeItems = [
    'Santorini · Greece',
    'Ubud · Bali',
    'Interlaken · Switzerland',
    'Kyoto · Japan',
    'North Malé Atoll · Maldives',
    'Positano · Italy',
    'Udaipur · Rajasthan',
    'Reykjavik · Iceland',
    'Dubai · UAE',
  ];

  const bodyHtml = `
  <!-- HERO SECTION -->
  <section class="relative min-h-[94vh] flex items-end lg:items-center pt-28 pb-16 lg:pb-24 overflow-hidden bg-ocean-950">
    <!-- Parallax Hero Photography -->
    <div class="hero-bg-wrap absolute inset-0 overflow-hidden">
      <img
        src="/images/hero-santorini.jpg"
        alt="Santorini cliffside villas overlooking the golden hour Aegean Sea — TC Travel"
        width="1600"
        height="900"
        fetchpriority="high"
        decoding="async"
        class="hero-bg-img w-full h-full object-cover object-center scale-105"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-ocean-950/92 via-ocean-950/48 to-ocean-950/42"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-ocean-950/88 via-ocean-950/38 to-transparent"></div>
    </div>

    <!-- Animated Flight-Path SVG Arc -->
    <svg class="hidden md:block absolute top-24 right-0 w-[52%] h-[68%] pointer-events-none opacity-80" viewBox="0 0 600 420" fill="none" aria-hidden="true">
      <path id="hero-flight-path" d="M60 320 C180 120, 390 80, 540 165" stroke="rgba(246,193,119,0.5)" stroke-width="2" stroke-dasharray="6 8" stroke-linecap="round"/>
      <circle cx="60" cy="320" r="5" fill="#D95D39"/>
      <circle cx="60" cy="320" r="12" stroke="#D95D39" stroke-opacity="0.45" stroke-width="1.5" class="pulse-ring"/>
      <circle cx="540" cy="165" r="5" fill="#F6C177"/>
      <circle cx="540" cy="165" r="12" stroke="#F6C177" stroke-opacity="0.45" stroke-width="1.5" class="pulse-ring"/>
      <!-- Animated gliding paper-plane -->
      <g class="flight-glider">
        <path d="M-8 -5 L10 0 L-8 5 L-4 0 Z" fill="#FFF8EC"/>
      </g>
    </svg>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="max-w-3xl">
        <div class="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-ivory-50 text-xs font-semibold tracking-[0.14em] uppercase mb-6">
          <span class="w-2 h-2 rounded-full bg-amber-300 animate-pulse"></span>
          <span>Award-Winning Travel Booking · 2026 Collection</span>
        </div>

        <h1 class="hero-stagger font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.06] tracking-tight mb-5">
          Where Every Horizon Becomes <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-coral-300 to-amber-300 italic">Your Story.</span>
        </h1>

        <p class="hero-stagger text-base sm:text-lg text-ivory-100/85 leading-relaxed max-w-2xl mb-9">
          Discover hand-curated holiday packages, overwater sanctuaries, scenic alpine trains, and cultural escapes with transparent pricing and instant booking confirmation.
        </p>
      </div>

      <!-- Floating Glassmorphic Search Bar -->
      <form action="/packages" method="GET" class="hero-stagger bg-white/95 backdrop-blur-xl rounded-3xl p-3 sm:p-4 shadow-2xl border border-white/40 max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center" role="search" aria-label="Search travel packages">
        <div class="lg:col-span-4 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-ivory-50/80 border border-sand-200/80 focus-within:border-coral-500 transition-colors">
          <svg class="w-5 h-5 text-coral-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 12a7.5 7.5 0 0012.15 4.65z"/></svg>
          <div class="w-full">
            <label for="hero-q" class="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Destination</label>
            <input id="hero-q" name="q" type="text" placeholder="Santorini, Bali, Japan, Alps..." class="w-full bg-transparent text-sm font-semibold text-ocean-950 placeholder:text-slate-400 focus:outline-none" />
          </div>
        </div>

        <div class="lg:col-span-3 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-ivory-50/80 border border-sand-200/80 focus-within:border-coral-500 transition-colors">
          <svg class="w-5 h-5 text-lagoon-700 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 3v4M17 3v4M5 6h14a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"/></svg>
          <div class="w-full">
            <label for="hero-date" class="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Travel Month</label>
            <input id="hero-date" name="date" type="date" class="w-full bg-transparent text-sm font-semibold text-ocean-950 focus:outline-none" />
          </div>
        </div>

        <div class="lg:col-span-3 flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-ivory-50/80 border border-sand-200/80 focus-within:border-coral-500 transition-colors">
          <svg class="w-5 h-5 text-amber-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h10M4 17h6"/></svg>
          <div class="w-full">
            <label for="hero-cat" class="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Trip Style</label>
            <select id="hero-cat" name="category" class="w-full bg-transparent text-sm font-semibold text-ocean-950 focus:outline-none cursor-pointer">
              <option value="All">All Styles</option>
              <option value="Honeymoon">Honeymoon</option>
              <option value="Beach">Beach &amp; Island</option>
              <option value="Mountain">Mountains &amp; Rail</option>
              <option value="Heritage">Heritage &amp; Culture</option>
              <option value="Adventure">Adventure</option>
              <option value="Luxury">Luxury Villas</option>
            </select>
          </div>
        </div>

        <div class="lg:col-span-2">
          <button type="submit" class="w-full btn-primary justify-center py-4 text-sm shadow-glow cursor-pointer">
            <span>Search Trips</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6"/></svg>
          </button>
        </div>
      </form>

      <!-- Trust Strip -->
      <div class="hero-stagger mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-semibold text-ivory-100/85">
        <span class="inline-flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center">✓</span> Best Price Guarantee</span>
        <span class="inline-flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center">✓</span> Instant Confirmation</span>
        <span class="inline-flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center">✓</span> 24/7 Concierge Support</span>
        <span class="inline-flex items-center gap-2"><span class="w-5 h-5 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center">✓</span> Free 72-Hr Rescheduling</span>
      </div>
    </div>
  </section>

  <!-- SEAMLESS MARQUEE STRIP -->
  <div class="bg-ocean-950 border-y border-white/10 py-4 overflow-hidden select-none" aria-hidden="true">
    <div class="marquee-track flex items-center gap-10 whitespace-nowrap text-ivory-100/75 text-xs font-bold uppercase tracking-[0.22em]">
      ${[...marqueeItems, ...marqueeItems]
        .map((m) => `<span class="inline-flex items-center gap-3"><span class="text-coral-500">✦</span>${escapeHtml(m)}</span>`)
        .join('')}
    </div>
  </div>

  <!-- ANIMATED KPI COUNTERS -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 pt-16 pb-8">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      <div class="reveal bg-white rounded-3xl p-6 border border-sand-200/80 shadow-soft text-center">
        <span class="block font-display text-3xl sm:text-4xl font-bold text-ocean-950 counter" data-target="48" data-suffix="K+">0</span>
        <span class="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mt-1.5">Happy Travelers</span>
      </div>
      <div class="reveal bg-white rounded-3xl p-6 border border-sand-200/80 shadow-soft text-center" style="transition-delay:80ms">
        <span class="block font-display text-3xl sm:text-4xl font-bold text-lagoon-700 counter" data-target="65" data-suffix="+">0</span>
        <span class="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mt-1.5">Global Destinations</span>
      </div>
      <div class="reveal bg-white rounded-3xl p-6 border border-sand-200/80 shadow-soft text-center" style="transition-delay:160ms">
        <span class="block font-display text-3xl sm:text-4xl font-bold text-coral-600 counter" data-target="4.9" data-decimals="1" data-suffix="/5">0</span>
        <span class="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mt-1.5">Verified Guest Rating</span>
      </div>
      <div class="reveal bg-white rounded-3xl p-6 border border-sand-200/80 shadow-soft text-center" style="transition-delay:240ms">
        <span class="block font-display text-3xl sm:text-4xl font-bold text-ocean-950 counter" data-target="24" data-suffix="/7">0</span>
        <span class="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 mt-1.5">Human Concierge</span>
      </div>
    </div>
  </section>

  <!-- FEATURED DESTINATIONS WITH INTERACTIVE CATEGORY PILLS -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14" id="destinations">
    <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
      <div class="reveal max-w-2xl">
        <span class="eyebrow">Signature Collection</span>
        <h2 class="section-heading">Handpicked Holiday Packages for Every Explorer</h2>
        <p class="text-slate-600 mt-3 text-sm sm:text-base">Filter by your travel mood below or explore our full curated catalog with instant price breakdowns.</p>
      </div>
      <a href="/packages" class="reveal inline-flex items-center gap-2 text-sm font-bold text-ocean-950 hover:text-coral-600 transition-colors shrink-0">
        View all ${allPackages.length} packages
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6"/></svg>
      </a>
    </div>

    <!-- Filter Pills -->
    <div class="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar" role="tablist" aria-label="Filter travel packages by category">
      ${categories
        .map(
          (c, i) => `<button type="button" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" data-filter-cat="${escapeHtml(c.name)}" class="filter-pill shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-300 cursor-pointer ${i === 0 ? 'bg-ocean-950 text-white border-ocean-950 shadow-soft' : 'bg-white text-ocean-900 border-sand-200 hover:border-coral-500'}">
            <span>${c.icon}</span>
            <span>${escapeHtml(c.label)}</span>
          </button>`
        )
        .join('')}
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7" id="home-packages-grid">
      ${allPackages.map((p, i) => renderPackageCard(p, i)).join('')}
    </div>
  </section>

  <!-- WHY TC TRAVEL — EDITORIAL BENTO BAND -->
  <section class="bg-sand-100/70 border-y border-sand-200/80 py-20 my-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-14 reveal">
        <span class="eyebrow">The TC Difference</span>
        <h2 class="section-heading">Travel Smarter, Deeper &amp; Completely Stress-Free</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="reveal bg-white rounded-3xl p-8 border border-sand-200/80 shadow-soft hover:shadow-elevated transition-all duration-300">
          <div class="w-12 h-12 rounded-2xl bg-coral-50 text-coral-600 flex items-center justify-center mb-5">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8-4.9-3.6h6.1z"/></svg>
          </div>
          <h3 class="font-display text-xl font-bold text-ocean-950 mb-2">Vetted Boutique Stays</h3>
          <p class="text-sm text-slate-600 leading-relaxed">Every cave suite, jungle pool villa, and alpine chalet is personally reviewed for location, comfort, hospitality, and authentic local charm.</p>
        </div>

        <div class="reveal bg-ocean-950 text-white rounded-3xl p-8 shadow-elevated relative overflow-hidden" style="transition-delay:90ms">
          <div class="w-12 h-12 rounded-2xl bg-white/10 text-amber-300 flex items-center justify-center mb-5">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <h3 class="font-display text-xl font-bold text-white mb-2">Zero Hidden Surprises</h3>
          <p class="text-sm text-ivory-100/80 leading-relaxed">Live transparent pricing before you commit. Taxes, transfers, breakfasts, and optional add-ons are itemized upfront with instant booking confirmation.</p>
        </div>

        <div class="reveal bg-white rounded-3xl p-8 border border-sand-200/80 shadow-soft hover:shadow-elevated transition-all duration-300" style="transition-delay:180ms">
          <div class="w-12 h-12 rounded-2xl bg-lagoon-50 text-lagoon-700 flex items-center justify-center mb-5">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z"/></svg>
          </div>
          <h3 class="font-display text-xl font-bold text-ocean-950 mb-2">Real Human Concierge</h3>
          <p class="text-sm text-slate-600 leading-relaxed">Flight delay? Last-minute anniversary dinner? Our travel specialists stay on call 24/7 before departure and throughout your entire journey.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div class="text-center max-w-2xl mx-auto mb-12 reveal">
      <span class="eyebrow">Traveler Voices</span>
      <h2 class="section-heading">Loved by Explorers Worldwide</h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      ${TESTIMONIALS.map(
        (t, idx) => `
        <blockquote class="reveal bg-white rounded-3xl p-7 border border-sand-200/80 shadow-soft flex flex-col justify-between" style="transition-delay:${idx * 80}ms">
          <div>
            <div class="text-amber-500 text-sm tracking-widest mb-4" aria-label="5 out of 5 stars">★★★★★</div>
            <p class="text-sm sm:text-[15px] text-ocean-900 leading-relaxed italic mb-6">“${escapeHtml(t.quote)}”</p>
          </div>
          <footer class="pt-4 border-t border-sand-100">
            <cite class="not-italic font-bold text-ocean-950 text-sm block">${escapeHtml(t.name)}</cite>
            <span class="text-xs text-lagoon-700 font-semibold">${escapeHtml(t.trip)}</span>
            <span class="text-xs text-slate-400"> · ${escapeHtml(t.location)}</span>
          </footer>
        </blockquote>`
      ).join('')}
    </div>
  </section>

  <!-- SEO BLOGS / TRAVEL JOURNAL -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
      <div class="reveal max-w-2xl">
        <span class="eyebrow">TC Travel Journal</span>
        <h2 class="section-heading">Expert Travel Guides, Tips &amp; Itineraries</h2>
        <p class="text-slate-600 mt-2 text-sm sm:text-base">Actionable advice on budget destinations, honeymoon planning, packing checklists, and scenic routes.</p>
      </div>
      <a href="/blog" class="reveal inline-flex items-center gap-2 text-sm font-bold text-ocean-950 hover:text-coral-600 transition-colors shrink-0">
        All travel guides
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6"/></svg>
      </a>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
      ${latestBlogs.map((b, i) => renderBlogCard(b, i)).join('')}
    </div>
  </section>

  <!-- FAQ SECTION -->
  <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div class="text-center mb-10 reveal">
      <span class="eyebrow">Questions Answered</span>
      <h2 class="section-heading">Frequently Asked Questions</h2>
    </div>
    <div class="reveal">
      ${renderFaqAccordion(HOME_FAQS)}
    </div>
  </section>

  <!-- FINAL CTA -->
  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
    <div class="reveal relative rounded-[2rem] overflow-hidden bg-ocean-950 text-white p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 shadow-2xl">
      <img src="/images/dest-amalfi.jpg" alt="Amalfi Coast Mediterranean getaway" loading="lazy" width="1280" height="720" class="absolute inset-0 w-full h-full object-cover opacity-35" />
      <div class="absolute inset-0 bg-gradient-to-r from-ocean-950/95 via-ocean-950/75 to-ocean-950/45"></div>
      <div class="relative z-10 max-w-2xl">
        <span class="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-300 mb-2">Start Your Journey</span>
        <h2 class="font-display text-3xl sm:text-4xl font-bold leading-tight mb-3">Ready to Trade Ordinary Weekends for Unforgettable Horizons?</h2>
        <p class="text-sm sm:text-base text-ivory-100/85">Create your free TC Travel account in under 30 seconds to save itineraries, manage bookings, and unlock member-only fares.</p>
      </div>
      <div class="relative z-10 flex flex-wrap gap-3 shrink-0">
        <a href="/register" class="btn-primary shadow-glow">Create Free Account</a>
        <a href="/packages" class="px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white font-bold text-sm transition-all">Explore Packages</a>
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title: 'TC Travel | Book Holiday Packages, Resorts, Flights & Curated Tours',
    description:
      'Discover and book curated holiday packages, honeymoon getaways, beach villas, scenic alpine rail tours, and adventure trips with TC Travel. Instant confirmation & 24/7 concierge.',
    keywords:
      'TC Travel, travel booking web app, holiday packages 2026, cheap international vacation deals, honeymoon packages, luxury resorts booking, Santorini tour, Bali retreat, Japan itinerary, Swiss Alps rail tour, adventure travel, online travel agency',
    canonicalPath: '/',
    transparentHeader: true,
    schemas: [faqSchema],
    bodyHtml,
  });
}

module.exports = { renderHomePage };
