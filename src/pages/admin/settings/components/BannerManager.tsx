import { useRef, useState } from 'react';

export interface BannerItem {
  id: string;
  url: string;
  title?: string;
  subtitle?: string;
  link?: string;
}

interface BannerManagerProps {
  banners: BannerItem[];
  onChange: (banners: BannerItem[]) => void;
}

export default function BannerManager({ banners, onChange }: BannerManagerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        const newBanner: BannerItem = {
          id: `banner-${Date.now()}`,
          url: e.target.result as string,
          title: '',
          subtitle: '',
          link: '',
        };
        onChange([...banners, newBanner]);
      }
    };
    reader.readAsDataURL(file);
  };

  const updateBanner = (id: string, field: keyof BannerItem, value: string) => {
    onChange(banners.map((b) => (b.id === id ? { ...b, [field]: value } : b)));
  };

  const removeBanner = (id: string) => {
    onChange(banners.filter((b) => b.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const moveBanner = (index: number, direction: 'up' | 'down') => {
    const newBanners = [...banners];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newBanners.length) return;
    [newBanners[index], newBanners[targetIndex]] = [newBanners[targetIndex], newBanners[index]];
    onChange(newBanners);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Banner list */}
      {banners.length === 0 && (
        <div className="text-center py-8 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-2xl">
          <div className="w-10 h-10 flex items-center justify-center mx-auto mb-2">
            <i className="ri-image-2-line text-2xl"></i>
          </div>
          Nenhum banner adicionado ainda
        </div>
      )}

      {banners.map((banner, index) => (
        <div key={banner.id} className="border border-gray-100 rounded-2xl overflow-hidden">
          {/* Banner preview */}
          <div className="relative h-32 bg-gray-100">
            <img src={banner.url} alt={banner.title || `Banner ${index + 1}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-2 left-3">
              <span className="text-white text-xs font-medium bg-black/40 px-2 py-0.5 rounded-full">
                Banner {index + 1}
              </span>
            </div>
            {/* Actions */}
            <div className="absolute top-2 right-2 flex gap-1">
              <button
                type="button"
                onClick={() => moveBanner(index, 'up')}
                disabled={index === 0}
                className="w-7 h-7 flex items-center justify-center bg-white/90 rounded-lg text-gray-600 hover:bg-white disabled:opacity-30 transition-all cursor-pointer"
              >
                <i className="ri-arrow-up-s-line text-sm"></i>
              </button>
              <button
                type="button"
                onClick={() => moveBanner(index, 'down')}
                disabled={index === banners.length - 1}
                className="w-7 h-7 flex items-center justify-center bg-white/90 rounded-lg text-gray-600 hover:bg-white disabled:opacity-30 transition-all cursor-pointer"
              >
                <i className="ri-arrow-down-s-line text-sm"></i>
              </button>
              <button
                type="button"
                onClick={() => setEditingId(editingId === banner.id ? null : banner.id)}
                className="w-7 h-7 flex items-center justify-center bg-white/90 rounded-lg text-gray-600 hover:bg-white transition-all cursor-pointer"
              >
                <i className="ri-edit-line text-sm"></i>
              </button>
              <button
                type="button"
                onClick={() => removeBanner(banner.id)}
                className="w-7 h-7 flex items-center justify-center bg-red-500 rounded-lg text-white hover:bg-red-600 transition-all cursor-pointer"
              >
                <i className="ri-delete-bin-line text-sm"></i>
              </button>
            </div>
          </div>

          {/* Edit fields */}
          {editingId === banner.id && (
            <div className="p-4 bg-gray-50 flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-600">Título</label>
                  <input
                    type="text"
                    value={banner.title || ''}
                    onChange={(e) => updateBanner(banner.id, 'title', e.target.value)}
                    placeholder="Ex: Ofertas de Verão"
                    className="px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white outline-none focus:border-gray-400"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-600">Subtítulo</label>
                  <input
                    type="text"
                    value={banner.subtitle || ''}
                    onChange={(e) => updateBanner(banner.id, 'subtitle', e.target.value)}
                    placeholder="Ex: Até 30% de desconto"
                    className="px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white outline-none focus:border-gray-400"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-600">Link (opcional)</label>
                <input
                  type="url"
                  value={banner.link || ''}
                  onChange={(e) => updateBanner(banner.id, 'link', e.target.value)}
                  placeholder="https://..."
                  className="px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white outline-none focus:border-gray-400"
                />
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Add banner button */}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-gray-300 hover:text-gray-700 hover:bg-gray-50 transition-all cursor-pointer whitespace-nowrap"
      >
        <i className="ri-add-line text-base"></i>
        Adicionar banner
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
      />
    </div>
  );
}
