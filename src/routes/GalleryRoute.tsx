import React, { useState } from 'react';
import { galleryItems } from '../data/content';
import { Eye, X, ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TextReveal } from '../components/TextReveal';

export const GalleryRoute: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<typeof galleryItems[0] | null>(null);

  return (
    <div className="pt-32 sm:pt-40 max-w-6xl mx-auto px-4 sm:px-8">
      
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
      <div className="mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-sm uppercase tracking-widest text-[#801818] font-bold font-mono">
              छायाचित्र वीथिका • तकनीकी हिंदी संगोष्ठी 2025 (अभ्युदय)
            </span>
            {/* Main Heading - Font 1 with TextReveal */}
            <TextReveal
              text="चित्र वीथिका"
              as="h1"
              staggerDelay={0.07}
              duration={0.75}
              className="font-heading-main text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#1c1917] mt-2 block"
            />
          </div>
          <a
            href="https://ths2025.iiti.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#801818] hover:bg-[#681313] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm w-fit"
          >
            <span>संगोष्ठी आधिकारिक पोर्टल</span>
            <ExternalLink className="w-4 h-4 text-red-200" />
          </a>
        </div>
        {/* Sub-heading - Font 2 with TextReveal */}
        <TextReveal
          text="तृतीय तकनीकी हिंदी संगोष्ठी 2025 ('अभ्युदय-3'), राष्ट्रीय विज्ञान संचार एवं परिसर आयोजन"
          as="p"
          staggerDelay={0.05}
          duration={0.75}
          className="font-heading-sub text-xl sm:text-2xl md:text-3xl text-stone-700 mt-3 font-semibold block"
        />
      </div>

      {/* Editorial Visual Layout - Strictly No Boxes */}
      {galleryItems.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-heading-sub text-2xl sm:text-3xl text-stone-700 font-bold">
            छायाचित्र शीघ्र ही उपलब्ध होंगे
          </p>
          <p className="font-matter-text text-base sm:text-lg text-stone-500 mt-3 max-w-xl mx-auto leading-relaxed">
            संस्थान के राजभाषा प्रकोष्ठ एवं आगामी तृतीय तकनीकी हिंदी संगोष्ठी ('अभ्युदय-3') के आधिकारिक छायाचित्र यहाँ शीघ्र ही प्रकाशित किए जाएँगे।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-14">
          {galleryItems.map((item) => (
            <div key={item.id} className="group cursor-pointer" onClick={() => setActivePhoto(item)}>
              <div className="relative overflow-hidden bg-stone-100 aspect-[16/10] mb-4 border border-[#E2DBD0] rounded-lg shadow-sm">
                <picture>
                  {item.webpImage && <source srcSet={item.webpImage} type="image/webp" />}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </picture>
                <div className="absolute inset-0 bg-stone-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 bg-white/90 text-stone-900 px-4 py-2 rounded-full text-sm font-bold shadow">
                    <Eye className="w-4 h-4 text-[#801818]" />
                    <span>बड़ा देखें</span>
                  </span>
                </div>
              </div>

              {/* Matter Description - Font 2 and Font 3 */}
              <h3 className="font-heading-sub text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-[#801818] transition-colors">
                {item.title}
              </h3>
              <p className="font-matter-text text-sm sm:text-base text-stone-600 mt-1 line-clamp-2">
                {item.caption}
              </p>
              <div className="mt-2 text-xs font-mono text-stone-400">
                {item.tag}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activePhoto && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActivePhoto(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-[#FAF7F0] rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
              aria-label="बंद करें"
            >
              <X className="w-5 h-5" />
            </button>

            <picture>
              {activePhoto.webpImage && <source srcSet={activePhoto.webpImage} type="image/webp" />}
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full max-h-[70vh] object-contain bg-black"
              />
            </picture>

            <div className="p-6">
              <span className="text-xs font-mono text-[#801818] font-bold uppercase">
                {activePhoto.tag}
              </span>
              <h3 className="font-heading-main text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
                {activePhoto.title}
              </h3>
              <p className="font-matter-text text-base sm:text-lg text-stone-700 mt-2 leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Horizontal divider rule after matter finishes - Strictly No Boxes */}
      <hr className="editorial-divider" />
    </div>
  );
};
