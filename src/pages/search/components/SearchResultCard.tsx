import { useNavigate } from 'react-router-dom';
import type { Vehicle } from '@/mocks/vehicles';
import { mockStore } from '@/mocks/store';
import AnimateIn from '@/components/base/AnimateIn';

interface SearchResultCardProps {
  vehicle: Vehicle;
  index: number;
}

const statusLabel: Record<string, { label: string; color: string }> = {
  reserved: { label: 'Reservado', color: 'bg-amber-100 text-amber-700' },
  sold: { label: 'Vendido', color: 'bg-gray-100 text-gray-500' },
};

export default function SearchResultCard({ vehicle, index }: SearchResultCardProps) {
  const navigate = useNavigate();
  const coverPhoto = vehicle.photos[0]?.url;

  const formatPrice = (price: number) =>
    price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const formatMileage = (km: number) =>
    km === 0 ? '0 km' : `${km.toLocaleString('pt-BR')} km`;

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const msg = encodeURIComponent(
      `Olá! Tenho interesse no ${vehicle.brand} ${vehicle.name} ${vehicle.version} ${vehicle.year_model} por ${formatPrice(vehicle.price)}. Poderia me dar mais informações?`
    );
    window.open(`https://wa.me/${mockStore.whatsapp}?text=${msg}`, '_blank');
  };

  return (
    <AnimateIn type="fade-up" delay={index * 50} duration={400} threshold={0.05}>
      <div
        onClick={() => navigate(`/veiculo/${vehicle.id}`)}
        className="bg-white rounded-2xl overflow-hidden cursor-pointer active:scale-[0.99] transition-transform flex gap-0"
      >
        {/* Photo */}
        <div className="relative flex-shrink-0" style={{ width: '130px', height: '110px' }}>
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
              style={{ backgroundColor: 'var(--brand-primary)', fontSize: '10px' }}
            >
              {vehicle.tag}
            </span>
          )}
          {statusLabel[vehicle.status] && (
            <span className={`absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full ${statusLabel[vehicle.status].color}`}
              style={{ fontSize: '10px' }}
            >
              {statusLabel[vehicle.status].label}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 p-3 flex flex-col justify-between">
          <div>
            <p className="text-xs text-gray-400 font-medium uppercase tracking-wide" style={{ fontSize: '10px' }}>{vehicle.brand}</p>
            <h3 className="font-syne font-bold text-gray-900 text-sm leading-tight truncate">
              {vehicle.name}
            </h3>
            <p className="text-gray-400 text-xs truncate mt-0.5">{vehicle.version}</p>
          </div>

          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <i className="ri-calendar-line text-xs"></i>
              {vehicle.year_model}
            </span>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <i className="ri-speed-up-line text-xs"></i>
              {formatMileage(vehicle.mileage)}
            </span>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <i className="ri-drop-line text-xs"></i>
              {vehicle.fuel}
            </span>
          </div>

          <div className="flex items-center justify-between mt-2">
            <p className="font-syne font-bold text-base" style={{ color: 'var(--brand-primary)' }}>
              {formatPrice(vehicle.price)}
            </p>
            <button
              onClick={handleWhatsApp}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-green-500 text-white cursor-pointer active:bg-green-600 transition-colors flex-shrink-0"
            >
              <i className="ri-whatsapp-line text-sm"></i>
            </button>
          </div>
        </div>
      </div>
    </AnimateIn>
  );
}
