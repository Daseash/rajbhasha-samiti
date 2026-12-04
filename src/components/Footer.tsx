import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, MapPin, ExternalLink, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onScrollToTop: () => void;
}

interface FooterLinkItem {
  label: string;
  to?: string;
  href?: string;
}

interface FooterColumn {
  heading: string;
  links: FooterLinkItem[];
}

const footerColumns: FooterColumn[] = [
  {
    heading: 'मुख्य अनुभाग',
    links: [
      { label: 'संस्थान परिचय', to: '/#about' },
      { label: 'राजभाषा समिति', to: '/committee' },
      { label: 'संवैधानिक प्रावधान', to: '/provisions' },
      { label: 'गतिविधियाँ', to: '/activities' },
      { label: 'संपर्क', to: '/contact' },
      { label: 'महत्वपूर्ण लिंक', to: '/links' }
    ]
  },
  {
    heading: 'प्रमुख विषय एवं सेवाएँ',
    links: [
      { label: 'विज़न एवं मिशन', to: '/#vision' },
      { label: 'समिति सदस्य तालिका', to: '/committee#members' },
      { label: 'संविधान भाग-17 उपबंध', to: '/provisions' },
      { label: 'हिंदी माह–2026', to: '/activities#event-2026-2' },
      { label: 'तकनीकी हिंदी संगोष्ठी – 2025', to: '/activities#event-2026-1' },
      { label: 'परिसर स्थिति एवं मानचित्र', to: '/contact#map' }
    ]
  },
  {
    heading: 'आधिकारिक पोर्टल',
    links: [
      { label: 'भा.प्रौ.सं. इंदौर मुख्य पोर्टल', href: 'https://www.iiti.ac.in/' },
      { label: 'गृह मंत्रालय, भारत सरकार', href: 'https://www.mha.gov.in/' },
      { label: 'राजभाषा विभाग', href: 'https://rajbhasha.gov.in/' },
      { label: 'भारत सरकार राष्ट्रीय पोर्टल', href: 'https://www.india.gov.in/' },
      { label: 'संगोष्ठी पोर्टल (THS 2025)', href: 'https://ths2025.iiti.ac.in/' }
    ]
  }
];

export const Footer: React.FC<FooterProps> = ({ onScrollToTop }) => {
  const location = useLocation();

  const handleHashClick = (e: React.MouseEvent, to: string) => {
    if (!to.includes('#')) return;
    const [targetPath, hash] = to.split('#');
    const normalizedTarget = targetPath === '' ? '/' : targetPath;
    if (location.pathname === normalizedTarget) {
      e.preventDefault();
      const el = document.getElementById(hash);
      if (el) {
        const navbarHeight = 75;
        const targetY = el.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
        window.history.pushState(null, '', `#${hash}`);
      }
    }
  };

  return (
    <footer className="w-full border-t border-stone-200 pt-10 pb-8 text-stone-600 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        
        {/* Main Footer Grid: Editorial Identity (Left) + Multi-Column Directory (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-8 border-b border-stone-200">
          
          {/* Left Column: Logo, Names & Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            {/* IIT Indore Logo + Name */}
            <a
              href="https://www.iiti.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3.5 group cursor-pointer"
              title="भारतीय प्रौद्योगिकी संस्थान इंदौर मुख्य वेबसाइट (www.iiti.ac.in)"
            >
              <picture className="shrink-0 transition-transform duration-300 group-hover:scale-105">
                <source srcSet="/photos/iit-indore-logo.webp" type="image/webp" />
                <img
                  src="/photos/iit-indore-logo.png"
                  alt="भारतीय प्रौद्योगिकी संस्थान इंदौर प्रतीक चिन्ह"
                  className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
                />
              </picture>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-heading-main text-lg sm:text-xl font-bold text-stone-900 leading-tight group-hover:text-[#801818] transition-colors">
                  भारतीय प्रौद्योगिकी संस्थान इंदौर
                </h3>
                <p className="font-heading-sub text-sm sm:text-base text-[#801818] font-bold leading-tight">
                  राजभाषा प्रकोष्ठ (हिंदी सेल)
                </p>
                <p className="text-[11px] sm:text-xs text-stone-500 font-latin-clean tracking-wide flex items-center gap-1 group-hover:text-stone-700">
                  <span>Indian Institute of Technology Indore</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
              </div>
            </a>

            {/* Address & Quick Contacts */}
            <div className="space-y-2 pt-1 font-matter-text text-xs sm:text-sm text-stone-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#801818] mt-1 shrink-0" />
                <p className="leading-relaxed">
                  खंडवा रोड, सिमरोल, इंदौर, मध्य प्रदेश - <span className="font-latin-clean">453552</span>, भारत
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#801818] shrink-0" />
                <a href="tel:+917316603555" className="hover:text-[#801818] transition-colors font-latin-clean font-medium">
                  +91-731-660-3555 / 3556
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#801818] shrink-0" />
                <a href="mailto:hindicell@iiti.ac.in" className="hover:text-[#801818] transition-colors font-latin-clean font-medium">
                  hindicell@iiti.ac.in
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial Multi-Column Directory (matching iiti.ac.in reference) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-8">
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <h4 className="text-xs font-mono uppercase tracking-[0.14em] text-[#801818] font-bold pb-2 mb-3 border-b border-stone-200">
                  {col.heading}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-matter-text text-[13px] sm:text-sm text-stone-700 hover:text-[#801818] transition-colors leading-snug inline-block"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          to={item.to || '/'}
                          onClick={(e) => item.to && handleHashClick(e, item.to)}
                          className="font-matter-text text-[13px] sm:text-sm text-stone-700 hover:text-[#801818] transition-colors leading-snug inline-block"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-matter-text text-stone-600">
          <p className="text-center sm:text-left font-medium text-stone-800">
            © {new Date().getFullYear()} राजभाषा समिति, भा.प्रौ.सं. इंदौर
          </p>

          <button
            onClick={onScrollToTop}
            className="inline-flex items-center gap-1 text-[#801818] hover:text-[#5d1010] transition-colors font-bold cursor-pointer shrink-0 text-xs sm:text-sm"
          >
            <span>शीर्ष पर जाएँ</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
