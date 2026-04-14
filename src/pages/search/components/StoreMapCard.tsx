import { mockStore } from '@/mocks/store';
import AnimateIn from '@/components/base/AnimateIn';

export default function StoreMapCard() {
  const encodedAddress = encodeURIComponent(mockStore.address);
  const mapSrc = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU3Kro&q=${encodedAddress}&zoom=15`;

  const handleDirections = () => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`,
      '_blank'
    );
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent('Olá! Gostaria de mais informações sobre os veículos disponíveis.');
    window.open(`https://wa.me/${mockStore.whatsapp}?text=${msg}`, '_blank');
  };

  return (
    <AnimateIn type="fade-up" duration={440}>
      <div className="bg-white rounded-2xl overflow-hidden">
        {/* Map */}
        <div className="relative" style={{ height: '220px' }}>
          <iframe
            title="Localização da loja"
            src={mapSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          />
          {/* Overlay badge */}
          <div className="absolute top-3 left-3 bg-white rounded-xl px-3 py-1.5 flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              <i className="ri-map-pin-fill text-white text-xs"></i>
            </div>
            <span className="text-xs font-semibold text-gray-800">{mockStore.name}</span>
          </div>
        </div>

        {/* Store info */}
        <div className="p-4">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 flex items-center justify-center flex-shrink-0">
              <img
                src={mockStore.logo_url}
                alt={mockStore.name}
                className="w-12 h-12 object-contain rounded-xl"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-syne font-bold text-gray-900 text-base">{mockStore.name}</h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="flex items-center gap-0.5">
                  {[1,2,3,4,5].map((s) => (
                    <i
                      key={s}
                      className={`text-xs ${s <= Math.floor(mockStore.rating) ? 'ri-star-fill text-amber-400' : s - 0.5 <= mockStore.rating ? 'ri-star-half-fill text-amber-400' : 'ri-star-line text-gray-300'}`}
                    ></i>
                  ))}
                </div>
                <span className="text-xs font-semibold text-gray-700">{mockStore.rating}</span>
                <span className="text-xs text-gray-400">• {mockStore.total_vehicles} veículos</span>
              </div>
            </div>
          </div>

          {/* Info rows */}
          <div className="space-y-2.5 mb-4">
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 flex-shrink-0 mt-0.5">
                <i className="ri-map-pin-line text-gray-500 text-sm"></i>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Endereço</p>
                <p className="text-sm text-gray-700 font-medium leading-snug">{mockStore.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 flex-shrink-0 mt-0.5">
                <i className="ri-phone-line text-gray-500 text-sm"></i>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Telefone</p>
                <p className="text-sm text-gray-700 font-medium">{mockStore.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 flex-shrink-0 mt-0.5">
                <i className="ri-time-line text-gray-500 text-sm"></i>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Horário de funcionamento</p>
                <p className="text-sm text-gray-700 font-medium">Seg–Sex: 8h–18h</p>
                <p className="text-sm text-gray-700">Sáb: 8h–13h</p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleDirections}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 cursor-pointer whitespace-nowrap active:bg-gray-50 transition-colors"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-navigation-line text-sm"></i>
              </div>
              Como chegar
            </button>
            <button
              onClick={handleWhatsApp}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-500 text-white text-sm font-semibold cursor-pointer whitespace-nowrap active:bg-green-600 transition-colors"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-whatsapp-line text-sm"></i>
              </div>
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </AnimateIn>
  );
}
