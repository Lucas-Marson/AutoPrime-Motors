import { useRef, useState, useCallback } from 'react';
import { PhotoItem } from '../types';
import { mockStore } from '@/mocks/store';

interface PhotoUploaderProps {
  photos: PhotoItem[];
  onChange: (photos: PhotoItem[]) => void;
}

export default function PhotoUploader({ photos, onChange }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      const newPhotos: PhotoItem[] = Array.from(files)
        .filter((f) => f.type.startsWith('image/'))
        .map((file) => ({
          id: `new-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          url: URL.createObjectURL(file),
          file,
          isNew: true,
        }));
      onChange([...photos, ...newPhotos]);
    },
    [photos, onChange]
  );

  const handleRemove = (id: string) => {
    onChange(photos.filter((p) => p.id !== id));
  };

  // Drag-and-drop reorder
  const handleDragStart = (id: string) => setDraggingId(id);
  const handleDragEnd = () => {
    if (draggingId && dragOverId && draggingId !== dragOverId) {
      const from = photos.findIndex((p) => p.id === draggingId);
      const to = photos.findIndex((p) => p.id === dragOverId);
      if (from !== -1 && to !== -1) {
        const updated = [...photos];
        const [moved] = updated.splice(from, 1);
        updated.splice(to, 0, moved);
        onChange(updated);
      }
    }
    setDraggingId(null);
    setDragOverId(null);
  };

  // Drop zone
  const handleDropZoneDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };
  const handleDropZoneDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Drop zone */}
      <div
        onDragOver={handleDropZoneDragOver}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDropZoneDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all
          ${dragOver ? 'border-opacity-100 bg-opacity-5' : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'}`}
        style={dragOver ? { borderColor: mockStore.primary_color, backgroundColor: `${mockStore.primary_color}08` } : {}}
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ backgroundColor: `${mockStore.primary_color}15` }}
        >
          <i className="ri-image-add-line text-2xl" style={{ color: mockStore.primary_color }}></i>
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-gray-700">
            Arraste fotos aqui ou <span style={{ color: mockStore.primary_color }}>clique para selecionar</span>
          </p>
          <p className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP — máx. 10MB por foto</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Photo grid */}
      {photos.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-gray-500">
              {photos.length} foto{photos.length !== 1 ? 's' : ''} — arraste para reordenar
            </p>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
              1ª foto = capa
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
            {photos.map((photo, idx) => (
              <div
                key={photo.id}
                draggable
                onDragStart={() => handleDragStart(photo.id)}
                onDragOver={(e) => { e.preventDefault(); setDragOverId(photo.id); }}
                onDragEnd={handleDragEnd}
                className={`relative group rounded-xl overflow-hidden cursor-grab active:cursor-grabbing transition-all
                  ${draggingId === photo.id ? 'opacity-40 scale-95' : ''}
                  ${dragOverId === photo.id && draggingId !== photo.id ? 'ring-2' : ''}
                `}
                style={{
                  aspectRatio: '4/3',
                  ...(dragOverId === photo.id && draggingId !== photo.id
                    ? { ringColor: mockStore.primary_color }
                    : {}),
                }}
              >
                <img
                  src={photo.url}
                  alt={`Foto ${idx + 1}`}
                  className="w-full h-full object-cover object-top"
                />

                {/* Cover badge */}
                {idx === 0 && (
                  <div
                    className="absolute top-1.5 left-1.5 text-white text-xs font-semibold px-1.5 py-0.5 rounded-md"
                    style={{ backgroundColor: mockStore.primary_color }}
                  >
                    Capa
                  </div>
                )}

                {/* Drag handle */}
                <div className="absolute top-1.5 right-1.5 w-6 h-6 flex items-center justify-center bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <i className="ri-drag-move-2-line text-white text-xs"></i>
                </div>

                {/* Remove button */}
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); handleRemove(photo.id); }}
                  className="absolute bottom-1.5 right-1.5 w-6 h-6 flex items-center justify-center bg-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <i className="ri-delete-bin-line text-white text-xs"></i>
                </button>

                {/* New badge */}
                {photo.isNew && (
                  <div className="absolute bottom-1.5 left-1.5 bg-green-500 text-white text-xs font-semibold px-1.5 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                    Nova
                  </div>
                )}
              </div>
            ))}

            {/* Add more */}
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-xl border-2 border-dashed border-gray-200 hover:border-gray-300 flex items-center justify-center cursor-pointer transition-colors"
              style={{ aspectRatio: '4/3' }}
            >
              <i className="ri-add-line text-gray-300 text-2xl"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
