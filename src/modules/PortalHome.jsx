import React, { useState } from 'react';
import { MODULES_LIST } from '../data/modulesData';

export default function PortalHome({ onOpenModule }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <div>
      <header className="portal-hero">
        <div className="portal-container">
          <div className="portal-brand">
            {!logoError && (
              <img
                src="/assets/logo-janabadra.png"
                alt="Logo Universitas Janabadra"
                onError={() => setLogoError(true)}
              />
            )}
            <div className="portal-brand-text">
              <span>Universitas Janabadra</span>
              <h2>SIAKAD OBE &bull; PANDUAN PENGGUNAAN SISTEM</h2>
            </div>
          </div>

          <h1>Panduan Langkah demi Langkah Siakad OBE (Role Dosen)</h1>
          <p>
            Dokumentasi visual interaktif berbasis slide untuk memandu Dosen dalam mengakses portal SSO, melakukan persetujuan KRS, mengunggah soal ujian, hingga mengelola penilaian capaian pembelajaran (OBE).
          </p>

          <button
            type="button"
            className="btn-primary-gold"
            onClick={() => onOpenModule('modul-1')}
          >
            Mulai dari Modul 1 &rarr;
          </button>
        </div>
      </header>

      <main className="portal-main">
        <div className="portal-container">
          <div className="section-heading">
            <h3>Daftar Modul Panduan (obe.janabadra.ac.id)</h3>
            <span>
              Peran Aktif: <strong>Dosen</strong> &bull; Format Slide Interaktif
            </span>
          </div>

          <div className="module-grid">
            {MODULES_LIST.map((mod) => (
              <article
                key={mod.id}
                className={`module-card ${!mod.ready ? 'upcoming' : ''}`}
              >
                <div>
                  <div className="module-top">
                    <span className="module-badge">{mod.badge}</span>
                    {mod.ready ? (
                      <span className="status-pill status-ready">
                        Tersedia ({mod.slideCount} Slide)
                      </span>
                    ) : (
                      <span className="status-pill status-draft">
                        Segera Ditambahkan
                      </span>
                    )}
                  </div>
                  <h4>{mod.title}</h4>
                  <p>{mod.description}</p>
                </div>

                <button
                  type="button"
                  className={`module-link ${!mod.ready ? 'disabled' : ''}`}
                  disabled={!mod.ready}
                  onClick={() => mod.ready && onOpenModule(mod.id)}
                >
                  {mod.ready
                    ? `Buka Slide ${mod.badge} →`
                    : 'Menunggu Kelengkapan Konten'}
                </button>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
