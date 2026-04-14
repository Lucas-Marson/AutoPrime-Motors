import { useParams, useNavigate } from 'react-router-dom';
import { mockVehicles } from '@/mocks/vehicles';
import { mockVehicleMetrics } from '@/mocks/metrics';
import { mockStore } from '@/mocks/store';
import VehicleStatsCards from './components/VehicleStatsCards';
import VehicleDailyChart from './components/VehicleDailyChart';
import VehicleFunnelDetail from './components/VehicleFunnelDetail';

export default function VehicleMetricDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const vehicle = mockVehicles.find((v) => v.id === id);
  const metric = mockVehicleMetrics.find((m) => m.vehicle_id === id);

  if (!vehicle || !metric) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <i className="ri-error-warning-line text-4xl text-gray-300"></i>
        <p className="text-gray-400 text-sm">Veículo não encontrado</p>
        <button
          onClick={() => navigate('/admin/metricas')}
          className="text-sm font-medium cursor-pointer whitespace-nowrap"
          style={{ color: mockStore.primary_color }}
        >
          Voltar para métricas
        </button>
      </div>
    );
  }

  const conversion =
    metric.views > 0
      ? ((metric.whatsapp_clicks / metric.views) * 100).toFixed(1)
      : '0';

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/admin/metricas')}
          className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors cursor-pointer mb-3"
        >
          <i className="ri-arrow-left-s-line"></i>
          Voltar para métricas
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-16 h-14 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
            {vehicle.photos?.[0] && (
              <img
                src={vehicle.photos[0].url}
                alt={vehicle.name}
                className="w-full h-full object-cover object-top"
              />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="font-syne font-bold text-gray-900 text-2xl">
                {vehicle.brand} {vehicle.name}
              </h1>
              {vehicle.tag && (
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium text-white"
                  style={{ backgroundColor: mockStore.primary_color }}
                >
                  {vehicle.tag}
                </span>
              )}
            </div>
            <p className="text-gray-400 text-sm">
              {vehicle.version} · {vehicle.year_model} · {vehicle.type}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="text-right">
              <p className="font-syne font-bold text-green-600 text-2xl">{conversion}%</p>
              <p className="text-xs text-gray-400">taxa de conversão</p>
            </div>
            <button
              onClick={() => navigate(`/admin/veiculos/${vehicle.id}/editar`)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white transition-all cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: mockStore.primary_color }}
            >
              <i className="ri-edit-line"></i>
              Editar veículo
            </button>
          </div>
        </div>
      </div>

      {/* Stats cards */}
      <div className="mb-4">
        <VehicleStatsCards metric={metric} />
      </div>

      {/* Chart + Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="lg:col-span-2">
          <VehicleDailyChart daily={metric.daily} />
        </div>
        <div>
          <VehicleFunnelDetail metric={metric} />
        </div>
      </div>

      {/* Insights */}
      <div className="bg-white rounded-2xl p-5">
        <h3 className="font-syne font-bold text-gray-900 text-base mb-4">Insights</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-green-100">
              <i className="ri-thumb-up-line text-green-600 text-sm"></i>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">Engajamento alto</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {Math.round((metric.detail_opens / metric.views) * 100)}% dos visitantes abriram os detalhes — acima da média do catálogo (62%)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-amber-100">
              <i className="ri-time-line text-amber-600 text-sm"></i>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">Tempo na página</p>
              <p className="text-xs text-gray-400 mt-0.5">
                Média de {Math.floor(metric.avg_time_seconds / 60)}m {metric.avg_time_seconds % 60}s por visita — indica interesse genuíno
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${mockStore.primary_color}20` }}
            >
              <i className="ri-line-chart-line text-sm" style={{ color: mockStore.primary_color }}></i>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">Fotos por visita</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {metric.views > 0 ? (metric.photo_views / metric.views).toFixed(1) : '0'} fotos visualizadas por visitante em média
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
