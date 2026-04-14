import { useRef, useState } from 'react';

interface LogoUploaderProps {
  currentUrl: string;
  onChange: (url: string) => void;
}

export default function LogoUploader({ currentUrl, onChange }: LogoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) onChange(e.target.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start">
      {/* Preview */}
      <div className="w-24 h-24 rounded-2xl border-2 border-gray-100 bg-gray-50 flex items-center justify-center overflow-hidden flex-shrink-0">
        {currentUrl ? (
          <img src={currentUrl} alt="Logo" className="w-full h-full object-contain p-2" />
        ) : (
          <i className="ri-image-line text-gray-300 text-3xl"></i>
        )}
      </div>

      {/* Upload area */}
      <div
        className={`flex-1 border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all
          ${dragging ? 'border-gray-400 bg-gray-50' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <div className="w-10 h-10 flex items-center justify-center mx-auto mb-2">
          <i className="ri-upload-cloud-2-line text-gray-400 text-2xl"></i>
        </div>
        <p className="text-sm font-medium text-gray-700">Clique ou arraste o logo aqui</p>
        <p className="text-xs text-gray-400 mt-1">PNG, JPG, SVG — recomendado 200×200px</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </div>

      {/* Remove */}
      {currentUrl && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="text-xs text-red-400 hover:text-red-600 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1"
        >
          <i className="ri-delete-bin-line"></i>
          Remover
        </button>
      )}
    </div>
  );
}
