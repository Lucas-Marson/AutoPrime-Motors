import { VehicleMetric } from '@/mocks/metrics';
import { mockStore } from '@/mocks/store';

interface Props {
  metric: VehicleMetric;
}

interface Step {
  label: string;
  value: number;
  icon: string;
  color: string;
  description: string;
}

export default function VehicleFunnelDetail({ metric }: Props) {
  const steps: Step[] = [
    {
      label: 'Visualizações no Catálogo',
      value: metric.views,
      icon: 'ri-eye-line',
      color: mockStore.primary_color,
      description: 'Vezes que o card apareceu na listagem',
    },
    {
      label: 'Abriram a Página',
      value: metric.detail_opens,
      icon: 'ri-file-list-3-line',
      color: '#7C3AED',
      description: 'Clicaram para ver os detalhes completos',
    },
    {
      label: 'Visualizaram Fotos',
      value: metric.photo_views,
      icon: 'ri-image-line',
      color: '#D97706',
      description: 'Interagiram com a galeria de fotos',
    },
    {
      label: 'Clicaram no WhatsApp',
      value: metric.whatsapp_clicks,
      icon: 'ri-whatsapp-line',
      color: '#16A34A',
      description: 'Iniciaram contato via WhatsApp',
    },
    {
      label: 'Compartilhamentos',
      value: metric.share_clicks,
      icon: 'ri-share-line',
      color: '#0EA5E9',
      description: 'Compartilharam o link do veículo',
    },
  ];

  const topValue = steps[0].value;

  return (
    <div className="bg-white rounded-2xl p-5">
      <h3 className="font-syne font-bold text-gray-900 text-base mb-1">Funil de Conversão</h3>
      <p className="text-xs text-gray-400 mb-5">Jornada do visitante neste veículo</p>

      <div className="flex flex-col gap-4">
        {steps.map((step, idx) => {
          const pct = Math.round((step.value / topValue) * 100);
          const drop =
            idx > 0
              ? Math.round(((steps[idx - 1].value - step.value) / steps[idx - 1].value) * 100)
              : null;

          return (
            <div key={step.label}>
              {drop !== null && (
                <div className="flex items-center gap-2 mb-3 ml-4">
                  <div className="w-px h-3 bg-gray-200" />
                  <span className="text-xs text-gray-400">
                    <span className="text-red-400 font-medium">-{drop}%</span> de queda
                  </span>
                </div>
              )}
              <div className="flex items-start gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: `${step.color}15` }}
                >
                  <i className={`${step.icon} text-sm`} style={{ color: step.color }}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <p className="text-sm font-medium text-gray-700">{step.label}</p>
                      <p className="text-xs text-gray-400">{step.description}</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-3">
                      <p className="font-syne font-bold text-gray-900 text-base">
                        {step.value.toLocaleString('pt-BR')}
                      </p>
                      <p className="text-xs text-gray-400">{pct}%</p>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, backgroundColor: step.color }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-gray-50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Taxa de conversão</p>
            <p className="text-xs text-gray-400">Visualizações → WhatsApp</p>
          </div>
          <div className="text-right">
            <p className="font-syne font-bold text-green-600 text-xl">
              {metric.views > 0
                ? ((metric.whatsapp_clicks / metric.views) * 100).toFixed(1)
                : '0'}%
            </p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
          <i className="ri-time-line"></i>
          <span>
            Tempo médio na página:{' '}
            <strong className="text-gray-600">
              {Math.floor(metric.avg_time_seconds / 60)}m{' '}
              {metric.avg_time_seconds % 60}s
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
}
