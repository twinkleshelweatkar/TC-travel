(() => {
  const errBox = document.getElementById('auth-error');
  const showError = (msg) => {
    if (!errBox) return;
    errBox.textContent = msg;
    errBox.classList.remove('hidden');
  };

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      errBox?.classList.add('hidden');
      const payload = Object.fromEntries(new FormData(loginForm).entries());
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) return showError(data.error || 'Login failed.');

      window.tcToast(`Welcome back, ${data.user.name}!`, 'success');
      const next = loginForm.dataset.next;
      const target = data.user.role === 'admin' ? '/admin' : next && next.startsWith('/') ? next : data.redirect;
      setTimeout(() => (window.location.href = target), 300);
    });
  }

  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      errBox?.classList.add('hidden');
      const payload = Object.fromEntries(new FormData(registerForm).entries());
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) return showError(data.error || 'Registration failed.');

      window.tcToast('Account created! Welcome to TC Travel.', 'success');
      setTimeout(() => (window.location.href = data.redirect || '/dashboard'), 350);
    });
  }
})();
