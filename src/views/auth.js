const { renderLayout } = require('./layout');
const { escapeHtml } = require('../config');

function renderLoginPage({ req, next = '/dashboard' }) {
  const bodyHtml = `
  <section class="pt-32 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-white border border-sand-200 shadow-elevated">
      <!-- Left Photo Panel -->
      <div class="hidden lg:flex lg:col-span-5 relative bg-ocean-950 text-white p-10 flex-col justify-between overflow-hidden">
        <img src="/images/dest-bali.jpg" alt="Ubud Bali rice terraces luxury getaway" class="absolute inset-0 w-full h-full object-cover opacity-55" />
        <div class="absolute inset-0 bg-gradient-to-t from-ocean-950/95 via-ocean-950/50 to-ocean-950/35"></div>
        <div class="relative z-10">
          <span class="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold uppercase tracking-widest text-amber-300">Welcome Back</span>
        </div>
        <div class="relative z-10">
          <h2 class="font-display text-3xl font-bold leading-tight mb-3">Your Next Horizon Awaits.</h2>
          <p class="text-sm text-ivory-100/80 leading-relaxed">Sign in to manage confirmed itineraries, access exclusive fares, or update your traveler profile.</p>
        </div>
      </div>

      <!-- Right Form -->
      <div class="lg:col-span-7 p-8 sm:p-12">
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mb-2">Sign in to TC Travel</h1>
        <p class="text-sm text-slate-500 mb-7">New here? <a href="/register" class="font-bold text-coral-600 hover:underline">Create a free traveler account</a>.</p>

        <div id="auth-error" class="hidden mb-5 px-4 py-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium" role="alert"></div>

        <form id="login-form" data-next="${escapeHtml(next)}" class="space-y-4">
          <div>
            <label for="login-email" class="form-label">Email Address</label>
            <input id="login-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com" class="form-input" />
          </div>
          <div>
            <label for="login-password" class="form-label">Password</label>
            <input id="login-password" name="password" type="password" required autocomplete="current-password" placeholder="Enter your password" class="form-input" />
          </div>
          <button type="submit" class="w-full btn-primary justify-center py-3.5 text-sm shadow-glow cursor-pointer mt-2">Sign In</button>
        </form>

        <div class="mt-8 p-4 rounded-2xl bg-sand-50 border border-sand-200 text-xs text-slate-600 space-y-1">
          <p class="font-bold text-ocean-950">Quick Demo Access:</p>
          <p><strong>Traveler:</strong> <code>traveler@tctravel.com</code> / <code>travel123</code></p>
          <p><strong>Admin Console:</strong> <code>admin@gmail.com</code> / <code>admin@123</code></p>
        </div>
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title: 'Sign In | TC Travel',
    description: 'Sign in to your TC Travel account to manage holiday bookings, itineraries, and preferences.',
    canonicalPath: '/login',
    robots: 'noindex, nofollow',
    bodyHtml,
    extraScripts: ['/js/auth.js'],
  });
}

function renderRegisterPage({ req }) {
  const bodyHtml = `
  <section class="pt-32 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-white border border-sand-200 shadow-elevated">
      <div class="hidden lg:flex lg:col-span-5 relative bg-ocean-950 text-white p-10 flex-col justify-between overflow-hidden">
        <img src="/images/dest-dubai.jpg" alt="Dubai desert dunes at sunset" class="absolute inset-0 w-full h-full object-cover opacity-55" />
        <div class="absolute inset-0 bg-gradient-to-t from-ocean-950/95 via-ocean-950/45 to-ocean-950/35"></div>
        <div class="relative z-10">
          <span class="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-bold uppercase tracking-widest text-amber-300">Join TC Travel</span>
        </div>
        <div class="relative z-10 space-y-3">
          <h2 class="font-display text-3xl font-bold leading-tight">Unlock Curated Journeys &amp; Member Perks.</h2>
          <ul class="text-sm text-ivory-100/85 space-y-2">
            <li>✓ Instant booking confirmation &amp; receipts</li>
            <li>✓ One-click cancellation &amp; printable itineraries</li>
            <li>✓ GDPR-compliant privacy &amp; full data control</li>
          </ul>
        </div>
      </div>

      <div class="lg:col-span-7 p-8 sm:p-12">
        <h1 class="font-display text-3xl sm:text-4xl font-bold text-ocean-950 mb-2">Create Traveler Account</h1>
        <p class="text-sm text-slate-500 mb-7">Already registered? <a href="/login" class="font-bold text-coral-600 hover:underline">Sign in here</a>.</p>

        <div id="auth-error" class="hidden mb-5 px-4 py-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium" role="alert"></div>

        <form id="register-form" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="reg-name" class="form-label">Full Name *</label>
              <input id="reg-name" name="name" type="text" required minlength="2" placeholder="Aarav Mehta" class="form-input" />
            </div>
            <div>
              <label for="reg-email" class="form-label">Email Address *</label>
              <input id="reg-email" name="email" type="email" required placeholder="aarav@example.com" class="form-input" />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="reg-contact" class="form-label">Contact Number *</label>
              <input id="reg-contact" name="contact" type="tel" required minlength="6" placeholder="+91 98765 43210" class="form-input" />
            </div>
            <div>
              <label for="reg-city" class="form-label">Nearest City *</label>
              <input id="reg-city" name="nearest_city" type="text" required minlength="2" placeholder="Mumbai" class="form-input" />
            </div>
          </div>

          <div>
            <label for="reg-address" class="form-label">Residential Address *</label>
            <input id="reg-address" name="address" type="text" required minlength="4" placeholder="14 Seaside Road, Bandra West" class="form-input" />
          </div>

          <div>
            <label for="reg-password" class="form-label">Password * (min. 6 characters)</label>
            <input id="reg-password" name="password" type="password" required minlength="6" autocomplete="new-password" placeholder="Create a strong password" class="form-input" />
          </div>

          <label class="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
            <input type="checkbox" required class="mt-0.5 accent-coral-600" />
            <span>I agree to TC Travel’s <a href="/terms" class="underline text-lagoon-700">Terms &amp; Conditions</a>, <a href="/privacy" class="underline text-lagoon-700">Privacy Policy</a>, and <a href="/gdpr" class="underline text-lagoon-700">GDPR Data Notice</a>.</span>
          </label>

          <button type="submit" class="w-full btn-primary justify-center py-3.5 text-sm shadow-glow cursor-pointer mt-2">Create My Account</button>
        </form>
      </div>
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title: 'Register | TC Travel',
    description: 'Create your free TC Travel account to book curated holidays and manage trips seamlessly.',
    canonicalPath: '/register',
    robots: 'noindex, nofollow',
    bodyHtml,
    extraScripts: ['/js/auth.js'],
  });
}

module.exports = { renderLoginPage, renderRegisterPage };
