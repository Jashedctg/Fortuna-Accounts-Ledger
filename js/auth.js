/* ============================================
   AccounTrack — Auth & Common Utilities
   ============================================ */

const Auth = (() => {
  function login(username, password) {
    const user = DB.findUser(username, password);
    if (user) { DB.setSession(user); return user; }
    return null;
  }
  function logout() {
    DB.clearSession();
    window.location.href = '../index.html';
  }
  function requireLogin() {
    const user = DB.getSession();
    if (!user) { window.location.href = '../index.html'; return null; }
    return user;
  }
  function requireAdmin() {
    const user = requireLogin();
    if (user && user.role !== 'admin') { window.location.href = 'dashboard.html'; return null; }
    return user;
  }
  return { login, logout, requireLogin, requireAdmin };
})();

/* ── Months ── */
const MONTHS_BN = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
const VCH_TYPES  = ['Journal','Payment','Receipt','Contra','Sales','Purchase','Credit Note','Debit Note'];

/* ── Sidebar builder ── */
function buildSidebar(activePage) {
  const user = DB.getSession();
  if (!user) return;

  const isAdmin = user.role === 'admin';
  const navItems = [
    { key: 'dashboard', label: 'ড্যাশবোর্ড',       icon: '📊', href: 'dashboard.html' },
    { key: 'entries',   label: 'এন্ট্রি তালিকা',    icon: '📝', href: 'entries.html' },
    { key: 'search',    label: 'সার্চ',              icon: '🔍', href: 'search.html' },
  ];
  if (isAdmin) navItems.push({ key: 'users', label: 'ইউজার ব্যবস্থাপনা', icon: '👥', href: 'users.html' });

  const navHtml = navItems.map(n => `
    <a href="${n.href}" class="nav-item ${activePage === n.key ? 'active' : ''}">
      <span class="nav-icon">${n.icon}</span>
      <span>${n.label}</span>
    </a>`).join('');

  document.getElementById('sidebarNav').innerHTML = navHtml;
  document.getElementById('sidebarUserName').textContent = user.name;
  document.getElementById('sidebarUserRole').textContent = isAdmin ? '⭐ অ্যাডমিন' : '👤 সাধারণ ইউজার';
  document.getElementById('sidebarUserRole').className = 'sidebar-user-role ' + (isAdmin ? 'role-admin' : 'role-user');
}

/* ── Modal helpers ── */
function openModal(id)  { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }
function closeAllModals() {
  document.querySelectorAll('.overlay').forEach(m => m.style.display = 'none');
}

/* ── Toast / alert ── */
function showAlert(elId, msg, type = 'error') {
  const el = document.getElementById(elId);
  if (!el) return;
  el.textContent = msg;
  el.className = type === 'error' ? 'alert-error' : 'alert-success';
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 3500);
}

/* ── Date helpers ── */
function todayStr() { return new Date().toISOString().slice(0, 10); }
function getYear(dateStr)  { return new Date(dateStr).getFullYear(); }
function getMonth(dateStr) { return new Date(dateStr).getMonth(); }

/* ── Sidebar hamburger for mobile ── */
document.addEventListener('DOMContentLoaded', () => {
  const ham = document.getElementById('hamburger');
  const sb  = document.getElementById('sidebar');
  if (ham && sb) {
    ham.addEventListener('click', () => sb.classList.toggle('open'));
  }
  // close on overlay click
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('overlay')) closeAllModals();
  });
  // Topbar date
  const dateEl = document.getElementById('topbarDate');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('bn-BD', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  }
});
