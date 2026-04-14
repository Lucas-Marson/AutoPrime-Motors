import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { mockStore } from '@/mocks/store';
import SettingsSection from './components/SettingsSection';
import ColorPicker from './components/ColorPicker';
import LogoUploader from './components/LogoUploader';
import BannerManager, { BannerItem } from './components/BannerManager';
import StorePreview from './components/StorePreview';
import FormField, { Input, Textarea } from '../vehicles/components/FormField';

const schema = z.object({
  name: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  whatsapp: z.string().min(10, 'WhatsApp inválido').max(15, 'WhatsApp inválido'),
  phone: z.string().optional(),
  address: z.string().optional(),
  description: z.string().max(500, 'Máximo 500 caracteres').optional(),
  tagline: z.string().max(100, 'Máximo 100 caracteres').optional(),
  instagram: z.string().optional(),
  facebook: z.string().optional(),
  website: z.string().optional(),
});

type SettingsForm = z.infer<typeof schema>;

const INITIAL_BANNERS: BannerItem[] = [
  {
    id: 'b1',
    url: 'https://readdy.ai/api/search-image?query=luxury%20car%20dealership%20showroom%20modern%20interior%20wide%20banner%20red%20accent%20dark%20background%20premium%20automotive&width=1200&height=400&seq=banner-settings-1&orientation=landscape',
    title: 'Ofertas Especiais',
    subtitle: 'Os melhores veículos com condições exclusivas',
    link: '',
  },
  {
    id: 'b2',
    url: 'https://readdy.ai/api/search-image?query=sports%20car%20red%20sleek%20modern%20showroom%20banner%20dark%20elegant%20automotive%20premium%20wide&width=1200&height=400&seq=banner-settings-2&orientation=landscape',
    title: 'Financiamento Facilitado',
    subtitle: 'Parcelas que cabem no seu bolso',
    link: '',
  },
];

