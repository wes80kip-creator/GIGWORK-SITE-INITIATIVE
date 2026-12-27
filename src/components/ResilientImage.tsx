import { useState } from 'react';
import { Briefcase } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#E6F0EC] via-[#EFF2F0] to-[#DDE3E0] text-[#0D5C3E] p-6 text-center"
      >
        <Briefcase className="w-7 h-7 stroke-[1.5]" aria-hidden="true" />
        <span className="text-sm font-medium text-[#111916] max-w-xs">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="eager"
    />
  );
}
