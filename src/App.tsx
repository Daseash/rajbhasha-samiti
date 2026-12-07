import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={true}>
      <motion.div
        key={location.pathname}
        style={{
          transformOrigin: '100% 100%',
          transformStyle: 'preserve-3d',
        }}
        initial={{
          opacity: 0,
          rotateX: -12,
          rotateY: 14,
          rotateZ: 1.8,
          scale: 0.94,
          x: 32,
          y: 36,
        }}
        animate={{
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          x: 0,
          y: 0,
          transition: {
            duration: 0.95,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
        exit={{
          opacity: 0,
          rotateX: 10,
          rotateY: -12,
          rotateZ: -1.5,
          scale: 0.95,
          x: 24,
          y: 28,
          transition: {
            duration: 0.55,
            ease: [0.4, 0, 0.2, 1],
          },
        }}
      >
        <Routes location={location}>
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
      </motion.div>
    </AnimatePresence>
  );
};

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

          {/* Dedicated Route Views with Slow Bottom-Right Page Fold */}
          <main className="w-full flex-grow overflow-x-clip" style={{ perspective: '1800px' }}>
            <AnimatedRoutes />
          </main>

          {/* Footer with Logo & Map */}
          <Footer onScrollToTop={handleScrollToTop} />

        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
