const { escapeHtml, formatPrice, formatDate, safeJsonParse } = require('../config');

function renderBrandLogo({ light = false, size = 'md' } = {}) {
  const heightClass = size === 'lg' ? 'h-11' : size === 'sm' ? 'h-8' : 'h-9';
  const src = light ? '/images/logo-light.svg' : '/images/logo.svg';
  return `<img src="${src}" alt="TC Travel — Curated Travel Booking" width="160" height="42" class="${heightClass} w-auto select-none transition-transform duration-300 group-hover:scale-[1.03]" />`;
}

function renderStars(rating = 4.9) {
  const full = Math.round(Number(rating));
  let html = '<span class="inline-flex items-center gap-0.5 text-amber-500" aria-label="Rated ' + escapeHtml(rating) + ' out of 5 stars">';
  for (let i = 0; i < 5; i++) {
    html += `<svg class="w-3.5 h-3.5 ${i < full ? 'fill-current' : 'fill-slate-200'}" viewBox="0 0 20 20" aria-hidden="true"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.448a1 1 0 00-1.175 0l-3.367 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.05 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z"/></svg>`;
  }
  html += '</span>';
  return html;
}

function renderBreadcrumbs(items = []) {
  if (!items.length) return '';
  return `
  <nav aria-label="Breadcrumb" class="mb-6">
    <ol class="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-slate-500">
      ${items
        .map((item, idx) => {
          const isLast = idx === items.length - 1;
          return `<li class="flex items-center gap-2">
            ${
              isLast || !item.href
                ? `<span class="text-ocean-900 font-semibold" aria-current="page">${escapeHtml(item.label)}</span>`
                : `<a href="${escapeHtml(item.href)}" class="hover:text-coral-600 transition-colors">${escapeHtml(item.label)}</a>
                   <svg class="w-3.5 h-3.5 text-slate-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>`
            }
          </li>`;
        })
        .join('')}
    </ol>
  </nav>`;
}

