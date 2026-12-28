const { renderLayout } = require('./layout');
const { renderBlogCard, renderBreadcrumbs, renderFaqAccordion, renderPackageCard } = require('./components');
const { escapeHtml, formatDate, safeJsonParse, config } = require('../config');

function renderBlogIndex({ req, blogs, selectedCategory = 'All' }) {
  const categories = ['All', ...new Set(blogs.map((b) => b.category))];
  const filtered = selectedCategory === 'All' ? blogs : blogs.filter((b) => b.category === selectedCategory);

  const baseUrl = process.env.BASE_URL ? config.baseUrl : `${req.get('x-forwarded-proto') || req.protocol}://${req.get('host')}`;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Travel Journal', item: `${baseUrl}/blog` },
    ],
  };

  const bodyHtml = `
  <section class="pt-32 pb-12 bg-gradient-to-b from-sand-100/80 to-ivory-50 border-b border-sand-200/70">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      ${renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Travel Journal & Blogs' }])}
      <div class="max-w-3xl">
        <span class="eyebrow">TC Travel Journal</span>
        <h1 class="font-display text-4xl sm:text-5xl font-bold text-ocean-950 tracking-tight leading-tight mb-3">Inspiring Guides, Itineraries &amp; Smart Travel Tips</h1>
        <p class="text-slate-600 text-sm sm:text-base">In-depth travel planning guides written by route specialists to help you travel further, spend smarter, and experience more.</p>
      </div>

      <div class="flex flex-wrap gap-2 mt-7">
        ${categories
          .map(
            (c) => `<a href="${c === 'All' ? '/blog' : `/blog?category=${encodeURIComponent(c)}`}" class="px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all ${selectedCategory === c ? 'bg-ocean-950 text-white border-ocean-950 shadow-soft' : 'bg-white text-ocean-900 border-sand-200 hover:border-coral-500'}">${escapeHtml(c)}</a>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      ${filtered.map((b, i) => renderBlogCard(b, i)).join('')}
    </div>
  </section>
  `;

  return renderLayout({
    req,
    title: 'TC Travel Blog | Destination Guides, Budget Hacks & Itineraries',
    description:
      'Read expert travel blogs on the best budget destinations for 2026, Santorini vs Amalfi honeymoon guides, 9-day Japan itineraries, Swiss Alps trains, and Iceland auroras.',
    keywords:
      'travel blog, budget travel tips 2026, Japan 9 day itinerary, Santorini vs Amalfi honeymoon, Swiss Alps rail guide, Iceland northern lights tips, packing checklist, TC Travel journal',
    canonicalPath: '/blog',
    schemas: [breadcrumbSchema],
    bodyHtml,
  });
}

function renderBlogDetail({ req, blog, relatedPackage, otherBlogs }) {
  const tags = safeJsonParse(blog.tags, []);
  const faqs = safeJsonParse(blog.faqs, []);
  const baseUrl = process.env.BASE_URL ? config.baseUrl : `${req.get('x-forwarded-proto') || req.protocol}://${req.get('host')}`;
  const fullUrl = `${baseUrl}/blog/${blog.slug}`;

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: { '@type': 'WebPage', '@id': fullUrl },
    headline: blog.title,
    description: blog.meta_description,
    image: `${baseUrl}${blog.image_url}`,
    datePublished: blog.published_at,
    dateModified: (blog.updated_at || blog.published_at).split(' ')[0],
    author: { '@type': 'Person', name: blog.author_name },
    publisher: {
      '@type': 'Organization',
      name: 'TC Travel',
      logo: { '@type': 'ImageObject', url: `${baseUrl}/images/logo.svg` },
    },
    keywords: blog.meta_keywords,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Travel Journal', item: `${baseUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: blog.title, item: fullUrl },
    ],
  };

  const schemas = [blogSchema, breadcrumbSchema];
  if (faqs.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  const bodyHtml = `
  <article class="pt-28 pb-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    ${renderBreadcrumbs([
      { label: 'Home', href: '/' },
      { label: 'Travel Journal', href: '/blog' },
      { label: blog.category },
    ])}

    <header class="mb-8">
      <div class="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 mb-4">
        <span class="px-3 py-1 rounded-full bg-coral-50 text-coral-600 uppercase tracking-wider font-bold">${escapeHtml(blog.category)}</span>
        <time datetime="${escapeHtml(blog.published_at)}">${escapeHtml(formatDate(blog.published_at))}</time>
        <span class="w-1 h-1 rounded-full bg-slate-300"></span>
        <span>${escapeHtml(blog.reading_time)}</span>
        <span class="w-1 h-1 rounded-full bg-slate-300"></span>
        <span>${Number(blog.views).toLocaleString()} reads</span>
      </div>

      <h1 class="font-display text-3xl sm:text-5xl font-bold text-ocean-950 leading-[1.12] tracking-tight mb-4">${escapeHtml(blog.title)}</h1>
      <p class="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">${escapeHtml(blog.excerpt)}</p>

      <div class="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-sand-200">
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-full bg-ocean-950 text-amber-300 font-display font-bold flex items-center justify-center text-lg">${escapeHtml(blog.author_name.charAt(0))}</div>
          <div>
            <p class="font-bold text-sm text-ocean-950">${escapeHtml(blog.author_name)}</p>
            <p class="text-xs text-slate-500">${escapeHtml(blog.author_role)}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs font-semibold text-slate-400 mr-1">Share:</span>
          <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(fullUrl)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-full bg-sand-100 hover:bg-ocean-950 hover:text-white text-xs font-bold transition-colors">X</a>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-full bg-sand-100 hover:bg-ocean-950 hover:text-white text-xs font-bold transition-colors">LinkedIn</a>
          <button type="button" data-copy-link="${escapeHtml(fullUrl)}" class="px-3 py-1.5 rounded-full bg-sand-100 hover:bg-coral-600 hover:text-white text-xs font-bold transition-colors cursor-pointer">Copy Link</button>
        </div>
      </div>
    </header>

    <figure class="aspect-[16/9] rounded-[2rem] overflow-hidden bg-ocean-950 shadow-elevated mb-10">
      <img src="${escapeHtml(blog.image_url)}" alt="${escapeHtml(blog.title)}" width="1280" height="720" fetchpriority="high" class="w-full h-full object-cover" />
    </figure>

    <!-- Rich SEO Article Content -->
    <div class="prose-travel">
      ${blog.content}
    </div>

    <!-- Tags -->
    ${
      tags.length
        ? `<div class="mt-10 pt-6 border-t border-sand-200 flex flex-wrap items-center gap-2">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">Topics:</span>
            ${tags.map((t) => `<span class="px-3 py-1 rounded-full bg-white border border-sand-200 text-xs font-semibold text-ocean-900">#${escapeHtml(t)}</span>`).join('')}
          </div>`
        : ''
    }

    <!-- Article FAQs -->
    ${
      faqs.length
        ? `<section class="mt-12">
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-ocean-950 mb-5">Frequently Asked Questions</h2>
            ${renderFaqAccordion(faqs)}
          </section>`
        : ''
    }

    <!-- Related Bookable Package CTA -->
    ${
      relatedPackage
        ? `<section class="mt-14 bg-sand-100/80 rounded-3xl p-6 sm:p-8 border border-sand-200">
            <span class="eyebrow">Turn This Guide Into a Trip</span>
            <h2 class="font-display text-2xl font-bold text-ocean-950 mb-5">Recommended TC Travel Package</h2>
            <div class="max-w-md">${renderPackageCard(relatedPackage, 0)}</div>
          </section>`
        : ''
    }
  </article>

  ${
    otherBlogs.length
      ? `<section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 border-t border-sand-200">
          <h2 class="font-display text-3xl font-bold text-ocean-950 mb-8 mt-6">Continue Reading</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">${otherBlogs.map((o, i) => renderBlogCard(o, i)).join('')}</div>
        </section>`
      : ''
  }
  `;

  return renderLayout({
    req,
    title: blog.meta_title,
    description: blog.meta_description,
    keywords: blog.meta_keywords,
    ogImage: blog.image_url,
    ogType: 'article',
    canonicalPath: `/blog/${blog.slug}`,
    readingProgress: true,
    schemas,
    bodyHtml,
  });
}

module.exports = { renderBlogIndex, renderBlogDetail };
