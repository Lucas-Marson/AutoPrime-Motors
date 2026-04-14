import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import {
  vehicleSchema,
  VehicleFormData,
  PhotoItem,
  VEHICLE_TYPES,
  TRANSMISSIONS,
  FUELS,
  BRANDS,
  STATUS_OPTIONS,
} from '../types';
import { Vehicle } from '@/mocks/vehicles';
import { mockStore } from '@/mocks/store';
import FormSection from './FormSection';
import FormField, { Input, Select, Textarea } from './FormField';
import PhotoUploader from './PhotoUploader';
import OptionalsSelector from './OptionalsSelector';

interface VehicleFormProps {
  initialData?: Vehicle;
  onSubmit: (data: VehicleFormData, photos: PhotoItem[], optionals: string[]) => Promise<void>;
}

const currentYear = new Date().getFullYear();
const yearOptions = Array.from({ length: currentYear - 1989 }, (_, i) => {
  const y = currentYear + 1 - i;
  return { value: String(y), label: String(y) };
});

export default function VehicleForm({ initialData, onSubmit }: VehicleFormProps) {
  const navigate = useNavigate();
  const [photos, setPhotos] = useState<PhotoItem[]>(
    initialData?.photos.map((p) => ({ id: p.id, url: p.url })) ?? []
  );
  const [optionals, setOptionals] = useState<string[]>(initialData?.optionals ?? []);
  const [submitError, setSubmitError] = useState('');
  const [activeTab, setActiveTab] = useState<'info' | 'specs' | 'photos' | 'extras'>('info');

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      brand: initialData?.brand ?? '',
      name: initialData?.name ?? '',
      version: initialData?.version ?? '',
      type: initialData?.type ?? '',
      year_manufacture: initialData?.year_manufacture ?? currentYear,
      year_model: initialData?.year_model ?? currentYear,
      price: initialData?.price ?? undefined,
      mileage: initialData?.mileage ?? 0,
      engine: initialData?.engine ?? '',
      transmission: initialData?.transmission ?? '',
      color: initialData?.color ?? '',
      fuel: initialData?.fuel ?? '',
      description: initialData?.description ?? '',
      tag: initialData?.tag ?? '',
      status: initialData?.status ?? 'active',
      is_featured: initialData?.is_featured ?? false,
      seller_name: initialData?.seller_name ?? '',
      internal_notes: '',
    },
  });

  const status = watch('status');

  const handleFormSubmit = async (data: VehicleFormData) => {
    setSubmitError('');
    try {
      await onSubmit(data, photos, optionals);
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Erro ao salvar veículo.');
    }
  };

  const tabs = [
    { id: 'info', label: 'Informações', icon: 'ri-file-text-line' },
    { id: 'specs', label: 'Especificações', icon: 'ri-settings-3-line' },
    { id: 'photos', label: 'Fotos', icon: 'ri-image-line', badge: photos.length || undefined },
    { id: 'extras', label: 'Extras', icon: 'ri-star-line' },
  ] as const;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      {/* Tab navigation */}
      <div className="bg-white rounded-2xl p-1.5 flex gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap
              ${activeTab === tab.id ? 'text-white' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            style={activeTab === tab.id ? { backgroundColor: mockStore.primary_color } : {}}
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className={`${tab.icon} text-sm`}></i>
            </div>
            <span className="hidden sm:inline">{tab.label}</span>
            {'badge' in tab && tab.badge ? (
              <span className={`text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold
                ${activeTab === tab.id ? 'bg-white/30 text-white' : 'bg-gray-200 text-gray-600'}`}>
                {tab.badge}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {/* Tab: Informações */}
      {activeTab === 'info' && (
        <FormSection title="Informações do Veículo" icon="ri-car-line" description="Dados principais de identificação">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Marca" required error={errors.brand?.message}>
              <Controller
                name="brand"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    error={!!errors.brand}
                    placeholder="Selecione a marca"
                    options={BRANDS.map((b) => ({ value: b, label: b }))}
                  />
                )}
              />
            </FormField>

            <FormField label="Modelo" required error={errors.name?.message}>
              <Input
                {...register('name')}
                error={!!errors.name}
                placeholder="Ex: Corolla Cross"
              />
            </FormField>

            <FormField label="Versão" required error={errors.version?.message}>
              <Input
                {...register('version')}
                error={!!errors.version}
                placeholder="Ex: XRE 2.0 Flex"
              />
            </FormField>

            <FormField label="Tipo" required error={errors.type?.message}>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    error={!!errors.type}
                    placeholder="Selecione o tipo"
                    options={VEHICLE_TYPES.map((t) => ({ value: t, label: t }))}
                  />
                )}
              />
            </FormField>

            <FormField label="Preço (R$)" required error={errors.price?.message}>
              <Controller
                name="price"
                control={control}
                render={({ field }) => (
                  <Input
                    type="number"
                    error={!!errors.price}
                    placeholder="Ex: 189900"
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                  />
                )}
              />
            </FormField>

            <FormField label="Quilometragem" error={errors.mileage?.message} hint="Use 0 para veículos 0 km">
              <Controller
                name="mileage"
                control={control}
                render={({ field }) => (
                  <Input
                    type="number"
                    error={!!errors.mileage}
                    placeholder="Ex: 12400"
                    value={field.value ?? ''}
                    onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : 0)}
                  />
                )}
              />
            </FormField>

            <FormField label="Ano Fabricação" required error={errors.year_manufacture?.message}>
              <Controller
                name="year_manufacture"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={String(field.value)}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                    error={!!errors.year_manufacture}
                    options={yearOptions}
                  />
                )}
              />
            </FormField>

            <FormField label="Ano Modelo" required error={errors.year_model?.message}>
              <Controller
                name="year_model"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    value={String(field.value)}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                    error={!!errors.year_model}
                    options={yearOptions}
                  />
                )}
              />
            </FormField>
          </div>

          <div className="mt-4">
            <FormField label="Descrição" error={errors.description?.message}>
              <Textarea
                {...register('description')}
                error={!!errors.description}
                rows={4}
                placeholder="Descreva o veículo, histórico, estado de conservação, diferenciais..."
                maxLength={2000}
              />
            </FormField>
          </div>
        </FormSection>
      )}

      {/* Tab: Especificações */}
      {activeTab === 'specs' && (
        <FormSection title="Especificações Técnicas" icon="ri-settings-3-line" description="Dados mecânicos e características">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Motor" required error={errors.engine?.message}>
              <Input
                {...register('engine')}
                error={!!errors.engine}
                placeholder="Ex: 2.0 Flex 177cv"
              />
            </FormField>

            <FormField label="Câmbio" required error={errors.transmission?.message}>
              <Controller
                name="transmission"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    error={!!errors.transmission}
                    placeholder="Selecione o câmbio"
                    options={TRANSMISSIONS.map((t) => ({ value: t, label: t }))}
                  />
                )}
              />
            </FormField>

            <FormField label="Combustível" required error={errors.fuel?.message}>
              <Controller
                name="fuel"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    error={!!errors.fuel}
                    placeholder="Selecione o combustível"
                    options={FUELS.map((f) => ({ value: f, label: f }))}
                  />
                )}
              />
            </FormField>

            <FormField label="Cor" required error={errors.color?.message}>
              <Input
                {...register('color')}
                error={!!errors.color}
                placeholder="Ex: Branco Pérola"
              />
            </FormField>
          </div>
        </FormSection>
      )}

      {/* Tab: Fotos */}
      {activeTab === 'photos' && (
        <FormSection title="Fotos do Veículo" icon="ri-image-line" description="A primeira foto será usada como capa no catálogo">
          <PhotoUploader photos={photos} onChange={setPhotos} />
        </FormSection>
      )}

      {/* Tab: Extras */}
      {activeTab === 'extras' && (
        <>
          <FormSection title="Opcionais" icon="ri-star-line" description="Selecione os itens disponíveis no veículo">
            <OptionalsSelector selected={optionals} onChange={setOptionals} />
          </FormSection>

          <FormSection title="Status e Publicação" icon="ri-toggle-line" description="Controle a visibilidade no catálogo">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Status" required error={errors.status?.message}>
                <div className="grid grid-cols-2 gap-2">
                  {STATUS_OPTIONS.map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all
                        ${status === opt.value ? 'border-current' : 'border-gray-100 hover:border-gray-200'}`}
                      style={status === opt.value ? { borderColor: mockStore.primary_color } : {}}
                    >
                      <input
                        type="radio"
                        value={opt.value}
                        {...register('status')}
                        className="hidden"
                      />
                      <div
                        className={`w-3 h-3 rounded-full flex-shrink-0 ${opt.bg}`}
                        style={status === opt.value ? { backgroundColor: mockStore.primary_color } : {}}
                      />
                      <span className={`text-sm font-medium ${status === opt.value ? '' : 'text-gray-600'}`}
                        style={status === opt.value ? { color: mockStore.primary_color } : {}}>
                        {opt.label}
                      </span>
                    </label>
                  ))}
                </div>
              </FormField>

              <div className="flex flex-col gap-3">
                <FormField label="Tag de destaque" error={errors.tag?.message} hint="Ex: Novo, Premium, Seminovo">
                  <Input
                    {...register('tag')}
                    error={!!errors.tag}
                    placeholder="Ex: Destaque"
                  />
                </FormField>

                <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    {...register('is_featured')}
                    className="w-4 h-4 rounded cursor-pointer"
                    style={{ accentColor: mockStore.primary_color }}
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Exibir em Destaques</p>
                    <p className="text-xs text-gray-400">Aparece na seção de destaques do catálogo</p>
                  </div>
                </label>
              </div>
            </div>
          </FormSection>

          <FormSection title="Informações Internas" icon="ri-user-line" description="Dados visíveis apenas no painel admin">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField label="Vendedor Responsável" error={errors.seller_name?.message}>
                <Input
                  {...register('seller_name')}
                  error={!!errors.seller_name}
                  placeholder="Nome do vendedor"
                />
              </FormField>

              <FormField label="Observações Internas" error={errors.internal_notes?.message}>
                <Textarea
                  {...register('internal_notes')}
                  rows={3}
                  placeholder="Notas internas, histórico, pendências..."
                  maxLength={500}
                />
              </FormField>
            </div>
          </FormSection>
        </>
      )}

      {/* Error */}
      {submitError && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-100">
          <i className="ri-error-warning-fill text-red-500"></i>
          <p className="text-sm text-red-600">{submitError}</p>
        </div>
      )}

      {/* Actions */}
      <div className="bg-white rounded-2xl p-4 flex items-center justify-between gap-3 sticky bottom-4">
        <button
          type="button"
          onClick={() => navigate('/admin/veiculos')}
          className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
        >
          Cancelar
        </button>

        <div className="flex items-center gap-2">
          {/* Tab navigation shortcuts */}
          {activeTab !== 'info' && (
            <button
              type="button"
              onClick={() => {
                const order = ['info', 'specs', 'photos', 'extras'] as const;
                const idx = order.indexOf(activeTab);
                if (idx > 0) setActiveTab(order[idx - 1]);
              }}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-arrow-left-line mr-1"></i>
              Anterior
            </button>
          )}

          {activeTab !== 'extras' ? (
            <button
              type="button"
              onClick={() => {
                const order = ['info', 'specs', 'photos', 'extras'] as const;
                const idx = order.indexOf(activeTab);
                if (idx < order.length - 1) setActiveTab(order[idx + 1]);
              }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: mockStore.primary_color }}
            >
              Próximo
              <i className="ri-arrow-right-line ml-1"></i>
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all cursor-pointer whitespace-nowrap disabled:opacity-60 flex items-center gap-2"
              style={{ backgroundColor: mockStore.primary_color }}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Salvando...
                </>
              ) : (
                <>
                  <i className="ri-save-line"></i>
                  {initialData ? 'Salvar alterações' : 'Cadastrar veículo'}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
