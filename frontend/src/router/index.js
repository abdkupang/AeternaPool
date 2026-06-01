import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  // Public
  { path: '/', name: 'Home', component: () => import('@/views/public/HomePage.vue') },
  { path: '/tables', name: 'Tables', component: () => import('@/views/public/TablesPage.vue') },
  { path: '/tables/:id', name: 'TableDetail', component: () => import('@/views/public/TableDetailPage.vue') },
  { path: '/pricing', name: 'Pricing', component: () => import('@/views/public/PricingPage.vue') },
  { path: '/about', name: 'About', component: () => import('@/views/public/AboutPage.vue') },
  { path: '/contact', name: 'Contact', component: () => import('@/views/public/ContactPage.vue') },

  // Auth
  { path: '/login', name: 'Login', component: () => import('@/views/auth/LoginPage.vue'), meta: { guest: true } },
  { path: '/register', name: 'Register', component: () => import('@/views/auth/RegisterPage.vue'), meta: { guest: true } },

  // User (authenticated)
  {
    path: '/user',
    component: () => import('@/layouts/UserLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: 'dashboard', name: 'UserDashboard', component: () => import('@/views/user/DashboardPage.vue') },
      { path: 'booking', name: 'Booking', component: () => import('@/views/user/BookingPage.vue') },
      { path: 'bookings', name: 'MyBookings', component: () => import('@/views/user/MyBookingsPage.vue') },
      { path: 'bookings/:id', name: 'BookingDetail', component: () => import('@/views/user/BookingDetailPage.vue') },
      { path: 'profile', name: 'Profile', component: () => import('@/views/user/ProfilePage.vue') },
    ]
  },

  // Admin
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      { path: 'dashboard', name: 'AdminDashboard', component: () => import('@/views/admin/DashboardPage.vue') },
      { path: 'tables', name: 'AdminTables', component: () => import('@/views/admin/TablesPage.vue') },
      { path: 'bookings', name: 'AdminBookings', component: () => import('@/views/admin/BookingsPage.vue') },
      { path: 'payments', name: 'AdminPayments', component: () => import('@/views/admin/PaymentsPage.vue') },
      { path: 'users', name: 'AdminUsers', component: () => import('@/views/admin/UsersPage.vue') },
    ]
  },

  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }
  if (to.meta.requiresAdmin && !auth.isAdmin) {
    return next({ name: 'UserDashboard' })
  }
  if (to.meta.guest && auth.isAuthenticated) {
    return next(auth.isAdmin ? { path: '/admin/dashboard' } : { path: '/user/dashboard' })
  }
  next()
})

export default router
