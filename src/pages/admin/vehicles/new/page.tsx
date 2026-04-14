import { useNavigate } from 'react-router-dom';
import VehicleForm from '../components/VehicleForm';
import { VehicleFormData } from '../types';
import { PhotoItem } from '../types';

export default function NewVehiclePage() {
  const navigate = useNavigate();

  const handleSubmit = async (
    data: VehicleFormData,
    photos: PhotoItem[],
    optionals: string[]
  ) => {
    // Simulate save — will be replaced by Supabase insert in Phase 4
    await new Promise((r) => setTimeout(r, 1000));
    console.log('New vehicle:', { ...data, photos, optionals });
    navigate('/admin/veiculos', { state: { success: 'Veículo cadastrado com sucesso!' } });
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
          <h1 className="font-syne font-bold text-gray-900 text-xl">Novo Veículo</h1>
          <p className="text-gray-400 text-sm">Preencha os dados para cadastrar no catálogo</p>
        </div>
      </div>

      <VehicleForm onSubmit={handleSubmit} />
    </div>
  );
}
