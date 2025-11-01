const iconMap = {
  dashboard: 'grid_view',
  'calendar-check': 'event_available',
  grade: 'workspace_premium',
  message: 'forum',
  payment: 'account_balance_wallet',
  'account-circle': 'account_circle',
};

const formatIcon = (icon) => iconMap[icon] || icon;

function createNav(routes) {
  return routes
    .map(
      (route) => `
        <li>
          <a href="#/${route.path}" data-nav-link="${route.path}" class="nav-item">
            <span class="material-symbols-rounded">${formatIcon(route.icon)}</span>
            <span>${route.title}</span>
          </a>
        </li>
      `
    )
    .join('');
}

export function renderAppShell(routes) {
  const root = document.getElementById('app');
  if (!root) {
    throw new Error('App root element not found');
  }

  root.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <span class="material-symbols-rounded">school</span>
          <span>SchoolLink</span>
        </div>
        <div class="child-selector">
          <label for="child-select">Student</label>
          <select id="child-select">
            <option value="all">All Students</option>
            <option value="amy">Amy Johnson</option>
            <option value="li">Li Wei</option>
          </select>
        </div>
        <nav>
          <ul>${createNav(routes)}</ul>
        </nav>
      </aside>
      <div class="main-area">
        <header class="top-bar">
          <div>
            <h1 id="view-title">Parent Portal</h1>
            <p class="welcome-msg">Welcome back, Taylor.</p>
          </div>
          <div class="top-actions">
            <button class="icon-btn" title="Notifications" aria-label="Notifications">
              <span class="material-symbols-rounded">notifications</span>
            </button>
            <button class="icon-btn" title="Support" aria-label="Support">
              <span class="material-symbols-rounded">help</span>
            </button>
            <div class="profile-chip">
              <img src="https://i.pravatar.cc/100?img=32" alt="Parent avatar" />
              <div>
                <span class="name">Taylor Johnson</span>
                <span class="role">Parent</span>
              </div>
            </div>
          </div>
        </header>
        <main id="app-content" class="content" role="main"></main>
      </div>
    </div>
  `;

  const childSelect = document.getElementById('child-select');
  childSelect.addEventListener('change', () => {
    const event = new CustomEvent('student:changed', {
      detail: { studentId: childSelect.value },
    });
    window.dispatchEvent(event);
  });

  window.addEventListener('route:title', (event) => {
    const heading = document.getElementById('view-title');
    if (heading) {
      heading.textContent = event.detail;
    }
  });
}
