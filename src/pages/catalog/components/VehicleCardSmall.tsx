import { useNavigate } from 'react-router-dom';
import type { Vehicle } from '@/mocks/vehicles';
import { useFavorites } from '@/hooks/useFavorites';

interface VehicleCardSmallProps {
  vehicle: Vehicle;
}

const statusLabel: Record<string, { label: string; color: string }> = {
  reserved: { label: 'Reservado', color: 'bg-amber-100 text-amber-700' },
  sold: { label: 'Vendido', color: 'bg-gray-100 text-gray-500' },
};

export default function VehicleCardSmall({ vehicle }: VehicleCardSmallProps) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const coverPhoto = vehicle.photos[0]?.url;

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(vehicle.id);
  };

  const formatPrice = (price: number) =>
    price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const formatMileage = (km: number) =>
    km === 0 ? '0 km' : `${km.toLocaleString('pt-BR')} km`;

  return (
    <div
      onClick={() => navigate(`/veiculo/${vehicle.id}`)}
      className="bg-white rounded-2xl overflow-hidden cursor-pointer active:scale-95 transition-transform flex-shrink-0"
      style={{ width: '160px' }}
    >
      {/* Photo */}
      <div className="relative" style={{ height: '110px' }}>
        {coverPhoto ? (
          <img src={coverPhoto} alt={vehicle.name} className="w-full h-full object-cover object-top" />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <i className="ri-car-line text-3xl text-gray-300"></i>
          </div>
        )}
        {vehicle.tag && vehicle.status === 'active' && (
          <span
            className="absolute top-2 left-2 text-white text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            {vehicle.tag}
          </span>
        )}
        {statusLabel[vehicle.status] && (
          <span className={`absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full ${statusLabel[vehicle.status].color}`}>
            {statusLabel[vehicle.status].label}
          </span>
        )}
        <button
          onClick={handleToggleFavorite}
          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full bg-white/90 cursor-pointer active:scale-90 transition-transform"
        >
          <i
            className={`text-xs ${isFavorite(vehicle.id) ? 'ri-heart-fill' : 'ri-heart-line text-gray-400'}`}
            style={isFavorite(vehicle.id) ? { color: 'var(--brand-primary)' } : {}}
          ></i>
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="font-syne font-bold text-gray-900 text-sm leading-tight truncate">
          {vehicle.brand} {vehicle.name}
        </p>
        <p className="text-gray-400 text-xs mt-0.5 truncate">{vehicle.year_model} • {formatMileage(vehicle.mileage)}</p>
        <p className="font-syne font-bold mt-2 text-sm" style={{ color: 'var(--brand-primary)' }}>
          {formatPrice(vehicle.price)}
        </p>
      </div>
    </div>
  );
}
