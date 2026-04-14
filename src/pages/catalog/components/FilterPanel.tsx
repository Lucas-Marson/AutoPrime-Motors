import { useState, useEffect } from 'react';
import { mockVehicles } from '@/mocks/vehicles';

export interface FilterState {
  brands: string[];
  types: string[];
  yearMin: number | null;
  yearMax: number | null;
  priceMin: number | null;
  priceMax: number | null;
  transmissions: string[];
  fuels: string[];
  kmMax: number | null;
}

export const emptyFilters: FilterState = {
  brands: [],
  types: [],
  yearMin: null,
  yearMax: null,
  priceMin: null,
  priceMax: null,
  transmissions: [],
  fuels: [],
  kmMax: null,
};

const BRAND_LOGOS: Record<string, string> = {
  Toyota: 'https://readdy.ai/api/search-image?query=Toyota%20logo%20emblem%20red%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-toyota&orientation=squarish',
  Honda: 'https://readdy.ai/api/search-image?query=Honda%20logo%20emblem%20red%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-honda&orientation=squarish',
  Volkswagen: 'https://readdy.ai/api/search-image?query=Volkswagen%20VW%20logo%20emblem%20blue%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-vw&orientation=squarish',
  Jeep: 'https://readdy.ai/api/search-image?query=Jeep%20logo%20emblem%20black%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-jeep&orientation=squarish',
  Hyundai: 'https://readdy.ai/api/search-image?query=Hyundai%20logo%20emblem%20silver%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-hyundai&orientation=squarish',
  Chevrolet: 'https://readdy.ai/api/search-image?query=Chevrolet%20logo%20emblem%20gold%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-chevrolet&orientation=squarish',
  Ford: 'https://readdy.ai/api/search-image?query=Ford%20logo%20emblem%20blue%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-ford&orientation=squarish',
  Fiat: 'https://readdy.ai/api/search-image?query=Fiat%20logo%20emblem%20red%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-fiat&orientation=squarish',
  Renault: 'https://readdy.ai/api/search-image?query=Renault%20logo%20emblem%20yellow%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-renault&orientation=squarish',
  BMW: 'https://readdy.ai/api/search-image?query=BMW%20logo%20emblem%20blue%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-bmw&orientation=squarish',
  Nissan: 'https://readdy.ai/api/search-image?query=Nissan%20logo%20emblem%20silver%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-nissan&orientation=squarish',
  Mercedes: 'https://readdy.ai/api/search-image?query=Mercedes%20Benz%20logo%20emblem%20silver%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-mercedes&orientation=squarish',
  Audi: 'https://readdy.ai/api/search-image?query=Audi%20logo%20emblem%20silver%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-audi&orientation=squarish',
  Mitsubishi: 'https://readdy.ai/api/search-image?query=Mitsubishi%20logo%20emblem%20red%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-mitsubishi&orientation=squarish',
  Kia: 'https://readdy.ai/api/search-image?query=Kia%20logo%20emblem%20black%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-kia&orientation=squarish',
  Peugeot: 'https://readdy.ai/api/search-image?query=Peugeot%20lion%20logo%20emblem%20black%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-peugeot&orientation=squarish',
  Citroën: 'https://readdy.ai/api/search-image?query=Citroen%20logo%20emblem%20silver%20white%20clean%20minimal%20brand%20icon%20on%20white%20background&width=80&height=80&seq=logo-citroen&orientation=squarish',
};

const TRANSMISSIONS = ['Manual', 'Automático', 'CVT', 'Semi-automático'];
const FUELS = ['Flex', 'Gasolina', 'Diesel', 'Elétrico', 'Híbrido'];
const KM_OPTIONS = [
  { label: 'Até 20 mil km', value: 20000 },
  { label: 'Até 50 mil km', value: 50000 },
  { label: 'Até 80 mil km', value: 80000 },
  { label: 'Até 120 mil km', value: 120000 },
  { label: 'Qualquer km', value: null },
];

const PRICE_RANGES = [
  { label: 'Até R$ 80 mil', min: null, max: 80000 },
  { label: 'R$ 80k – 120k', min: 80000, max: 120000 },
  { label: 'R$ 120k – 180k', min: 120000, max: 180000 },
  { label: 'R$ 180k – 250k', min: 180000, max: 250000 },
  { label: 'Acima de R$ 250k', min: 250000, max: null },
];

