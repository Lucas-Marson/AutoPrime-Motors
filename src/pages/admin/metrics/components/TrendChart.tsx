import { useState } from 'react';
import { mockVehicleMetrics } from '@/mocks/metrics';
import { mockStore } from '@/mocks/store';

type Metric = 'views' | 'whatsapp_clicks' | 'detail_opens';

const metricOptions: { key: Metric; label: string; color: string }[] = [
  { key: 'views', label: 'Visualizações', color: mockStore.primary_color },
  { key: 'detail_opens', label: 'Detalhes', color: '#7C3AED' },
  { key: 'whatsapp_clicks', label: 'WhatsApp', color: '#16A34A' },
];

// Aggregate all vehicles daily data
const aggregated = mockVehicleMetrics[0].daily.map((d, i) => ({
  date: d.date,
  views: mockVehicleMetrics.reduce((sum, vm) => sum + (vm.daily[i]?.views ?? 0), 0),
  whatsapp_clicks: mockVehicleMetrics.reduce(
    (sum, vm) => sum + (vm.daily[i]?.whatsapp_clicks ?? 0),
    0
  ),
  detail_opens: mockVehicleMetrics.reduce(
    (sum, vm) => sum + (vm.daily[i]?.detail_opens ?? 0),
    0
  ),
}));

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

export default function TrendChart() {
  const [activeMetric, setActiveMetric] = useState<Metric>('views');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const option = metricOptions.find((m) => m.key === activeMetric)!;
  const values = aggregated.map((d) => d[activeMetric]);
  const max = Math.max(...values, 1);

  // Show every 5th label
  const labelIndices = new Set(
    aggregated.map((_, i) => i).filter((i) => i % 5 === 0 || i === aggregated.length - 1)
  );

  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="font-syne font-bold text-gray-900 text-base">Tendência — Últimos 30 dias</h2>
          <p className="text-xs text-gray-400 mt-0.5">Todos os veículos combinados</p>
        </div>
        <div className="flex items-center gap-1 bg-gray-50 rounded-xl p-1">
          {metricOptions.map((m) => (
            <button
              key={m.key}
              onClick={() => setActiveMetric(m.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                activeMetric === m.key ? 'bg-white text-gray-900' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        {/* Y-axis guides */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-6">
          {[1, 0.75, 0.5, 0.25, 0].map((f) => (
            <div key={f} className="flex items-center gap-2">
              <span className="text-xs text-gray-300 w-6 text-right flex-shrink-0">
                {Math.round(max * f)}
              </span>
              <div className="flex-1 border-t border-gray-100" />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="flex items-end gap-0.5 h-40 pl-8 pb-6 relative">
          {aggregated.map((d, i) => {
            const h = Math.max((values[i] / max) * 100, 2);
            const isHovered = hoveredIdx === i;
            return (
              <div
                key={d.date}
                className="flex-1 flex flex-col items-center justify-end cursor-pointer group"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {isHovered && (
                  <div className="absolute bottom-full mb-1 bg-gray-900 text-white text-xs rounded-lg px-2 py-1 whitespace-nowrap z-10 pointer-events-none"
                    style={{ transform: 'translateX(-50%)', left: '50%' }}
                  >
                    {formatDate(d.date)}: {values[i]}
                  </div>
                )}
                <div
                  className="w-full rounded-t-sm transition-all duration-150"
                  style={{
                    height: `${h}%`,
                    backgroundColor: isHovered ? option.color : `${option.color}50`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* X-axis labels */}
        <div className="flex pl-8 mt-1">
          {aggregated.map((d, i) => (
            <div key={d.date} className="flex-1 text-center">
              {labelIndices.has(i) && (
                <span className="text-xs text-gray-300">{formatDate(d.date)}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
