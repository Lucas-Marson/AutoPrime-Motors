import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockStore } from '@/mocks/store';

interface CatalogHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  totalVehicles: number;
  activeFilterCount?: number;
  onFilterClick?: () => void;
}

export default function CatalogHeader({
  searchQuery,
  onSearchChange,
  totalVehicles,
  activeFilterCount = 0,
  onFilterClick,
}: CatalogHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  if (typeof window !== 'undefined') {
    window.onscroll = () => setScrolled(window.scrollY > 10);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-sm' : 'bg-white'
      }`}
    >
      <div className="px-4 pt-3 pb-2">
        {/* Top row: logo + store info + rating */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
            <img
              src={mockStore.logo_url}
              alt={mockStore.name}
              className="w-10 h-10 object-contain rounded-lg"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-syne font-bold text-base text-gray-900 leading-tight truncate">
              {mockStore.name}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <div className="flex items-center gap-1">
                <i className="ri-star-fill text-amber-400 text-xs"></i>
                <span className="text-xs font-medium text-gray-700">{mockStore.rating}</span>
              </div>
              <span className="text-gray-300 text-xs">•</span>
              <span className="text-xs text-gray-500">{totalVehicles} veículos</span>
            </div>
          </div>
          <button
            onClick={() => navigate('/favoritos')}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 flex-shrink-0 cursor-pointer active:bg-gray-200 transition-colors"
            title="Favoritos"
          >
            <i className="ri-heart-line text-lg"></i>
          </button>
          <button
            onClick={() => navigate('/busca')}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 flex-shrink-0 cursor-pointer active:bg-gray-200 transition-colors"
            title="Busca avançada"
          >
            <i className="ri-map-pin-line text-lg"></i>
          </button>
          <a
            href={`https://wa.me/${mockStore.whatsapp}`}
            target="_blank"
            rel="nofollow noreferrer"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-green-500 text-white flex-shrink-0 cursor-pointer"
          >
            <i className="ri-whatsapp-line text-lg"></i>
          </a>
        </div>

        {/* Search bar + filter button */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-gray-400">
              <i className="ri-search-line text-sm"></i>
            </div>
            <input
              type="text"
              placeholder="Buscar por marca, modelo ou tipo..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm font-dm text-gray-800 placeholder-gray-400 outline-none focus:bg-gray-50 focus:ring-2 focus:ring-red-100 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-gray-400 cursor-pointer"
              >
                <i className="ri-close-line text-sm"></i>
              </button>
            )}
          </div>

          {/* Filter button */}
          <button
            onClick={onFilterClick}
            className="relative flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-xl bg-gray-100 cursor-pointer transition-colors active:bg-gray-200"
            style={activeFilterCount > 0 ? { backgroundColor: 'var(--brand-primary)' } : {}}
          >
            <i
              className={`ri-equalizer-2-line text-lg ${activeFilterCount > 0 ? 'text-white' : 'text-gray-600'}`}
            ></i>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center bg-white rounded-full text-xs font-bold"
                style={{ color: 'var(--brand-primary)', fontSize: '10px' }}
              >
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
