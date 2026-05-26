import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import { Landing } from './pages/Landing';
import { CRM } from './pages/CRM';
import { useEffect } from 'react';

// ScrollToTop utility to ensure page starts at the top when routing
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Client-facing Landing Page */}
          <Route path="/" element={<Landing />} />
          
          {/* Internal Staff CRM Dashboard */}
          <Route path="/dashboard" element={<CRM />} />
          
          {/* Fallback routing */}
          <Route path="*" element={<Landing />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
