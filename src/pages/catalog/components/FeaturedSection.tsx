import { useNavigate } from 'react-router-dom';
import type { Vehicle } from '@/mocks/vehicles';
import VehicleCardSmall from './VehicleCardSmall';
import AnimateIn from '@/components/base/AnimateIn';

interface FeaturedSectionProps {
  vehicles: Vehicle[];
}

export default function FeaturedSection({ vehicles }: FeaturedSectionProps) {
  const navigate = useNavigate();
  if (!vehicles.length) return null;

  return (
    <section className="mt-5">
      <AnimateIn type="fade-up" delay={0} duration={380}>
        <div className="flex items-center justify-between px-4 mb-3">
          <h2 className="font-syne font-bold text-gray-900 text-lg">Destaques</h2>
          <button
            onClick={() => navigate('/lista/destaques')}
            className="text-sm font-medium cursor-pointer whitespace-nowrap"
            style={{ color: 'var(--brand-primary)' }}
          >
            Ver mais
          </button>
        </div>
      </AnimateIn>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide px-4 pb-2">
        {vehicles.map((v, i) => (
          <AnimateIn key={v.id} type="fade-up" delay={i * 60} duration={400} threshold={0.05}>
            <VehicleCardSmall vehicle={v} />
          </AnimateIn>
        ))}
      </div>
    </section>
  );
}
