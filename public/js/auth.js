document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  const showStatus = (element, message, success = false) => {
    element.textContent = message;
    element.classList.remove('visually-hidden');
    element.classList.toggle('text-success', success);
    element.classList.toggle('text-danger', !success);
  };

  if (registerForm) {
    registerForm.addEventListener('submit', async event => {
      event.preventDefault();
      const payload = {
        name: document.getElementById('registerName').value.trim(),
        email: document.getElementById('registerEmail').value.trim(),
        password: document.getElementById('registerPassword').value.trim()
      };
      const statusEl = document.getElementById('registerStatus');
      try {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (response.ok) {
          showStatus(statusEl, 'Registration successful. Redirecting...', true);
          window.setTimeout(() => window.location.href = 'login.html', 1200);
        } else {
          showStatus(statusEl, data.message || 'Registration failed.');
        }
      } catch (error) {
        showStatus(statusEl, 'Server error. Please try again.');
      }
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async event => {
      event.preventDefault();
      const payload = {
        email: document.getElementById('loginEmail').value.trim(),
        password: document.getElementById('loginPassword').value.trim()
      };
      const statusEl = document.getElementById('loginStatus');
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (response.ok) {
          showStatus(statusEl, 'Login successful. Redirecting...', true);
          window.setTimeout(() => window.location.href = 'dashboard.html', 900);
        } else {
          showStatus(statusEl, data.message || 'Invalid credentials.');
        }
      } catch (error) {
        showStatus(statusEl, 'Server error. Please try again.');
      }
    });
  }
});
