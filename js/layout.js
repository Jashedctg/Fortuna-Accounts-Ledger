/* ============================================
   AccounTrack — Layout HTML injector
   ============================================ */

function injectLayout(activePage, pageTitle) {
  const layoutHtml = `
  <div class="layout">
    <!-- Sidebar -->
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-logo">
        <div class="sidebar-logo-name">💼 AccounTrack</div>
        <div class="sidebar-logo-sub">কোম্পানি অ্যাকাউন্টিং সিস্টেম</div>
      </div>
      <nav class="sidebar-nav" id="sidebarNav"></nav>
      <div class="sidebar-user">
        <div class="sidebar-user-name" id="sidebarUserName"></div>
        <div class="sidebar-user-role" id="sidebarUserRole"></div>
        <button class="logout-btn" onclick="Auth.logout()">🚪 লগআউট</button>
      </div>
    </aside>

    <!-- Main -->
    <div class="main">
      <div class="topbar">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="hamburger" id="hamburger"><span></span><span></span><span></span></div>
          <div class="page-title">${pageTitle}</div>
        </div>
        <div class="topbar-date" id="topbarDate"></div>
      </div>
      <div class="content" id="pageContent"></div>
    </div>
  </div>`;

  document.getElementById('app').innerHTML = layoutHtml;
  buildSidebar(activePage);
}
