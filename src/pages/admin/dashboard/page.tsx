import { mockVehicles } from '@/mocks/vehicles';
import { mockStore } from '@/mocks/store';
import { useAuth } from '@/contexts/AuthContext';

const stats = [
  {
    label: 'Total de Veículos',
    value: mockStore.total_vehicles,
    icon: 'ri-car-line',
    color: '#1D3557',
    bg: '#EEF2F7',
  },
  {
    label: 'Ativos',
    value: mockVehicles.filter((v) => v.status === 'active').length,
    icon: 'ri-checkbox-circle-line',
    color: '#16A34A',
    bg: '#F0FDF4',
  },
  {
    label: 'Reservados',
    value: mockVehicles.filter((v) => v.status === 'reserved').length,
    icon: 'ri-time-line',
    color: '#D97706',
    bg: '#FFFBEB',
  },
  {
    label: 'Vendidos',
    value: mockVehicles.filter((v) => v.status === 'sold').length,
    icon: 'ri-trophy-line',
    color: '#E63946',
    bg: '#FFF1F2',
  },
];

const topVehicles = [...mockVehicles]
  .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
  .slice(0, 5);

export default function AdminDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-syne font-bold text-gray-900 text-2xl">
          Olá, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Aqui está um resumo do seu catálogo hoje
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: s.bg }}
              >
                <i className={`${s.icon} text-lg`} style={{ color: s.color }}></i>
              </div>
            </div>
            <p className="font-syne font-bold text-gray-900 text-2xl">{s.value}</p>
            <p className="text-gray-400 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* WhatsApp clicks */}
        <div className="bg-white rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-syne font-bold text-gray-900 text-base">Cliques no WhatsApp</h2>
            <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">Este mês</span>
          </div>
          <div className="flex items-end gap-1 h-20">
            {[12, 18, 9, 24, 15, 30, 22, 28, 19, 35, 27, 42, 38, 45].map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm transition-all"
                style={{
                  height: `${(v / 45) * 100}%`,
                  backgroundColor: i === 13 ? mockStore.primary_color : `${mockStore.primary_color}30`,
                }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between mt-3">
            <p className="font-syne font-bold text-gray-900 text-xl">364</p>
            <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center gap-1">
              <i className="ri-arrow-up-line"></i> +18% vs mês anterior
            </span>
          </div>
        </div>

        {/* Views */}
        <div className="bg-white rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-syne font-bold text-gray-900 text-base">Visualizações do Catálogo</h2>
            <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">Este mês</span>
          </div>
          <div className="flex items-end gap-1 h-20">
            {[45, 62, 38, 71, 55, 88, 76, 92, 68, 105, 89, 118, 97, 134].map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm transition-all"
                style={{
                  height: `${(v / 134) * 100}%`,
                  backgroundColor: i === 13 ? mockStore.secondary_color : `${mockStore.secondary_color}30`,
                }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between mt-3">
            <p className="font-syne font-bold text-gray-900 text-xl">1.238</p>
            <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex items-center gap-1">
              <i className="ri-arrow-up-line"></i> +24% vs mês anterior
            </span>
          </div>
        </div>
      </div>

      {/* Top vehicles */}
      <div className="bg-white rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-syne font-bold text-gray-900 text-base">Veículos Mais Vistos</h2>
          <a
            href="/admin/veiculos"
            className="text-xs font-medium cursor-pointer whitespace-nowrap"
            style={{ color: mockStore.primary_color }}
          >
            Ver todos
          </a>
        </div>
        <div className="flex flex-col gap-3">
          {topVehicles.map((v, idx) => (
            <div key={v.id} className="flex items-center gap-3">
              <span className="w-5 text-xs text-gray-300 font-bold text-center flex-shrink-0">
                {idx + 1}
              </span>
              <div
                className="w-12 h-10 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden"
              >
                {v.photos?.[0] && (
                  <img
                    src={v.photos[0].url}
                    alt={v.name}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">
                  {v.brand} {v.name}
                </p>
                <p className="text-xs text-gray-400">{v.year_model} · {v.type}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-semibold text-gray-800">{v.views ?? 0}</p>
                <p className="text-xs text-gray-400">views</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
