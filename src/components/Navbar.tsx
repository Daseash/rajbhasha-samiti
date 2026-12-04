import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Search, ExternalLink } from 'lucide-react';

interface MenuItem {
  label: string;
  path?: string;
  href?: string;
  isExternal?: boolean;
  isLarge?: boolean;
}

interface MenuColumn {
  title: string;
  items: MenuItem[];
}

interface NavCategory {
  id: string;
  label: string;
  path: string;
  columns: MenuColumn[];
}

export const Navbar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close menus on route change
  useEffect(() => {
    setActiveTab(null);
    setIsMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Handle smooth mouse enter / leave with debounce to prevent flicker
  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveTab(id);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveTab(null);
    }, 180);
  };

  const handleNavClick = (path: string) => {
    setActiveTab(null);
    setIsMobileOpen(false);

    if (path.includes('#')) {
      const [targetPath, hash] = path.split('#');
      const isCurrentPage = (targetPath === '' || targetPath === '/')
        ? location.pathname === '/'
        : location.pathname === targetPath;

      if (isCurrentPage) {
        const el = document.getElementById(hash);
        if (el) {
          const navbarHeight = 75;
          const targetY = el.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
          window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
          window.history.pushState(null, '', `#${hash}`);
        }
      } else {
        navigate(`${targetPath || '/'}#${hash}`);
      }
      return;
    }

    navigate(path);
  };

  // Apple Navbar V001 (Skiper38) Navigation Structure for Rajbhasha Samiti
  const navCategories: NavCategory[] = [
    {
      id: 'about',
      label: 'संस्थान परिचय',
      path: '/#about',
      columns: [
        {
          title: 'संस्थान परिचय',
          items: [
            { label: 'संस्थान परिचय', path: '/#about', isLarge: true },
            { label: 'विज़न एवं मिशन', path: '/#vision', isLarge: true },
            { label: 'तीन प्रमुख स्तंभ', path: '/#pillars', isLarge: true },
          ],
        },
        {
          title: 'संस्थान के बारे में',
          items: [
            { label: 'स्थापना एवं विकास (वर्ष 2009)', path: '/#establishment' },
            { label: 'शिक्षण, अनुसंधान एवं नवाचार', path: '/#pillars' },
            { label: 'सिमरोल स्थायी परिसर', path: '/#campus' },
          ],
        },
        {
          title: 'संसाधन एवं लिंक',
          items: [
            { label: 'आईआईटी इंदौर मुख्य पोर्टल', href: 'https://www.iiti.ac.in/', isExternal: true },
            { label: 'परिसर स्थिति एवं मानचित्र', path: '/contact' },
          ],
        },
      ],
    },
    {
      id: 'committee',
      label: 'राजभाषा समिति',
      path: '/committee',
      columns: [
        {
          title: 'समिति संरचना',
          items: [
            { label: 'समिति सदस्य तालिका', path: '/committee#members', isLarge: true },
            { label: 'मुख्य संरक्षक (निदेशक)', path: '/committee#patron', isLarge: true },
            { label: 'समिति संयोजक', path: '/committee#convener', isLarge: true },
            { label: 'समिति सदस्य', path: '/committee#members', isLarge: true },
          ],
        },
        {
          title: 'प्रशासनिक निष्पादन',
          items: [
            { label: 'प्रशासनिक अधिकारी एवं सदस्य सचिव', path: '/committee#admin' },
            { label: 'हिंदी सेल कार्यक्षेत्र व दायित्व', path: '/committee#admin' },
            { label: 'त्रैमासिक बैठक विवरण', path: '/committee#admin' },
          ],
        },
        {
          title: 'पूर्व पदाधिकारी',
          items: [
            { label: 'पूर्व राजभाषा अधिकारी', path: '/committee#former' },
            { label: 'पूर्व संयोजक तालिका', path: '/committee#former' },
            { label: 'पूर्व सदस्य अभिलेखागार', path: '/committee#former' },
          ],
        },
      ],
    },
    {
      id: 'provisions',
      label: 'संवैधानिक प्रावधान',
      path: '/provisions',
      columns: [
        {
          title: 'विधिक आधार',
          items: [
            { label: 'संविधान भाग-17 उपबंध', path: '/provisions', isLarge: true },
            { label: 'संघ की भाषा (अनुच्छेद 343-344)', path: '/provisions', isLarge: true },
            { label: 'प्रादेशिक भाषाएँ (अनुच्छेद 345-347)', path: '/provisions', isLarge: true },
            { label: 'न्यायालयों की भाषा (अनुच्छेद 348)', path: '/provisions', isLarge: true },
          ],
        },
        {
          title: 'महत्वपूर्ण निर्देश',
          items: [
            { label: 'अनुच्छेद 351 (हिंदी विकास निर्देश)', path: '/provisions' },
            { label: 'अनुच्छेद 120 (संसद में भाषा)', path: '/provisions' },
            { label: 'अनुच्छेद 210 (विधानमंडलों में भाषा)', path: '/provisions' },
          ],
        },
        {
          title: 'अधिनियम व नियम',
          items: [
            { label: 'राजभाषा अधिनियम 1963', path: '/provisions' },
            { label: 'राजभाषा संकल्प 1968', path: '/provisions' },
            { label: 'राजभाषा नियम 1976', path: '/provisions' },
          ],
        },
      ],
    },
    {
      id: 'activities',
      label: 'गतिविधियाँ',
      path: '/activities',
      columns: [
        {
          title: 'वर्षवार अभिलेखागार',
          items: [
            { label: 'वर्ष 2026 के आयोजन', path: '/activities#year-2026', isLarge: true },
            { label: 'वर्ष 2025 के आयोजन', path: '/activities#year-2025', isLarge: true },
            { label: 'वर्ष 2024 के आयोजन', path: '/activities#year-2024', isLarge: true },
            { label: 'वर्ष 2023 के आयोजन', path: '/activities#year-2023', isLarge: true },
          ],
        },
        {
          title: 'प्रमुख कार्यक्रम एवं झलकियाँ',
          items: [
            { label: 'हिंदी माह–2026', path: '/activities#event-2026-2' },
            { label: 'तकनीकी हिंदी संगोष्ठी – 2025', path: '/activities#event-2026-1' },
            { label: 'हिंदी पखवाड़ा–2025', path: '/activities#event-2025-6' },
            { label: 'राजभाषा विभाग स्वर्ण जयंती समारोह', path: '/activities#event-2025-5' },
          ],
        },
        {
          title: 'संपूर्ण विवरण',
          items: [
            { label: 'सभी गतिविधियाँ एवं छायाचित्र', path: '/activities' },
            { label: 'संपर्क सूत्र', path: '/contact' },
          ],
        },
      ],
    },
    {
      id: 'contact',
      label: 'संपर्क',
      path: '/contact',
      columns: [
        {
          title: 'संपर्क सूत्र',
          items: [
            { label: 'राजभाषा प्रकोष्ठ कार्यालय', path: '/contact', isLarge: true },
            { label: 'ईमेल एवं दूरभाष', path: '/contact', isLarge: true },
            { label: 'पूछताछ एवं सहयोग', path: '/contact', isLarge: true },
          ],
        },
        {
          title: 'कार्यालय विवरण',
          items: [
            { label: 'स्थान: सिमरोल, इंदौर (453552)', path: '/contact' },
            { label: 'दूरभाष: +91-731-660-3555', href: 'tel:+917316603555', isExternal: true },
            { label: 'ईमेल: hindicell@iiti.ac.in', href: 'mailto:hindicell@iiti.ac.in', isExternal: true },
          ],
        },
        {
          title: 'मार्गदर्शन',
          items: [
            { label: 'गूगल मानचित्र पर देखें', href: 'https://maps.google.com/?q=Indian+Institute+of+Technology+Indore,+Simrol', isExternal: true },
            { label: 'परिसर आवागमन निर्देश', path: '/contact' },
          ],
        },
      ],
    },
    {
      id: 'links',
      label: 'महत्वपूर्ण लिंक',
      path: '/links',
      columns: [
        {
          title: 'महत्वपूर्ण पोर्टल',
          items: [
            { label: 'महत्वपूर्ण लिंक तालिका', path: '/links', isLarge: true },
            { label: 'आईआईटी इंदौर मुख्य पोर्टल', href: 'https://www.iiti.ac.in/', isExternal: true, isLarge: true },
            { label: 'गृह मंत्रालय, भारत सरकार', href: 'https://www.mha.gov.in/', isExternal: true, isLarge: true },
          ],
        },
        {
          title: 'सरकारी पोर्टल',
          items: [
            { label: 'राजभाषा विभाग (rajbhasha.gov.in)', href: 'https://rajbhasha.gov.in/', isExternal: true },
            { label: 'भारत सरकार पोर्टल (india.gov.in)', href: 'https://www.india.gov.in/', isExternal: true },
          ],
        },
        {
          title: 'त्वरित सेवाएं',
          items: [
            { label: 'केंद्रीय पुस्तकालय पोर्टल', href: 'https://library.iiti.ac.in/', isExternal: true },
            { label: 'अकादमिक पोर्टल (आईआईटी इंदौर)', href: 'https://www.iiti.ac.in/', isExternal: true },
          ],
        },
      ],
    },
  ];

  const currentCategory = navCategories.find((cat) => cat.id === activeTab);

  return (
    <>
      {/* 
        Apple Navbar V001 (Skiper38)
        - Clean fixed top navigation bar with Apple-inspired mega-menu dropdown
        - Fluid Framer Motion animations with backdrop blur overlay
      */}
      <nav
        onMouseLeave={handleMouseLeave}
        className="fixed top-0 left-0 right-0 z-50 flex w-full flex-col items-center justify-center pointer-events-auto"
      >
        {/* Top Minimal Bar (Increased by 5px: Height: 73px / h-[69px] sm:h-[73px]) */}
        <div className="relative z-20 flex w-full items-center justify-center bg-white/95 border-b border-stone-200/80 backdrop-blur-xl">
          <div className="flex w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-8 h-[69px] sm:h-[73px] text-base font-semibold">
            
            {/* Left Brand: IIT Indore Emblem Logo + Rajbhasha Samiti Name */}
            <Link
              to="/"
              className="flex items-center gap-2.5 sm:gap-3 group text-stone-900 hover:text-[#801818] transition-colors shrink-0 select-none py-1"
              title="मुख्य पृष्ठ पर जाएँ"
            >
              <picture className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                <source srcSet="/photos/iit-indore-logo.webp" type="image/webp" />
                <img
                  src="/photos/iit-indore-logo.png"
                  alt="भारतीय प्रौद्योगिकी संस्थान इंदौर प्रतीक चिन्ह"
                  className="w-9 h-9 sm:w-11 sm:h-11 object-contain"
                />
              </picture>
              <div className="flex items-baseline gap-2">
                <span className="font-heading-main text-xl sm:text-2xl font-bold tracking-tight text-stone-950 group-hover:text-[#801818] transition-colors whitespace-nowrap">
                  राजभाषा समिति
                </span>
                <span className="hidden xl:inline text-sm text-stone-500 font-semibold whitespace-nowrap">
                  • भा.प्रौ.सं. इंदौर
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <ul className="hidden lg:flex items-center justify-between gap-6 xl:gap-8 text-[15.5px] xl:text-[17px] text-stone-800 font-semibold">
              {navCategories.map((cat) => {
                const isActive = cat.path.startsWith('/#')
                  ? location.pathname === '/' && location.hash === cat.path.replace('/', '')
                  : location.pathname === cat.path;
                const isHovered = activeTab === cat.id;

                return (
                  <li
                    key={cat.id}
                    onMouseEnter={() => handleMouseEnter(cat.id)}
                    className="relative cursor-pointer py-4 transition-colors"
                  >
                    <Link
                      to={cat.path}
                      onClick={(e) => {
                        if (cat.path.startsWith('/#')) {
                          e.preventDefault();
                          handleNavClick(cat.path);
                        }
                      }}
                      className={`transition-colors whitespace-nowrap ${
                        isHovered || isActive
                          ? 'text-[#801818] font-bold'
                          : 'text-stone-700 hover:text-stone-950'
                      }`}
                    >
                      {cat.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right Tools: Search / Portals / Mobile Hamburger */}
            <div className="flex items-center gap-3.5 sm:gap-4 shrink-0">
              
              {/* Quick Search Toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full text-stone-600 hover:text-[#801818] hover:bg-stone-100 transition-colors cursor-pointer"
                title="खोजें"
                aria-label="खोजें"
              >
                <Search className="w-4.5 h-4.5" />
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="p-2 rounded-full text-stone-800 hover:text-[#801818] hover:bg-stone-100 transition-colors lg:hidden cursor-pointer"
                aria-label={isMobileOpen ? 'मेनू बंद करें' : 'मेनू खोलें'}
              >
                {isMobileOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Search Bar Flyout */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 w-full bg-white border-b border-stone-200 overflow-hidden shadow-lg"
            >
              <div className="max-w-[1140px] mx-auto px-6 py-4 flex items-center gap-3">
                <Search className="w-4 h-4 text-stone-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="अनुभाग, समिति सदस्य या संवैधानिक अनुच्छेद खोजें..."
                  className="w-full text-sm font-matter-text text-stone-900 placeholder:text-stone-400 bg-transparent focus:outline-none"
                  autoFocus
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-xs text-stone-500 hover:text-[#801818] font-semibold cursor-pointer"
                >
                  रद्द करें
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 
          Mega Menu Dropdown (Desktop Only)
          Matches Skiper38 / Apple Navbar V001:
          - Full-width white container
          - Multi-column editorial layout
          - Prominent large links with slide-in ChevronRight arrow
          - Sub-links and external resources
        */}
        <AnimatePresence>
          {currentCategory && (
            <motion.div
              key={currentCategory.id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
              className="relative z-20 hidden lg:flex w-full justify-center overflow-hidden bg-white border-b border-stone-200 shadow-2xl"
            >
              <div className="flex w-full max-w-7xl justify-between gap-12 xl:gap-20 pb-12 pt-8 px-8">
                {currentCategory.columns.map((col, colIdx) => (
                  <div key={colIdx} className="flex-1 space-y-2.5">
                    {/* Column Category Title */}
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-stone-500 block mb-3.5 font-mono">
                      {col.title}
                    </span>

                    {/* Column Items */}
                    <ul className="space-y-3">
                      {col.items.map((item, itemIdx) => {
                        const content = (
                          <>
                            <span>{item.label}</span>
                            {item.isLarge && (
                              <ChevronRight className="size-5 text-[#801818] opacity-0 -translate-x-2 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 shrink-0 ml-1.5" />
                            )}
                            {item.isExternal && (
                              <ExternalLink className="size-4 text-stone-400 group-hover:text-[#801818] transition-colors shrink-0 ml-1.5" />
                            )}
                          </>
                        );

                        return (
                          <motion.li
                            key={itemIdx}
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25, delay: colIdx * 0.04 + itemIdx * 0.02 }}
                          >
                            {item.isExternal ? (
                              <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`cursor-pointer tracking-tight transition-colors inline-flex items-center ${
                                  item.isLarge
                                    ? 'text-xl xl:text-2xl font-bold text-stone-900 group hover:text-[#801818]'
                                    : 'text-sm xl:text-base font-semibold text-stone-700 hover:text-[#801818]'
                                }`}
                              >
                                {content}
                              </a>
                            ) : (
                              <button
                                onClick={() => handleNavClick(item.path || currentCategory.path)}
                                className={`cursor-pointer tracking-tight transition-colors inline-flex items-center text-left ${
                                  item.isLarge
                                    ? 'text-xl xl:text-2xl font-bold text-stone-900 group hover:text-[#801818]'
                                    : 'text-sm xl:text-base font-semibold text-stone-700 hover:text-[#801818]'
                                }`}
                              >
                                {content}
                              </button>
                            )}
                          </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 
          Mobile Slide-down Navigation (Screen < lg)
        */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'calc(100vh - 56px)', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 flex lg:hidden w-full flex-col bg-white overflow-y-auto px-6 py-8"
            >
              <div className="space-y-6">
                <span className="text-xs uppercase tracking-widest text-[#801818] font-bold font-mono">
                  अनुभाग निर्देशिका
                </span>

                <ul className="space-y-4">
                  {navCategories.map((cat, idx) => {
                    const isActive = location.pathname === cat.path;

                    return (
                      <li key={cat.id} className="pb-3 border-b border-stone-100">
                        <button
                          onClick={() => handleNavClick(cat.path)}
                          className={`w-full flex items-center justify-between text-left text-xl font-bold tracking-tight ${
                            isActive ? 'text-[#801818]' : 'text-stone-900 hover:text-[#801818]'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-mono text-xs text-stone-400 font-bold">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <span>{cat.label}</span>
                          </span>
                          <ChevronRight className="w-5 h-5 text-stone-400" />
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Mobile Portals Quick Links */}
                <div className="pt-4 space-y-3">
                  <span className="text-xs font-bold text-stone-400 font-mono uppercase block">
                    आधिकारिक पोर्टल:
                  </span>
                  <div className="flex flex-col gap-2">
                    <a
                      href="https://www.iiti.ac.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#801818] flex items-center justify-between py-1"
                    >
                      <span>भा.प्रौ.सं. इंदौर मुख्य पोर्टल</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href="https://www.mha.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-stone-700 hover:text-[#801818] flex items-center justify-between py-1"
                    >
                      <span>गृह मंत्रालय, भारत सरकार</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href="https://rajbhasha.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-stone-700 hover:text-[#801818] flex items-center justify-between py-1"
                    >
                      <span>राजभाषा विभाग</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 
        Full-screen Backdrop Blur (Appears smoothly when mega-menu is active)
      */}
      <AnimatePresence>
        {(activeTab !== null || isMobileOpen) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => {
              setActiveTab(null);
              setIsMobileOpen(false);
            }}
            className="fixed inset-0 top-12 z-40 bg-black/25 backdrop-blur-md cursor-pointer pointer-events-auto"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
