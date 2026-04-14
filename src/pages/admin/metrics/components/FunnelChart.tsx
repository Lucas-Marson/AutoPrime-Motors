import { mockStoreFunnel } from '@/mocks/metrics';

export default function FunnelChart() {
  const max = mockStoreFunnel[0].value;

  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-syne font-bold text-gray-900 text-base">Funil de Conversão</h2>
          <p className="text-xs text-gray-400 mt-0.5">Jornada do visitante até o contato</p>
        </div>
        <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">Este mês</span>
      </div>

      <div className="flex flex-col gap-3">
        {mockStoreFunnel.map((step, idx) => {
          const pct = Math.round((step.value / max) * 100);
          const dropPct =
            idx > 0
              ? Math.round(
                  ((mockStoreFunnel[idx - 1].value - step.value) /
                    mockStoreFunnel[idx - 1].value) *
                    100
                )
              : null;

          return (
            <div key={step.label}>
              {dropPct !== null && (
                <div className="flex items-center gap-2 mb-2 ml-1">
                  <div className="w-px h-4 bg-gray-200 ml-3" />
                  <span className="text-xs text-gray-400">
                    <span className="text-red-400 font-medium">-{dropPct}%</span> de queda
                  </span>
                </div>
              )}
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${step.color}15` }}
                >
                  <i className={`${step.icon} text-sm`} style={{ color: step.color }}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600 font-medium">{step.label}</span>
                    <span className="font-syne font-bold text-gray-900 text-sm">
                      {step.value.toLocaleString('pt-BR')}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, backgroundColor: step.color }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{pct}% do topo</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between">
        <span className="text-xs text-gray-500">Taxa de conversão geral</span>
        <div className="flex items-center gap-1.5">
          <span className="font-syne font-bold text-green-600 text-lg">29,4%</span>
          <span className="text-xs text-green-500 bg-green-50 px-1.5 py-0.5 rounded-full">
            +3,2pp vs mês anterior
          </span>
        </div>
      </div>
    </div>
  );
}
