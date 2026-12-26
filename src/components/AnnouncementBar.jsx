import { Instagram, Facebook, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function AnnouncementBar() {
  const { showToast } = useStore();

  const handleCopyPromo = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('GLOW15').catch(() => {});
    }
    showToast('Promo code GLOW15 copied — 15% off at checkout');
  };

  return (
    <div className="bg-[#965560] text-[#FFF9F8]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[11px] sm:px-6 lg:px-8">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-0.5 sm:justify-start">
          <span className="whitespace-nowrap font-medium tracking-[0.06em]">
            Free shipping on orders over Rs. 999
          </span>
          <span className="hidden text-[#E8C8CD] sm:inline" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={handleCopyPromo}
            className="whitespace-nowrap tracking-[0.05em] underline decoration-[#E6BEC5] underline-offset-2 transition-opacity hover:opacity-85"
            title="Copy promo code GLOW15"
          >
            Promo code: <span className="font-semibold">GLOW15</span> for 15% OFF
          </button>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-[#FFF4F2] transition-opacity hover:opacity-75"
          >
            <Instagram className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="text-[#FFF4F2] transition-opacity hover:opacity-75"
          >
            <Facebook className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={handleCopyPromo}
            aria-label="Share Velvetique Beauty"
            className="text-[#FFF4F2] transition-opacity hover:opacity-75"
          >
            <Share2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
