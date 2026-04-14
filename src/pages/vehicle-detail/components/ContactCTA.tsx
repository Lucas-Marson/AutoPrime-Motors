import { useState } from 'react';
import { mockStore } from '@/mocks/store';

interface ContactCTAProps {
  vehicleLabel: string;
  whatsappMsg: string;
}

export default function ContactCTA({ vehicleLabel, whatsappMsg }: ContactCTAProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: vehicleLabel, url: window.location.href });
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      {/* Fixed bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100">
        <div className="px-4 py-3">
          <a
            href={`https://wa.me/${mockStore.whatsapp}?text=${whatsappMsg}`}
            target="_blank"
            rel="nofollow noreferrer"
            className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl bg-green-500 text-white font-bold text-base cursor-pointer whitespace-nowrap active:bg-green-600 transition-colors"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <i className="ri-whatsapp-line text-2xl"></i>
            </div>
            Falar no WhatsApp
          </a>
          <div className="flex gap-2 mt-2">
            <a
              href={`tel:${mockStore.phone}`}
              className="flex items-center justify-center gap-2 flex-1 py-3 rounded-xl border-2 text-sm font-semibold cursor-pointer whitespace-nowrap transition-colors"
              style={{ borderColor: 'var(--brand-primary)', color: 'var(--brand-primary)' }}
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-phone-line text-lg"></i>
              </div>
              Ligar
            </a>
            <button
              onClick={handleShare}
              className="flex items-center justify-center gap-2 flex-1 py-3 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-600 cursor-pointer whitespace-nowrap transition-colors hover:border-gray-300"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className={`${copied ? 'ri-check-line text-green-500' : 'ri-share-line'} text-lg`}></i>
              </div>
              {copied ? 'Copiado!' : 'Compartilhar'}
            </button>
          </div>
        </div>
        {/* Safe area for iOS */}
        <div style={{ height: 'env(safe-area-inset-bottom, 0px)' }} />
      </div>
    </>
  );
}
