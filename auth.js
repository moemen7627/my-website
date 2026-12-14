/**
 * Simple client-side auth for a static demo site.
 * This makes the login flow feel real, but it is NOT secure authentication.
 * Data is stored locally in the browser (localStorage/sessionStorage).
 */
(function () {
  const USERS_KEY = 'km_users';
  const SESSION_KEY = 'km_session';
  const REMEMBER_KEY = 'km_remembered_user';
  const DEFAULT_USER = {
    name: 'Khalwawi Moemen',
    email: 'moemen@example.com',
    username: 'moemen',
    password: 'Moemen1234' // used only for seeding; stored as hash
  };

  function safeParse(value, fallback) {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }

  function loadUsers() {
    return safeParse(localStorage.getItem(USERS_KEY), []);
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function normalize(value) {
    return String(value || '').trim().toLowerCase();
  }

  async function hashPassword(password) {
    const text = String(password);
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const data = new TextEncoder().encode(text);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    // Fallback (not cryptographic): simple obfuscation for older browsers
    return 'plain:' + btoa(unescape(encodeURIComponent(text)));
  }

  function getSession() {
    const session = safeParse(sessionStorage.getItem(SESSION_KEY), null);
    if (session && session.email) return session;
    const remembered = safeParse(localStorage.getItem(SESSION_KEY), null);
    if (remembered && remembered.email) return remembered;
    return null;
  }

  function setSession(user, remember) {
    const session = {
      name: user.name,
      email: user.email,
      username: user.username,
      signedInAt: new Date().toISOString()
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    if (remember) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(SESSION_KEY);
      // keep only sessionStorage copy
    }
    return session;
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
  }

  function getRememberedUser() {
    return localStorage.getItem(REMEMBER_KEY) || '';
  }

  function setRememberedUser(identifier) {
    if (identifier) localStorage.setItem(REMEMBER_KEY, identifier);
    else localStorage.removeItem(REMEMBER_KEY);
  }

  async function ensureDefaultUser() {
    const users = loadUsers();
    const exists = users.some((u) => normalize(u.email) === normalize(DEFAULT_USER.email) || normalize(u.username) === normalize(DEFAULT_USER.username));
    if (!exists) {
      users.push({
        name: DEFAULT_USER.name,
        email: DEFAULT_USER.email,
        username: DEFAULT_USER.username,
        passwordHash: await hashPassword(DEFAULT_USER.password),
        createdAt: new Date().toISOString()
      });
      saveUsers(users);
    }
  }

  function findUser(identifier) {
    const id = normalize(identifier);
    const users = loadUsers();
    return users.find((u) => normalize(u.email) === id || normalize(u.username) === id) || null;
  }

  async function registerUser({ name, email, username, password }) {
    const users = loadUsers();
    const emailNorm = normalize(email);
    const usernameNorm = normalize(username);

    if (users.some((u) => normalize(u.email) === emailNorm)) {
      return { ok: false, message: 'An account with this email already exists. Try signing in.' };
    }
    if (users.some((u) => normalize(u.username) === usernameNorm)) {
      return { ok: false, message: 'This username is already taken. Please choose another one.' };
    }

    const user = {
      name: String(name).trim(),
      email: String(email).trim(),
      username: String(username).trim(),
      passwordHash: await hashPassword(password),
      createdAt: new Date().toISOString()
    };
    users.push(user);
    saveUsers(users);
    return { ok: true, user };
  }

  async function loginUser({ identifier, password, remember }) {
    const user = findUser(identifier);
    if (!user) {
      return { ok: false, message: 'No account found with that email or username.' };
    }
    const passwordHash = await hashPassword(password);
    if (passwordHash !== user.passwordHash) {
      return { ok: false, message: 'Incorrect password. Please try again.' };
    }
    setSession(user, !!remember);
    setRememberedUser(remember ? String(identifier).trim() : '');
    return { ok: true, user };
  }

  async function resetPassword({ identifier, newPassword }) {
    const users = loadUsers();
    const id = normalize(identifier);
    const index = users.findIndex((u) => normalize(u.email) === id || normalize(u.username) === id);
    if (index === -1) {
      return { ok: false, message: 'No account found with that email or username.' };
    }
    users[index].passwordHash = await hashPassword(newPassword);
    users[index].updatedAt = new Date().toISOString();
    saveUsers(users);
    return { ok: true, user: users[index] };
  }

  function getSafeNext(next) {
    const allowed = ['projects.html'];
    const value = String(next || '').trim();
    return allowed.includes(value) ? value : 'projects.html';
  }

  window.KMAuth = {
    ensureDefaultUser,
    registerUser,
    loginUser,
    resetPassword,
    getSession,
    clearSession,
    getRememberedUser,
    setRememberedUser,
    getSafeNext,
    normalize
  };
})();
