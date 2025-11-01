import { renderAppShell } from './components/appShell.js';
import { Router } from './router.js';
import { registerServiceWorker } from './pwa.js';

const routes = [
  {
    path: 'dashboard',
    title: 'Dashboard',
    component: () => import('./pages/dashboard.js'),
    icon: 'dashboard',
  },
  {
    path: 'attendance',
    title: 'Attendance',
    component: () => import('./pages/attendance.js'),
    icon: 'calendar-check',
  },
  {
    path: 'grades',
    title: 'Grades',
    component: () => import('./pages/grades.js'),
    icon: 'grade',
  },
  {
    path: 'messages',
    title: 'Messages',
    component: () => import('./pages/messages.js'),
    icon: 'message',
  },
  {
    path: 'payments',
    title: 'Payments',
    component: () => import('./pages/payments.js'),
    icon: 'payment',
  },
  {
    path: 'profile',
    title: 'Profile',
    component: () => import('./pages/profile.js'),
    icon: 'account-circle',
  },
];

renderAppShell(routes);

const router = new Router({
  routes,
  mountId: 'app-content',
  defaultRoute: 'dashboard',
});

router.init();

registerServiceWorker();
