import { useState, useMemo } from 'react';
import { mockVehicles, mockCategories } from '@/mocks/vehicles';
import { mockStore } from '@/mocks/store';
import CatalogHeader from './components/CatalogHeader';
import CategoryFilter from './components/CategoryFilter';
import BannerCarousel from './components/BannerCarousel';
import FeaturedSection from './components/FeaturedSection';
import CategorySection from './components/CategorySection';
import VehicleCardLarge from './components/VehicleCardLarge';
import FilterPanel, { FilterState, emptyFilters } from './components/FilterPanel';
import AnimateIn from '@/components/base/AnimateIn';

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>(emptyFilters);

  const activeVehicles = useMemo(
    () => mockVehicles.filter((v) => v.status === 'active' || v.status === 'reserved'),
    []
  );

  const activeFilterCount = useMemo(() => {
    let c = 0;
    if (filters.brands.length) c += filters.brands.length;
    if (filters.types.length) c += filters.types.length;
    if (filters.yearMin || filters.yearMax) c++;
    if (filters.priceMin !== null || filters.priceMax !== null) c++;
    if (filters.transmissions.length) c += filters.transmissions.length;
    if (filters.fuels.length) c += filters.fuels.length;
    if (filters.kmMax !== null) c++;
    return c;
  }, [filters]);

  const filtered = useMemo(() => {
    let list = activeVehicles;

    if (selectedCategory !== 'Todos') {
      list = list.filter((v) => v.type === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (v) =>
          v.brand.toLowerCase().includes(q) ||
          v.name.toLowerCase().includes(q) ||
          v.version.toLowerCase().includes(q) ||
          v.type.toLowerCase().includes(q) ||
          v.color.toLowerCase().includes(q)
      );
    }

    // Apply advanced filters
    if (filters.brands.length) {
      list = list.filter((v) => filters.brands.includes(v.brand));
    }
    if (filters.types.length) {
      list = list.filter((v) => filters.types.includes(v.type));
    }
    if (filters.yearMin) {
      list = list.filter((v) => v.year_model >= (filters.yearMin as number));
    }
    if (filters.yearMax) {
      list = list.filter((v) => v.year_model <= (filters.yearMax as number));
    }
    if (filters.priceMin !== null) {
      list = list.filter((v) => v.price >= (filters.priceMin as number));
    }
    if (filters.priceMax !== null) {
      list = list.filter((v) => v.price <= (filters.priceMax as number));
    }
    if (filters.transmissions.length) {
      list = list.filter((v) =>
        filters.transmissions.some((t) => v.transmission.toLowerCase().includes(t.toLowerCase()))
      );
    }
    if (filters.fuels.length) {
      list = list.filter((v) => filters.fuels.includes(v.fuel));
    }
    if (filters.kmMax !== null) {
      list = list.filter((v) => v.mileage <= (filters.kmMax as number));
    }

    return list;
  }, [activeVehicles, selectedCategory, searchQuery, filters]);

  const featured = useMemo(() => activeVehicles.filter((v) => v.is_featured), [activeVehicles]);

  const categorySections = useMemo(() => {
    return mockCategories
      .filter((c) => c !== 'Todos')
      .map((cat) => ({
        category: cat,
        vehicles: activeVehicles.filter((v) => v.type === cat),
      }))
      .filter((s) => s.vehicles.length > 0);
  }, [activeVehicles]);

  const isSearching = searchQuery.trim() !== '' || selectedCategory !== 'Todos' || activeFilterCount > 0;

  const handleClearAll = () => {
    setSearchQuery('');
    setSelectedCategory('Todos');
    setFilters(emptyFilters);
  };

  return (
    <div className="min-h-screen font-dm" style={{ backgroundColor: '#F8F8F6', paddingBottom: '24px' }}>
      <CatalogHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalVehicles={mockStore.total_vehicles}
        activeFilterCount={activeFilterCount}
        onFilterClick={() => setFilterOpen(true)}
      />

      {/* Spacer for fixed header */}
      <div style={{ height: '108px' }} />

      <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

      {isSearching ? (
        /* Search / filter results */
        <div className="mt-4">
          <AnimateIn type="fade-in" duration={300} threshold={0.01}>
            <div className="px-4 mb-3 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-gray-800">{filtered.length}</span> veículo{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
              </p>
              <button
                onClick={handleClearAll}
                className="text-xs cursor-pointer whitespace-nowrap"
                style={{ color: 'var(--brand-primary)' }}
              >
                Limpar filtros
              </button>
            </div>
          </AnimateIn>
          {filtered.length === 0 ? (
            <AnimateIn type="scale-in" duration={400} threshold={0.01}>
              <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
                <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                  <i className="ri-car-line text-3xl text-gray-300"></i>
                </div>
                <p className="font-syne font-bold text-gray-700 text-lg">Nenhum veículo encontrado</p>
                <p className="text-gray-400 text-sm mt-1">Tente outros termos ou categorias</p>
                <button
                  onClick={handleClearAll}
                  className="mt-4 px-5 py-2 rounded-full text-sm font-medium text-white cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: 'var(--brand-primary)' }}
                >
                  Limpar filtros
                </button>
              </div>
            </AnimateIn>
          ) : (
            filtered.map((v) => <VehicleCardLarge key={v.id} vehicle={v} />)
          )}
        </div>
      ) : (
        /* Normal home view */
        <>
          <div className="mt-4">
            <BannerCarousel />
          </div>
          <FeaturedSection vehicles={featured} />
          {categorySections.map((s) => (
            <CategorySection key={s.category} category={s.category} vehicles={s.vehicles} />
          ))}
          <div className="mt-6 px-4">
            <AnimateIn type="fade-up" duration={380}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-syne font-bold text-gray-900 text-lg">Todos os Veículos</h2>
                <span className="text-sm text-gray-400">{activeVehicles.length} anúncios</span>
              </div>
            </AnimateIn>
            {activeVehicles.map((v) => <VehicleCardLarge key={v.id} vehicle={v} />)}
          </div>
        </>
      )}

      {/* Filter Panel */}
      <FilterPanel
        open={filterOpen}
        filters={filters}
        onApply={setFilters}
        onClose={() => setFilterOpen(false)}
      />
    </div>
  );
}
