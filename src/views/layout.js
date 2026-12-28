const { config, escapeHtml } = require('../config');
const { renderBrandLogo } = require('./components');

function buildOrganizationSchema(baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: 'TC Travel',
    alternateName: 'TC',
    url: baseUrl,
    logo: `${baseUrl}/images/logo.svg`,
    image: `${baseUrl}${config.defaultSeo.ogImage}`,
    description: config.defaultSeo.description,
    telephone: config.contactPhone,
    email: config.contactEmail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '450 Harbor Boulevard, Suite 800',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94105',
      addressCountry: 'US',
    },
    sameAs: [
      'https://www.instagram.com/tctravel',
      'https://twitter.com/tctravel',
      'https://www.linkedin.com/company/tctravel',
    ],
    priceRange: '$$ - $$$$',
  };
}

function buildWebSiteSchema(baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'TC Travel',
    url: baseUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/packages?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

function renderLayout({
  req,
  title = config.defaultSeo.title,
  description = config.defaultSeo.description,
  keywords = config.defaultSeo.keywords,
  ogImage = config.defaultSeo.ogImage,
  ogType = 'website',
  canonicalPath = '/',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  schemas = [],
  transparentHeader = false,
  readingProgress = false,
  bodyHtml = '',
  extraScripts = [],
}) {
  const proto = req?.get?.('x-forwarded-proto') || req?.protocol || 'http';
  const host = req?.get?.('host');
  const baseUrl = process.env.BASE_URL
    ? config.baseUrl
    : host
    ? `${proto}://${host}`.replace(/\/+$/, '')
    : config.baseUrl;

  const canonicalUrl = `${baseUrl}${canonicalPath.startsWith('/') ? canonicalPath : '/' + canonicalPath}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`;
  const user = req?.user || null;

  const allSchemas = [
    buildOrganizationSchema(baseUrl),
    buildWebSiteSchema(baseUrl),
    ...schemas,
  ];

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/packages', label: 'Destinations' },
    { href: '/blog', label: 'Travel Journal' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  const currentPath = req?.path || '/';

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="keywords" content="${escapeHtml(keywords)}" />
  <meta name="author" content="TC Travel" />
  <meta name="robots" content="${escapeHtml(robots)}" />
  <meta name="googlebot" content="${escapeHtml(robots)}" />
  <meta name="bingbot" content="${escapeHtml(robots)}" />
  <meta name="theme-color" content="#09212E" />
  <meta name="format-detection" content="telephone=no" />
  ${config.googleVerification ? `<meta name="google-site-verification" content="${escapeHtml(config.googleVerification)}" />` : ''}
  ${config.bingVerification ? `<meta name="msvalidate.01" content="${escapeHtml(config.bingVerification)}" />` : ''}

  <!-- Canonical & Localization -->
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <link rel="alternate" hreflang="en" href="${escapeHtml(canonicalUrl)}" />
  <link rel="alternate" hreflang="x-default" href="${escapeHtml(canonicalUrl)}" />

  <!-- Icons & Web Manifest -->
  <link rel="icon" type="image/svg+xml" href="/images/favicon.svg" />
  <link rel="apple-touch-icon" href="/images/favicon.svg" />
  <link rel="manifest" href="/site.webmanifest" />

  <!-- Open Graph (Facebook, LinkedIn, WhatsApp, Bing) -->
  <meta property="og:site_name" content="TC Travel" />
  <meta property="og:type" content="${escapeHtml(ogType)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="og:image" content="${escapeHtml(fullOgImage)}" />
  <meta property="og:image:alt" content="${escapeHtml(title)}" />
  <meta property="og:locale" content="en_US" />

  <!-- Twitter / X Cards -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(fullOgImage)}" />

  <!-- Performance Typography -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

  <!-- Stylesheet -->
  <link rel="stylesheet" href="/css/styles.css" />

  <!-- JSON-LD Structured Data -->
  ${allSchemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n  ')}
</head>
<body class="bg-ivory-50 text-ocean-950 font-sans antialiased overflow-x-hidden selection:bg-coral-600 selection:text-white">
  <a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:rounded-full focus:bg-ocean-950 focus:text-white focus:shadow-lg">Skip to main content</a>

  ${readingProgress ? `<div id="reading-progress-bar" class="fixed top-0 left-0 h-1 bg-gradient-to-r from-coral-600 via-amber-400 to-lagoon-600 z-[90] transition-[width] duration-75" style="width:0%"></div>` : ''}

  <!-- Top Ambient Loader Line -->
  <div id="page-progress" class="fixed top-0 left-0 right-0 h-0.5 bg-coral-600 scale-x-0 origin-left z-[100] transition-transform duration-300 pointer-events-none"></div>

  <!-- Navigation Header -->
  <header id="site-header" data-transparent="${transparentHeader ? 'true' : 'false'}" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${transparentHeader ? 'header-transparent' : 'header-solid'}">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
      <a href="/" class="group flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral-600 rounded-xl" aria-label="TC Travel Home">
        <span class="logo-dark-slot">${renderBrandLogo({ light: false })}</span>
        <span class="logo-light-slot">${renderBrandLogo({ light: true })}</span>
      </a>

      <nav class="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
        ${navLinks
          .map((l) => {
            const active = l.href === '/' ? currentPath === '/' : currentPath.startsWith(l.href);
            return `<a href="${l.href}" class="nav-link relative px-4 py-2 text-sm font-semibold rounded-full transition-colors ${active ? 'nav-active' : ''}">${escapeHtml(l.label)}</a>`;
          })
          .join('')}
      </nav>

      <div class="hidden lg:flex items-center gap-3 shrink-0">
        <button type="button" id="wishlist-open-btn" class="header-icon-btn relative w-10 h-10 rounded-full flex items-center justify-center transition-colors" aria-label="Saved trips">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>
          <span id="wishlist-count" class="hidden absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-coral-600 text-white text-[10px] font-bold flex items-center justify-center">0</span>
        </button>

        ${
          user
            ? `<a href="${user.role === 'admin' ? '/admin' : '/dashboard'}" class="header-outline-btn inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all">
                <span class="w-6 h-6 rounded-full bg-coral-600 text-white text-xs font-bold flex items-center justify-center">${escapeHtml(user.name.charAt(0).toUpperCase())}</span>
                <span>${user.role === 'admin' ? 'Admin' : escapeHtml(user.name.split(' ')[0])}</span>
              </a>
              <button type="button" data-logout-btn class="header-icon-btn px-3 py-2 rounded-full text-xs font-semibold transition-colors">Sign out</button>`
            : `<a href="/login" class="nav-link px-4 py-2 text-sm font-semibold rounded-full transition-colors">Log in</a>
               <a href="/register" class="btn-primary-sm shadow-glow">Join TC</a>`
        }
      </div>

      <!-- Mobile Menu Toggle -->
      <button type="button" id="mobile-menu-toggle" class="lg:hidden header-icon-btn w-10 h-10 rounded-full flex items-center justify-center" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
        <svg class="w-6 h-6 menu-open-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>
        <svg class="w-6 h-6 menu-close-icon hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>

    <!-- Mobile Drawer -->
    <div id="mobile-drawer" class="lg:hidden hidden bg-white/98 backdrop-blur-xl border-t border-sand-200 shadow-elevated px-4 py-6">
      <nav class="flex flex-col gap-1" aria-label="Mobile Navigation">
        ${navLinks
          .map((l) => `<a href="${l.href}" class="px-4 py-3 rounded-2xl text-base font-semibold text-ocean-950 hover:bg-sand-100 transition-colors">${escapeHtml(l.label)}</a>`)
          .join('')}
        <hr class="my-3 border-sand-200" />
        ${
          user
            ? `<a href="${user.role === 'admin' ? '/admin' : '/dashboard'}" class="px-4 py-3 rounded-2xl text-base font-semibold text-lagoon-700 hover:bg-sand-100">${user.role === 'admin' ? 'Admin Dashboard' : 'My Trips Dashboard'}</a>
               <button type="button" data-logout-btn class="text-left px-4 py-3 rounded-2xl text-base font-semibold text-coral-600 hover:bg-coral-50">Sign out</button>`
            : `<a href="/login" class="px-4 py-3 rounded-2xl text-base font-semibold text-ocean-950 hover:bg-sand-100">Log in</a>
               <a href="/register" class="mt-2 btn-primary justify-center">Create Free Account</a>`
        }
      </nav>
    </div>
  </header>

  <main id="main-content">
    ${bodyHtml}
  </main>

  <!-- Newsletter & Footer -->
  <footer class="bg-ocean-950 text-ivory-100 relative overflow-hidden mt-20">
    <!-- Decorative subtle globe arc -->
    <svg class="absolute -top-24 -right-24 w-[480px] h-[480px] text-white/[0.04] pointer-events-none" viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="90" stroke="currentColor" stroke-width="0.6" stroke-dasharray="3 5"/>
      <circle cx="100" cy="100" r="65" stroke="currentColor" stroke-width="0.6"/>
      <ellipse cx="100" cy="100" rx="90" ry="38" stroke="currentColor" stroke-width="0.6"/>
    </svg>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
      <!-- Newsletter Banner -->
      <div class="bg-gradient-to-br from-ocean-900 to-lagoon-900/90 border border-white/10 rounded-3xl p-6 sm:p-10 mb-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div class="max-w-xl">
          <span class="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300 mb-2">Insider Travel Dispatches</span>
          <h2 class="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mb-2">Unlock Secret Fares &amp; Seasonal Guides</h2>
          <p class="text-sm text-ivory-100/75">Join 48,000+ explorers receiving hand-picked travel deals, budget tips, and curated itineraries straight to their inbox.</p>
        </div>
        <form id="newsletter-form" class="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:min-w-[400px]">
          <label for="newsletter-email" class="sr-only">Email address</label>
          <input id="newsletter-email" name="email" type="email" required placeholder="you@example.com" class="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/55 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300" />
          <button type="submit" class="px-6 py-3.5 rounded-full bg-coral-600 hover:bg-coral-500 text-white font-bold text-sm transition-all duration-300 hover:shadow-glow whitespace-nowrap cursor-pointer">Subscribe Free</button>
        </form>
      </div>

      <!-- Links Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        <div>
          <a href="/" class="inline-block mb-4">${renderBrandLogo({ light: true })}</a>
          <p class="text-sm text-ivory-100/70 leading-relaxed mb-5">Curated holidays, boutique stays, and effortless bookings backed by transparent pricing and 24/7 human concierge support.</p>
          <div class="text-xs text-ivory-100/65 space-y-1.5">
            <p>${escapeHtml(config.hqAddress)}</p>
            <p><a href="mailto:${escapeHtml(config.contactEmail)}" class="hover:text-amber-300 transition-colors">${escapeHtml(config.contactEmail)}</a></p>
            <p><a href="tel:${escapeHtml(config.contactPhone.replace(/[^+\d]/g, ''))}" class="hover:text-amber-300 transition-colors">${escapeHtml(config.contactPhone)}</a></p>
          </div>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-amber-300 mb-4">Explore</h3>
          <ul class="space-y-2.5 text-sm text-ivory-100/80">
            <li><a href="/packages" class="hover:text-white transition-colors">All Holiday Packages</a></li>
            <li><a href="/packages?category=Honeymoon" class="hover:text-white transition-colors">Honeymoon Escapes</a></li>
            <li><a href="/packages?category=Beach" class="hover:text-white transition-colors">Beach &amp; Island Getaways</a></li>
            <li><a href="/packages?category=Mountain" class="hover:text-white transition-colors">Alpine &amp; Scenic Rail</a></li>
            <li><a href="/packages?category=Heritage" class="hover:text-white transition-colors">Heritage &amp; Culture</a></li>
            <li><a href="/blog" class="hover:text-white transition-colors">Travel Journal &amp; Guides</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-amber-300 mb-4">Company</h3>
          <ul class="space-y-2.5 text-sm text-ivory-100/80">
            <li><a href="/about" class="hover:text-white transition-colors">About TC Travel</a></li>
            <li><a href="/contact" class="hover:text-white transition-colors">Contact Concierge</a></li>
            <li><a href="/login" class="hover:text-white transition-colors">Member Sign In</a></li>
            <li><a href="/register" class="hover:text-white transition-colors">Create Account</a></li>
            <li><a href="/sitemap.xml" class="hover:text-white transition-colors">XML Sitemap</a></li>
            <li><a href="/robots.txt" class="hover:text-white transition-colors">Robots.txt</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-[0.18em] text-amber-300 mb-4">Legal &amp; Compliance</h3>
          <ul class="space-y-2.5 text-sm text-ivory-100/80">
            <li><a href="/terms" class="hover:text-white transition-colors">Terms &amp; Conditions</a></li>
            <li><a href="/privacy" class="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="/cookies" class="hover:text-white transition-colors">Cookie Policy</a></li>
            <li><a href="/gdpr" class="hover:text-white transition-colors">GDPR Compliance</a></li>
            <li><button type="button" id="open-cookie-settings" class="hover:text-amber-300 transition-colors text-left cursor-pointer">Manage Cookie Preferences</button></li>
          </ul>
          <div class="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-[11px] font-semibold text-emerald-300">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg>
            GDPR Ready &amp; SSL Secured
          </div>
        </div>
      </div>

      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-100/60">
        <p>&copy; ${new Date().getFullYear()} TC Travel. All rights reserved.</p>
        <p>Built for seamless exploration &amp; instant worldwide travel bookings.</p>
      </div>
    </div>
  </footer>

  <!-- Wishlist Slide-Over Drawer -->
  <div id="wishlist-drawer" class="fixed inset-0 z-[75] hidden" aria-hidden="true">
    <div class="wishlist-backdrop fixed inset-0 bg-ocean-950/50 backdrop-blur-sm"></div>
    <div class="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl p-6 flex flex-col transform translate-x-full transition-transform duration-300" id="wishlist-panel">
      <div class="flex items-center justify-between pb-4 border-b border-sand-200">
        <h2 class="font-display text-xl font-bold text-ocean-950">Saved Trips</h2>
        <button type="button" id="wishlist-close-btn" class="w-9 h-9 rounded-full hover:bg-sand-100 flex items-center justify-center text-ocean-900" aria-label="Close saved trips">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div id="wishlist-items" class="flex-1 overflow-y-auto py-4 space-y-3"></div>
      <a href="/packages" class="btn-primary justify-center mt-4">Browse More Trips</a>
    </div>
  </div>

  <!-- Cookie Consent Banner (GDPR Compliant) -->
  <div id="cookie-banner" class="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-[85] hidden" role="dialog" aria-labelledby="cookie-banner-title" aria-live="polite">
    <div class="bg-white/98 backdrop-blur-xl rounded-3xl border border-sand-200 shadow-2xl p-6">
      <div class="flex items-start gap-3 mb-3">
        <span class="shrink-0 w-10 h-10 rounded-2xl bg-coral-50 text-coral-600 flex items-center justify-center">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg>
        </span>
        <div>
          <h3 id="cookie-banner-title" class="font-bold text-ocean-950 text-base">Your Privacy Matters</h3>
          <p class="text-xs text-slate-600 leading-relaxed mt-1">TC Travel uses essential cookies to keep bookings working securely, plus optional analytics and preference cookies. Review our <a href="/cookies" class="underline text-lagoon-700">Cookie Policy</a> &amp; <a href="/gdpr" class="underline text-lagoon-700">GDPR Notice</a>.</p>
        </div>
      </div>
      <div class="flex flex-wrap gap-2 mt-4">
        <button type="button" id="cookie-accept-all" class="flex-1 min-w-[120px] px-4 py-2.5 rounded-full bg-ocean-950 hover:bg-coral-600 text-white text-xs font-bold transition-colors cursor-pointer">Accept All</button>
        <button type="button" id="cookie-reject-optional" class="flex-1 min-w-[120px] px-4 py-2.5 rounded-full bg-sand-100 hover:bg-sand-200 text-ocean-950 text-xs font-bold transition-colors cursor-pointer">Essential Only</button>
        <button type="button" id="cookie-customize-btn" class="w-full px-4 py-2 rounded-full text-xs font-semibold text-lagoon-700 hover:bg-sand-50 transition-colors cursor-pointer">Customize Preferences</button>
      </div>
    </div>
  </div>

  <!-- Cookie Preferences Modal -->
  <div id="cookie-modal" class="fixed inset-0 z-[95] hidden flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="cookie-modal-title">
    <div class="cookie-modal-backdrop fixed inset-0 bg-ocean-950/60 backdrop-blur-sm"></div>
    <div class="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between mb-4">
        <h3 id="cookie-modal-title" class="font-display text-2xl font-bold text-ocean-950">Cookie Preferences</h3>
        <button type="button" id="cookie-modal-close" class="w-9 h-9 rounded-full hover:bg-sand-100 flex items-center justify-center text-ocean-900" aria-label="Close cookie preferences">&times;</button>
      </div>
      <p class="text-sm text-slate-600 mb-6">Control which cookies TC Travel may store in your browser. Changes are logged with a randomized consent receipt in compliance with GDPR.</p>

      <div class="space-y-4">
        <label class="flex items-start justify-between gap-4 p-4 rounded-2xl bg-sand-50 border border-sand-200">
          <div>
            <span class="block font-bold text-sm text-ocean-950">Essential Cookies</span>
            <span class="block text-xs text-slate-500 mt-0.5">Required for login sessions, CSRF safety, and booking flow stability. Always active.</span>
          </div>
          <input type="checkbox" checked disabled class="mt-1 w-4 h-4 accent-ocean-950" />
        </label>

        <label class="flex items-start justify-between gap-4 p-4 rounded-2xl bg-white border border-sand-200 cursor-pointer hover:border-lagoon-600 transition-colors">
          <div>
            <span class="block font-bold text-sm text-ocean-950">Analytics Cookies</span>
            <span class="block text-xs text-slate-500 mt-0.5">Helps us understand which destinations and travel guides help visitors most.</span>
          </div>
          <input type="checkbox" id="consent-analytics" class="mt-1 w-4 h-4 accent-coral-600" />
        </label>

        <label class="flex items-start justify-between gap-4 p-4 rounded-2xl bg-white border border-sand-200 cursor-pointer hover:border-lagoon-600 transition-colors">
          <div>
            <span class="block font-bold text-sm text-ocean-950">Preference Cookies</span>
            <span class="block text-xs text-slate-500 mt-0.5">Remembers your saved trips, preferred cabin class, and filter selections.</span>
          </div>
          <input type="checkbox" id="consent-preferences" class="mt-1 w-4 h-4 accent-coral-600" />
        </label>

        <label class="flex items-start justify-between gap-4 p-4 rounded-2xl bg-white border border-sand-200 cursor-pointer hover:border-lagoon-600 transition-colors">
          <div>
            <span class="block font-bold text-sm text-ocean-950">Marketing Cookies</span>
            <span class="block text-xs text-slate-500 mt-0.5">Enables tailored seasonal fare alerts and personalized holiday offers.</span>
          </div>
          <input type="checkbox" id="consent-marketing" class="mt-1 w-4 h-4 accent-coral-600" />
        </label>
      </div>

      <div class="flex flex-wrap gap-3 mt-6">
        <button type="button" id="cookie-save-prefs" class="flex-1 btn-primary justify-center cursor-pointer">Save Preferences</button>
        <button type="button" id="cookie-modal-accept-all" class="px-5 py-3 rounded-full bg-sand-100 hover:bg-sand-200 text-ocean-950 text-sm font-bold transition-colors cursor-pointer">Accept All</button>
      </div>
    </div>
  </div>

  <!-- Back To Top with Circular Progress Ring -->
  <button type="button" id="back-to-top" class="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full bg-white text-ocean-950 shadow-elevated flex items-center justify-center opacity-0 pointer-events-none translate-y-4 transition-all duration-300 hover:scale-110 cursor-pointer" aria-label="Scroll back to top">
    <svg class="w-12 h-12 absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="none" stroke="#EFE8DA" stroke-width="2.5"/>
      <circle id="scroll-ring" cx="24" cy="24" r="21" fill="none" stroke="#D95D39" stroke-width="2.5" stroke-dasharray="132" stroke-dashoffset="132" stroke-linecap="round"/>
    </svg>
    <svg class="w-4 h-4 relative z-10" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg>
  </button>

  <!-- Toast Container -->
  <div id="toast-container" class="fixed top-24 right-4 z-[100] flex flex-col gap-2 max-w-sm pointer-events-none" aria-live="polite"></div>

  <script src="/js/app.js" defer></script>
  ${extraScripts.map((src) => `<script src="${src}" defer></script>`).join('\n  ')}
</body>
</html>`;
}

module.exports = { renderLayout };
