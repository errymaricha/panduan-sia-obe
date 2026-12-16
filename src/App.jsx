import React, { useState } from 'react';
import PortalHome from './modules/PortalHome';
import Modul1SsoDashboard from './modules/Modul1SsoDashboard';

export default function App() {
  const [activeRoute, setActiveRoute] = useState('home');

  return (
    <>
      {activeRoute === 'home' && (
        <PortalHome onOpenModule={(modId) => setActiveRoute(modId)} />
      )}

      {activeRoute === 'modul-1' && (
        <Modul1SsoDashboard onBackHome={() => setActiveRoute('home')} />
      )}
    </>
  );
}
