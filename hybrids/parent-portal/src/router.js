const normalize = (path) => path.replace(/^#\/?/, '').replace(/\?.*/, '');

export class Router {
  constructor({ routes, mountId, defaultRoute }) {
    this.routes = routes;
    this.mountNode = document.getElementById(mountId);
    this.defaultRoute = defaultRoute;
    this.currentModule = null;
  }

  init() {
    window.addEventListener('hashchange', () => this.handleRouteChange());
    window.addEventListener('load', () => this.handleRouteChange());
    this.handleRouteChange();
  }

  async handleRouteChange() {
    const path = normalize(window.location.hash) || this.defaultRoute;
    const route = this.routes.find((routeConfig) => routeConfig.path === path);

    if (!route) {
      window.location.hash = `#/${this.defaultRoute}`;
      return;
    }

    if (!this.mountNode) {
      throw new Error(`Mount node not found`);
    }

    try {
      const module = await route.component();
      if (module !== this.currentModule) {
        this.mountNode.innerHTML = '';
        const view = module.render();
        this.mountNode.appendChild(view);
        document.title = `SchoolLink · ${route.title}`;
        this.currentModule = module;
      }
      this.highlightNav(route.path);
    } catch (error) {
      console.error(`Failed to load route: ${route.path}`, error);
      this.mountNode.innerHTML = `<div class="error-state">Unable to load ${route.title}. Please try again later.</div>`;
    }
  }

  highlightNav(path) {
    const items = document.querySelectorAll('[data-nav-link]');
    items.forEach((item) => {
      if (item.dataset.navLink === path) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }
}
