import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import CatalogPage from "../pages/catalog/page";
import SearchPage from "../pages/search/page";
import FavoritesPage from "../pages/favorites/page";
import VehicleDetailPage from "../pages/vehicle-detail/page";
import AdminLoginPage from "../pages/admin/login/page";
import AdminLayout from "../pages/admin/layout/AdminLayout";
import AdminDashboardPage from "../pages/admin/dashboard/page";
import VehicleListPage from "../pages/admin/vehicles/list/page";
import NewVehiclePage from "../pages/admin/vehicles/new/page";
import EditVehiclePage from "../pages/admin/vehicles/edit/page";
import ProtectedRoute from "../components/feature/ProtectedRoute";
import SettingsPage from "../pages/admin/settings/page";
import MetricsPage from "../pages/admin/metrics/page";
import VehicleMetricDetailPage from "../pages/admin/metrics/detail/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <CatalogPage />,
  },
  {
    path: "/veiculo/:id",
    element: <VehicleDetailPage />,
  },
  {
    path: "/busca",
    element: <SearchPage />,
  },
  {
    path: "/favoritos",
    element: <FavoritesPage />,
  },
  {
    path: "/admin/login",
    element: <AdminLoginPage />,
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <AdminDashboardPage />,
      },
      {
        path: "veiculos",
        element: <VehicleListPage />,
      },
      {
        path: "veiculos/novo",
        element: <NewVehiclePage />,
      },
      {
        path: "veiculos/:id/editar",
        element: <EditVehiclePage />,
      },
      {
        path: "configuracoes",
        element: <SettingsPage />,
      },
      {
        path: "metricas",
        element: <MetricsPage />,
      },
      {
        path: "metricas/:id",
        element: <VehicleMetricDetailPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
