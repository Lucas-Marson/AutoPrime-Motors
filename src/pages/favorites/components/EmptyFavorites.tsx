import { useNavigate } from 'react-router-dom';
import AnimateIn from '@/components/base/AnimateIn';

export default function EmptyFavorites() {
  const navigate = useNavigate();

  return (
    <AnimateIn type="scale-in" duration={400}>
      <div className="flex flex-col items-center justify-center px-8 py-20 text-center">
        <div
          className="w-20 h-20 flex items-center justify-center rounded-full mb-5"
          style={{ backgroundColor: 'rgba(230,57,70,0.08)' }}
        >
          <i className="ri-heart-line text-4xl" style={{ color: 'var(--brand-primary)' }}></i>
        </div>
        <h2 className="font-syne font-bold text-gray-900 text-xl mb-2">
          Nenhum favorito ainda
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
          Toque no coração nos veículos que você curtir para salvá-los aqui e comparar depois.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-xl text-white text-sm font-semibold cursor-pointer whitespace-nowrap transition-opacity active:opacity-80"
          style={{ backgroundColor: 'var(--brand-primary)' }}
        >
          Explorar veículos
        </button>
      </div>
    </AnimateIn>
  );
}
