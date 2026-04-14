interface Spec {
  icon: string;
  label: string;
  value: string;
}

interface VehicleSpecsProps {
  specs: Spec[];
}

export default function VehicleSpecs({ specs }: VehicleSpecsProps) {
  return (
    <div className="bg-white rounded-2xl p-5 mx-4">
      <h2 className="font-syne font-bold text-gray-900 text-base mb-4">Especificações</h2>
      <div className="grid grid-cols-2 gap-3">
        {specs.map((spec) => (
          <div key={spec.label} className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: '#F8F8F6' }}>
            <div
              className="w-9 h-9 flex items-center justify-center rounded-xl flex-shrink-0"
              style={{ backgroundColor: 'rgba(230,57,70,0.08)' }}
            >
              <i className={`${spec.icon} text-base`} style={{ color: 'var(--brand-primary)' }}></i>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-400 leading-tight">{spec.label}</p>
              <p className="text-sm font-semibold text-gray-800 truncate leading-tight mt-0.5">{spec.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
