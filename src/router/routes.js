import DashboardLayout from "@/layout/dashboard/DashboardLayout.vue";
// GeneralViews
import NotFound from "@/pages/NotFoundPage.vue";

// Admin pages

import Login from "@/pages/auth/default/SignIn.vue";
import Dashboard from "@/pages/Dashboard.vue";
import NewOrder from "@/pages/NewOrder.vue";
import UpdateOrder from "@/pages/order-update.vue";

const routes = [
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: { requiresAuth: false }
  },
  {
    path: "/",
    redirect: "/login"
  },
  {
    path: "/dashboard",
    component: DashboardLayout,
    children: [
      {
        path: "",
        name: "Orden",
        component: Dashboard
      },
      {
        path: "new-order",
        name: "Nueva Orden",
        component: NewOrder
      },
      {
        path: "order-update/:id/:userName",
        name: "Actualizar Orden",
        component: UpdateOrder,
        props: true
      }
    ]
  },
  {
    path: "*",
    component: NotFound
  }
];

export default routes;