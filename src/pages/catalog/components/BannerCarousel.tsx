import { useState, useEffect, useCallback } from 'react';
import { mockBanners } from '@/mocks/vehicles';
import AnimateIn from '@/components/base/AnimateIn';

export default function BannerCarousel() {
  const [current, setCurrent] = useState(0);
  const banners = mockBanners.filter((b) => b.active);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % banners.length);
  }, [banners.length]);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  if (!banners.length) return null;

  return (
    <AnimateIn type="scale-in" duration={500} threshold={0.05}>
      <div className="relative mx-4 rounded-2xl overflow-hidden" style={{ height: '180px' }}>
        {banners.map((banner, idx) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === current ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={banner.image_url}
              alt={banner.title || 'Banner'}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            {(banner.title || banner.subtitle) && (
              <div className="absolute bottom-0 left-0 right-0 p-4">
                {banner.title && (
                  <p className="font-syne font-bold text-white text-base leading-tight">{banner.title}</p>
                )}
                {banner.subtitle && (
                  <p className="text-white/80 text-xs mt-0.5">{banner.subtitle}</p>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Dots */}
        <div className="absolute bottom-3 right-4 flex gap-1.5">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`rounded-full transition-all cursor-pointer ${
                idx === current ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </AnimateIn>
  );
}
