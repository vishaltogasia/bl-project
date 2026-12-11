import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SnapitLogoProps {
  className?: string;
  blendOnIvory?: boolean;
  framed?: boolean;
}

export function SnapitLogo({
  className = 'h-9',
  blendOnIvory = false,
  framed = false,
}: SnapitLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span className="inline-flex items-center gap-2 shrink-0">
        <span className="w-8 h-8 rounded bg-olive-green text-white inline-flex items-center justify-center">
          <Layers className="w-[18px] h-[18px]" aria-hidden="true" />
        </span>
        <span className="font-headline text-[18px] font-semibold text-charcoal-brown tracking-tight">
          Snapit
        </span>
      </span>
    );
  }

  return (
    <span
      className={
        framed
          ? 'inline-flex items-center bg-white px-3 py-1.5 rounded-lg border border-warm-border shrink-0'
          : 'inline-flex items-center shrink-0'
      }
    >
      <img
        src="/assets/aistudio/Snapit_Purple_SaaS_Logo_f94901b3.png"
        alt="Snapit — business, made effortless"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} w-auto object-contain select-none ${
          blendOnIvory ? 'mix-blend-multiply' : ''
        }`}
      />
    </span>
  );
}