interface FilterPanelProps {
  open: boolean;
  filters: FilterState;
  onApply: (f: FilterState) => void;
  onClose: () => void;
}

export default function FilterPanel({ open, filters, onApply, onClose }: FilterPanelProps) {
  const [local, setLocal] = useState<FilterState>(filters);

  useEffect(() => {
    setLocal(filters);
  }, [filters, open]);

  // Derive available brands from mock data
  const availableBrands = Array.from(new Set(mockVehicles.map((v) => v.brand))).sort();
  const availableTypes = Array.from(new Set(mockVehicles.map((v) => v.type))).sort();

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 15 }, (_, i) => currentYear - i);

  const toggleItem = (key: 'brands' | 'types' | 'transmissions' | 'fuels', value: string) => {
    setLocal((prev) => {
      const arr = prev[key] as string[];
      return {
        ...prev,
        [key]: arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value],
      };
    });
  };

  const countActive = () => {
    let c = 0;
    if (local.brands.length) c += local.brands.length;
    if (local.types.length) c += local.types.length;
    if (local.yearMin || local.yearMax) c++;
    if (local.priceMin !== null || local.priceMax !== null) c++;
    if (local.transmissions.length) c += local.transmissions.length;
    if (local.fuels.length) c += local.fuels.length;
    if (local.kmMax !== null) c++;
    return c;
  };

  const handleReset = () => setLocal(emptyFilters);

  const handleApply = () => {
    onApply(local);
    onClose();
  };

  const setPriceRange = (min: number | null, max: number | null) => {
    setLocal((prev) => ({ ...prev, priceMin: min, priceMax: max }));
  };

  const isPriceSelected = (min: number | null, max: number | null) =>
    local.priceMin === min && local.priceMax === max;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Bottom sheet */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl transition-transform duration-300 ease-out flex flex-col`}
        style={{
          transform: open ? 'translateY(0)' : 'translateY(100%)',
          maxHeight: '88vh',
        }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 bg-gray-200 rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-2">
            <h2 className="font-syne font-bold text-gray-900 text-base">Filtros</h2>
            {countActive() > 0 && (
              <span
                className="text-xs font-bold text-white px-2 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                {countActive()}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {countActive() > 0 && (
              <button
                onClick={handleReset}
                className="text-sm text-gray-400 cursor-pointer whitespace-nowrap"
              >
                Limpar tudo
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 cursor-pointer"
            >
              <i className="ri-close-line text-gray-600 text-base"></i>
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 px-4 py-4 space-y-6">

          {/* Marcas */}
          <section>
            <h3 className="font-syne font-bold text-gray-800 text-sm mb-3">Marcas</h3>
            <div className="grid grid-cols-4 gap-2">
              {availableBrands.map((brand) => {
                const selected = local.brands.includes(brand);
                return (
                  <button
                    key={brand}
                    onClick={() => toggleItem('brands', brand)}
                    className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border-2 transition-all cursor-pointer ${
                      selected
                        ? 'border-current bg-red-50'
                        : 'border-gray-100 bg-gray-50'
                    }`}
                    style={selected ? { borderColor: 'var(--brand-primary)' } : {}}
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg overflow-hidden bg-white">
                      {BRAND_LOGOS[brand] ? (
                        <img
                          src={BRAND_LOGOS[brand]}
                          alt={brand}
                          className="w-8 h-8 object-contain"
                        />
                      ) : (
                        <span className="text-xs font-bold text-gray-500">{brand.slice(0, 2).toUpperCase()}</span>
                      )}
                    </div>
                    <span
                      className={`text-xs font-medium leading-tight text-center ${selected ? 'font-bold' : 'text-gray-600'}`}
                      style={selected ? { color: 'var(--brand-primary)' } : {}}
                    >
                      {brand}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Tipo */}
          <section>
            <h3 className="font-syne font-bold text-gray-800 text-sm mb-3">Tipo de Veículo</h3>
            <div className="flex flex-wrap gap-2">
              {availableTypes.map((type) => {
                const selected = local.types.includes(type);
                return (
                  <button
                    key={type}
                    onClick={() => toggleItem('types', type)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all cursor-pointer whitespace-nowrap ${
                      selected ? 'text-white border-transparent' : 'bg-white text-gray-600 border-gray-200'
                    }`}
                    style={selected ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Ano */}
          <section>
            <h3 className="font-syne font-bold text-gray-800 text-sm mb-3">Ano</h3>
            <div className="flex gap-3 items-center">
              <div className="flex-1">
                <label className="text-xs text-gray-400 mb-1 block">De</label>
                <select
                  value={local.yearMin ?? ''}
                  onChange={(e) => setLocal((p) => ({ ...p, yearMin: e.target.value ? Number(e.target.value) : null }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white outline-none cursor-pointer"
                >
                  <option value="">Qualquer</option>
                  {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <div className="text-gray-300 mt-4">—</div>
              <div className="flex-1">
                <label className="text-xs text-gray-400 mb-1 block">Até</label>
                <select
                  value={local.yearMax ?? ''}
                  onChange={(e) => setLocal((p) => ({ ...p, yearMax: e.target.value ? Number(e.target.value) : null }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white outline-none cursor-pointer"
                >
                  <option value="">Qualquer</option>
                  {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>
          </section>

          {/* Preço */}
          <section>
            <h3 className="font-syne font-bold text-gray-800 text-sm mb-3">Faixa de Preço</h3>
            <div className="flex flex-wrap gap-2">
              {PRICE_RANGES.map((range) => {
                const selected = isPriceSelected(range.min, range.max);
                return (
                  <button
                    key={range.label}
                    onClick={() => selected ? setPriceRange(null, null) : setPriceRange(range.min, range.max)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border-2 transition-all cursor-pointer whitespace-nowrap ${
                      selected ? 'text-white border-transparent' : 'bg-white text-gray-600 border-gray-200'
                    }`}
                    style={selected ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                  >
                    {range.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Câmbio */}
          <section>
            <h3 className="font-syne font-bold text-gray-800 text-sm mb-3">Câmbio</h3>
            <div className="flex flex-wrap gap-2">
              {TRANSMISSIONS.map((t) => {
                const selected = local.transmissions.includes(t);
                return (
                  <button
                    key={t}
                    onClick={() => toggleItem('transmissions', t)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all cursor-pointer whitespace-nowrap ${
                      selected ? 'text-white border-transparent' : 'bg-white text-gray-600 border-gray-200'
                    }`}
                    style={selected ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Combustível */}
          <section>
            <h3 className="font-syne font-bold text-gray-800 text-sm mb-3">Combustível</h3>
            <div className="flex flex-wrap gap-2">
              {FUELS.map((f) => {
                const selected = local.fuels.includes(f);
                return (
                  <button
                    key={f}
                    onClick={() => toggleItem('fuels', f)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all cursor-pointer whitespace-nowrap ${
                      selected ? 'text-white border-transparent' : 'bg-white text-gray-600 border-gray-200'
                    }`}
                    style={selected ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Quilometragem */}
          <section>
            <h3 className="font-syne font-bold text-gray-800 text-sm mb-3">Quilometragem</h3>
            <div className="flex flex-wrap gap-2">
              {KM_OPTIONS.map((opt) => {
                const selected = local.kmMax === opt.value;
                return (
                  <button
                    key={opt.label}
                    onClick={() => setLocal((p) => ({ ...p, kmMax: selected ? null : opt.value }))}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border-2 transition-all cursor-pointer whitespace-nowrap ${
                      selected ? 'text-white border-transparent' : 'bg-white text-gray-600 border-gray-200'
                    }`}
                    style={selected ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Bottom padding */}
          <div className="h-4" />
        </div>

        {/* Apply button */}
        <div className="px-4 py-4 border-t border-gray-100 flex-shrink-0 bg-white">
          <button
            onClick={handleApply}
            className="w-full py-3.5 rounded-xl text-white font-syne font-bold text-sm cursor-pointer whitespace-nowrap transition-opacity active:opacity-80"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            Ver resultados
          </button>
        </div>
      </div>
    </>
  );
}
