import { useState } from 'react';
import { Leaf } from 'lucide-react';

export default function SmartImage({
  src,
  alt,
  width,
  height,
  lazy = true,
  tint = '#E6F2E8',
  darkPlaceholder = false,
  className = '',
  imgClassName = '',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center text-center p-4 ${className}`}
        style={{ backgroundColor: tint }}
        role="img"
        aria-label={alt}
      >
        <Leaf
          className={`w-8 h-8 mb-1.5 ${darkPlaceholder ? 'text-turmeric' : 'text-primary/60'}`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span
          className={`text-xs font-semibold line-clamp-2 max-w-[170px] ${
            darkPlaceholder ? 'text-white/90' : 'text-primary'
          }`}
        >
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={lazy ? 'lazy' : 'eager'}
      decoding={lazy ? 'async' : 'sync'}
      onError={() => setFailed(true)}
      className={`${className} ${imgClassName}`.trim()}
    />
  );
}
