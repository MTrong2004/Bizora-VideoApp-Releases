(() => {
  const statusEl = document.getElementById('oauth-relay-status');
  const setStatus = message => {
    if (statusEl) statusEl.textContent = message;
  };

  const query = new URLSearchParams(window.location.search);
  const states = query.getAll('state');
  const state = states.length === 1 ? states[0] : '';
  const match = /^facebook_([0-9]{1,5})_[A-Za-z0-9_-]{43}$/.exec(state);
  const port = match ? Number(match[1]) : 0;
  const codes = query.getAll('code');
  const code = codes.length === 1 ? codes[0] : '';

  if (!(port >= 1024 && port <= 65535) || codes.length > 1 || code.length > 4096) {
    setStatus('Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng quay lại Bizora và thử lại.');
    return;
  }

  const target = new URL(`http://127.0.0.1:${port}/oauth/facebook/callback/`);
  target.searchParams.set('state', state);
  if (code) {
    target.searchParams.set('code', code);
  } else {
    target.searchParams.set('error', 'denied');
  }

  try {
    window.history.replaceState(null, '', window.location.pathname);
  } catch {
    // Ignore history cleanup failures on restricted browsers
  }

  window.location.replace(target.href);
})();
