import React, { useState, useEffect, useCallback } from 'react';

export default function SlideDeck({
  moduleTitle,
  slides,
  onBackHome,
  nextModuleLabel = 'Selesai Modul • Menu Utama',
  onFinishModule,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [zoomedImg, setZoomedImg] = useState(null);
  const [logoError, setLogoError] = useState(false);

  const total = slides.length;
  const currentNum = currentIndex + 1;
  const progressPercent = (currentNum / total) * 100;

  const goNext = useCallback(() => {
    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else if (onFinishModule) {
      onFinishModule();
    } else {
      onBackHome();
    }
  }, [currentIndex, total, onFinishModule, onBackHome]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (zoomedImg) {
        if (e.key === 'Escape') setZoomedImg(null);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        goPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomedImg, goNext, goPrev]);

  const CurrentSlideComponent = slides[currentIndex];

  return (
    <div className="deck-wrapper">
      <header className="deck-header">
        <div className="header-brand">
          {!logoError && (
            <img
              className="header-logo"
              src="/assets/logo-janabadra.png"
              alt="Logo UJB"
              onError={() => setLogoError(true)}
            />
          )}
          <div className="header-titles">
            <h1>UNIVERSITAS JANABADRA</h1>
            <span>SIAKAD OBE &bull; MODUL DOSEN</span>
          </div>
        </div>

        <div className="header-actions">
          <button type="button" className="btn-home" onClick={onBackHome}>
            &#8962; Kembali ke Menu Utama
          </button>
          <div className="module-status-box">
            {moduleTitle} &bull; Slide {currentNum} dari {total}
          </div>
        </div>
      </header>

      <main className="slide-viewport">
        <div key={currentIndex} className="slide-stage">
          <CurrentSlideComponent onZoom={(src) => setZoomedImg(src)} />
        </div>
      </main>

      <footer className="deck-footer">
        <button
          type="button"
          className="btn-nav"
          onClick={goPrev}
          disabled={currentIndex === 0}
        >
          &larr; SEBELUMNYA
        </button>

        <div className="progress-container">
          <div className="slide-counter-text">
            SLIDE {currentNum} DARI {total}
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <div className="keyboard-hint">
            Navigasi: Gunakan tombol atau Panah Keyboard &larr; / &rarr;
          </div>
        </div>

        <button type="button" className="btn-nav primary" onClick={goNext}>
          {currentIndex === total - 1 ? (
            <>{nextModuleLabel} &rarr;</>
          ) : (
            <>SELANJUTNYA &rarr;</>
          )}
        </button>
      </footer>

      {zoomedImg && (
        <div className="lightbox-modal" onClick={() => setZoomedImg(null)}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setZoomedImg(null)}
          >
            &#10005; Tutup (ESC)
          </button>
          <img src={zoomedImg} alt="Perbesar Tampilan" />
        </div>
      )}
    </div>
  );
}
