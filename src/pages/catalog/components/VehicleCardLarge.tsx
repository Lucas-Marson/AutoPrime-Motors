import { useNavigate } from 'react-router-dom';
import type { Vehicle } from '@/mocks/vehicles';
import { mockStore } from '@/mocks/store';
import AnimateIn from '@/components/base/AnimateIn';
import { useFavorites } from '@/hooks/useFavorites';

interface VehicleCardLargeProps {
  vehicle: Vehicle;
}

const statusLabel: Record<string, { label: string; color: string }> = {
  reserved: { label: 'Reservado', color: 'bg-amber-100 text-amber-700' },
  sold: { label: 'Vendido', color: 'bg-gray-100 text-gray-500' },
};

export default function VehicleCardLarge({ vehicle }: VehicleCardLargeProps) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const coverPhoto = vehicle.photos[0]?.url;

  const formatPrice = (price: number) =>
    price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const formatMileage = (km: number) =>
    km === 0 ? '0 km' : `${km.toLocaleString('pt-BR')} km`;

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(vehicle.id);
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const msg = encodeURIComponent(
      `Olá! Tenho interesse no ${vehicle.brand} ${vehicle.name} ${vehicle.version} ${vehicle.year_model} por ${formatPrice(vehicle.price)}. Poderia me dar mais informações?`
    );
    window.open(`https://wa.me/${mockStore.whatsapp}?text=${msg}`, '_blank');
  };

  return (
    <AnimateIn type="fade-up" duration={420} threshold={0.06}>
      <div
        onClick={() => navigate(`/veiculo/${vehicle.id}`)}
        className="bg-white rounded-2xl overflow-hidden cursor-pointer mx-4 mb-3 active:scale-[0.99] transition-transform"
      >
        {/* Photo */}
        <div className="relative" style={{ height: '200px' }}>
          {coverPhoto ? (
            <img src={coverPhoto} alt={vehicle.name} className="w-full h-full object-cover object-top" />
          ) : (
            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
              <i className="ri-car-line text-5xl text-gray-300"></i>
            </div>
          )}
          {vehicle.tag && vehicle.status === 'active' && (
            <span
              className="absolute top-3 left-3 text-white text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              {vehicle.tag}
            </span>
          )}
          {statusLabel[vehicle.status] && (
            <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${statusLabel[vehicle.status].color}`}>
              {statusLabel[vehicle.status].label}
            </span>
          )}
          <div className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1">
            <i className="ri-image-line text-white text-xs"></i>
            <span className="text-white text-xs">{vehicle.photos.length}</span>
          </div>
          <button
            onClick={handleToggleFavorite}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm cursor-pointer active:scale-90 transition-transform"
          >
            <i
              className={`text-base ${isFavorite(vehicle.id) ? 'ri-heart-fill' : 'ri-heart-line text-gray-500'}`}
              style={isFavorite(vehicle.id) ? { color: 'var(--brand-primary)' } : {}}
            ></i>
          </button>
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{vehicle.brand}</p>
              <h3 className="font-syne font-bold text-gray-900 text-lg leading-tight">
                {vehicle.name}
              </h3>
              <p className="text-gray-500 text-sm mt-0.5 truncate">{vehicle.version}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-syne font-bold text-xl" style={{ color: 'var(--brand-primary)' }}>
                {formatPrice(vehicle.price)}
              </p>
            </div>
          </div>

          {/* Specs row */}
          <div className="flex items-center gap-3 mt-3 flex-wrap">
            <div className="flex items-center gap-1.5 text-gray-500">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-calendar-line text-sm"></i>
              </div>
              <span className="text-xs">{vehicle.year_model}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-500">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-speed-up-line text-sm"></i>
              </div>
              <span className="text-xs">{formatMileage(vehicle.mileage)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-500">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-settings-3-line text-sm"></i>
              </div>
              <span className="text-xs">{vehicle.transmission}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-500">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-drop-line text-sm"></i>
              </div>
              <span className="text-xs">{vehicle.fuel}</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-500">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-palette-line text-sm"></i>
              </div>
              <span className="text-xs">{vehicle.color}</span>
            </div>
          </div>

          {/* WhatsApp button */}
          <button
            onClick={handleWhatsApp}
            className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500 text-white font-semibold text-sm cursor-pointer whitespace-nowrap active:bg-green-600 transition-colors"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-whatsapp-line text-lg"></i>
            </div>
            Tenho interesse
          </button>
        </div>
      </div>
    </AnimateIn>
  );
}
