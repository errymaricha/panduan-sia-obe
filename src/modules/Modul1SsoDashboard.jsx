import React from 'react';
import SlideDeck from '../components/SlideDeck';
import BrowserMockup from '../components/BrowserMockup';

function Slide1Cover() {
  return (
    <div className="cover-card">
      <div>
        <span className="pill-badge">Modul 01 &bull; Panduan Dosen</span>
        <h2>Akses SSO Portal &amp; Pengenalan Beranda Siakad OBE</h2>
        <p>
          Panduan ini menjelaskan alur autentikasi terpusat menggunakan akun Microsoft kampus melalui Portal Single Sign-On (SSO) Universitas Janabadra hingga masuk ke ruang kerja Siakad OBE Role Dosen.
        </p>
        <div className="tip-callout">
          <strong>Prasyarat Akses:</strong> Pastikan Anda telah memiliki akun email Microsoft institusi (<code>@janabadra.ac.id</code>) yang terdaftar di sistem BSIKD Universitas Janabadra.
        </div>
      </div>

      <div className="cover-summary-box">
        <h4>Alur Kerja pada Modul Ini</h4>
        <div className="flow-mini-step">
          <span className="flow-mini-num">1</span>
          <span>Membuka Portal SSO (portal.janabadra.ac.id)</span>
        </div>
        <div className="flow-mini-step">
          <span className="flow-mini-num">2</span>
          <span>Autentikasi dengan Akun Microsoft 365 Kampus</span>
        </div>
        <div className="flow-mini-step">
          <span className="flow-mini-num">3</span>
          <span>Memilih Layanan <strong>Siakad Dosen</strong> pada Dashboard SSO</span>
        </div>
        <div className="flow-mini-step">
          <span className="flow-mini-num">4</span>
          <span>Masuk Otomatis ke <strong>obe.janabadra.ac.id/dosen/home</strong></span>
        </div>
      </div>
    </div>
  );
}

function Slide2PortalLogin({ onZoom }) {
  return (
    <div className="slide-grid">
      <div className="slide-left">
        <span className="pill-badge">Langkah 1: Akses Portal SSO</span>
        <h2>1. Buka Portal Login Universitas Janabadra</h2>
        <p className="slide-subtitle">
          Seluruh layanan aplikasi kampus menggunakan gerbang masuk terpusat (Single Sign-On).
        </p>

        <div className="step-list">
          <div className="step-item">
            <div className="step-num">01</div>
            <div className="step-content">
              <h4>Akses Alamat Portal</h4>
              <p>Buka peramban (Chrome/Edge) dan kunjungi alamat <strong>portal.janabadra.ac.id</strong>.</p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-num">02</div>
            <div className="step-content">
              <h4>Klik Tombol Login Microsoft</h4>
              <p>Pada kotak <em>Masuk dengan Akun Microsoft Kampus</em>, klik tombol biru <strong>LOGIN WITH MICROSOFT</strong>.</p>
            </div>
          </div>
        </div>

        <div className="tip-callout">
          <strong>Bantuan Akun:</strong> Jika akun Microsoft bermasalah atau belum aktif, silakan hubungi admin BSIKD melalui <strong>bsikd@janabadra.ac.id</strong>.
        </div>
      </div>

      <div className="slide-right">
        <BrowserMockup
          url="portal.janabadra.ac.id/login"
          imageSrc="/assets/screenshots/01-portal-login.png"
          imageAlt="Halaman Login Portal Janabadra"
          fallbackTitle="Portal Single Sign-On Universitas Janabadra"
          fallbackHighlight="LOGIN WITH MICROSOFT"
          onZoom={onZoom}
        />
      </div>
    </div>
  );
}

function Slide3MicrosoftSignIn({ onZoom }) {
  return (
    <div className="slide-grid">
      <div className="slide-left">
        <span className="pill-badge">Langkah 2: Autentikasi Microsoft</span>
        <h2>2. Isi Email &amp; Kata Sandi Microsoft Kampus</h2>
        <p className="slide-subtitle">
          Setelah tombol login diklik, sistem akan mengarahkan ke halaman autentikasi resmi Microsoft 365.
        </p>

        <div className="step-list">
          <div className="step-item">
            <div className="step-num">01</div>
            <div className="step-content">
              <h4>Masukkan Email Institusi</h4>
              <p>Ketikkan alamat email resmi Universitas Janabadra (contoh: <code>nama@janabadra.ac.id</code>), lalu klik <strong>Next</strong>.</p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-num">02</div>
            <div className="step-content">
              <h4>Masukkan Kata Sandi</h4>
              <p>Input password akun Microsoft Anda dan selesaikan verifikasi keamanan (jika diminta) hingga berhasil masuk.</p>
            </div>
          </div>
        </div>

        <div className="tip-callout">
          <strong>Tips Keamanan:</strong> Jika menggunakan komputer bersama/lab, pilih opsi <em>No</em> pada pertanyaan <em>Stay signed in?</em>.
        </div>
      </div>

      <div className="slide-right">
        <BrowserMockup
          url="login.microsoftonline.com/.../oauth2/v2.0/authorize"
          imageSrc="/assets/screenshots/02-microsoft-signin.png"
          imageAlt="Halaman Sign In Microsoft"
          fallbackTitle="Microsoft Sign In"
          fallbackHighlight="Email (@janabadra.ac.id) → Next"
          onZoom={onZoom}
        />
      </div>
    </div>
  );
}

