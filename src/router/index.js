import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddPageView from '../views/AddPageView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/add',
    name: 'add-page',
    component: AddPageView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
