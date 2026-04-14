import { useRef } from 'react';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  hint?: string;
}

export default function ColorPicker({ label, value, onChange, hint }: ColorPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-gray-200 bg-white cursor-pointer hover:border-gray-300 transition-colors"
        onClick={() => inputRef.current?.click()}
      >
        <div
          className="w-8 h-8 rounded-lg border border-gray-200 flex-shrink-0"
          style={{ backgroundColor: value }}
        />
        <span className="text-sm text-gray-700 font-mono flex-1">{value.toUpperCase()}</span>
        <i className="ri-palette-line text-gray-400 text-base"></i>
        <input
          ref={inputRef}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="sr-only"
        />
      </div>
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
    </div>
  );
}
