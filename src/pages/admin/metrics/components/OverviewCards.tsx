import { mockMonthlyTotals } from '@/mocks/metrics';
import { mockStore } from '@/mocks/store';

interface StatCard {
  label: string;
  value: number | string;
  prev?: number;
  icon: string;
  color: string;
  bg: string;
  suffix?: string;
  format?: 'number' | 'percent';
}

const cards: StatCard[] = [
  {
    label: 'Visualizações',
    value: mockMonthlyTotals.views,
    prev: mockMonthlyTotals.prev_views,
    icon: 'ri-eye-line',
    color: mockStore.primary_color,
    bg: `${mockStore.primary_color}15`,
    format: 'number',
  },
  {
    label: 'Detalhes Abertos',
    value: mockMonthlyTotals.detail_opens,
    prev: mockMonthlyTotals.prev_detail,
    icon: 'ri-file-list-3-line',
    color: '#7C3AED',
    bg: '#F5F3FF',
    format: 'number',
  },
  {
    label: 'Cliques WhatsApp',
    value: mockMonthlyTotals.whatsapp_clicks,
    prev: mockMonthlyTotals.prev_whatsapp,
    icon: 'ri-whatsapp-line',
    color: '#16A34A',
    bg: '#F0FDF4',
    format: 'number',
  },
  {
    label: 'Taxa de Conversão',
    value: mockMonthlyTotals.conversion_rate,
    icon: 'ri-percent-line',
    color: '#D97706',
    bg: '#FFFBEB',
    suffix: '%',
    format: 'percent',
  },
];

function calcGrowth(current: number, prev: number) {
  return Math.round(((current - prev) / prev) * 100);
}

export default function OverviewCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((c) => {
        const growth =
          typeof c.value === 'number' && c.prev !== undefined
            ? calcGrowth(c.value as number, c.prev)
            : null;

        return (
          <div key={c.label} className="bg-white rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: c.bg }}
              >
                <i className={`${c.icon} text-lg`} style={{ color: c.color }}></i>
              </div>
              {growth !== null && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    growth >= 0
                      ? 'text-green-600 bg-green-50'
                      : 'text-red-500 bg-red-50'
                  }`}
                >
                  {growth >= 0 ? '+' : ''}
                  {growth}%
                </span>
              )}
            </div>
            <p className="font-syne font-bold text-gray-900 text-2xl">
              {c.format === 'percent'
                ? `${c.value}%`
                : (c.value as number).toLocaleString('pt-BR')}
            </p>
            <p className="text-gray-400 text-xs mt-0.5">{c.label}</p>
            {growth !== null && (
              <p className="text-xs text-gray-300 mt-1">vs mês anterior</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