type TabId = 'identity' | 'contact' | 'banners' | 'texts';

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'identity', label: 'Identidade Visual', icon: 'ri-palette-line' },
  { id: 'contact', label: 'Contato & Endereço', icon: 'ri-map-pin-line' },
  { id: 'banners', label: 'Banners', icon: 'ri-image-2-line' },
  { id: 'texts', label: 'Textos', icon: 'ri-file-text-line' },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>('identity');
  const [logoUrl, setLogoUrl] = useState(mockStore.logo_url);
  const [primaryColor, setPrimaryColor] = useState(mockStore.primary_color);
  const [secondaryColor, setSecondaryColor] = useState(mockStore.secondary_color);
  const [banners, setBanners] = useState<BannerItem[]>(INITIAL_BANNERS);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isDirty },
  } = useForm<SettingsForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: mockStore.name,
      whatsapp: mockStore.whatsapp,
      phone: mockStore.phone,
      address: mockStore.address,
      description: mockStore.description,
      tagline: 'Seu próximo veículo está aqui',
      instagram: '@autoprimemotors',
      facebook: 'autoprimemotors',
      website: '',
    },
  });

  const watchedName = watch('name');
  const watchedWhatsapp = watch('whatsapp');

  const onSubmit = async (_data: SettingsForm) => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="font-syne font-bold text-gray-900 text-xl md:text-2xl">Configurações da Loja</h1>
          <p className="text-sm text-gray-400 mt-0.5">Personalize a identidade visual e informações da sua loja</p>
        </div>
        <button
          type="button"
          onClick={handleSubmit(onSubmit)}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all cursor-pointer whitespace-nowrap disabled:opacity-60"
          style={{ backgroundColor: primaryColor }}
        >
          {saving ? (
            <>
              <i className="ri-loader-4-line animate-spin"></i>
              Salvando...
            </>
          ) : saved ? (
            <>
              <i className="ri-check-line"></i>
              Salvo!
            </>
          ) : (
            <>
              <i className="ri-save-line"></i>
              Salvar alterações
            </>
          )}
        </button>
      </div>

      {/* Saved toast */}
      {saved && (
        <div className="mb-4 flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-100 rounded-xl text-sm text-green-700">
          <i className="ri-checkbox-circle-line text-green-500"></i>
          Configurações salvas com sucesso!
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left: form */}
        <div className="flex-1 min-w-0">
          {/* Tabs */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-2xl mb-5 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer whitespace-nowrap flex-1 justify-center
                  ${activeTab === tab.id ? 'bg-white text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <i className={`${tab.icon} text-base`}></i>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            {/* Tab: Identidade Visual */}
            {activeTab === 'identity' && (
              <>
                <SettingsSection
                  title="Logo da Loja"
                  icon="ri-image-line"
                  description="Imagem exibida no catálogo e no painel admin"
                >
                  <LogoUploader currentUrl={logoUrl} onChange={setLogoUrl} />
                </SettingsSection>

                <SettingsSection
                  title="Nome da Loja"
                  icon="ri-store-2-line"
                  description="Nome exibido no catálogo público"
                >
                  <FormField label="Nome da loja" error={errors.name?.message} required>
                    <Input
                      {...register('name')}
                      error={!!errors.name}
                      placeholder="Ex: AutoPrime Motors"
                    />
                  </FormField>
                </SettingsSection>

                <SettingsSection
                  title="Cores da Marca"
                  icon="ri-palette-line"
                  description="Cores usadas em botões, destaques e elementos visuais"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ColorPicker
                      label="Cor primária"
                      value={primaryColor}
                      onChange={setPrimaryColor}
                      hint="Usada em botões, preços e destaques"
                    />
                    <ColorPicker
                      label="Cor secundária"
                      value={secondaryColor}
                      onChange={setSecondaryColor}
                      hint="Usada no header, sidebar e fundos"
                    />
                  </div>

                  {/* Color presets */}
                  <div className="mt-4">
                    <p className="text-xs font-medium text-gray-500 mb-2">Combinações sugeridas</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { primary: '#E63946', secondary: '#1D3557', label: 'Vermelho & Azul' },
                        { primary: '#2D6A4F', secondary: '#1B4332', label: 'Verde Floresta' },
                        { primary: '#F4A261', secondary: '#264653', label: 'Âmbar & Petróleo' },
                        { primary: '#6D28D9', secondary: '#1E1B4B', label: 'Violeta' },
                        { primary: '#DC2626', secondary: '#111827', label: 'Vermelho & Preto' },
                        { primary: '#0891B2', secondary: '#0C4A6E', label: 'Ciano Profundo' },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            setPrimaryColor(preset.primary);
                            setSecondaryColor(preset.secondary);
                          }}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 hover:border-gray-300 bg-white transition-all cursor-pointer"
                          title={preset.label}
                        >
                          <div className="flex gap-1">
                            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.primary }} />
                            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.secondary }} />
                          </div>
                          <span className="text-xs text-gray-600 whitespace-nowrap">{preset.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </SettingsSection>
              </>
            )}

            {/* Tab: Contato & Endereço */}
            {activeTab === 'contact' && (
              <SettingsSection
                title="Contato & Localização"
                icon="ri-map-pin-line"
                description="Informações de contato exibidas no catálogo"
              >
                <div className="flex flex-col gap-4">
                  <FormField
                    label="WhatsApp"
                    error={errors.whatsapp?.message}
                    required
                    hint="Somente números com DDD e código do país. Ex: 5511999887766"
                  >
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                        <i className="ri-whatsapp-line text-green-500 text-base"></i>
                      </div>
                      <Input
                        {...register('whatsapp')}
                        error={!!errors.whatsapp}
                        placeholder="5511999887766"
                        className="pl-9"
                      />
                    </div>
                  </FormField>

                  <FormField label="Telefone fixo" error={errors.phone?.message} hint="Opcional">
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                        <i className="ri-phone-line text-gray-400 text-base"></i>
                      </div>
                      <Input
                        {...register('phone')}
                        placeholder="(11) 3456-7890"
                        className="pl-9"
                      />
                    </div>
                  </FormField>

                  <FormField label="Endereço" error={errors.address?.message} hint="Opcional — exibido no rodapé do catálogo">
                    <div className="relative">
                      <div className="absolute left-3 top-3 w-5 h-5 flex items-center justify-center">
                        <i className="ri-map-pin-line text-gray-400 text-base"></i>
                      </div>
                      <Input
                        {...register('address')}
                        placeholder="Av. Paulista, 1234 — São Paulo, SP"
                        className="pl-9"
                      />
                    </div>
                  </FormField>

                  <div className="border-t border-gray-50 pt-4">
                    <p className="text-sm font-medium text-gray-700 mb-3">Redes sociais</p>
                    <div className="flex flex-col gap-3">
                      <FormField label="Instagram" hint="Opcional">
                        <div className="relative">
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                            <i className="ri-instagram-line text-pink-500 text-base"></i>
                          </div>
                          <Input
                            {...register('instagram')}
                            placeholder="@sualojanoinsta"
                            className="pl-9"
                          />
                        </div>
                      </FormField>
                      <FormField label="Facebook" hint="Opcional">
                        <div className="relative">
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                            <i className="ri-facebook-line text-blue-500 text-base"></i>
                          </div>
                          <Input
                            {...register('facebook')}
                            placeholder="sualojanofacebook"
                            className="pl-9"
                          />
                        </div>
                      </FormField>
                      <FormField label="Site" hint="Opcional">
                        <div className="relative">
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center">
                            <i className="ri-global-line text-gray-400 text-base"></i>
                          </div>
                          <Input
                            {...register('website')}
                            placeholder="https://sualoja.com.br"
                            className="pl-9"
                          />
                        </div>
                      </FormField>
                    </div>
                  </div>
                </div>
              </SettingsSection>
            )}

            {/* Tab: Banners */}
            {activeTab === 'banners' && (
              <SettingsSection
                title="Banners do Carrossel"
                icon="ri-image-2-line"
                description="Imagens exibidas no carrossel da página inicial do catálogo"
              >
                <BannerManager banners={banners} onChange={setBanners} />
                <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
                  <i className="ri-information-line"></i>
                  Recomendado: imagens 1200×400px (proporção 3:1). Máximo 5 banners.
                </p>
              </SettingsSection>
            )}

            {/* Tab: Textos */}
            {activeTab === 'texts' && (
              <SettingsSection
                title="Textos Institucionais"
                icon="ri-file-text-line"
                description="Textos exibidos no catálogo público"
              >
                <div className="flex flex-col gap-4">
                  <FormField
                    label="Slogan / Tagline"
                    error={errors.tagline?.message}
                    hint="Frase curta exibida abaixo do nome da loja"
                  >
                    <Input
                      {...register('tagline')}
                      error={!!errors.tagline}
                      placeholder="Ex: Seu próximo veículo está aqui"
                    />
                  </FormField>

                  <FormField
                    label="Descrição da loja"
                    error={errors.description?.message}
                    hint="Texto institucional exibido na página Sobre. Máximo 500 caracteres."
                  >
                    <Textarea
                      {...register('description')}
                      error={!!errors.description}
                      rows={5}
                      maxLength={500}
                      placeholder="Conte a história da sua loja, diferenciais, tempo de mercado..."
                    />
                  </FormField>

                  {/* Message preview */}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs font-medium text-gray-600 mb-2 flex items-center gap-1">
                      <i className="ri-whatsapp-line text-green-500"></i>
                      Prévia da mensagem automática do WhatsApp
                    </p>
                    <div className="bg-white rounded-xl p-3 border border-gray-100">
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Olá! Tenho interesse no veículo <strong>[Nome do Veículo]</strong> anunciado no catálogo da <strong>{watchedName || 'sua loja'}</strong>. Poderia me passar mais informações?
                      </p>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      Esta mensagem é enviada automaticamente quando o cliente clica em &quot;WhatsApp&quot; em um veículo.
                    </p>
                  </div>
                </div>
              </SettingsSection>
            )}
          </form>
        </div>

        {/* Right: preview */}
        <div className="w-full lg:w-72 flex-shrink-0">
          <div className="sticky top-20">
            <p className="text-xs font-medium text-gray-500 mb-3 flex items-center gap-1">
              <i className="ri-eye-line"></i>
              Prévia do catálogo
            </p>
            <StorePreview
              name={watchedName}
              logoUrl={logoUrl}
              primaryColor={primaryColor}
              secondaryColor={secondaryColor}
              whatsapp={watchedWhatsapp}
            />

            {/* Color tokens */}
            <div className="mt-4 bg-white rounded-2xl p-4 border border-gray-100">
              <p className="text-xs font-medium text-gray-500 mb-3">Tokens de cor ativos</p>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Primária</span>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md border border-gray-100" style={{ backgroundColor: primaryColor }} />
                    <span className="text-xs font-mono text-gray-700">{primaryColor.toUpperCase()}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Secundária</span>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-md border border-gray-100" style={{ backgroundColor: secondaryColor }} />
                    <span className="text-xs font-mono text-gray-700">{secondaryColor.toUpperCase()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Save reminder */}
            {isDirty && (
              <div className="mt-3 flex items-center gap-2 px-3 py-2.5 bg-amber-50 border border-amber-100 rounded-xl text-xs text-amber-700">
                <i className="ri-error-warning-line flex-shrink-0"></i>
                Você tem alterações não salvas
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
