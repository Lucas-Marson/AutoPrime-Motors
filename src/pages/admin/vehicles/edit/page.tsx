import { useNavigate, useParams } from 'react-router-dom';
import { mockVehicles } from '@/mocks/vehicles';
import VehicleForm from '../components/VehicleForm';
import { VehicleFormData, PhotoItem } from '../types';

export default function EditVehiclePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const vehicle = mockVehicles.find((v) => v.id === id);

  if (!vehicle) {
    return (
      <div className="max-w-3xl mx-auto flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded-2xl mb-4">
          <i className="ri-car-line text-3xl text-gray-300"></i>
        </div>
        <p className="font-syne font-bold text-gray-700 text-xl">Veículo não encontrado</p>
        <button
          onClick={() => navigate('/admin/veiculos')}
          className="mt-4 px-5 py-2.5 rounded-xl text-sm font-medium text-white cursor-pointer whitespace-nowrap"
          style={{ backgroundColor: '#E63946' }}
        >
          Voltar à lista
        </button>
      </div>
    );
  }

  const handleSubmit = async (
    data: VehicleFormData,
    photos: PhotoItem[],
    optionals: string[]
  ) => {
    // Simulate update — will be replaced by Supabase update in Phase 4
    await new Promise((r) => setTimeout(r, 1000));
    console.log('Updated vehicle:', { id, ...data, photos, optionals });
    navigate('/admin/veiculos', { state: { success: 'Veículo atualizado com sucesso!' } });
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate('/admin/veiculos')}
          className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <i className="ri-arrow-left-line text-base"></i>
        </button>
        <div>
          <h1 className="font-syne font-bold text-gray-900 text-xl">
            Editar — {vehicle.brand} {vehicle.name}
          </h1>
          <p className="text-gray-400 text-sm">{vehicle.version} · {vehicle.year_model}</p>
        </div>
      </div>

      <VehicleForm initialData={vehicle} onSubmit={handleSubmit} />
    </div>
  );
}
