import React from 'react';
import { importantLinks } from '../data/content';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  Link001, 
  Link002, 
  Link003, 
  Link004, 
  Link005 
} from '../components/Skiper40';
import { TextReveal } from '../components/TextReveal';

export const LinksRoute: React.FC = () => {
  return (
    <div className="pt-32 sm:pt-40 max-w-6xl mx-auto px-4 sm:px-8 pb-16">
      
      {/* Breadcrumb / Back Link */}
      <div className="mb-6">
        <Link 
          to="/" 
          className="inline-flex items-center gap-1.5 text-sm font-matter-text font-bold text-[#801818] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>मुख्य पृष्ठ पर लौटें</span>
        </Link>
      </div>

      {/* Section Header with TextReveal */}
      <div className="mb-8">
        <span className="text-xs uppercase tracking-widest text-[#801818] font-bold font-mono">
          संबंधित पोर्टल
        </span>
        {/* Main Heading - Font 1 with TextReveal */}
        <TextReveal
          text="महत्वपूर्ण लिंक"
          as="h1"
          staggerDelay={0.07}
          duration={0.75}
          className="font-heading-main text-3xl sm:text-4xl md:text-5xl font-bold text-[#1c1917] mt-1.5 block"
        />
        {/* Sub-heading - Font 2 with TextReveal */}
        <TextReveal
          text="भारतीय प्रौद्योगिकी संस्थान इंदौर एवं भारत सरकार के आधिकारिक राजभाषा मंच"
          as="p"
          staggerDelay={0.05}
          duration={0.75}
          className="font-heading-sub text-base sm:text-lg md:text-xl text-stone-600 mt-2 font-medium block"
        />
      </div>

      {/* Editorial Links List with Skiper-UI (skiper40) style animations */}
      <div className="divide-y divide-[#E2DBD0]">
        {importantLinks.map((item, idx) => {
          const linkVariants = [Link001, Link002, Link003, Link004, Link005];
          const LinkComp = linkVariants[idx % linkVariants.length];

          return (
            <div
              key={idx}
              className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1"
            >
              <div className="flex items-start gap-3.5 sm:gap-4">
                <span className="font-mono text-xs sm:text-sm text-[#801818] font-bold pt-0.5">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <div>
                  {/* Title with Skiper-UI Link Animation */}
                  <div className="mb-0.5">
                    <LinkComp
                      href={item.url}
                      className="font-heading-sub text-lg sm:text-xl md:text-[22px] font-bold text-stone-900"
                    >
                      {item.title}
                    </LinkComp>
                  </div>
                  {/* Description - Font 3 */}
                  <p className="font-matter-text text-sm sm:text-base text-stone-600 mt-0.5 max-w-2xl leading-normal">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="sm:text-right pl-7 sm:pl-0 flex items-center sm:justify-end gap-2.5 text-xs font-mono text-stone-500 shrink-0">
                <span className="px-2.5 py-0.5 rounded-full bg-stone-200/70 text-stone-700 font-semibold text-[11px] sm:text-xs">
                  {item.tag}
                </span>
                <span className="text-stone-400 font-sans hidden md:inline text-xs sm:text-sm">
                  {item.url.replace('https://', '')}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Horizontal divider rule after matter finishes - Strictly No Boxes */}
      <hr className="editorial-divider" />
    </div>
  );
};
