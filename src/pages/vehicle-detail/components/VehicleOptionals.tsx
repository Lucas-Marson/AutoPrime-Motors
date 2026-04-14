interface VehicleOptionalsProps {
  optionals: string[];
}

const optionalIcons: Record<string, string> = {
  'Teto Solar': 'ri-sun-line',
  'Teto Solar Panorâmico': 'ri-sun-line',
  'Câmera 360°': 'ri-camera-lens-line',
  'Câmera de Ré': 'ri-camera-line',
  'Bancos em Couro': 'ri-sofa-line',
  'Piloto Automático': 'ri-steering-2-line',
  'Piloto Automático Adaptativo': 'ri-steering-2-line',
  'Frenagem Autônoma': 'ri-shield-check-line',
  'Alerta de Ponto Cego': 'ri-eye-line',
  'Carregador Wireless': 'ri-wireless-charging-line',
  'Apple CarPlay': 'ri-apple-line',
  'Android Auto': 'ri-android-line',
  'Sensor de Estacionamento': 'ri-sensor-line',
  'Faróis LED': 'ri-flashlight-line',
  'Faróis Full LED': 'ri-flashlight-line',
  'Faróis Laser': 'ri-flashlight-line',
  '4x4': 'ri-road-map-line',
  '4x4 Inteligente': 'ri-road-map-line',
  'Som Harman Kardon': 'ri-music-2-line',
  'Som Alpine': 'ri-music-2-line',
  'Ar-condicionado Digital': 'ri-temp-cold-line',
};

export default function VehicleOptionals({ optionals }: VehicleOptionalsProps) {
  if (optionals.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl p-5 mx-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-syne font-bold text-gray-900 text-base">Opcionais</h2>
        <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full font-medium">
          {optionals.length} itens
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {optionals.map((opt) => (
          <div key={opt} className="flex items-center gap-2.5 py-2">
            <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
              <i
                className={`${optionalIcons[opt] || 'ri-checkbox-circle-line'} text-base`}
                style={{ color: 'var(--brand-primary)' }}
              ></i>
            </div>
            <span className="text-sm text-gray-700 leading-tight">{opt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