function renderPackageCard(pkg, idx = 0) {
  const discountPct =
    pkg.original_price && pkg.original_price > pkg.price_per_person
      ? Math.round(((pkg.original_price - pkg.price_per_person) / pkg.original_price) * 100)
      : 0;

  return `
  <article class="pkg-card group relative flex flex-col bg-white rounded-3xl overflow-hidden border border-sand-200/80 shadow-soft hover:shadow-elevated transition-all duration-500 reveal tilt-card" style="transition-delay: ${Math.min(idx * 65, 320)}ms" data-category="${escapeHtml(pkg.category)}">
    <div class="relative aspect-[16/10] overflow-hidden bg-ocean-950">
      <a href="/packages/${escapeHtml(pkg.slug)}" class="block w-full h-full" aria-label="View ${escapeHtml(pkg.title)}">
        <img
          src="${escapeHtml(pkg.image_url)}"
          alt="${escapeHtml(pkg.destination + ', ' + pkg.country + ' — ' + pkg.title)}"
          width="640"
          height="400"
          loading="lazy"
          decoding="async"
          class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </a>
      <div class="absolute inset-0 bg-gradient-to-t from-ocean-950/65 via-transparent to-ocean-950/15 pointer-events-none"></div>

      <div class="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
        ${pkg.badge ? `<span class="px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-white/95 text-ocean-950 backdrop-blur-md shadow-sm">${escapeHtml(pkg.badge)}</span>` : ''}
        ${discountPct > 0 ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-coral-600 text-white shadow-sm">-${discountPct}%</span>` : ''}
      </div>

      <button
        type="button"
        class="wishlist-btn absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-ocean-900 flex items-center justify-center shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-110"
        data-slug="${escapeHtml(pkg.slug)}"
        data-title="${escapeHtml(pkg.title)}"
        aria-label="Save ${escapeHtml(pkg.title)} to wishlist"
      >
        <svg class="w-4 h-4 heart-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>
      </button>

      <div class="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-white text-xs font-medium pointer-events-none">
        <span class="inline-flex items-center gap-1.5 backdrop-blur-sm bg-ocean-950/45 px-2.5 py-1 rounded-full">
          <svg class="w-3.5 h-3.5 text-amber-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-7-4.5-7-10.5A7 7 0 0119 10.5C19 16.5 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/></svg>
          ${escapeHtml(pkg.destination)}, ${escapeHtml(pkg.country)}
        </span>
        <span class="backdrop-blur-sm bg-ocean-950/45 px-2.5 py-1 rounded-full">${escapeHtml(pkg.duration_label)}</span>
      </div>
    </div>

    <div class="flex flex-col flex-1 p-5 sm:p-6">
      <div class="flex items-center justify-between gap-2 mb-2.5">
        <span class="text-[11px] font-bold uppercase tracking-[0.14em] text-lagoon-700">${escapeHtml(pkg.category)}</span>
        <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-ocean-900">
          ${renderStars(pkg.rating)}
          <span>${Number(pkg.rating).toFixed(1)}</span>
          <span class="text-slate-400 font-normal">(${Number(pkg.reviews_count)})</span>
        </span>
      </div>

      <h3 class="font-display text-xl font-bold text-ocean-950 leading-snug mb-2 group-hover:text-coral-600 transition-colors">
        <a href="/packages/${escapeHtml(pkg.slug)}">${escapeHtml(pkg.title)}</a>
      </h3>

      <p class="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-5">${escapeHtml(pkg.short_description)}</p>

      <div class="mt-auto pt-4 border-t border-sand-100 flex items-end justify-between gap-3">
        <div>
          <span class="block text-[11px] uppercase tracking-wider text-slate-400 font-medium">From per guest</span>
          <div class="flex items-baseline gap-2">
            <span class="text-2xl font-extrabold text-ocean-950 tracking-tight">${formatPrice(pkg.price_per_person)}</span>
            ${pkg.original_price > pkg.price_per_person ? `<span class="text-xs text-slate-400 line-through">${formatPrice(pkg.original_price)}</span>` : ''}
          </div>
        </div>
        <a href="/packages/${escapeHtml(pkg.slug)}" class="btn-primary-sm inline-flex items-center gap-1.5 shrink-0">
          <span>Explore</span>
          <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6"/></svg>
        </a>
      </div>
    </div>
  </article>`;
}

function renderBlogCard(blog, idx = 0) {
  const tags = safeJsonParse(blog.tags, []);
  return `
  <article class="group flex flex-col bg-white rounded-3xl overflow-hidden border border-sand-200/80 shadow-soft hover:shadow-elevated transition-all duration-500 reveal" style="transition-delay: ${Math.min(idx * 65, 320)}ms">
    <a href="/blog/${escapeHtml(blog.slug)}" class="relative aspect-[16/10] overflow-hidden bg-ocean-950 block" aria-label="Read ${escapeHtml(blog.title)}">
      <img
        src="${escapeHtml(blog.image_url)}"
        alt="${escapeHtml(blog.title)}"
        width="640"
        height="400"
        loading="lazy"
        decoding="async"
        class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-white/95 text-ocean-950 backdrop-blur-md shadow-sm">${escapeHtml(blog.category)}</span>
    </a>
    <div class="flex flex-col flex-1 p-5 sm:p-6">
      <div class="flex items-center gap-3 text-xs text-slate-500 mb-3">
        <time datetime="${escapeHtml(blog.published_at)}">${escapeHtml(formatDate(blog.published_at))}</time>
        <span class="w-1 h-1 rounded-full bg-slate-300"></span>
        <span>${escapeHtml(blog.reading_time)}</span>
      </div>
      <h3 class="font-display text-xl font-bold text-ocean-950 leading-snug mb-2.5 group-hover:text-coral-600 transition-colors">
        <a href="/blog/${escapeHtml(blog.slug)}">${escapeHtml(blog.title)}</a>
      </h3>
      <p class="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-5">${escapeHtml(blog.excerpt)}</p>
      <div class="mt-auto pt-4 border-t border-sand-100 flex items-center justify-between gap-2">
        <span class="text-xs font-semibold text-ocean-900">By ${escapeHtml(blog.author_name)}</span>
        <a href="/blog/${escapeHtml(blog.slug)}" class="inline-flex items-center gap-1 text-xs font-bold text-lagoon-700 group-hover:text-coral-600 transition-colors">
          Read Guide
          <svg class="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6"/></svg>
        </a>
      </div>
    </div>
  </article>`;
}

function renderFaqAccordion(faqs = []) {
  if (!faqs.length) return '';
  return `
  <div class="space-y-3 faq-group">
    ${faqs
      .map(
        (faq, idx) => `
      <div class="faq-item bg-white rounded-2xl border border-sand-200/90 overflow-hidden transition-shadow hover:shadow-soft">
        <button type="button" class="faq-trigger w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span class="font-semibold text-ocean-950 text-sm sm:text-base">${escapeHtml(faq.q)}</span>
          <span class="faq-icon shrink-0 w-8 h-8 rounded-full bg-sand-100 text-ocean-900 flex items-center justify-center transition-transform duration-300 ${idx === 0 ? 'rotate-45 bg-coral-600 text-white' : ''}">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 5v14M5 12h14"/></svg>
          </span>
        </button>
        <div class="faq-panel ${idx === 0 ? 'open' : ''}">
          <div class="faq-panel-inner px-5 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed">${escapeHtml(faq.a)}</div>
        </div>
      </div>`
      )
      .join('')}
  </div>`;
}

module.exports = {
  renderBrandLogo,
  renderStars,
  renderBreadcrumbs,
  renderPackageCard,
  renderBlogCard,
  renderFaqAccordion,
};
