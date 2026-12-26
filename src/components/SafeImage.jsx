import { useState } from 'react';
import { Flower2 } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F9F0EC] via-[#F2E2DD] to-[#E9D1CB] text-[#8E5760] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="h-8 w-8 stroke-[1.3] opacity-70" aria-hidden="true" />
        <span className="mt-2 px-3 text-center font-serif text-sm tracking-wide text-[#6B5359]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={{ objectPosition }}
    />
  );
}
