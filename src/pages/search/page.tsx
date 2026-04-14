import { useState, useMemo } from 'react';
import { mockVehicles } from '@/mocks/vehicles';
import SearchHeader from './components/SearchHeader';
import SearchFilters, { SearchFiltersState, emptySearchFilters } from './components/SearchFilters';
import SearchResultCard from './components/SearchResultCard';
import StoreMapCard from './components/StoreMapCard';
import AnimateIn from '@/components/base/AnimateIn';

type TabType = 'results' | 'filters' | 'map';

export default function SearchPage() {
  const [filters, setFilters] = useState<SearchFiltersState>(emptySearchFilters);
  const [activeTab, setActiveTab] = useState<TabType>('results');

  const activeVehicles = useMemo(
    () => mockVehicles.filter((v) => v.status === 'active' || v.status === 'reserved'),
    []
  );

  const results = useMemo(() => {
    let list = activeVehicles;

    if (filters.query.trim()) {
      const q = filters.query.toLowerCase();
      list = list.filter(
        (v) =>
          v.brand.toLowerCase().includes(q) ||
          v.name.toLowerCase().includes(q) ||
          v.version.toLowerCase().includes(q) ||
          v.type.toLowerCase().includes(q) ||
          v.color.toLowerCase().includes(q)
      );
    }
    if (filters.brands.length) list = list.filter((v) => filters.brands.includes(v.brand));
    if (filters.types.length) list = list.filter((v) => filters.types.includes(v.type));
    if (filters.yearMin) list = list.filter((v) => v.year_model >= (filters.yearMin as number));
    if (filters.yearMax) list = list.filter((v) => v.year_model <= (filters.yearMax as number));
    if (filters.priceMax !== null) list = list.filter((v) => v.price <= (filters.priceMax as number));
    if (filters.transmissions.length) {
      list = list.filter((v) =>
        filters.transmissions.some((t) => v.transmission.toLowerCase().includes(t.toLowerCase()))
      );
    }
    if (filters.fuels.length) list = list.filter((v) => filters.fuels.includes(v.fuel));
    if (filters.kmMax !== null) list = list.filter((v) => v.mileage <= (filters.kmMax as number));

    switch (filters.sortBy) {
      case 'price_asc': return [...list].sort((a, b) => a.price - b.price);
      case 'price_desc': return [...list].sort((a, b) => b.price - a.price);
      case 'year_desc': return [...list].sort((a, b) => b.year_model - a.year_model);
      case 'km_asc': return [...list].sort((a, b) => a.mileage - b.mileage);
      default: return list;
    }
  }, [activeVehicles, filters]);

  const activeFilterCount = useMemo(() => {
    let c = 0;
    if (filters.brands.length) c += filters.brands.length;
    if (filters.types.length) c += filters.types.length;
    if (filters.yearMin || filters.yearMax) c++;
    if (filters.priceMax !== null) c++;
    if (filters.transmissions.length) c += filters.transmissions.length;
    if (filters.fuels.length) c += filters.fuels.length;
    if (filters.kmMax !== null) c++;
    return c;
  }, [filters]);

  const tabs: { id: TabType; label: string; icon: string }[] = [
    { id: 'results', label: 'Resultados', icon: 'ri-list-check-2' },
    { id: 'filters', label: `Filtros${activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}`, icon: 'ri-equalizer-2-line' },
    { id: 'map', label: 'Localização', icon: 'ri-map-pin-line' },
  ];

  return (
    <div className="min-h-screen font-dm" style={{ backgroundColor: '#F8F8F6', paddingBottom: '32px' }}>
      <SearchHeader
        query={filters.query}
        onQueryChange={(q) => setFilters((f) => ({ ...f, query: q }))}
      />

      {/* Spacer */}
      <div style={{ height: '64px' }} />

      {/* Tab bar */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-100 px-4">
        <div className="flex gap-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-semibold cursor-pointer whitespace-nowrap transition-all border-b-2 ${
                activeTab === tab.id
                  ? 'border-current'
                  : 'border-transparent text-gray-400'
              }`}
              style={activeTab === tab.id ? { color: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className={`${tab.icon} text-sm`}></i>
              </div>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-4">
        {activeTab === 'results' && (
          <>
            {/* Quick stats */}
            <AnimateIn type="fade-in" duration={300} threshold={0.01}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-800">{results.length}</span>{' '}
                  veículo{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''}
                </p>
                {activeFilterCount > 0 && (
                  <button
                    onClick={() => setFilters((f) => ({ ...emptySearchFilters, query: f.query, sortBy: f.sortBy }))}
                    className="text-xs cursor-pointer whitespace-nowrap"
                    style={{ color: 'var(--brand-primary)' }}
                  >
                    Limpar filtros
                  </button>
                )}
              </div>
            </AnimateIn>

            {results.length === 0 ? (
              <AnimateIn type="scale-in" duration={400} threshold={0.01}>
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                    <i className="ri-car-line text-3xl text-gray-300"></i>
                  </div>
                  <p className="font-syne font-bold text-gray-700 text-lg">Nenhum resultado</p>
                  <p className="text-gray-400 text-sm mt-1 max-w-xs">
                    Tente outros termos ou ajuste os filtros para encontrar o veículo ideal
                  </p>
                  <button
                    onClick={() => setActiveTab('filters')}
                    className="mt-4 px-5 py-2.5 rounded-full text-sm font-semibold text-white cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: 'var(--brand-primary)' }}
                  >
                    Ajustar filtros
                  </button>
                </div>
              </AnimateIn>
            ) : (
              <div className="flex flex-col gap-3">
                {results.map((v, i) => (
                  <SearchResultCard key={v.id} vehicle={v} index={i} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'filters' && (
          <SearchFilters
            filters={filters}
            onChange={setFilters}
            resultCount={results.length}
          />
        )}

        {activeTab === 'map' && (
          <>
            <StoreMapCard />

            {/* Quick tips */}
            <AnimateIn type="fade-up" delay={100} duration={400}>
              <div className="mt-4 bg-white rounded-2xl p-4">
                <h3 className="font-syne font-bold text-gray-900 text-sm mb-3">Como nos encontrar</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold"
                      style={{ backgroundColor: 'var(--brand-primary)' }}
                    >
                      1
                    </div>
                    <p className="text-sm text-gray-600 leading-snug">
                      Estamos na <strong>Av. Paulista, 1234</strong>, próximo à estação Trianon-MASP do metrô.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold"
                      style={{ backgroundColor: 'var(--brand-primary)' }}
                    >
                      2
                    </div>
                    <p className="text-sm text-gray-600 leading-snug">
                      Estacionamento gratuito para clientes no subsolo do edifício.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold"
                      style={{ backgroundColor: 'var(--brand-primary)' }}
                    >
                      3
                    </div>
                    <p className="text-sm text-gray-600 leading-snug">
                      Agende uma visita pelo WhatsApp e garanta atendimento exclusivo com nosso consultor.
                    </p>
                  </div>
                </div>
              </div>
            </AnimateIn>

            {/* Nearby landmarks */}
            <AnimateIn type="fade-up" delay={180} duration={400}>
              <div className="mt-3 bg-white rounded-2xl p-4">
                <h3 className="font-syne font-bold text-gray-900 text-sm mb-3">Pontos de referência</h3>
                <div className="space-y-2.5">
                  {[
                    { icon: 'ri-train-line', label: 'Metrô Trianon-MASP', dist: '200m' },
                    { icon: 'ri-building-line', label: 'MASP', dist: '300m' },
                    { icon: 'ri-parking-box-line', label: 'Estacionamento Shopping', dist: '150m' },
                    { icon: 'ri-bus-line', label: 'Terminal de ônibus', dist: '400m' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-gray-100 flex-shrink-0">
                        <i className={`${item.icon} text-gray-500 text-sm`}></i>
                      </div>
                      <span className="text-sm text-gray-700 flex-1">{item.label}</span>
                      <span className="text-xs text-gray-400 font-medium">{item.dist}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateIn>
          </>
        )}
      </div>
    </div>
  );
}
