import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockVehicles } from '@/mocks/vehicles';
import { mockVehicleMetrics } from '@/mocks/metrics';
import { mockStore } from '@/mocks/store';
import MiniBarChart from './MiniBarChart';

type SortKey = 'views' | 'detail_opens' | 'whatsapp_clicks' | 'conversion';

const enriched = mockVehicles.map((v) => {
  const m = mockVehicleMetrics.find((x) => x.vehicle_id === v.id)!;
  return {
    ...v,
    metrics: m,
    conversion: m.views > 0 ? Math.round((m.whatsapp_clicks / m.views) * 100) : 0,
  };
});

export default function VehicleMetricsTable() {
  const navigate = useNavigate();
  const [sortKey, setSortKey] = useState<SortKey>('views');
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');
  const [search, setSearch] = useState('');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const filtered = enriched
    .filter(
      (v) =>
        `${v.brand} ${v.name} ${v.version}`
          .toLowerCase()
          .includes(search.toLowerCase())
    )
    .sort((a, b) => {
      let av = 0;
      let bv = 0;
      if (sortKey === 'views') { av = a.metrics.views; bv = b.metrics.views; }
      else if (sortKey === 'detail_opens') { av = a.metrics.detail_opens; bv = b.metrics.detail_opens; }
      else if (sortKey === 'whatsapp_clicks') { av = a.metrics.whatsapp_clicks; bv = b.metrics.whatsapp_clicks; }
      else if (sortKey === 'conversion') { av = a.conversion; bv = b.conversion; }
      return sortDir === 'desc' ? bv - av : av - bv;
    });

  const SortIcon = ({ k }: { k: SortKey }) => (
    <i
      className={`ml-1 text-xs ${
        sortKey === k
          ? sortDir === 'desc'
            ? 'ri-arrow-down-s-line'
            : 'ri-arrow-up-s-line'
          : 'ri-arrow-up-down-line text-gray-300'
      }`}
      style={sortKey === k ? { color: mockStore.primary_color } : {}}
    />
  );

  return (
    <div className="bg-white rounded-2xl p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="font-syne font-bold text-gray-900 text-base">Métricas por Veículo</h2>
          <p className="text-xs text-gray-400 mt-0.5">{filtered.length} veículos</p>
        </div>
        <div className="relative">
          <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
          <input
            type="text"
            placeholder="Buscar veículo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 w-full sm:w-52"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left pb-3 text-xs font-medium text-gray-400 pr-4">Veículo</th>
              <th
                className="text-right pb-3 text-xs font-medium text-gray-400 cursor-pointer whitespace-nowrap px-3 hover:text-gray-600"
                onClick={() => handleSort('views')}
              >
                Visualizações <SortIcon k="views" />
              </th>
              <th
                className="text-right pb-3 text-xs font-medium text-gray-400 cursor-pointer whitespace-nowrap px-3 hover:text-gray-600 hidden md:table-cell"
                onClick={() => handleSort('detail_opens')}
              >
                Detalhes <SortIcon k="detail_opens" />
              </th>
              <th
                className="text-right pb-3 text-xs font-medium text-gray-400 cursor-pointer whitespace-nowrap px-3 hover:text-gray-600"
                onClick={() => handleSort('whatsapp_clicks')}
              >
                WhatsApp <SortIcon k="whatsapp_clicks" />
              </th>
              <th
                className="text-right pb-3 text-xs font-medium text-gray-400 cursor-pointer whitespace-nowrap px-3 hover:text-gray-600 hidden lg:table-cell"
                onClick={() => handleSort('conversion')}
              >
                Conversão <SortIcon k="conversion" />
              </th>
              <th className="text-right pb-3 text-xs font-medium text-gray-400 hidden lg:table-cell">
                Tendência (30d)
              </th>
              <th className="pb-3 w-8"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((v) => (
              <tr key={v.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-10 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
                      {v.photos?.[0] && (
                        <img
                          src={v.photos[0].url}
                          alt={v.name}
                          className="w-full h-full object-cover object-top"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-800 truncate text-sm">
                        {v.brand} {v.name}
                      </p>
                      <p className="text-xs text-gray-400 truncate">{v.version}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-3 text-right">
                  <span className="font-syne font-bold text-gray-900">
                    {v.metrics.views.toLocaleString('pt-BR')}
                  </span>
                </td>
                <td className="py-3 px-3 text-right hidden md:table-cell">
                  <span className="text-gray-600">{v.metrics.detail_opens.toLocaleString('pt-BR')}</span>
                </td>
                <td className="py-3 px-3 text-right">
                  <span className="text-green-600 font-medium">{v.metrics.whatsapp_clicks}</span>
                </td>
                <td className="py-3 px-3 text-right hidden lg:table-cell">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      v.conversion >= 10
                        ? 'bg-green-50 text-green-600'
                        : v.conversion >= 5
                        ? 'bg-amber-50 text-amber-600'
                        : 'bg-red-50 text-red-500'
                    }`}
                  >
                    {v.conversion}%
                  </span>
                </td>
                <td className="py-3 pl-3 hidden lg:table-cell">
                  <div className="w-24">
                    <MiniBarChart
                      data={v.metrics.daily.slice(-14).map((d) => d.views)}
                      color={mockStore.primary_color}
                      height={32}
                    />
                  </div>
                </td>
                <td className="py-3 pl-2">
                  <button
                    onClick={() => navigate(`/admin/metricas/${v.id}`)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-300 hover:text-gray-600 hover:bg-gray-100 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                    title="Ver detalhes"
                  >
                    <i className="ri-arrow-right-s-line text-base"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
