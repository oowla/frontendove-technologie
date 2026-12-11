import { createRouter, createWebHashHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/search', name: 'search', component: () => import('../views/SearchView.vue') },
    { path: '/item/:id', name: 'item', component: () => import('../views/ItemDetailView.vue') },
    { path: '/profile/:id', name: 'profile', component: () => import('../views/ProfileView.vue') },
    { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
    { path: '/register', name: 'register', component: () => import('../views/RegisterView.vue') },
    {
      path: '/sell',
      name: 'sell',
      component: () => import('../views/SellView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/edit/:id',
      name: 'edit',
      component: () => import('../views/EditView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/liked',
      name: 'liked',
      component: () => import('../views/LikedView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/messages/:id?',
      name: 'messages',
      component: () => import('../views/MessagesView.vue'),
      meta: { requiresAuth: true }
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return '/login'
  }
})

export default router