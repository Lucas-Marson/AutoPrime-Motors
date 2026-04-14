import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { mockVehicles, Vehicle, VehicleStatus } from '@/mocks/vehicles';
import { mockStore } from '@/mocks/store';
import { STATUS_OPTIONS } from '../types';

const statusConfig: Record<VehicleStatus, { label: string; color: string; bg: string }> = {
  active: { label: 'Ativo', color: 'text-green-700', bg: 'bg-green-50' },
  reserved: { label: 'Reservado', color: 'text-amber-700', bg: 'bg-amber-50' },
  sold: { label: 'Vendido', color: 'text-gray-500', bg: 'bg-gray-100' },
  inactive: { label: 'Inativo', color: 'text-red-600', bg: 'bg-red-50' },
};

export default function VehicleListPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [vehicles, setVehicles] = useState<Vehicle[]>(mockVehicles);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<VehicleStatus | 'all'>('all');
  const [successMsg, setSuccessMsg] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [openActionMenu, setOpenActionMenu] = useState<string | null>(null);

  useEffect(() => {
    const state = location.state as { success?: string } | null;
    if (state?.success) {
      setSuccessMsg(state.success);
      setTimeout(() => setSuccessMsg(''), 4000);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const filtered = vehicles.filter((v) => {
    const matchSearch =
      !search ||
      `${v.brand} ${v.name} ${v.version}`.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || v.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleDelete = (id: string) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
    setDeleteConfirm(null);
  };

  const handleToggleStatus = (id: string, newStatus: VehicleStatus) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: newStatus } : v))
    );
    setOpenActionMenu(null);
  };

  const handleDuplicate = (vehicle: Vehicle) => {
    const dup: Vehicle = {
      ...vehicle,
      id: `dup-${Date.now()}`,
      name: `${vehicle.name} (cópia)`,
      status: 'inactive',
      views: 0,
      whatsapp_clicks: 0,
    };
    setVehicles((prev) => [dup, ...prev]);
    setOpenActionMenu(null);
  };

  const formatPrice = (p: number) =>
    p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  return (
    <div className="max-w-6xl mx-auto">
      {/* Success toast */}
      {successMsg && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-green-600 text-white px-4 py-3 rounded-xl text-sm font-medium animate-fade-in">
          <i className="ri-checkbox-circle-line text-lg"></i>
          {successMsg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="font-syne font-bold text-gray-900 text-2xl">Veículos</h1>
          <p className="text-gray-400 text-sm mt-0.5">{vehicles.length} veículos cadastrados</p>
        </div>
        <button
          onClick={() => navigate('/admin/veiculos/novo')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer whitespace-nowrap transition-all"
          style={{ backgroundColor: mockStore.primary_color }}
        >
          <i className="ri-add-line text-base"></i>
          Novo veículo
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 mb-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center">
            <i className="ri-search-line text-gray-400 text-sm"></i>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por marca, modelo ou versão..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm bg-white outline-none focus:border-gray-400 transition-all"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap
              ${filterStatus === 'all' ? 'text-white' : 'text-gray-500 bg-gray-100 hover:bg-gray-200'}`}
            style={filterStatus === 'all' ? { backgroundColor: mockStore.primary_color } : {}}
          >
            Todos ({vehicles.length})
          </button>
          {STATUS_OPTIONS.map((s) => {
            const count = vehicles.filter((v) => v.status === s.value).length;
            return (
              <button
                key={s.value}
                onClick={() => setFilterStatus(s.value as VehicleStatus)}
                className={`px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer whitespace-nowrap
                  ${filterStatus === s.value ? 'text-white' : 'text-gray-500 bg-gray-100 hover:bg-gray-200'}`}
                style={filterStatus === s.value ? { backgroundColor: mockStore.primary_color } : {}}
              >
                {s.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded-2xl mb-3">
              <i className="ri-car-line text-2xl text-gray-300"></i>
            </div>
            <p className="font-syne font-bold text-gray-600">Nenhum veículo encontrado</p>
            <p className="text-gray-400 text-sm mt-1">Tente outros filtros ou cadastre um novo</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Veículo</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide hidden md:table-cell">Preço</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide hidden lg:table-cell">Tipo / Ano</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide hidden sm:table-cell">Views</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((vehicle) => {
                  const sc = statusConfig[vehicle.status];
                  return (
                    <tr key={vehicle.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      {/* Vehicle */}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-11 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                            {vehicle.photos[0] && (
                              <img
                                src={vehicle.photos[0].url}
                                alt={vehicle.name}
                                className="w-full h-full object-cover object-top"
                              />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-gray-800 truncate">
                              {vehicle.brand} {vehicle.name}
                            </p>
                            <p className="text-xs text-gray-400 truncate">{vehicle.version}</p>
                          </div>
                        </div>
                      </td>

                      {/* Price */}
                      <td className="px-4 py-3 hidden md:table-cell">
                        <p className="text-sm font-semibold text-gray-800">{formatPrice(vehicle.price)}</p>
                        <p className="text-xs text-gray-400">{vehicle.mileage.toLocaleString('pt-BR')} km</p>
                      </td>

                      {/* Type / Year */}
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <p className="text-sm text-gray-700">{vehicle.type}</p>
                        <p className="text-xs text-gray-400">{vehicle.year_manufacture}/{vehicle.year_model}</p>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${sc.bg} ${sc.color}`}>
                          {sc.label}
                        </span>
                      </td>

                      {/* Views */}
                      <td className="px-4 py-3 text-right hidden sm:table-cell">
                        <p className="text-sm font-medium text-gray-700">{vehicle.views}</p>
                        <p className="text-xs text-gray-400">{vehicle.whatsapp_clicks} WA</p>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => navigate(`/admin/veiculos/${vehicle.id}/editar`)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all cursor-pointer"
                            title="Editar"
                          >
                            <i className="ri-edit-line text-sm"></i>
                          </button>

                          {/* More actions */}
                          <div className="relative">
                            <button
                              onClick={() => setOpenActionMenu(openActionMenu === vehicle.id ? null : vehicle.id)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-all cursor-pointer"
                              title="Mais ações"
                            >
                              <i className="ri-more-2-line text-sm"></i>
                            </button>

                            {openActionMenu === vehicle.id && (
                              <>
                                <div className="fixed inset-0 z-10" onClick={() => setOpenActionMenu(null)} />
                                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl border border-gray-100 py-1 z-20">
                                  <button
                                    onClick={() => handleDuplicate(vehicle)}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                                  >
                                    <i className="ri-file-copy-line text-gray-400"></i>
                                    Duplicar
                                  </button>

                                  <div className="border-t border-gray-50 my-1" />
                                  <p className="px-3 py-1 text-xs text-gray-400 font-medium">Alterar status</p>
                                  {STATUS_OPTIONS.filter((s) => s.value !== vehicle.status).map((s) => (
                                    <button
                                      key={s.value}
                                      onClick={() => handleToggleStatus(vehicle.id, s.value as VehicleStatus)}
                                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                                    >
                                      <div className={`w-2 h-2 rounded-full ${s.bg}`} />
                                      Marcar como {s.label}
                                    </button>
                                  ))}

                                  <div className="border-t border-gray-50 my-1" />
                                  <button
                                    onClick={() => { setDeleteConfirm(vehicle.id); setOpenActionMenu(null); }}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors cursor-pointer whitespace-nowrap"
                                  >
                                    <i className="ri-delete-bin-line"></i>
                                    Excluir
                                  </button>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete confirm modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
            <div className="w-12 h-12 flex items-center justify-center bg-red-50 rounded-2xl mb-4">
              <i className="ri-delete-bin-line text-red-500 text-xl"></i>
            </div>
            <h3 className="font-syne font-bold text-gray-900 text-lg mb-2">Excluir veículo?</h3>
            <p className="text-gray-500 text-sm mb-5">
              Esta ação não pode ser desfeita. O veículo será removido permanentemente do catálogo.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
