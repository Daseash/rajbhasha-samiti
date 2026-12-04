import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Preloader_002 } from './components/Preloader_002';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Skiper95 } from './components/Skiper95';

// Dedicated route pages in /routes
import { HomeRoute } from './routes/HomeRoute';
import { CommitteeRoute } from './routes/CommitteeRoute';
import { ProvisionsRoute } from './routes/ProvisionsRoute';
import { ActivitiesRoute } from './routes/ActivitiesRoute';
import { LinksRoute } from './routes/LinksRoute';
import { ContactRoute } from './routes/ContactRoute';

export const App: React.FC = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPreloader(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleReplay = () => {
      setShowPreloader(true);
      setTimeout(() => {
        setShowPreloader(false);
      }, 2400);
    };

    window.addEventListener('replay-preloader', handleReplay);
    return () => window.removeEventListener('replay-preloader', handleReplay);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Skiper-UI skiper8 (Preloader_002) Words Preloader with Dennis Snellenberg curved SVG exit animation */}
      <AnimatePresence mode="wait">
        {showPreloader && <Preloader_002 key="preloader" />}
      </AnimatePresence>

      <BrowserRouter>
        <div className="min-h-screen bg-[#FAF7F0] text-[#1c1917] selection:bg-[#801818] selection:text-white flex flex-col justify-between">
          
          {/* Vertical Scroll Progress Indicator (Skiper95 / Scroll progress 003) */}
          <Skiper95 />

          {/* Ensures automatic smooth scroll to top on route change or hash navigation */}
          <ScrollToTop />

          {/* Apple Skiper75 Style Floating Navbar across all routes */}
          <Navbar />

          {/* Dedicated Route Views */}
          <main className="w-full flex-grow">
            <Routes>
              <Route path="/" element={<HomeRoute />} />
              {/* About section is now seamlessly embedded in HomeRoute */}
              <Route path="/about" element={<Navigate to="/#about" replace />} />
              <Route path="/committee" element={<CommitteeRoute />} />
              <Route path="/provisions" element={<ProvisionsRoute />} />
              <Route path="/activities" element={<ActivitiesRoute />} />
              <Route path="/gallery" element={<Navigate to="/activities" replace />} />
              <Route path="/links" element={<LinksRoute />} />
              <Route path="/contact" element={<ContactRoute />} />
              {/* Catch-all fallback */}
              <Route path="*" element={<HomeRoute />} />
            </Routes>
          </main>

          {/* Footer with Logo & Map */}
          <Footer onScrollToTop={handleScrollToTop} />

        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
