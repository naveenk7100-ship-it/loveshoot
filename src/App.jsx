import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  const getInitialRoute = () => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (path.includes('/dashboard') || hash === '#dashboard' || hash.includes('dashboard')) {
      return 'dashboard';
    }
    return 'home';
  };

  const [route, setRoute] = useState(getInitialRoute);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getInitialRoute());
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigateTo = (newRoute) => {
    setRoute(newRoute);
    const isGhPages = window.location.pathname.includes('/loveshoot');
    const base = isGhPages ? '/loveshoot' : '';
    if (newRoute === 'dashboard') {
      window.history.pushState(null, '', `${base}/dashboard`);
    } else {
      window.history.pushState(null, '', `${base}/`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-canvas font-sans selection:bg-amber-light selection:text-amber-hover">
      {route === 'dashboard' ? (
        <DashboardPage navigateTo={navigateTo} />
      ) : (
        <LandingPage navigateTo={navigateTo} />
      )}
    </div>
  );
}
