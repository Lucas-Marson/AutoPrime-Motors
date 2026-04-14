import { useState } from 'react';
import { DailyMetric } from '@/mocks/metrics';
import { mockStore } from '@/mocks/store';

interface Props {
  daily: DailyMetric[];
}

type Metric = 'views' | 'whatsapp_clicks' | 'detail_opens';

const metricOptions: { key: Metric; label: string; color: string }[] = [
  { key: 'views', label: 'Visualizações', color: mockStore.primary_color },
  { key: 'detail_opens', label: 'Detalhes', color: '#7C3AED' },
  { key: 'whatsapp_clicks', label: 'WhatsApp', color: '#16A34A' },
];

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

export default function VehicleDailyChart({ daily }: Props) {
  const [activeMetric, setActiveMetric] = useState<Metric>('views');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const option = metricOptions.find((m) => m.key === activeMetric)!;
  const values = daily.map((d) => d[activeMetric]);
  const max = Math.max(...values, 1);
  const total = values.reduce((a, b) => a + b, 0);
  const avg = Math.round(total / values.length);

  const labelIndices = new Set(
    daily.map((_, i) => i).filter((i) => i % 5 === 0 || i === daily.length - 1)
  );

  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-syne font-bold text-gray-900 text-base">Evolução Diária</h3>
          <p className="text-xs text-gray-400 mt-0.5">Últimos 30 dias</p>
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

      {/* Summary pills */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-3 py-1.5">
          <span className="text-xs text-gray-400">Total</span>
          <span className="font-syne font-bold text-gray-900 text-sm">{total.toLocaleString('pt-BR')}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-3 py-1.5">
          <span className="text-xs text-gray-400">Média/dia</span>
          <span className="font-syne font-bold text-gray-900 text-sm">{avg}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-3 py-1.5">
          <span className="text-xs text-gray-400">Pico</span>
          <span className="font-syne font-bold text-gray-900 text-sm">{max}</span>
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-6">
          {[1, 0.5, 0].map((f) => (
            <div key={f} className="flex items-center gap-2">
              <span className="text-xs text-gray-300 w-5 text-right flex-shrink-0">
                {Math.round(max * f)}
              </span>
              <div className="flex-1 border-t border-gray-100" />
            </div>
          ))}
        </div>

        <div className="flex items-end gap-0.5 h-36 pl-7 pb-6 relative">
          {daily.map((d, i) => {
            const h = Math.max((values[i] / max) * 100, 2);
            const isHovered = hoveredIdx === i;
            return (
              <div
                key={d.date}
                className="flex-1 flex flex-col items-center justify-end cursor-pointer relative"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {isHovered && (
                  <div
                    className="absolute bg-gray-900 text-white text-xs rounded-lg px-2 py-1 whitespace-nowrap z-10 pointer-events-none"
                    style={{ bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 4 }}
                  >
                    {formatDate(d.date)}: {values[i]}
                  </div>
                )}
                <div
                  className="w-full rounded-t-sm transition-all duration-150"
                  style={{
                    height: `${h}%`,
                    backgroundColor: isHovered ? option.color : `${option.color}55`,
                  }}
                />
              </div>
            );
          })}
        </div>

        <div className="flex pl-7 mt-1">
          {daily.map((d, i) => (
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
