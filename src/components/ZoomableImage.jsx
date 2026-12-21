import React, { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, X, Maximize2 } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export function ZoomableImage({
  src,
  alt,
  fallbackSrc = '/images/cat-led.webp',
  loading = 'eager',
  fetchPriority = 'high',
  zoomScale = 2.15,
}) {
  const containerRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [lightboxOrigin, setLightboxOrigin] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setIsHovering(false);
    setLightboxZoom(1);
  }, [src]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxOpen]);

  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
  };

  const handleLightboxMove = (e) => {
    if (lightboxZoom <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setLightboxOrigin({ x, y });
  };

  const cycleLightboxZoom = () => {
    setLightboxZoom((z) => (z === 1 ? 2 : z === 2 ? 3 : 1));
  };

  return (
    <>
      <div
        ref={containerRef}
        className={`zoomable-stage ${isHovering ? 'is-zooming' : ''}`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setLightboxOpen(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setLightboxOpen(true);
          }
        }}
        aria-label={`Zoom ${alt}`}
      >
        <ResilientImage
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          fallbackSrc={fallbackSrc}
          className="zoomable-img"
          style={
            isHovering
              ? {
                  transform: `scale(${zoomScale})`,
                  transformOrigin: `${origin.x}% ${origin.y}%`,
                }
              : undefined
          }
        />
        <span className="zoom-hint-badge" aria-hidden="true">
          <Maximize2 size={12} />
          <span>Zoom</span>
        </span>
      </div>

      {lightboxOpen && (
        <div
          className="img-zoom-lightbox"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`High-resolution view: ${alt}`}
        >
          <div className="img-zoom-toolbar" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="img-zoom-btn"
              onClick={cycleLightboxZoom}
              aria-label={lightboxZoom > 1 ? 'Change zoom level' : 'Zoom in'}
            >
              {lightboxZoom >= 3 ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
              <span>{lightboxZoom}x</span>
            </button>
            <button
              type="button"
              className="img-zoom-btn"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close zoom view"
            >
              <X size={18} />
            </button>
          </div>

          <div
            className={`img-zoom-canvas ${lightboxZoom > 1 ? 'zoomed' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              cycleLightboxZoom();
            }}
            onMouseMove={handleLightboxMove}
          >
            <img
              src={src}
              alt={alt}
              style={{
                transform: `scale(${lightboxZoom})`,
                transformOrigin: `${lightboxOrigin.x}% ${lightboxOrigin.y}%`,
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
