import { useState } from 'react';
import AnimateIn from '@/components/base/AnimateIn';

export interface SearchFiltersState {
  query: string;
  brands: string[];
  types: string[];
  yearMin: number | null;
  yearMax: number | null;
  priceMax: number | null;
  transmissions: string[];
  fuels: string[];
  kmMax: number | null;
  sortBy: 'relevance' | 'price_asc' | 'price_desc' | 'year_desc' | 'km_asc';
}

export const emptySearchFilters: SearchFiltersState = {
  query: '',
  brands: [],
  types: [],
  yearMin: null,
  yearMax: null,
  priceMax: null,
  transmissions: [],
  fuels: [],
  kmMax: null,
  sortBy: 'relevance',
};

const BRANDS = ['Toyota', 'Honda', 'Volkswagen', 'Chevrolet', 'Ford', 'Hyundai', 'Jeep', 'BMW', 'Mercedes-Benz', 'Audi'];
const TYPES = ['SUV', 'Sedan', 'Hatch', 'Pickup', 'Minivan', 'Esportivo', 'Elétrico'];
const TRANSMISSIONS = ['Automático', 'Manual', 'CVT', 'Semi-automático'];
const FUELS = ['Flex', 'Gasolina', 'Diesel', 'Elétrico', 'Híbrido'];
const PRICE_OPTIONS = [
  { label: 'Até R$ 50 mil', value: 50000 },
  { label: 'Até R$ 80 mil', value: 80000 },
  { label: 'Até R$ 120 mil', value: 120000 },
  { label: 'Até R$ 200 mil', value: 200000 },
  { label: 'Até R$ 350 mil', value: 350000 },
];
const KM_OPTIONS = [
  { label: 'Até 20 mil km', value: 20000 },
  { label: 'Até 50 mil km', value: 50000 },
  { label: 'Até 80 mil km', value: 80000 },
  { label: 'Até 120 mil km', value: 120000 },
];
const SORT_OPTIONS = [
  { label: 'Relevância', value: 'relevance' },
  { label: 'Menor preço', value: 'price_asc' },
  { label: 'Maior preço', value: 'price_desc' },
  { label: 'Mais novo', value: 'year_desc' },
  { label: 'Menor km', value: 'km_asc' },
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 16 }, (_, i) => currentYear - i);

interface SearchFiltersProps {
  filters: SearchFiltersState;
  onChange: (f: SearchFiltersState) => void;
  resultCount: number;
}

function toggle<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

function Section({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between py-3 cursor-pointer"
      >
        <span className="text-sm font-semibold text-gray-800">{title}</span>
        <div className="w-5 h-5 flex items-center justify-center">
          <i className={`${open ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'} text-gray-400 text-base`}></i>
        </div>
      </button>
      {open && <div className="pb-3">{children}</div>}
    </div>
  );
}

