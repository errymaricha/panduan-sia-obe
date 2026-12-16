import React, { useState } from 'react';

export default function BrowserMockup({
  url,
  imageSrc,
  imageAlt,
  fallbackTitle,
  fallbackHighlight,
  onZoom,
  children,
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="browser-frame">
      <div className="browser-bar">
        <div className="browser-dots">
          <span className="dot-red"></span>
          <span className="dot-yellow"></span>
          <span className="dot-green"></span>
        </div>
        <div className="browser-url">&#128274; {url}</div>
      </div>

      <div className="browser-body">
        {children ? (
          children
        ) : imageSrc && !imgError ? (
          <div className="screenshot-wrapper" onClick={() => onZoom && onZoom(imageSrc)}>
            <img
              src={imageSrc}
              alt={imageAlt || fallbackTitle}
              onError={() => setImgError(true)}
            />
            <span className="zoom-hint">&#128269; Klik gambar untuk memperbesar</span>
          </div>
        ) : (
          <div className="wireframe-fallback">
            <div className="wireframe-card">
              <h5>{fallbackTitle}</h5>
              <p>
                Unggah tangkapan layar ke <code>public{imageSrc}</code> untuk menampilkan tampilan asli.
              </p>
              {fallbackHighlight && (
                <div className="wireframe-highlight">{fallbackHighlight}</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
