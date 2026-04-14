import { VehicleMetric } from '@/mocks/metrics';
import { mockStore } from '@/mocks/store';

interface Props {
  metric: VehicleMetric;
}

export default function VehicleStatsCards({ metric }: Props) {
  const conversion =
    metric.views > 0
      ? ((metric.whatsapp_clicks / metric.views) * 100).toFixed(1)
      : '0';

  const cards = [
    {
      label: 'Visualizações',
      value: metric.views.toLocaleString('pt-BR'),
      icon: 'ri-eye-line',
      color: mockStore.primary_color,
      bg: `${mockStore.primary_color}15`,
    },
    {
      label: 'Detalhes Abertos',
      value: metric.detail_opens.toLocaleString('pt-BR'),
      icon: 'ri-file-list-3-line',
      color: '#7C3AED',
      bg: '#F5F3FF',
    },
    {
      label: 'Fotos Visualizadas',
      value: metric.photo_views.toLocaleString('pt-BR'),
      icon: 'ri-image-line',
      color: '#D97706',
      bg: '#FFFBEB',
    },
    {
      label: 'Cliques WhatsApp',
      value: metric.whatsapp_clicks.toLocaleString('pt-BR'),
      icon: 'ri-whatsapp-line',
      color: '#16A34A',
      bg: '#F0FDF4',
    },
    {
      label: 'Compartilhamentos',
      value: metric.share_clicks.toLocaleString('pt-BR'),
      icon: 'ri-share-line',
      color: '#0EA5E9',
      bg: '#F0F9FF',
    },
    {
      label: 'Conversão',
      value: `${conversion}%`,
      icon: 'ri-percent-line',
      color: '#E63946',
      bg: '#FFF1F2',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((c) => (
        <div key={c.label} className="bg-white rounded-2xl p-4">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center mb-3"
            style={{ backgroundColor: c.bg }}
          >
            <i className={`${c.icon} text-sm`} style={{ color: c.color }}></i>
          </div>
          <p className="font-syne font-bold text-gray-900 text-xl">{c.value}</p>
          <p className="text-gray-400 text-xs mt-0.5">{c.label}</p>
        </div>
      ))}
    </div>
  );
}
