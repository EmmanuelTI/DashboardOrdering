import Vue from "vue";
import VueRouter from "vue-router";
import routes from "./routes";
import { isTokenExpired } from "@/services/auth";
Vue.use(VueRouter);

// configure router
const router = new VueRouter({
  routes, // short for routes: routes
  linkActiveClass: "active",
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  const isAuthenticated = !!token;

  // Si el token existe pero ya expiró, cerrar sesión
  if (token && isTokenExpired()) {
    localStorage.clear();
    return next({ name: "Login" });
  }

  // Ruta protegida sin autenticación
  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: "Login" });
  }

  // Si ya está logueado y va al login, redirigir al dashboard
  if (to.name === "Login" && isAuthenticated) {
    return next({ name: "Orden" });
  }

  next();
});

export default router;
