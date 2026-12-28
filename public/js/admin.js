(() => {
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  const fmt = (n) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number(n) || 0);

  // Tab switching
  const tabs = document.querySelectorAll('[data-admin-tab]');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.adminTab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.className = `admin-tab px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
          active
            ? 'bg-ocean-950 text-white shadow-soft'
            : 'bg-white text-ocean-900 border border-sand-200 hover:border-coral-500'
        }`;
      });
      document.querySelectorAll('.admin-panel').forEach((p) => p.classList.add('hidden'));
      document.getElementById(`tab-${target}`)?.classList.remove('hidden');
      if (target === 'bookings') loadBookings();
      if (target === 'packages') loadPackages();
      if (target === 'blogs') loadBlogs();
      if (target === 'users') loadUsers();
      if (target === 'inquiries') loadInquiries();
    });
  });

  const drawChart = (rows) => {
    const canvas = document.getElementById('revenue-chart');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (!rows.length) return;
    const max = Math.max(...rows.map((r) => Number(r.revenue) || 0), 100);
    const barW = Math.min(72, (w - 80) / rows.length - 20);
    const baseY = h - 38;
    const colors = ['#D95D39', '#0B7A75', '#09212E', '#D97706', '#6366F1'];

    rows.forEach((row, i) => {
      const x = 50 + i * ((w - 80) / rows.length) + 12;
      const barH = Math.max(8, ((Number(row.revenue) || 0) / max) * (h - 86));
      const y = baseY - barH;
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, [10, 10, 0, 0]);
      ctx.fill();

      ctx.fillStyle = '#09212E';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fmt(row.revenue), x + barW / 2, y - 8);

      ctx.fillStyle = '#64748b';
      ctx.font = '600 11px sans-serif';
      ctx.fillText(row.region, x + barW / 2, baseY + 18);
    });
  };

  const loadOverview = async () => {
    const res = await fetch('/api/admin/overview');
    if (!res.ok) return;
    const { stats, revenueByRegion } = await res.json();
    const cards = [
      ['Total Revenue', fmt(stats.totalRevenue), 'text-coral-600'],
      ['Total Bookings', stats.totalBookings, 'text-ocean-950'],
      ['Registered Travelers', stats.totalUsers, 'text-lagoon-700'],
      ['SEO Blog Reads', Number(stats.totalBlogViews).toLocaleString(), 'text-amber-600'],
    ];
    document.getElementById('admin-kpi-grid').innerHTML = cards
      .map(
        ([label, value, color]) => `<div class="bg-white rounded-3xl p-5 border border-sand-200 shadow-soft">
          <span class="block text-xs font-bold uppercase tracking-wider text-slate-400">${label}</span>
          <span class="block font-display text-3xl font-bold mt-1 ${color}">${value}</span>
        </div>`
      )
      .join('');
    document.getElementById('stat-consents').textContent = stats.consentCount;
    document.getElementById('stat-subs').textContent = stats.subscribers;
    drawChart(revenueByRegion);
  };

  const loadBookings = async () => {
    const res = await fetch('/api/admin/bookings');
    const { bookings } = await res.json();
    document.getElementById('admin-bookings-body').innerHTML = bookings
      .map(
        (b) => `<tr>
          <td class="px-5 py-3.5 font-bold text-lagoon-700 whitespace-nowrap">${esc(b.booking_code)}</td>
          <td class="px-5 py-3.5"><div class="font-semibold text-ocean-950">${esc(b.contact_name)}</div><div class="text-xs text-slate-400">${esc(b.contact_email)}</div></td>
          <td class="px-5 py-3.5">${esc(b.package_title)}</td>
          <td class="px-5 py-3.5 whitespace-nowrap">${esc(b.travel_date)}</td>
          <td class="px-5 py-3.5 whitespace-nowrap">${b.adults}A${b.children ? ` ${b.children}C` : ''}</td>
          <td class="px-5 py-3.5 font-bold">${fmt(b.total_price)}</td>
          <td class="px-5 py-3.5">
            <select data-status-id="${b.id}" class="text-xs font-bold rounded-full px-3 py-1.5 bg-sand-50 border border-sand-200 cursor-pointer">
              ${['pending', 'confirmed', 'completed', 'cancelled']
                .map((s) => `<option value="${s}" ${b.status === s ? 'selected' : ''}>${s}</option>`)
                .join('')}
            </select>
          </td>
        </tr>`
      )
      .join('');

    document.querySelectorAll('[data-status-id]').forEach((sel) => {
      sel.addEventListener('change', async () => {
        await fetch(`/api/admin/bookings/${sel.dataset.statusId}/status`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: sel.value }),
        });
        window.tcToast('Booking status updated.', 'success');
        loadOverview();
      });
    });
  };

  const loadPackages = async () => {
    const res = await fetch('/api/admin/packages');
    const { packages } = await res.json();
    document.getElementById('admin-packages-body').innerHTML = packages
      .map(
        (p) => `<tr>
          <td class="px-5 py-3.5"><a href="/packages/${esc(p.slug)}" class="font-bold text-ocean-950 hover:text-coral-600">${esc(p.title)}</a><div class="text-xs text-slate-400">${esc(p.destination)}, ${esc(p.country)}</div></td>
          <td class="px-5 py-3.5">${esc(p.category)}</td>
          <td class="px-5 py-3.5">${esc(p.region)}</td>
          <td class="px-5 py-3.5 font-bold">${fmt(p.price_per_person)}</td>
          <td class="px-5 py-3.5">★ ${Number(p.rating).toFixed(1)}</td>
          <td class="px-5 py-3.5"><button type="button" data-del-pkg="${p.id}" class="text-xs font-bold text-rose-600 hover:underline cursor-pointer">Delete</button></td>
        </tr>`
      )
      .join('');

    document.querySelectorAll('[data-del-pkg]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Delete this package?')) return;
        await fetch(`/api/admin/packages/${btn.dataset.delPkg}`, { method: 'DELETE' });
        window.tcToast('Package deleted.', 'info');
        loadPackages();
      });
    });
  };

  const loadBlogs = async () => {
    const res = await fetch('/api/admin/blogs');
    const { blogs } = await res.json();
    document.getElementById('admin-blogs-body').innerHTML = blogs
      .map(
        (b) => `<tr>
          <td class="px-5 py-3.5"><a href="/blog/${esc(b.slug)}" class="font-bold text-ocean-950 hover:text-coral-600">${esc(b.title)}</a></td>
          <td class="px-5 py-3.5">${esc(b.category)}</td>
          <td class="px-5 py-3.5 whitespace-nowrap">${esc(b.published_at)}</td>
          <td class="px-5 py-3.5 font-bold">${Number(b.views).toLocaleString()}</td>
          <td class="px-5 py-3.5"><button type="button" data-del-blog="${b.id}" class="text-xs font-bold text-rose-600 hover:underline cursor-pointer">Delete</button></td>
        </tr>`
      )
      .join('');

    document.querySelectorAll('[data-del-blog]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Delete this blog post?')) return;
        await fetch(`/api/admin/blogs/${btn.dataset.delBlog}`, { method: 'DELETE' });
        window.tcToast('Blog deleted.', 'info');
        loadBlogs();
      });
    });
  };

  const loadUsers = async () => {
    const res = await fetch('/api/admin/users');
    const { users } = await res.json();
    document.getElementById('admin-users-body').innerHTML = users
      .map(
        (u) => `<tr>
          <td class="px-5 py-3.5 font-bold text-ocean-950">${esc(u.name)}</td>
          <td class="px-5 py-3.5">${esc(u.email)}</td>
          <td class="px-5 py-3.5 whitespace-nowrap">${esc(u.contact)}</td>
          <td class="px-5 py-3.5">${esc(u.nearest_city)}</td>
          <td class="px-5 py-3.5 max-w-[180px] truncate">${esc(u.address)}</td>
          <td class="px-5 py-3.5"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${u.role === 'admin' ? 'bg-coral-50 text-coral-600' : 'bg-sand-100 text-ocean-900'}">${esc(u.role)}</span></td>
          <td class="px-5 py-3.5 font-bold">${u.booking_count}</td>
        </tr>`
      )
      .join('');
  };

  const loadInquiries = async () => {
    const res = await fetch('/api/admin/inquiries');
    const { inquiries, subscribers } = await res.json();
    document.getElementById('admin-inquiries-body').innerHTML = inquiries.length
      ? inquiries
          .map(
            (q) => `<tr>
              <td class="px-5 py-3.5"><span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${q.type === 'gdpr' ? 'bg-amber-50 text-amber-700' : 'bg-sky-50 text-sky-700'}">${esc(q.type)}</span></td>
              <td class="px-5 py-3.5"><div class="font-semibold">${esc(q.name)}</div><div class="text-xs text-slate-400">${esc(q.email)}</div></td>
              <td class="px-5 py-3.5 font-medium">${esc(q.subject)}</td>
              <td class="px-5 py-3.5 max-w-xs truncate text-slate-600">${esc(q.message)}</td>
              <td class="px-5 py-3.5">${q.status === 'resolved' ? '<span class="text-emerald-600 font-bold text-xs">Resolved</span>' : `<button type="button" data-resolve-inq="${q.id}" class="text-xs font-bold text-lagoon-700 hover:underline cursor-pointer">Mark Resolved</button>`}</td>
            </tr>`
          )
          .join('')
      : `<tr><td colspan="5" class="px-5 py-8 text-center text-slate-400">No inquiries or GDPR requests yet.</td></tr>`;

    document.querySelectorAll('[data-resolve-inq]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await fetch(`/api/admin/inquiries/${btn.dataset.resolveInq}/resolve`, { method: 'PATCH' });
        loadInquiries();
      });
    });

    document.getElementById('admin-subs-list').innerHTML = subscribers.length
      ? subscribers.map((s) => `<span class="px-3 py-1 rounded-full bg-sand-100 text-ocean-950 font-semibold">${esc(s.email)}</span>`).join('')
      : '<span class="text-slate-400">No subscribers yet.</span>';
  };

  document.getElementById('admin-pkg-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.target).entries());
    const res = await fetch('/api/admin/packages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok) {
      window.tcToast('New package published & added to sitemap.xml!', 'success');
      e.target.reset();
      loadPackages();
      loadOverview();
    } else {
      window.tcToast(data.error || 'Could not publish package.', 'error');
    }
  });

  document.getElementById('admin-blog-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.target).entries());
    const res = await fetch('/api/admin/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok) {
      window.tcToast('SEO blog published & added to sitemap.xml!', 'success');
      e.target.reset();
      loadBlogs();
      loadOverview();
    } else {
      window.tcToast(data.error || 'Could not publish blog.', 'error');
    }
  });

  loadOverview();
})();