export default function SearchFilters({ filters, onChange, resultCount }: SearchFiltersProps) {
  const set = (partial: Partial<SearchFiltersState>) => onChange({ ...filters, ...partial });

  const activeCount = [
    filters.brands.length,
    filters.types.length,
    (filters.yearMin || filters.yearMax) ? 1 : 0,
    filters.priceMax !== null ? 1 : 0,
    filters.transmissions.length,
    filters.fuels.length,
    filters.kmMax !== null ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <AnimateIn type="fade-up" duration={400}>
      <div className="bg-white rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 flex items-center justify-center">
              <i className="ri-equalizer-2-line text-gray-700 text-base"></i>
            </div>
            <span className="font-syne font-bold text-gray-900 text-sm">Filtros</span>
            {activeCount > 0 && (
              <span
                className="text-xs font-bold text-white px-1.5 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                {activeCount}
              </span>
            )}
          </div>
          {activeCount > 0 && (
            <button
              onClick={() => onChange({ ...emptySearchFilters, query: filters.query, sortBy: filters.sortBy })}
              className="text-xs cursor-pointer whitespace-nowrap"
              style={{ color: 'var(--brand-primary)' }}
            >
              Limpar tudo
            </button>
          )}
        </div>

        <div className="px-4">
          {/* Sort */}
          <Section title="Ordenar por">
            <div className="flex flex-wrap gap-1.5">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => set({ sortBy: opt.value as SearchFiltersState['sortBy'] })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap transition-all ${
                    filters.sortBy === opt.value
                      ? 'text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                  style={filters.sortBy === opt.value ? { backgroundColor: 'var(--brand-primary)' } : {}}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </Section>

          {/* Brands */}
          <Section title="Marca">
            <div className="flex flex-wrap gap-1.5">
              {BRANDS.map((b) => (
                <button
                  key={b}
                  onClick={() => set({ brands: toggle(filters.brands, b) })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap transition-all border ${
                    filters.brands.includes(b)
                      ? 'text-white border-transparent'
                      : 'bg-white text-gray-600 border-gray-200'
                  }`}
                  style={filters.brands.includes(b) ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                >
                  {b}
                </button>
              ))}
            </div>
          </Section>

          {/* Type */}
          <Section title="Tipo de veículo">
            <div className="flex flex-wrap gap-1.5">
              {TYPES.map((t) => (
                <button
                  key={t}
                  onClick={() => set({ types: toggle(filters.types, t) })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap transition-all border ${
                    filters.types.includes(t)
                      ? 'text-white border-transparent'
                      : 'bg-white text-gray-600 border-gray-200'
                  }`}
                  style={filters.types.includes(t) ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                >
                  {t}
                </button>
              ))}
            </div>
          </Section>

          {/* Year */}
          <Section title="Ano" defaultOpen={false}>
            <div className="flex gap-2">
              <div className="flex-1">
                <p className="text-xs text-gray-400 mb-1">De</p>
                <select
                  value={filters.yearMin ?? ''}
                  onChange={(e) => set({ yearMin: e.target.value ? Number(e.target.value) : null })}
                  className="w-full px-3 py-2 bg-gray-100 rounded-xl text-sm text-gray-700 outline-none cursor-pointer"
                >
                  <option value="">Qualquer</option>
                  {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-400 mb-1">Até</p>
                <select
                  value={filters.yearMax ?? ''}
                  onChange={(e) => set({ yearMax: e.target.value ? Number(e.target.value) : null })}
                  className="w-full px-3 py-2 bg-gray-100 rounded-xl text-sm text-gray-700 outline-none cursor-pointer"
                >
                  <option value="">Qualquer</option>
                  {years.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>
          </Section>

          {/* Price */}
          <Section title="Preço máximo" defaultOpen={false}>
            <div className="flex flex-wrap gap-1.5">
              {PRICE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => set({ priceMax: filters.priceMax === opt.value ? null : opt.value })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap transition-all border ${
                    filters.priceMax === opt.value
                      ? 'text-white border-transparent'
                      : 'bg-white text-gray-600 border-gray-200'
                  }`}
                  style={filters.priceMax === opt.value ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </Section>

          {/* Transmission */}
          <Section title="Câmbio" defaultOpen={false}>
            <div className="flex flex-wrap gap-1.5">
              {TRANSMISSIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => set({ transmissions: toggle(filters.transmissions, t) })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap transition-all border ${
                    filters.transmissions.includes(t)
                      ? 'text-white border-transparent'
                      : 'bg-white text-gray-600 border-gray-200'
                  }`}
                  style={filters.transmissions.includes(t) ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                >
                  {t}
                </button>
              ))}
            </div>
          </Section>

          {/* Fuel */}
          <Section title="Combustível" defaultOpen={false}>
            <div className="flex flex-wrap gap-1.5">
              {FUELS.map((f) => (
                <button
                  key={f}
                  onClick={() => set({ fuels: toggle(filters.fuels, f) })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap transition-all border ${
                    filters.fuels.includes(f)
                      ? 'text-white border-transparent'
                      : 'bg-white text-gray-600 border-gray-200'
                  }`}
                  style={filters.fuels.includes(f) ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                >
                  {f}
                </button>
              ))}
            </div>
          </Section>

          {/* KM */}
          <Section title="Quilometragem" defaultOpen={false}>
            <div className="flex flex-wrap gap-1.5">
              {KM_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => set({ kmMax: filters.kmMax === opt.value ? null : opt.value })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer whitespace-nowrap transition-all border ${
                    filters.kmMax === opt.value
                      ? 'text-white border-transparent'
                      : 'bg-white text-gray-600 border-gray-200'
                  }`}
                  style={filters.kmMax === opt.value ? { backgroundColor: 'var(--brand-primary)', borderColor: 'var(--brand-primary)' } : {}}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </Section>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-center text-gray-400">
            <span className="font-semibold text-gray-700">{resultCount}</span> veículo{resultCount !== 1 ? 's' : ''} encontrado{resultCount !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
    </AnimateIn>
  );
}
