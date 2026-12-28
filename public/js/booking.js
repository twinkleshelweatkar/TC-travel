(() => {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const basePrice = Number(form.dataset.basePrice || 0);
  const packageId = Number(form.dataset.packageId || 0);
  const loggedIn = form.dataset.loggedIn === 'true';
  const pkgSlug = form.dataset.packageSlug;

  const MULT = { Economy: 1.0, Comfort: 1.18, Luxury: 1.48 };
  const ADDONS = {
    'Airport Transfer': 85,
    'Travel Insurance': 65,
    'Guided Tour': 120,
    'Priority Flights Bundle': 420,
  };

  const fmt = (n) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Math.round(n));

  const recalc = () => {
    const adults = Math.max(1, Number(document.getElementById('book-adults')?.value || 1));
    const children = Math.max(0, Number(document.getElementById('book-children')?.value || 0));
    const tier = document.getElementById('book-class')?.value || 'Comfort';
    const totalGuests = adults + children;

    const subtotal = basePrice * (adults + children * 0.65) * (MULT[tier] || 1.18);
    const checked = Array.from(form.querySelectorAll('input[name="addons"]:checked')).map((el) => el.value);
    const addonCost = checked.reduce((sum, name) => sum + (ADDONS[name] || 0) * (name === 'Travel Insurance' ? totalGuests : 1), 0);

    document.getElementById('price-subtotal').textContent = fmt(subtotal);
    document.getElementById('price-addons').textContent = fmt(addonCost);
    document.getElementById('price-total').textContent = fmt(subtotal + addonCost);
  };

  form.addEventListener('input', recalc);
  form.addEventListener('change', recalc);
  recalc();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!loggedIn) {
      window.location.href = `/login?next=${encodeURIComponent('/packages/' + pkgSlug)}`;
      return;
    }

    const submitBtn = document.getElementById('booking-submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Confirming Reservation...';

    const fd = new FormData(form);
    const payload = {
      package_id: packageId,
      travel_date: fd.get('travel_date'),
      cabin_class: fd.get('cabin_class'),
      adults: Number(fd.get('adults') || 2),
      children: Number(fd.get('children') || 0),
      addons: fd.getAll('addons'),
      contact_name: fd.get('contact_name'),
      contact_email: fd.get('contact_email'),
      contact_phone: fd.get('contact_phone'),
      special_requests: fd.get('special_requests'),
    };

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        window.tcToast(data.error || 'Booking failed.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Confirm Instant Booking';
        return;
      }

      form.classList.add('hidden');
      const conf = document.getElementById('booking-confirmation');
      conf.classList.remove('hidden');
      document.getElementById('conf-code').textContent = data.booking.booking_code;
      document.getElementById('conf-summary').textContent = `${data.booking.package_title} departing ${data.booking.travel_date} for ${data.booking.adults} adult(s)${data.booking.children ? ` and ${data.booking.children} child(ren)` : ''} · Total ${fmt(data.booking.total_price)}.`;
      window.tcToast(`Booked! Reference ${data.booking.booking_code}`, 'success');
    } catch {
      window.tcToast('Network error. Please try again.', 'error');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Confirm Instant Booking';
    }
  });
})();
