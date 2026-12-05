import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/features/login/views/LoginView.vue'
import { useAuthStore } from '@/features/login/stores/auth';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/features/orders/views/OrdersView.vue'),
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
})

router.beforeEach(async (to, from) => {
  const authStore = useAuthStore();
  if (!authStore.user && to.name !== 'login') {
    return '/'
  }
})

export default router
