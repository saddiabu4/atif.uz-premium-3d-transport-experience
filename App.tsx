
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { ViewState, Route, City } from './types';
import { ROUTES, CITIES } from './constants.tsx';
import Home from './pages/Home';
import RoutesExplorer from './pages/RoutesExplorer';
import RouteDetails from './pages/RouteDetails';
import Booking from './pages/Booking';
import About from './pages/About';
import Contact from './pages/Contact';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>('HOME');
  const [activeRoute, setActiveRoute] = useState<Route | null>(null);

  // Sync with Hash for basic navigation support
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '').toUpperCase() as ViewState;
      if (['HOME', 'ROUTES', 'DETAILS', 'BOOKING', 'ABOUT', 'CONTACT'].includes(hash)) {
        setActiveView(hash);
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleSetView = (view: ViewState) => {
    window.location.hash = view.toLowerCase();
    setActiveView(view);
  };

  const handleSelectRoute = (route: Route) => {
    setActiveRoute(route);
    handleSetView('DETAILS');
  };

  const renderContent = () => {
    switch (activeView) {
      case 'HOME':
        return <Home onExplore={() => handleSetView('ROUTES')} />;
      case 'ROUTES':
        return <RoutesExplorer onSelectRoute={handleSelectRoute} />;
      case 'DETAILS':
        return <RouteDetails route={activeRoute} onBook={() => handleSetView('BOOKING')} onBack={() => handleSetView('ROUTES')} />;
      case 'BOOKING':
        return <Booking route={activeRoute} onComplete={() => handleSetView('HOME')} />;
      case 'ABOUT':
        return <About />;
      case 'CONTACT':
        return <Contact />;
      default:
        return <Home onExplore={() => handleSetView('ROUTES')} />;
    }
  };

  return (
    <Layout activeView={activeView} activeRoute={activeRoute} setActiveView={handleSetView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
