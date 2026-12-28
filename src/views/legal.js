const { renderLayout } = require('./layout');
const { renderBreadcrumbs } = require('./components');
const { config } = require('../config');

function renderLegalShell({ req, title, description, keywords, canonicalPath, eyebrow, heading, updated = 'December 2026', contentHtml }) {
  const bodyHtml = `
  <section class="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: heading }])}
    <header class="mb-10 pb-6 border-b border-sand-200">
      <span class="eyebrow">${eyebrow}</span>
      <h1 class="font-display text-4xl sm:text-5xl font-bold text-ocean-950 leading-tight mb-3">${heading}</h1>
      <p class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Updated: ${updated} · Effective Immediately</p>
    </header>
    <div class="prose-travel bg-white rounded-3xl border border-sand-200/80 shadow-soft p-7 sm:p-12">
      ${contentHtml}
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title,
    description,
    keywords,
    canonicalPath,
    bodyHtml,
  });
}

function renderTermsPage(req) {
  return renderLegalShell({
    req,
    title: 'Terms & Conditions | TC Travel',
    description: 'Read the Terms and Conditions governing holiday bookings, payments, cancellations, traveler responsibilities, and use of TC Travel services.',
    keywords: 'TC Travel terms and conditions, travel booking terms, cancellation policy, holiday reservation rules',
    canonicalPath: '/terms',
    eyebrow: 'Legal Documentation',
    heading: 'Terms & Conditions',
    contentHtml: `
      <p>Welcome to <strong>TC Travel</strong>. By accessing our website, creating a member account, or booking any holiday package, you agree to be bound by the following Terms &amp; Conditions.</p>
      <h2>1. Bookings &amp; Confirmations</h2>
      <p>All travel reservations submitted through TC Travel generate a unique confirmation code (e.g., <code>TC-XXXXXX</code>). Package rates reflect availability at the time of booking and include listed hotel stays, breakfasts, transfers, and guided experiences explicitly stated on the package detail page.</p>
      <h2>2. Pricing &amp; Transparency</h2>
      <p>Prices are quoted in US Dollars (USD) per guest unless otherwise noted. Optional add-ons such as airport transfers, travel insurance, or flight bundles are itemized transparently prior to reservation confirmation.</p>
      <h2>3. Cancellations &amp; Rescheduling</h2>
      <ul>
        <li>Cancellations requested <strong>72 hours or more</strong> before the scheduled departure date qualify for flexible modification or penalty-free cancellation via your traveler dashboard.</li>
        <li>Requests made within 72 hours of departure may incur supplier fees from partner hotels, rail operators, or excursion hosts.</li>
      </ul>
      <h2>4. Traveler Documentation</h2>
      <p>Travelers are responsible for holding valid passports (minimum 6 months validity beyond return), entry visas, health certifications, and adequate travel insurance required by destination authorities.</p>
      <h2>5. Account Security</h2>
      <p>You agree to maintain accurate contact information (name, email, phone, address, and nearest city) and keep your account credentials confidential. TC Travel reserves the right to suspend accounts involved in fraudulent activity.</p>
      <h2>6. Limitation of Liability</h2>
      <p>While TC Travel partners exclusively with vetted hospitality and excursion suppliers, we are not liable for delays, cancellations, or disruptions resulting from force majeure events including severe weather, strikes, airspace closures, or government advisories.</p>
      <h2>7. Contact</h2>
      <p>For questions about these Terms, contact us at <a href="mailto:${config.contactEmail}">${config.contactEmail}</a>.</p>
    `,
  });
}

function renderPrivacyPage(req) {
  return renderLegalShell({
    req,
    title: 'Privacy Policy | TC Travel',
    description: 'Learn how TC Travel collects, uses, stores, and protects your personal information when booking trips or browsing our website.',
    keywords: 'TC Travel privacy policy, personal data protection, travel booking privacy, data security policy',
    canonicalPath: '/privacy',
    eyebrow: 'Data Protection',
    heading: 'Privacy Policy',
    contentHtml: `
      <p><strong>TC Travel</strong> respects your privacy and is committed to protecting personal data collected across our website, booking flows, and concierge channels.</p>
      <h2>1. Information We Collect</h2>
      <ul>
        <li><strong>Account Data:</strong> Full name, email address, contact telephone number, residential address, nearest city, and hashed password credentials.</li>
        <li><strong>Booking Data:</strong> Selected destination, travel dates, passenger counts, cabin tier, optional add-ons, and special travel requests.</li>
        <li><strong>Communication Data:</strong> Contact inquiries, GDPR requests, and optional newsletter subscriptions.</li>
        <li><strong>Technical &amp; Consent Data:</strong> Session cookies, cookie consent selections, and anonymous browser metadata used purely for security and compliance auditing.</li>
      </ul>
      <h2>2. How We Use Your Information</h2>
      <p>We process your data solely to fulfill travel reservations, issue confirmation receipts, provide 24/7 concierge support, maintain account authentication, and — with your explicit consent — send curated seasonal travel guides or fare alerts.</p>
      <h2>3. Data Sharing</h2>
      <p>We never sell your personal information. Necessary reservation details are shared exclusively with trusted fulfillment partners (hotels, transfer providers, and tour operators) required to execute your itinerary.</p>
      <h2>4. Retention &amp; Security</h2>
      <p>Account and booking records are stored in a secured SQLite database behind HttpOnly signed session cookies and HTTPS transport encryption in production environments. We retain records only for as long as needed to fulfill bookings and legal accounting obligations.</p>
      <h2>5. Your Rights</h2>
      <p>You may inspect, update, export, or request permanent deletion of your personal data anytime by editing your <a href="/dashboard">Dashboard</a> or submitting a request via our <a href="/gdpr">GDPR Compliance Portal</a>.</p>
    `,
  });
}

function renderCookiesPage(req) {
  return renderLegalShell({
    req,
    title: 'Cookie Policy | TC Travel',
    description: 'Understand the essential, analytics, preference, and marketing cookies used on TC Travel and how to manage or withdraw your consent anytime.',
    keywords: 'TC Travel cookie policy, cookie consent settings, browser cookies travel site, manage cookies',
    canonicalPath: '/cookies',
    eyebrow: 'Transparency & Control',
    heading: 'Cookie Policy',
    contentHtml: `
      <p>This Cookie Policy explains how <strong>TC Travel</strong> uses cookies and similar browser storage technologies when you visit our website.</p>
      <h2>1. Categories of Cookies We Use</h2>
      <table>
        <thead>
          <tr><th>Category</th><th>Purpose</th><th>Duration</th><th>Required</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Essential</strong></td><td>Signed login session (<code>tc_session</code>), CSRF safety, and core booking stability.</td><td>Up to 7 days</td><td>Yes</td></tr>
          <tr><td><strong>Preferences</strong></td><td>Remembers saved wishlist trips, sorting selections, and consent banner choices.</td><td>12 months</td><td>Optional</td></tr>
          <tr><td><strong>Analytics</strong></td><td>Helps measure blog readership and popular destinations to improve content.</td><td>12 months</td><td>Optional</td></tr>
          <tr><td><strong>Marketing</strong></td><td>Enables tailored seasonal destination offers and fare notifications.</td><td>6 months</td><td>Optional</td></tr>
        </tbody>
      </table>
      <h2>2. Managing Your Consent</h2>
      <p>When you first visit TC Travel, you can accept all cookies, keep essential cookies only, or customize each optional category. You may change or withdraw your consent at any moment using the button below or the <em>Manage Cookie Preferences</em> link in the footer.</p>
      <p><button type="button" onclick="document.getElementById('open-cookie-settings')?.click()" class="btn-primary cursor-pointer">Open Cookie Preferences</button></p>
    `,
  });
}

function renderGdprPage(req) {
  return renderLegalShell({
    req,
    title: 'GDPR Compliance & Data Rights | TC Travel',
    description: 'Review TC Travel’s GDPR compliance framework, lawful processing bases, data protection commitments, and submit a Data Subject Access Request online.',
    keywords: 'TC Travel GDPR compliance, data subject rights, right to erasure, GDPR travel agency, data protection officer',
    canonicalPath: '/gdpr',
    eyebrow: 'European Data Privacy',
    heading: 'GDPR Compliance',
    contentHtml: `
      <p><strong>TC Travel</strong> adheres to the principles of the EU General Data Protection Regulation (GDPR) and UK GDPR for every traveler worldwide, regardless of country of residence.</p>
      <h2>1. Lawful Basis for Processing</h2>
      <ul>
        <li><strong>Contractual Necessity (Art. 6(1)(b)):</strong> Processing reservations, itineraries, and account logins requested by you.</li>
        <li><strong>Explicit Consent (Art. 6(1)(a)):</strong> Optional analytics/marketing cookies and newsletter subscriptions.</li>
        <li><strong>Legal Obligation (Art. 6(1)(c)):</strong> Maintaining mandatory invoicing and booking records.</li>
        <li><strong>Legitimate Interests (Art. 6(1)(f)):</strong> Fraud prevention and platform reliability.</li>
      </ul>
      <h2>2. Your Eight GDPR Rights</h2>
      <ul>
        <li>Right to be informed about how we collect and process data.</li>
        <li>Right of access to a copy of your stored personal data.</li>
        <li>Right to rectification of inaccurate profile details (available directly in your Dashboard).</li>
        <li>Right to erasure (“Right to be Forgotten”).</li>
        <li>Right to restrict processing &amp; right to data portability (JSON/CSV export).</li>
        <li>Right to object to direct marketing and automated profiling.</li>
      </ul>
      <h2>3. Submit a Data Subject Request (DSAR)</h2>
      <p>Use the secure form below to request a data export, rectification, or permanent account erasure. All requests receive a response within 30 calendar days (typically within 48 hours).</p>
      <form id="gdpr-form" class="not-prose mt-6 space-y-4 bg-ivory-50 p-6 rounded-2xl border border-sand-200">
        <input type="hidden" name="type" value="gdpr" />
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="gdpr-name" class="form-label">Full Name *</label>
            <input id="gdpr-name" name="name" type="text" required class="form-input" placeholder="Your full name" />
          </div>
          <div>
            <label for="gdpr-email" class="form-label">Account Email *</label>
            <input id="gdpr-email" name="email" type="email" required class="form-input" placeholder="you@example.com" />
          </div>
        </div>
        <div>
          <label for="gdpr-subject" class="form-label">Request Type *</label>
          <select id="gdpr-subject" name="subject" class="form-input cursor-pointer">
            <option>Right of Access (Data Export)</option>
            <option>Right to Erasure (Delete Account Data)</option>
            <option>Right to Rectification (Update Records)</option>
            <option>Withdraw Marketing Consent</option>
          </select>
        </div>
        <div>
          <label for="gdpr-msg" class="form-label">Details *</label>
          <textarea id="gdpr-msg" name="message" rows="3" required class="form-input" placeholder="Briefly describe your data request..."></textarea>
        </div>
        <button type="submit" class="btn-primary cursor-pointer">Submit GDPR Request</button>
        <p id="gdpr-status" class="text-xs font-semibold text-emerald-700 hidden"></p>
      </form>
    `,
  });
}

module.exports = { renderTermsPage, renderPrivacyPage, renderCookiesPage, renderGdprPage };
