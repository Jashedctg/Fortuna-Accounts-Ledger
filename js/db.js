/* ============================================
   AccounTrack — Database (localStorage)
   ============================================ */

const DB = (() => {
  const USERS_KEY   = 'acc_users';
  const ENTRIES_KEY = 'acc_entries';
  const SESSION_KEY = 'acc_session';

  function get(key, def = null) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; }
    catch { return def; }
  }
  function set(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function init() {
    if (!get(USERS_KEY)) {
      set(USERS_KEY, [
        { id: 'u1', username: 'admin',  password: 'admin123', role: 'admin', name: 'Admin User',   createdAt: new Date().toISOString() },
        { id: 'u2', username: 'user1',  password: 'user123',  role: 'user',  name: 'Normal User',  createdAt: new Date().toISOString() },
      ]);
    }
    if (!get(ENTRIES_KEY)) set(ENTRIES_KEY, []);
  }

  /* ── Users ── */
  function getUsers()      { return get(USERS_KEY, []); }
  function saveUsers(list) { set(USERS_KEY, list); }
  function findUser(username, password) {
    return getUsers().find(u => u.username === username && u.password === password) || null;
  }

  /* ── Entries ── */
  function getEntries()       { return get(ENTRIES_KEY, []); }
  function saveEntries(list)  { set(ENTRIES_KEY, list); }

  function addEntry(entry) {
    const list = getEntries();
    list.push(entry);
    saveEntries(list);
  }
  function updateEntry(updated) {
    const list = getEntries().map(e => e.id === updated.id ? updated : e);
    saveEntries(list);
  }
  function deleteEntry(id) {
    saveEntries(getEntries().filter(e => e.id !== id));
  }

  /* ── Session ── */
  function getSession()    { return get(SESSION_KEY, null); }
  function setSession(u)   { set(SESSION_KEY, u); }
  function clearSession()  { localStorage.removeItem(SESSION_KEY); }

  /* ── ID generator ── */
  function genId() { return 'e' + Date.now() + Math.random().toString(36).slice(2, 6); }

  /* ── Formatting ── */
  function fmtMoney(n) {
    return Number(n || 0).toLocaleString('en-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  init();
  return { get, set, getUsers, saveUsers, findUser, getEntries, saveEntries, addEntry, updateEntry, deleteEntry, getSession, setSession, clearSession, genId, fmtMoney };
})();
