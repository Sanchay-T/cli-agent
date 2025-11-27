const STORAGE_KEYS = ['ob1:token', 'ob1:refresh', 'ob1:user'];

function clearSessionArtifacts() {
  STORAGE_KEYS.forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
  document.cookie = 'ob1_session=; Max-Age=0; path=/; secure; sameSite=Lax';
}

function createSessionId() {
  return crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10);
}

function formatTimestamp(date = new Date()) {
  return date.toLocaleString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  });
}

function populateMetadata() {
  const sessionIdEl = document.querySelector('[data-session-id]');
  const signedOutEl = document.querySelector('[data-signed-out-at]');
  const deviceEl = document.querySelector('[data-device-info]');

  if (sessionIdEl) sessionIdEl.textContent = createSessionId();
  if (signedOutEl) signedOutEl.textContent = formatTimestamp();
  if (deviceEl)
    deviceEl.textContent = `${navigator.platform} · ${navigator.language.toUpperCase()} · ${navigator.userAgentData?.brands?.[0]?.brand || 'Browser'}`;
}

function renderAuditLog() {
  const auditEl = document.querySelector('[data-audit-log]');
  if (!auditEl) return;

  const events = [
    { label: 'User confirmed logout', detail: 'Client request accepted' },
    { label: 'Tokens revoked', detail: 'Access + refresh removed from secure store' },
    { label: 'Session archived', detail: 'Audit trail stored for 30 days' },
  ];

  auditEl.innerHTML = '';
  events.forEach((event) => {
    const item = document.createElement('li');
    item.innerHTML = `<strong>${event.label}</strong><br /><span>${event.detail}</span>`;
    auditEl.appendChild(item);
  });
}

function setupCountdown() {
  const countdownEl = document.querySelector('[data-countdown]');
  if (!countdownEl) return;

  let seconds = Number(countdownEl.textContent) || 10;
  const interval = setInterval(() => {
    seconds -= 1;
    countdownEl.textContent = String(seconds);

    if (seconds <= 0) {
      clearInterval(interval);
      window.location.href = 'login.html';
    }
  }, 1000);
}

function wireButtons() {
  const loginBtn = document.querySelector('[data-login]');
  const switchBtn = document.querySelector('[data-switch]');
  const supportBtn = document.querySelector('[data-support]');

  loginBtn?.addEventListener('click', () => {
    window.location.href = 'login.html';
  });

  switchBtn?.addEventListener('click', () => {
    window.location.href = 'login.html?mode=switch';
  });

  supportBtn?.addEventListener('click', () => {
    window.location.href = 'mailto:support@example.com?subject=Logout%20help';
  });
}

clearSessionArtifacts();
populateMetadata();
renderAuditLog();
setupCountdown();
wireButtons();
