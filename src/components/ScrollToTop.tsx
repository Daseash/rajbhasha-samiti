import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const elementId = hash.replace('#', '');
      let attempts = 0;
      
      const checkAndScroll = () => {
        const el = document.getElementById(elementId);
        if (el) {
          const navbarHeight = 75; // 73px navbar + clearance
          const targetY = el.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
          window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
        } else if (attempts < 12) {
          attempts++;
          setTimeout(checkAndScroll, 60);
        }
      };

      const timer = setTimeout(checkAndScroll, 50);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
};
