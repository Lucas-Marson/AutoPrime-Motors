interface StorePreviewProps {
  name: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  whatsapp: string;
}

export default function StorePreview({ name, logoUrl, primaryColor, secondaryColor, whatsapp }: StorePreviewProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
      {/* Mini header */}
      <div className="px-4 py-3 flex items-center gap-3" style={{ backgroundColor: secondaryColor }}>
        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center overflow-hidden flex-shrink-0">
          {logoUrl ? (
            <img src={logoUrl} alt="Logo" className="w-full h-full object-contain p-0.5" />
          ) : (
            <i className="ri-car-fill text-white text-sm"></i>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-sm truncate font-syne">{name || 'Nome da loja'}</p>
          <p className="text-white/50 text-xs">Catálogo de veículos</p>
        </div>
        <div
          className="px-3 py-1 rounded-full text-white text-xs font-medium whitespace-nowrap"
          style={{ backgroundColor: primaryColor }}
        >
          WhatsApp
        </div>
      </div>

      {/* Mini banner */}
      <div className="h-16 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${primaryColor}22, ${secondaryColor}22)` }}>
        <p className="text-xs text-gray-400">Banner do carrossel</p>
      </div>

      {/* Mini cards */}
      <div className="p-3 flex gap-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex-1 rounded-xl bg-gray-50 p-2">
            <div className="h-10 rounded-lg bg-gray-200 mb-2" />
            <div className="h-2 rounded bg-gray-200 mb-1 w-3/4" />
            <div className="h-2 rounded mb-1 w-1/2" style={{ backgroundColor: `${primaryColor}44` }} />
            <div
              className="mt-2 h-5 rounded-lg text-white text-xs flex items-center justify-center"
              style={{ backgroundColor: primaryColor }}
            >
              <i className="ri-whatsapp-line text-xs"></i>
            </div>
          </div>
        ))}
      </div>

      <div className="px-3 pb-3">
        <p className="text-xs text-gray-400 text-center">
          WhatsApp: {whatsapp ? `+${whatsapp}` : 'não configurado'}
        </p>
      </div>
    </div>
  );
}
