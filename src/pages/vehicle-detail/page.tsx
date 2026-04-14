import { useParams, useNavigate } from 'react-router-dom';
import { mockVehicles } from '@/mocks/vehicles';
import { mockStore } from '@/mocks/store';
import PhotoGallery from './components/PhotoGallery';
import VehicleSpecs from './components/VehicleSpecs';
import VehicleOptionals from './components/VehicleOptionals';
import ContactCTA from './components/ContactCTA';
import { useFavorites } from '@/hooks/useFavorites';

export default function VehicleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const vehicle = mockVehicles.find((v) => v.id === id);

  if (!vehicle) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-8 text-center font-dm">
        <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded-full mb-4">
          <i className="ri-car-line text-3xl text-gray-300"></i>
        </div>
        <p className="font-syne font-bold text-gray-700 text-xl">Veículo não encontrado</p>
        <p className="text-gray-400 text-sm mt-1 mb-4">Este anúncio pode ter sido removido ou expirado.</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 rounded-xl text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
          style={{ backgroundColor: 'var(--brand-primary)' }}
        >
          Voltar ao catálogo
        </button>
      </div>
    );
  }

  const formatPrice = (p: number) =>
    p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const formatMileage = (km: number) =>
    km === 0 ? '0 km' : `${km.toLocaleString('pt-BR')} km`;

  const vehicleLabel = `${vehicle.brand} ${vehicle.name} ${vehicle.version} ${vehicle.year_model}`;

  const whatsappMsg = encodeURIComponent(
    `Olá! Vi o anúncio do ${vehicleLabel} por ${formatPrice(vehicle.price)} e gostaria de mais informações. Ainda está disponível?`
  );

  const specs = [
    { icon: 'ri-calendar-line', label: 'Ano Fab./Mod.', value: `${vehicle.year_manufacture}/${vehicle.year_model}` },
    { icon: 'ri-speed-up-line', label: 'Quilometragem', value: formatMileage(vehicle.mileage) },
    { icon: 'ri-settings-3-line', label: 'Câmbio', value: vehicle.transmission },
    { icon: 'ri-drop-line', label: 'Combustível', value: vehicle.fuel },
    { icon: 'ri-palette-line', label: 'Cor', value: vehicle.color },
    { icon: 'ri-car-line', label: 'Tipo', value: vehicle.type },
    { icon: 'ri-tools-line', label: 'Motor', value: vehicle.engine },
  ];

  const statusConfig: Record<string, { label: string; color: string }> = {
    reserved: { label: 'Reservado', color: 'bg-amber-100 text-amber-700' },
    sold: { label: 'Vendido', color: 'bg-gray-200 text-gray-600' },
  };

  return (
    <div className="min-h-screen font-dm" style={{ backgroundColor: '#F8F8F6', paddingBottom: '160px' }}>

      {/* Floating back button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-4 left-4 z-40 w-10 h-10 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-full text-white cursor-pointer hover:bg-black/60 transition-colors"
      >
        <i className="ri-arrow-left-line text-lg"></i>
      </button>

      {/* Floating favorite button */}
      <button
        onClick={() => vehicle && toggleFavorite(vehicle.id)}
        className="fixed top-4 right-4 z-40 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full cursor-pointer active:scale-90 transition-transform"
      >
        <i
          className={`text-lg ${vehicle && isFavorite(vehicle.id) ? 'ri-heart-fill' : 'ri-heart-line text-gray-600'}`}
          style={vehicle && isFavorite(vehicle.id) ? { color: 'var(--brand-primary)' } : {}}
        ></i>
      </button>

      {/* Gallery */}
      <PhotoGallery photos={vehicle.photos} vehicleName={vehicleLabel} />

      {/* Main info card */}
      <div className="mx-4 mt-3 bg-white rounded-2xl p-5">
        {/* Status badge */}
        {statusConfig[vehicle.status] && (
          <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-2 ${statusConfig[vehicle.status].color}`}>
            {statusConfig[vehicle.status].label}
          </span>
        )}

        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">{vehicle.brand}</p>
            <h1 className="font-syne font-bold text-gray-900 text-2xl leading-tight mt-0.5">
              {vehicle.name}
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">{vehicle.version}</p>
          </div>
          {vehicle.tag && vehicle.status === 'active' && (
            <span
              className="text-white text-xs font-bold px-3 py-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              {vehicle.tag}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="mt-4 flex items-end gap-3">
          <p className="font-syne font-bold text-3xl" style={{ color: 'var(--brand-primary)' }}>
            {formatPrice(vehicle.price)}
          </p>
        </div>

        {/* Quick info pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1.5">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-calendar-line text-sm text-gray-500"></i>
            </div>
            <span className="text-xs font-medium text-gray-700">{vehicle.year_model}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1.5">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-speed-up-line text-sm text-gray-500"></i>
            </div>
            <span className="text-xs font-medium text-gray-700">{formatMileage(vehicle.mileage)}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1.5">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-settings-3-line text-sm text-gray-500"></i>
            </div>
            <span className="text-xs font-medium text-gray-700">{vehicle.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1.5">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-drop-line text-sm text-gray-500"></i>
            </div>
            <span className="text-xs font-medium text-gray-700">{vehicle.fuel}</span>
          </div>
        </div>
      </div>

      {/* Specs */}
      <div className="mt-3">
        <VehicleSpecs specs={specs} />
      </div>

      {/* Description */}
      {vehicle.description && (
        <div className="mx-4 mt-3 bg-white rounded-2xl p-5">
          <h2 className="font-syne font-bold text-gray-900 text-base mb-3">Descrição</h2>
          <p className="text-gray-600 text-sm leading-relaxed">{vehicle.description}</p>
        </div>
      )}

      {/* Optionals */}
      <div className="mt-3">
        <VehicleOptionals optionals={vehicle.optionals} />
      </div>

      {/* Seller + Store info */}
      <div className="mx-4 mt-3 bg-white rounded-2xl p-5">
        <h2 className="font-syne font-bold text-gray-900 text-base mb-4">Sobre a loja</h2>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
            <img
              src={mockStore.logo_url}
              alt={mockStore.name}
              className="w-12 h-12 object-contain rounded-xl"
            />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{mockStore.name}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-star-fill text-amber-400 text-sm"></i>
              </div>
              <span className="text-xs text-gray-500">{mockStore.rating} · Loja verificada</span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg flex-shrink-0" style={{ backgroundColor: 'rgba(230,57,70,0.08)' }}>
              <i className="ri-map-pin-line text-sm" style={{ color: 'var(--brand-primary)' }}></i>
            </div>
            <span className="text-sm text-gray-600">{mockStore.address}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg flex-shrink-0" style={{ backgroundColor: 'rgba(230,57,70,0.08)' }}>
              <i className="ri-phone-line text-sm" style={{ color: 'var(--brand-primary)' }}></i>
            </div>
            <span className="text-sm text-gray-600">{mockStore.phone}</span>
          </div>
        </div>

        {vehicle.seller_name && (
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
            <div
              className="w-9 h-9 flex items-center justify-center rounded-full flex-shrink-0"
              style={{ backgroundColor: 'rgba(230,57,70,0.1)' }}
            >
              <i className="ri-user-line text-base" style={{ color: 'var(--brand-primary)' }}></i>
            </div>
            <div>
              <p className="text-xs text-gray-400">Vendedor responsável</p>
              <p className="text-sm font-semibold text-gray-800">{vehicle.seller_name}</p>
            </div>
          </div>
        )}
      </div>

      {/* WhatsApp inline CTA */}
      <div className="mx-4 mt-3 rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-full flex-shrink-0">
            <i className="ri-whatsapp-line text-2xl text-white"></i>
          </div>
          <div>
            <p className="font-syne font-bold text-base">Interessado neste veículo?</p>
            <p className="text-white/80 text-xs">Resposta rápida via WhatsApp</p>
          </div>
        </div>
        <a
          href={`https://wa.me/${mockStore.whatsapp}?text=${whatsappMsg}`}
          target="_blank"
          rel="nofollow noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white font-bold text-sm cursor-pointer whitespace-nowrap"
          style={{ color: '#128C7E' }}
        >
          <div className="w-5 h-5 flex items-center justify-center">
            <i className="ri-whatsapp-line text-lg"></i>
          </div>
          Enviar mensagem agora
        </a>
      </div>

      {/* Bottom spacer */}
      <div className="h-4" />

      {/* Fixed CTA */}
      <ContactCTA vehicleLabel={vehicleLabel} whatsappMsg={whatsappMsg} />
    </div>
  );
}