function Slide4SsoDashboard() {
  return (
    <div className="slide-grid">
      <div className="slide-left">
        <span className="pill-badge">Langkah 3: Pemilihan Layanan</span>
        <h2>3. Pilih Aplikasi &ldquo;Siakad Dosen&rdquo; di Portal SSO</h2>
        <p className="slide-subtitle">
          Dashboard Portal SSO menampilkan seluruh daftar sistem informasi yang tersedia di lingkungan Universitas Janabadra.
        </p>

        <div className="step-list">
          <div className="step-item">
            <div className="step-num">01</div>
            <div className="step-content">
              <h4>Masuk Dashboard Portal SSO</h4>
              <p>Setelah autentikasi Microsoft sukses, Anda otomatis berada di beranda <strong>portal.janabadra.ac.id</strong>.</p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-num">02</div>
            <div className="step-content">
              <h4>Klik Ikon Siakad Dosen</h4>
              <p>Temukan dan pilih menu/kartu <strong>Siakad Dosen</strong> untuk membuka sistem Siakad OBE tanpa perlu login ulang.</p>
            </div>
          </div>
        </div>

        <div className="tip-callout">
          <strong>Single Sign-On (SSO):</strong> Kredensial Anda diteruskan secara otomatis sehingga sistem langsung mengenali identitas dan role Dosen Anda.
        </div>
      </div>

      <div className="slide-right">
        <BrowserMockup url="portal.janabadra.ac.id/dashboard">
          <div className="sso-grid-mockup">
            <div className="sso-grid-header">
              <span>DASHBOARD PORTAL SSO JANABADRA</span>
              <span>Role: Dosen</span>
            </div>
            <div className="sso-apps">
              <div className="sso-app-tile">
                <span className="tile-icon">&#128218;</span>
                E-Learning
              </div>
              <div className="sso-app-tile target">
                <span className="tile-icon">&#127891;</span>
                <strong>Siakad Dosen</strong>
                <span className="target-tag">KLIK DI SINI</span>
              </div>
              <div className="sso-app-tile">
                <span className="tile-icon">&#128196;</span>
                E-Jurnal / OJS
              </div>
              <div className="sso-app-tile">
                <span className="tile-icon">&#128188;</span>
                Kepegawaian
              </div>
              <div className="sso-app-tile">
                <span className="tile-icon">&#128202;</span>
                Penjaminan Mutu
              </div>
              <div className="sso-app-tile">
                <span className="tile-icon">&#128272;</span>
                Layanan IT
              </div>
            </div>
          </div>
        </BrowserMockup>
      </div>
    </div>
  );
}

function Slide5ObeHome({ onZoom }) {
  return (
    <div className="slide-grid">
      <div className="slide-left">
        <span className="pill-badge">Langkah 4: Ruang Kerja Siakad OBE</span>
        <h2>4. Halaman Utama Siakad OBE (Role Dosen)</h2>
        <p className="slide-subtitle">
          Sistem membuka <strong>obe.janabadra.ac.id/dosen/home</strong> lengkap dengan panel navigasi utama di sisi kiri.
        </p>

        <div className="step-list">
          <div className="step-item">
            <div className="step-num">01</div>
            <div className="step-content">
              <h4>Home &amp; Kalender Akademik</h4>
              <p>Menampilkan jadwal kalender bulanan/mingguan sebagai acuan agenda akademik.</p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-num">02</div>
            <div className="step-content">
              <h4>Menu Utama Dosen</h4>
              <p>Berisi submenu <strong>Acc Krs</strong>, <strong>Input Nilai</strong>, dan <strong>Upload Soal</strong> untuk pengelolaan kelas.</p>
            </div>
          </div>

          <div className="step-item">
            <div className="step-num">03</div>
            <div className="step-content">
              <h4>Menu Nilai &amp; Transkrip</h4>
              <p>Menyediakan akses ke rekap <strong>Nilai OBE</strong>, <strong>Nilai KHS</strong>, serta monitoring <strong>Transkrip</strong>.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="slide-right">
        <BrowserMockup
          url="obe.janabadra.ac.id/dosen/home"
          imageSrc="/assets/screenshots/04-obe-home.png"
          imageAlt="Beranda Siakad OBE Dosen"
          fallbackTitle="Beranda Siakad OBE (obe.janabadra.ac.id/dosen/home)"
          fallbackHighlight="Sidebar: Home • Dosen • Nilai • Transkrip"
          onZoom={onZoom}
        />
      </div>
    </div>
  );
}

export default function Modul1SsoDashboard({ onBackHome }) {
  const slides = [
    Slide1Cover,
    Slide2PortalLogin,
    Slide3MicrosoftSignIn,
    Slide4SsoDashboard,
    Slide5ObeHome,
  ];

  return (
    <SlideDeck
      moduleTitle="Modul 1: Akses SSO & Beranda"
      slides={slides}
      onBackHome={onBackHome}
      nextModuleLabel="Selesai Modul 1 • Menu Utama"
    />
  );
}
