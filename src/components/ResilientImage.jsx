import React, { useEffect, useState } from 'react';

export function ResilientImage({
  src,
  alt,
  className,
  style,
  loading = 'eager',
  fetchPriority,
  fallbackSrc = '/images/cat-led.webp',
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [retryStep, setRetryStep] = useState(0);

  useEffect(() => {
    setCurrentSrc(src);
    setRetryStep(0);
  }, [src]);

  const handleError = () => {
    if (retryStep === 0 && src) {
      setRetryStep(1);
      const sep = src.includes('?') ? '&' : '?';
      window.setTimeout(() => {
        setCurrentSrc(`${src}${sep}retry=1`);
      }, 450);
    } else if (retryStep === 1 && fallbackSrc && currentSrc !== fallbackSrc) {
      setRetryStep(2);
      setCurrentSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={handleError}
    />
  );
}
