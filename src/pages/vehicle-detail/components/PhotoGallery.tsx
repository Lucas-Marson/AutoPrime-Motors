import { useState, useCallback } from 'react';
import type { VehiclePhoto } from '@/mocks/vehicles';

interface PhotoGalleryProps {
  photos: VehiclePhoto[];
  vehicleName: string;
}

export default function PhotoGallery({ photos, vehicleName }: PhotoGalleryProps) {
  const [current, setCurrent] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = useCallback((idx: number) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  const prevPhoto = useCallback(() => {
    setCurrent((p) => (p === 0 ? photos.length - 1 : p - 1));
  }, [photos.length]);

  const nextPhoto = useCallback(() => {
    setCurrent((p) => (p === photos.length - 1 ? 0 : p + 1));
  }, [photos.length]);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((p) => (p === 0 ? photos.length - 1 : p - 1));
  }, [photos.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((p) => (p === photos.length - 1 ? 0 : p + 1));
  }, [photos.length]);

  if (photos.length === 0) {
    return (
      <div className="w-full bg-gray-100 flex items-center justify-center" style={{ height: '280px' }}>
        <div className="text-center">
          <div className="w-16 h-16 flex items-center justify-center mx-auto mb-2">
            <i className="ri-car-line text-5xl text-gray-300"></i>
          </div>
          <p className="text-gray-400 text-sm">Sem fotos disponíveis</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Main photo */}
      <div className="relative bg-gray-900" style={{ height: '300px' }}>
        <img
          src={photos[current].url}
          alt={`${vehicleName} - foto ${current + 1}`}
          className="w-full h-full object-cover object-top cursor-pointer"
          onClick={() => openLightbox(current)}
        />

        {/* Gradient overlay bottom */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

        {/* Nav arrows */}
        {photos.length > 1 && (
          <>
            <button
              onClick={prevPhoto}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-full text-white cursor-pointer hover:bg-black/60 transition-colors"
            >
              <i className="ri-arrow-left-s-line text-xl"></i>
            </button>
            <button
              onClick={nextPhoto}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-full text-white cursor-pointer hover:bg-black/60 transition-colors"
            >
              <i className="ri-arrow-right-s-line text-xl"></i>
            </button>
          </>
        )}

        {/* Counter + expand */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <button
            onClick={() => openLightbox(current)}
            className="w-8 h-8 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-full text-white cursor-pointer hover:bg-black/60 transition-colors"
          >
            <i className="ri-fullscreen-line text-sm"></i>
          </button>
          <div className="bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1 text-white text-xs font-medium">
            {current + 1}/{photos.length}
          </div>
        </div>

        {/* Dots */}
        {photos.length > 1 && photos.length <= 8 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {photos.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`rounded-full transition-all cursor-pointer ${idx === current ? 'w-5 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {photos.length > 1 && (
        <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide bg-white">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              onClick={() => setCurrent(idx)}
              className={`flex-shrink-0 rounded-xl overflow-hidden cursor-pointer transition-all ${
                idx === current
                  ? 'ring-2 opacity-100'
                  : 'opacity-60 hover:opacity-90'
              }`}
              style={{
                width: '72px',
                height: '52px',
                ringColor: 'var(--brand-primary)',
                ...(idx === current ? { outline: '2px solid var(--brand-primary)', outlineOffset: '1px' } : {}),
              }}
            >
              <img
                src={photo.url}
                alt={`${vehicleName} - miniatura ${idx + 1}`}
                className="w-full h-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col"
          onClick={closeLightbox}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
            <span className="text-white/70 text-sm">{lightboxIndex + 1} de {photos.length}</span>
            <button
              onClick={closeLightbox}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white cursor-pointer hover:bg-white/20 transition-colors"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
          </div>

          {/* Photo */}
          <div className="flex-1 flex items-center justify-center relative px-12" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[lightboxIndex].url}
              alt={`${vehicleName} - foto ${lightboxIndex + 1}`}
              className="max-w-full max-h-full object-contain rounded-lg"
            />

            {photos.length > 1 && (
              <>
                <button
                  onClick={prevLightbox}
                  className="absolute left-2 w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white cursor-pointer hover:bg-white/20 transition-colors"
                >
                  <i className="ri-arrow-left-s-line text-2xl"></i>
                </button>
                <button
                  onClick={nextLightbox}
                  className="absolute right-2 w-10 h-10 flex items-center justify-center bg-white/10 rounded-full text-white cursor-pointer hover:bg-white/20 transition-colors"
                >
                  <i className="ri-arrow-right-s-line text-2xl"></i>
                </button>
              </>
            )}
          </div>

          {/* Thumbnail strip */}
          {photos.length > 1 && (
            <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide flex-shrink-0" onClick={(e) => e.stopPropagation()}>
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  onClick={() => setLightboxIndex(idx)}
                  className={`flex-shrink-0 rounded-lg overflow-hidden cursor-pointer transition-all ${
                    idx === lightboxIndex ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                  }`}
                  style={{
                    width: '60px',
                    height: '44px',
                    ...(idx === lightboxIndex ? { outline: '2px solid white', outlineOffset: '1px' } : {}),
                  }}
                >
                  <img src={photo.url} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
