import OverviewCards from './components/OverviewCards';
import FunnelChart from './components/FunnelChart';
import TrendChart from './components/TrendChart';
import VehicleMetricsTable from './components/VehicleMetricsTable';

export default function MetricsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-syne font-bold text-gray-900 text-2xl">Métricas</h1>
        <p className="text-gray-500 text-sm mt-1">
          Desempenho do catálogo — abril 2026
        </p>
      </div>

      {/* Overview cards */}
      <div className="mb-4">
        <OverviewCards />
      </div>

      {/* Trend + Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="lg:col-span-2">
          <TrendChart />
        </div>
        <div>
          <FunnelChart />
        </div>
      </div>

      {/* Vehicle table */}
      <VehicleMetricsTable />
    </div>
  );
}
