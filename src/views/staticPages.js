const { renderLayout } = require('./layout');
const { renderBreadcrumbs } = require('./components');
const { config, escapeHtml } = require('../config');

function renderAboutPage(req) {
  const bodyHtml = `
  <section class="pt-32 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'About TC Travel' }])}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-6 space-y-5">
        <span class="eyebrow">Our Story</span>
        <h1 class="font-display text-4xl sm:text-5xl font-bold text-ocean-950 leading-tight">Crafted by Travelers Who Believe Every Mile Should Feel Effortless.</h1>
        <p class="text-slate-600 leading-relaxed">TC Travel was founded with a simple conviction: planning a dream escape should feel as inspiring as arriving there. Rather than drowning travelers in thousands of generic listings, our curators handpick boutique stays, seamless transfers, and unforgettable local experiences across 65+ destinations.</p>
        <p class="text-slate-600 leading-relaxed">From caldera cave suites in Santorini to first-class Swiss panoramic trains and private Ubud jungle villas, every TC Travel itinerary is backed by transparent pricing, instant booking confirmation, and real human concierge support.</p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="/packages" class="btn-primary shadow-glow">Browse Destinations</a>
          <a href="/blog" class="px-6 py-3.5 rounded-full bg-white border border-sand-200 hover:border-coral-500 text-ocean-950 font-bold text-sm transition-colors">Read Our Journal</a>
        </div>
      </div>
      <div class="lg:col-span-6">
        <div class="aspect-[16/11] rounded-[2rem] overflow-hidden shadow-elevated bg-ocean-950">
          <img src="/images/blog-travel-guide.jpg" alt="Scenic European coastal train travel curated by TC Travel" width="960" height="660" class="w-full h-full object-cover" />
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
      <div class="bg-white rounded-3xl p-7 border border-sand-200 shadow-soft">
        <h2 class="font-display text-2xl font-bold text-ocean-950 mb-2">Responsible Travel</h2>
        <p class="text-sm text-slate-600 leading-relaxed">We prioritize locally owned boutique stays, licensed heritage guides, and low-impact scenic rail corridors over overcrowded mass tourism.</p>
      </div>
      <div class="bg-white rounded-3xl p-7 border border-sand-200 shadow-soft">
        <h2 class="font-display text-2xl font-bold text-ocean-950 mb-2">Transparent Pricing</h2>
        <p class="text-sm text-slate-600 leading-relaxed">No drip-pricing surprises at checkout. Every inclusion, optional add-on, and tax summary is shown live before you confirm.</p>
      </div>
      <div class="bg-white rounded-3xl p-7 border border-sand-200 shadow-soft">
        <h2 class="font-display text-2xl font-bold text-ocean-950 mb-2">Privacy by Design</h2>
        <p class="text-sm text-slate-600 leading-relaxed">GDPR-ready consent management, clear legal policies, and direct data export/deletion workflows keep you in full control.</p>
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title: 'About TC Travel | Our Story, Mission & Travel Philosophy',
    description: 'Discover the story behind TC Travel — our mission to craft transparent, curated holiday packages backed by boutique partners and 24/7 human concierge support.',
    keywords: 'about TC Travel, boutique travel agency, curated tour operator, responsible travel company',
    canonicalPath: '/about',
    bodyHtml,
  });
}

function renderContactPage(req) {
  const bodyHtml = `
  <section class="pt-32 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Contact Concierge' }])}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div class="lg:col-span-5 space-y-6">
        <span class="eyebrow">24/7 Support Desk</span>
        <h1 class="font-display text-4xl sm:text-5xl font-bold text-ocean-950 leading-tight">Plan With a Real Specialist</h1>
        <p class="text-slate-600 text-sm sm:text-base leading-relaxed">Need help customizing a honeymoon, adding regional flights, or planning a family group itinerary? Send us a note and our team will respond promptly.</p>
        <div class="space-y-4 text-sm text-ocean-900 bg-white rounded-3xl p-6 border border-sand-200 shadow-soft">
          <div><span class="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Headquarters</span>${escapeHtml(config.hqAddress)}</div>
          <div><span class="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Concierge</span><a href="mailto:${escapeHtml(config.contactEmail)}" class="font-semibold text-lagoon-700 hover:underline">${escapeHtml(config.contactEmail)}</a></div>
          <div><span class="block text-[11px] font-bold uppercase tracking-wider text-slate-400">Direct Phone</span><a href="tel:${escapeHtml(config.contactPhone.replace(/[^+\d]/g, ''))}" class="font-semibold text-lagoon-700 hover:underline">${escapeHtml(config.contactPhone)}</a></div>
        </div>
      </div>

      <div class="lg:col-span-7 bg-white rounded-3xl border border-sand-200 shadow-elevated p-7 sm:p-10">
        <h2 class="font-display text-2xl font-bold text-ocean-950 mb-5">Send an Inquiry</h2>
        <form id="contact-form" class="space-y-4">
          <input type="hidden" name="type" value="contact" />
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="c-name" class="form-label">Full Name *</label>
              <input id="c-name" name="name" type="text" required placeholder="Your name" class="form-input" />
            </div>
            <div>
              <label for="c-email" class="form-label">Email Address *</label>
              <input id="c-email" name="email" type="email" required placeholder="you@example.com" class="form-input" />
            </div>
          </div>
          <div>
            <label for="c-subject" class="form-label">Subject *</label>
            <input id="c-subject" name="subject" type="text" required placeholder="Custom Honeymoon / Group Booking / Support" class="form-input" />
          </div>
          <div>
            <label for="c-msg" class="form-label">Message *</label>
            <textarea id="c-msg" name="message" rows="5" required placeholder="Tell us your preferred destination, travel dates, and guest count..." class="form-input"></textarea>
          </div>
          <button type="submit" class="btn-primary shadow-glow cursor-pointer">Send Message</button>
          <p id="contact-status" class="text-sm font-semibold text-emerald-700 hidden"></p>
        </form>
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title: 'Contact TC Travel | 24/7 Concierge & Custom Trip Planning',
    description: 'Contact TC Travel specialists for custom holiday itineraries, honeymoon advice, group bookings, or reservation support anytime.',
    keywords: 'contact TC Travel, travel agency support, custom vacation planning, 24/7 travel concierge',
    canonicalPath: '/contact',
    bodyHtml,
  });
}

function renderNotFoundPage(req) {
  const bodyHtml = `
  <section class="pt-36 pb-24 max-w-2xl mx-auto px-4 text-center">
    <span class="font-display text-7xl sm:text-8xl font-bold text-coral-600 block mb-3">404</span>
    <h1 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mb-3">Looks Like You Wandered Off the Map</h1>
    <p class="text-slate-600 text-sm sm:text-base mb-8">The page you are searching for has moved or does not exist. Let’s get you back on course toward your next destination.</p>
    <div class="flex flex-wrap justify-center gap-3">
      <a href="/" class="btn-primary shadow-glow">Back to Home</a>
      <a href="/packages" class="px-6 py-3.5 rounded-full bg-white border border-sand-200 hover:border-coral-500 text-ocean-950 font-bold text-sm transition-colors">Explore Packages</a>
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title: 'Page Not Found (404) | TC Travel',
    description: 'The requested page could not be found on TC Travel.',
    canonicalPath: req.path || '/404',
    robots: 'noindex, follow',
    bodyHtml,
  });
}

module.exports = { renderAboutPage, renderContactPage, renderNotFoundPage };
