import { createRouter, createWebHistory } from 'vue-router'
import { storage } from '@/utils/storage'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/DefaultLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('@/views/Home.vue') },
      { path: 'article/:id', name: 'ArticleDetail', component: () => import('@/views/ArticleDetail.vue') },
      { path: 'publish', name: 'Publish', component: () => import('@/views/ArticlePublish.vue'), meta: { requiresAuth: true } },
      { path: 'edit/:id', name: 'Edit', component: () => import('@/views/ArticlePublish.vue'), meta: { requiresAuth: true } },
      { path: 'category', name: 'Category', component: () => import('@/views/CategoryPage.vue') },
      { path: 'search', name: 'Search', component: () => import('@/views/SearchPage.vue') },
      { path: 'user', name: 'User', component: () => import('@/views/UserCenter.vue'), meta: { requiresAuth: true } }
    ]
  },
  { path: '/login', name: 'Login', component: () => import('@/views/Login.vue') },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('@/views/NotFound.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const currentUser = storage.get('current_user')
  if (to.meta.requiresAuth && !currentUser) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
