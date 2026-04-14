import { useNavigate } from 'react-router-dom';
import type { Vehicle } from '@/mocks/vehicles';
import { mockStore } from '@/mocks/store';
import AnimateIn from '@/components/base/AnimateIn';

interface FavoriteCardProps {
  vehicle: Vehicle;
  onRemove: (id: string) => void;
}

export default function FavoriteCard({ vehicle, onRemove }: FavoriteCardProps) {
  const navigate = useNavigate();
  const coverPhoto = vehicle.photos[0]?.url;

  const formatPrice = (price: number) =>
    price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const formatMileage = (km: number) =>
    km === 0 ? '0 km' : `${km.toLocaleString('pt-BR')} km`;

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const label = `${vehicle.brand} ${vehicle.name} ${vehicle.version} ${vehicle.year_model}`;
    const msg = encodeURIComponent(
      `Olá! Vi o anúncio do ${label} por ${formatPrice(vehicle.price)} e gostaria de mais informações. Ainda está disponível?`
    );
    window.open(`https://wa.me/${mockStore.whatsapp}?text=${msg}`, '_blank');
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove(vehicle.id);
  };

  return (
    <AnimateIn type="fade-up" duration={380} threshold={0.05}>
      <div
        onClick={() => navigate(`/veiculo/${vehicle.id}`)}
        className="bg-white rounded-2xl overflow-hidden cursor-pointer mx-4 mb-3 active:scale-[0.99] transition-transform"
      >
        <div className="flex">
          {/* Photo */}
          <div className="relative flex-shrink-0" style={{ width: '130px', height: '110px' }}>
            {coverPhoto ? (
              <img
                src={coverPhoto}
                alt={vehicle.name}
                className="w-full h-full object-cover object-top"
              />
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
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-1">
                <div className="min-w-0">
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide leading-none">{vehicle.brand}</p>
                  <h3 className="font-syne font-bold text-gray-900 text-base leading-tight truncate">
                    {vehicle.name}
                  </h3>
                  <p className="text-gray-400 text-xs mt-0.5 truncate">{vehicle.version}</p>
                </div>
                <button
                  onClick={handleRemove}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 flex-shrink-0 cursor-pointer active:bg-red-100 transition-colors"
                >
                  <i className="ri-heart-fill text-base" style={{ color: 'var(--brand-primary)' }}></i>
                </button>
              </div>

              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className="text-xs text-gray-500">{vehicle.year_model}</span>
                <span className="text-gray-300 text-xs">·</span>
                <span className="text-xs text-gray-500">{formatMileage(vehicle.mileage)}</span>
                <span className="text-gray-300 text-xs">·</span>
                <span className="text-xs text-gray-500">{vehicle.transmission}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-2">
              <p className="font-syne font-bold text-base" style={{ color: 'var(--brand-primary)' }}>
                {formatPrice(vehicle.price)}
              </p>
              <button
                onClick={handleWhatsApp}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-green-500 text-white text-xs font-semibold cursor-pointer whitespace-nowrap active:bg-green-600 transition-colors"
              >
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-whatsapp-line text-sm"></i>
                </div>
                Contato
              </button>
            </div>
          </div>
        </div>
      </div>
    </AnimateIn>
  );
}
