import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockVehicles } from '@/mocks/vehicles';
import { useFavorites } from '@/hooks/useFavorites';
import FavoriteCard from './components/FavoriteCard';
import EmptyFavorites from './components/EmptyFavorites';
import AnimateIn from '@/components/base/AnimateIn';

export default function FavoritesPage() {
  const navigate = useNavigate();
  const { favoriteIds, removeFavorite, clearFavorites } = useFavorites();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const favoriteVehicles = mockVehicles.filter((v) => favoriteIds.includes(v.id));

  const totalValue = favoriteVehicles.reduce((sum, v) => sum + v.price, 0);
  const formatPrice = (p: number) =>
    p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const handleClearAll = () => {
    clearFavorites();
    setShowClearConfirm(false);
  };

  return (
    <div className="min-h-screen font-dm" style={{ backgroundColor: '#F8F8F6', paddingBottom: '32px' }}>
      {/* Header */}
      <div className="bg-white sticky top-0 z-40">
        <div className="flex items-center gap-3 px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 cursor-pointer active:bg-gray-200 transition-colors flex-shrink-0"
          >
            <i className="ri-arrow-left-line text-lg"></i>
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-syne font-bold text-gray-900 text-lg leading-tight">
              Meus Favoritos
            </h1>
            {favoriteVehicles.length > 0 && (
              <p className="text-xs text-gray-400 mt-0.5">
                {favoriteVehicles.length} {favoriteVehicles.length === 1 ? 'veículo salvo' : 'veículos salvos'}
              </p>
            )}
          </div>
          {favoriteVehicles.length > 0 && (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="text-xs text-gray-400 cursor-pointer whitespace-nowrap active:text-gray-600 transition-colors px-2 py-1"
            >
              Limpar tudo
            </button>
          )}
        </div>
      </div>

      {/* Summary card */}
      {favoriteVehicles.length > 0 && (
        <AnimateIn type="fade-up" duration={350}>
          <div className="mx-4 mt-4 mb-3 bg-white rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
                  style={{ backgroundColor: 'rgba(230,57,70,0.08)' }}
                >
                  <i className="ri-heart-fill text-lg" style={{ color: 'var(--brand-primary)' }}></i>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Valor total dos favoritos</p>
                  <p className="font-syne font-bold text-gray-900 text-lg leading-tight">
                    {formatPrice(totalValue)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Média por veículo</p>
                <p className="font-syne font-bold text-sm" style={{ color: 'var(--brand-primary)' }}>
                  {formatPrice(Math.round(totalValue / favoriteVehicles.length))}
                </p>
              </div>
            </div>
          </div>
        </AnimateIn>
      )}

      {/* List or empty */}
      {favoriteVehicles.length === 0 ? (
        <EmptyFavorites />
      ) : (
        <div className="mt-1">
          {favoriteVehicles.map((vehicle, index) => (
            <div key={vehicle.id} style={{ animationDelay: `${index * 50}ms` }}>
              <FavoriteCard vehicle={vehicle} onRemove={removeFavorite} />
            </div>
          ))}
        </div>
      )}

      {/* Clear confirm modal */}
      {showClearConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
          onClick={() => setShowClearConfirm(false)}
        >
          <div
            className="bg-white rounded-t-3xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5"></div>
            <div className="w-14 h-14 flex items-center justify-center rounded-full mx-auto mb-4" style={{ backgroundColor: 'rgba(230,57,70,0.08)' }}>
              <i className="ri-delete-bin-line text-2xl" style={{ color: 'var(--brand-primary)' }}></i>
            </div>
            <h3 className="font-syne font-bold text-gray-900 text-lg text-center mb-1">
              Limpar favoritos?
            </h3>
            <p className="text-gray-400 text-sm text-center mb-6">
              Todos os {favoriteVehicles.length} veículos salvos serão removidos da sua lista.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-semibold text-sm cursor-pointer whitespace-nowrap active:bg-gray-200 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleClearAll}
                className="flex-1 py-3 rounded-xl text-white font-semibold text-sm cursor-pointer whitespace-nowrap active:opacity-80 transition-opacity"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                Limpar tudo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
