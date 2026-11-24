import { useState } from 'react';

// Image that degrades to a labelled placeholder if the source fails to load.
export default function SafeImage({ src, alt, className = '', fallbackLabel, priority = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#1C1C1C] text-[#FFFFFF]/80 border border-[#D9D9D9]/20 p-6 text-center ${className}`}
      >
        <div className="w-8 h-px bg-[#FFFFFF]/50 mb-3" />
        <span className="text-xs tracking-wide font-light">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
