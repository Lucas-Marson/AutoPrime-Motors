import { useState } from 'react';
import { COMMON_OPTIONALS } from '../types';
import { mockStore } from '@/mocks/store';

interface OptionalsSelectorProps {
  selected: string[];
  onChange: (optionals: string[]) => void;
}

export default function OptionalsSelector({ selected, onChange }: OptionalsSelectorProps) {
  const [customInput, setCustomInput] = useState('');

  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((o) => o !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  const addCustom = () => {
    const trimmed = customInput.trim();
    if (trimmed && !selected.includes(trimmed)) {
      onChange([...selected, trimmed]);
    }
    setCustomInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustom();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Common optionals */}
      <div className="flex flex-wrap gap-2">
        {COMMON_OPTIONALS.map((opt) => {
          const isSelected = selected.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => toggle(opt)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap border"
              style={
                isSelected
                  ? { backgroundColor: mockStore.primary_color, color: '#fff', borderColor: mockStore.primary_color }
                  : { backgroundColor: '#fff', color: '#6B7280', borderColor: '#E5E7EB' }
              }
            >
              {isSelected && <i className="ri-check-line mr-1"></i>}
              {opt}
            </button>
          );
        })}
      </div>

      {/* Custom optional input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Adicionar opcional personalizado..."
          className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white outline-none focus:border-gray-400 transition-all"
        />
        <button
          type="button"
          onClick={addCustom}
          disabled={!customInput.trim()}
          className="px-4 py-2 rounded-xl text-sm font-medium text-white transition-all cursor-pointer whitespace-nowrap disabled:opacity-40"
          style={{ backgroundColor: mockStore.primary_color }}
        >
          Adicionar
        </button>
      </div>

      {/* Selected count */}
      {selected.length > 0 && (
        <p className="text-xs text-gray-400">
          <span className="font-semibold text-gray-600">{selected.length}</span> opcional{selected.length !== 1 ? 'is' : ''} selecionado{selected.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
}
