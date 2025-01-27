import { storeToRefs } from 'pinia';
import { createRouter, createWebHistory } from 'vue-router';
import { useToast } from 'vue-toastification';

const toast = useToast();

import { useAuthStore } from '@/modules/login/store/';
import { verifyToken } from '@/utils';

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/layouts/default'),
    redirect: '/create',
    children: [
      {
        path: '/create',
        name: 'create',
        component: () => import('@/views/CreateView'),
      },
      {
        path: '/reports',
        name: 'reports',
        component: () => import('@/views/ReportView'),
      },
    ],
  },
  {
    path: '/login',
    component: () => import('@/layouts/unauthorized'),
    children: [
      {
        path: '/login',
        component: () => import('@/views/LoginView'),
      },
    ],
  },

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const token =  localStorage.getItem('token');
  const isAuth =  verifyToken(token);
  const store = useAuthStore();
  const { isInfoSaved } = storeToRefs(store);

  // Save session info to store if not saved
  if (isAuth && !isInfoSaved.value)
    store.saveSessionInfo(token);

  if (!isAuth && to.path !== '/login') {
    toast.error('Для просмотра этой страницы необходимо авторизоваться');
    next('/login');
  } else if (isAuth && to.path === '/login')
    next('/');
  else
    next();
});

export default router;

