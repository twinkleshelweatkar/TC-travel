(() => {
  const profForm = document.getElementById('profile-form');
  if (profForm) {
    profForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const payload = Object.fromEntries(new FormData(profForm).entries());
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        window.tcToast('Profile updated successfully.', 'success');
        profForm.querySelector('input[name="new_password"]').value = '';
      } else {
        window.tcToast(data.error || 'Could not update profile.', 'error');
      }
    });
  }

  document.querySelectorAll('[data-cancel-booking]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Are you sure you want to cancel this booking?')) return;
      const res = await fetch(`/api/bookings/${btn.dataset.cancelBooking}/cancel`, { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        window.tcToast('Booking cancelled.', 'info');
        setTimeout(() => window.location.reload(), 350);
      } else {
        window.tcToast(data.error || 'Could not cancel booking.', 'error');
      }
    });
  });
})();
