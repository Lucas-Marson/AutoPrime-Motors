import { mockCategories } from '@/mocks/vehicles';
import AnimateIn from '@/components/base/AnimateIn';

interface CategoryFilterProps {
  selected: string;
  onSelect: (cat: string) => void;
}

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <AnimateIn type="slide-left" duration={380} threshold={0.01}>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide px-4 py-2">
        {mockCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer flex-shrink-0 ${
              selected === cat
                ? 'text-white'
                : 'bg-white text-gray-600 border border-gray-200'
            }`}
            style={selected === cat ? { backgroundColor: 'var(--brand-primary)' } : {}}
          >
            {cat}
          </button>
        ))}
      </div>
    </AnimateIn>
  );
}
