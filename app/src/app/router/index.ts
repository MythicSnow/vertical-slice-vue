import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "dashboard.index",
      component: () => import("../../features/dashboard/pages/DashboardPage.vue"),
      meta: { layout: "Main" }
    },
    {
      path: "/info-panel",
      name: "info-panel.index",
      component: () => import("../../features/info-panel/pages/InfoPanelPage.vue"),
      meta: { layout: "Main" }
    }
  ],
})

export default router
