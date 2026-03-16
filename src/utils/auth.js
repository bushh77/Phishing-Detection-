// Simple auth using localStorage
const USERS_KEY = 'phish_users';
const SESSION_KEY = 'phish_session';
// Admin fingerprint — generated once on YOUR machine and hardcoded
const ADMIN_FINGERPRINT_KEY = 'phish_admin_fp';

function getFingerprint() {
  // Stable browser fingerprint based on machine characteristics
  const raw = [
    navigator.userAgent,
    navigator.language,
    screen.width + 'x' + screen.height,
    screen.colorDepth,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    navigator.hardwareConcurrency,
    navigator.platform,
  ].join('|');
  // Simple hash
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    hash = ((hash << 5) - hash) + raw.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

export function initAdminFingerprint() {
  // First time this runs on YOUR machine, it saves your fingerprint as the admin fingerprint
  const stored = localStorage.getItem(ADMIN_FINGERPRINT_KEY);
  if (!stored) {
    localStorage.setItem(ADMIN_FINGERPRINT_KEY, getFingerprint());
  }
}

export function isAdminMachine() {
  const stored = localStorage.getItem(ADMIN_FINGERPRINT_KEY);
  return stored && stored === getFingerprint();
}

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function signup(name, email, password) {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return { error: 'Email already registered' };
  }
  const user = { id: Date.now(), name, email, password, createdAt: new Date().toISOString() };
  users.push(user);
  saveUsers(users);
  return { user };
}

export function login(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return { error: 'Invalid email or password' };

  // Record login event
  const logins = JSON.parse(localStorage.getItem('phish_logins') || '[]');
  logins.push({ userId: user.id, name: user.name, email: user.email, time: new Date().toISOString() });
  localStorage.setItem('phish_logins', JSON.stringify(logins));

  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return { user };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getSession() {
  return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
}

export function getLoginHistory() {
  return JSON.parse(localStorage.getItem('phish_logins') || '[]');
}
