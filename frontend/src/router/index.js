import { createRouter, createWebHistory } from "vue-router";
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: () => import("@/views/HomeView.vue") },
    { path: "/cart", component: () => import("@/views/CartView.vue") },
    {
      path: "/login",
      meta: { plain: true },
      component: () => import("@/views/LoginView.vue"),
    },
    {
      path: "/user",
      component: () => import("@/views/UserView.vue"),
      redirect: "/user/profile",
      children: [
        { path: "profile", component: () => import("@/views/ProfileView.vue") },
        { path: "orders", component: () => import("@/views/OrdersView.vue") },
      ],
    },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
});
export default router;
import { useAuth } from "@/stores/auth";
import { useProfile } from "@/stores";
router.beforeEach(async (to) => {
  const auth = useAuth();
  if (!auth.checked) await auth.restore().catch(() => {});
  if (to.path.startsWith("/user") && !useProfile().signed)
    return { path: "/login", query: { next: to.path } };
  if (to.path === "/login" && useProfile().signed) return "/";
});
