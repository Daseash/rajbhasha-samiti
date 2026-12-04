import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { instituteInfo, samitiAboutInfo } from '../data/content';
import { TextReveal } from '../components/TextReveal';

interface HomeSlide {
  src: string;
  alt: string;
  caption: string;
  objectPosition: string;
  isPortrait?: boolean;
}

const HOME_SLIDES: HomeSlide[] = [
  {
    src: '/photos/home%20page%20photos/WhatsApp%20Image%202026-11-02%20at%203.51.32%20PM.jpeg',
    alt: 'हिंदी माह–2026 समापन एवं पुरस्कार वितरण समारोह — विजेता एवं अतिथिगण',
    caption: 'हिंदी माह–2026 : समापन एवं पुरस्कार वितरण समारोह — विजेता एवं अतिथिगण',
    objectPosition: '50% 35%',
  },
  {
    src: '/photos/home%20page%20photos/WhatsApp%20Image%202026-11-02%20at%203.51.33%20PM%20(1).jpeg',
    alt: 'हिंदी माह–2026 में वि.प्र.म. पत्रिका का विमोचन',
    caption: 'हिंदी माह–2026 : संस्थान की पत्रिका ‘वि.प्र.म.’ का विमोचन',
    objectPosition: '50% 25%',
  },
  {
    src: '/photos/home%20page%20photos/WhatsApp%20Image%202026-11-02%20at%203.51.33%20PM.jpeg',
    alt: 'हिंदी माह–2026 में राजभाषा प्रकाशन का विमोचन',
    caption: 'हिंदी माह–2026 : संस्थान के राजभाषा प्रकाशन का विमोचन',
    objectPosition: '50% 25%',
  },
  {
    src: '/photos/home%20page%20photos/WhatsApp%20Image%202026-11-02%20at%203.51.37%20PM.jpeg',
    alt: 'हिंदी माह–2026 में राजभाषा समाचार-पत्रिका का विमोचन',
    caption: 'हिंदी माह–2026 : राजभाषा समाचार-पत्रिका का विमोचन',
    objectPosition: '50% 25%',
  },
  {
    src: '/photos/home%20page%20photos/WhatsApp%20Image%202026-11-02%20at%203.51.32%20PM%20(1).jpeg',
    alt: 'मुख्य अतिथि प्रो. सुहास जोशी (निदेशक, भा.प्रौ.सं. इंदौर) का उद्बोधन',
    caption: 'हिंदी माह–2026 : मुख्य अतिथि प्रो. सुहास जोशी (निदेशक) का उद्बोधन',
    objectPosition: '50% 20%',
    isPortrait: true,
  },
];

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'] as const;
const toDevanagari = (n: number) =>
  String(n)
    .padStart(2, '0')
    .split('')
    .map((c) => DEVANAGARI_DIGITS[Number(c)] ?? c)
    .join('');

interface StickyNoteProps {
  kicker: string;
  badge: string;
  lines: [string, string, string];
  footer: string;
  constraintsRef: React.RefObject<HTMLElement | null>;
  initialRotate?: number;
  bgClass?: string;
  badgeClass?: string;
  tapeRotateClass?: string;
  align?: 'left' | 'right';
  compact?: boolean;
}

const DraggableStickyNote: React.FC<StickyNoteProps> = ({
  kicker,
  badge,
  lines,
  footer,
  constraintsRef,
  initialRotate = -2,
  bgClass = 'bg-[#FFF4CC]',
  badgeClass = 'bg-amber-400/30 text-amber-900',
  tapeRotateClass = '-rotate-1',
  align = 'right',
  compact = false,
}) => (
  <div
    className={`flex flex-col ${
      align === 'left' ? 'items-start self-start' : 'items-center lg:items-end self-center lg:self-end'
    } ${compact ? 'gap-1.5 pt-2' : 'gap-3'}`}
  >
    <div
      className={`flex items-center gap-1.5 text-[11px] font-mono text-stone-500 font-bold select-none ${
        align === 'left' ? 'pl-1' : 'pr-3'
      }`}
    >
      <span>नोट को खींचें ;)</span>
      <span className="text-xs">↗</span>
    </div>
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.15}
      whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      initial={{ rotate: initialRotate }}
      className={`relative ${
        compact ? 'w-64 sm:w-[272px] p-4' : 'w-72 sm:w-80 p-6'
      } ${bgClass} text-neutral-900 rounded-sm shadow-xl shadow-neutral-900/10 cursor-grab select-none transition-shadow hover:shadow-2xl z-20 my-1`}
    >
      <div
        className={`absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-white/75 backdrop-blur-xs shadow-xs ${tapeRotateClass} border border-white/60`}
      />
      <div className={`flex items-center justify-between ${compact ? 'mb-2' : 'mb-3'}`}>
        <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold text-neutral-600">
          {kicker}
        </span>
        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${badgeClass} font-black`}>
          {badge}
        </span>
      </div>
      <p
        className={`${
          compact ? 'text-[13.5px] sm:text-sm' : 'text-base sm:text-[17px]'
        } font-extrabold leading-snug tracking-tight text-neutral-900 font-matter-text`}
      >
        {lines[0]}
        <br />
        {lines[1]}
        <br />
        {lines[2]}
      </p>
      <div
        className={`${
          compact ? 'mt-2.5 pt-2' : 'mt-4 pt-3'
        } border-t border-neutral-900/10 text-[10px] font-mono uppercase tracking-widest text-neutral-600 font-black`}
      >
        {footer}
      </div>
    </motion.div>
  </div>
);

export const HomeRoute: React.FC = () => {
  const showcaseSectionRef = useRef<HTMLElement>(null);
  const aboutSectionRef = useRef<HTMLElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  // Preload all slideshow images so slow crossfade never flashes blank
  useEffect(() => {
    HOME_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  // Slow automatic slide progression (6 seconds per view)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HOME_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HOME_SLIDES[activeSlide];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
      {/* 1. First Landing: Hero Section (Enlarged & Grand) */}
      <section className="pt-36 sm:pt-48 pb-20 sm:pb-28 min-h-[85vh] flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8 w-full">
        {/* 1. राजभाषा समिति */}
        <TextReveal
          text="राजभाषा समिति"
          as="h1"
          staggerDelay={0.07}
          duration={0.75}
          className="font-heading-main text-6xl sm:text-8xl md:text-9xl lg:text-[9.5rem] font-bold tracking-tight text-[#1c1917] leading-tight text-center w-full block"
        />

        {/* 2. भारतीय प्रौद्योगिकी संस्थान इंदौर */}
        <TextReveal
          text="भारतीय प्रौद्योगिकी संस्थान इंदौर"
          as="h2"
          staggerDelay={0.04}
          duration={0.75}
          className="font-heading-sub text-4xl sm:text-6xl md:text-7xl text-[#801818] font-bold text-center w-full mx-auto block"
        />
      </section>

      {/* Editorial horizontal divider line */}
      <hr className="editorial-divider my-12 sm:my-16" />

      {/* 1.5 Samiti Introduction (Smaller Matter + Left Tucked Sticky Note) & Enlarged Photo Showcase (Right) */}
      <section
        ref={showcaseSectionRef}
        id="showcase"
        aria-label="राजभाषा समिति परिचय एवं झलकियाँ"
        className="scroll-mt-24 py-8 sm:py-12 text-left relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Compact Heading, Reduced Matter Font Size & Left-Aligned Sticky Note */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="mb-3">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#801818] font-bold block mb-1.5">
                {samitiAboutInfo.kicker}
              </span>
              <TextReveal
                text={samitiAboutInfo.title}
                as="h2"
                staggerDelay={0.07}
                duration={0.75}
                className="font-heading-main text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1c1917] block"
              />
            </div>

            <div className="space-y-3.5 font-matter-text text-stone-900 text-[15.5px] sm:text-[17px] lg:text-[18px] leading-[1.72] text-left">
              <p>
                भारतीय प्रौद्योगिकी संस्थान इंदौर में <strong className="text-[#801818] font-bold">राजभाषा हिंदी के प्रभावी कार्यान्वयन</strong>, प्रचार-प्रसार एवं कार्यालयीन कार्यों में हिंदी के अधिकाधिक प्रयोग को प्रोत्साहित करने के उद्देश्य से राजभाषा समिति का गठन किया गया है। समिति भारत सरकार की राजभाषा नीति एवं संबंधित दिशा-निर्देशों के अनुपालन को सुनिश्चित करने के साथ-साथ संस्थान में हिंदी के प्रयोग को बढ़ावा देने हेतु विभिन्न गतिविधियों का आयोजन करती है।
              </p>
              <p>
                समिति द्वारा <strong className="text-[#801818] font-bold">हिंदी पखवाड़ा एवं हिंदी माह</strong> का आयोजन, हिंदी कार्यशालाएँ, प्रशिक्षण कार्यक्रम, प्रतियोगिताएँ तथा अन्य राजभाषा संबंधी गतिविधियाँ संचालित की जाती हैं। इसके अतिरिक्त, संस्थान के अधिकारियों एवं कर्मचारियों को कार्यालयीन टिप्पणियाँ, पत्राचार एवं अन्य प्रशासनिक कार्य हिंदी अथवा द्विभाषी रूप में करने के लिए प्रोत्साहित किया जाता है।
              </p>
              <p>
                समिति का उद्देश्य संस्थान में राजभाषा हिंदी के प्रयोग को <strong className="text-[#801818] font-bold">सहज, सरल एवं प्रभावी</strong> बनाते हुए राजभाषा नीति के कार्यान्वयन को सुदृढ़ करना तथा हिंदी के माध्यम से प्रशासनिक कार्यों में सहभागिता बढ़ाना है।
              </p>
            </div>

            <DraggableStickyNote
              kicker="राजभाषा समिति"
              badge="हिंदी प्रकोष्ठ"
              lines={[
                'कार्यालयीन कार्यों में हिंदी का अधिकाधिक प्रयोग।',
                'हिंदी माह, पखवाड़ा, कार्यशालाएँ व प्रतियोगिताएँ।',
                'द्विभाषी टिप्पणियाँ एवं राजभाषा नीति कार्यान्वयन।',
              ]}
              footer="सहज, सरल एवं प्रभावी संवाद"
              constraintsRef={showcaseSectionRef}
              initialRotate={-1.5}
              bgClass="bg-[#FFE8E2]"
              badgeClass="bg-red-500/15 text-[#801818]"
              tapeRotateClass="-rotate-1"
              align="left"
              compact
            />
          </div>

          {/* Right Column: Enlarged Photo Showcase with Layered Shadows */}
          <div className="lg:col-span-7 w-full lg:sticky lg:top-24 pt-1">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-stone-950 select-none shadow-[0_24px_55px_-12px_rgba(28,25,23,0.42),0_10px_24px_-8px_rgba(128,24,24,0.18)] ring-1 ring-stone-900/10">
              <AnimatePresence mode="sync">
                <motion.div
                  key={currentSlide.src}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  {currentSlide.isPortrait ? (
                    <>
                      <img
                        src={currentSlide.src}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-40"
                      />
                      <img
                        src={currentSlide.src}
                        alt={currentSlide.alt}
                        className="relative z-0 w-full h-full object-contain"
                      />
                    </>
                  ) : (
                    <img
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      style={{ objectPosition: currentSlide.objectPosition }}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Caption & Minimal Slide Indicator */}
              <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-4 pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentSlide.caption}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="font-matter-text text-xs sm:text-sm text-white/95 font-medium leading-snug drop-shadow-sm"
                  >
                    {currentSlide.caption}
                  </motion.p>
                </AnimatePresence>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-matter-text text-xs font-bold text-white/85 tracking-wider">
                    {toDevanagari(activeSlide + 1)} / {toDevanagari(HOME_SLIDES.length)}
                  </span>
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="चित्र चयन">
                    {HOME_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeSlide}
                        aria-label={`चित्र ${idx + 1}`}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-1 rounded-full transition-all duration-700 cursor-pointer ${
                          idx === activeSlide
                            ? 'w-6 bg-white'
                            : 'w-2.5 bg-white/40 hover:bg-white/70'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial horizontal divider line */}
      <hr className="editorial-divider my-16 sm:my-24" />

      {/* 2. About Section (Enlarged & Prominent) */}
      <section ref={aboutSectionRef} id="about" className="scroll-mt-24 pb-24 sm:pb-36 text-left relative">
        {/* Section Header */}
        <div className="mb-12">
          <span className="text-base sm:text-lg uppercase tracking-widest text-[#801818] font-bold block mb-2">
            संस्थान परिचय
          </span>
          <TextReveal
            text={instituteInfo.title}
            as="h2"
            staggerDelay={0.07}
            duration={0.75}
            className="font-heading-main text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#1c1917] block"
          />
          <TextReveal
            text={instituteInfo.subtitle}
            as="p"
            staggerDelay={0.05}
            duration={0.75}
            className="font-heading-sub text-3xl sm:text-4xl md:text-5xl text-stone-700 mt-4 font-semibold block"
          />
        </div>

        {/* Editorial Content Layout: Matter and Campus Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Exact Text with Key Highlights in IIT Red */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <p id="establishment" className="scroll-mt-24 font-matter-text text-stone-900 text-2xl sm:text-3xl md:text-[28px] lg:text-[31px] leading-[1.85] text-left">
              भारतीय प्रौद्योगिकी संस्थान इंदौर की स्थापना <strong className="text-[#801818] font-bold">वर्ष 2009</strong> में भारत सरकार द्वारा प्रौद्योगिकी, अनुसंधान और नवाचार को प्रोत्साहित करने के उद्देश्य से की गई थी। संस्थान का उद्देश्य वैज्ञानिक एवं तकनीकी शिक्षा में <strong className="text-[#801818] font-bold">उत्कृष्टता प्राप्त करना</strong> और भारत के सामाजिक एवं आर्थिक विकास में योगदान देना है। <strong className="text-[#801818] font-bold">शिक्षण, अनुसंधान और नवाचार</strong> भा.प्रौ.सं. इंदौर के <strong className="text-[#801818] font-bold">तीन प्रमुख स्तंभ</strong> हैं, जो इसे एक अग्रणी प्रौद्योगिकी संस्थान के रूप में स्थापित करते हैं।
            </p>

            <p id="vision" className="scroll-mt-24 font-matter-text text-stone-900 text-2xl sm:text-3xl md:text-[28px] lg:text-[31px] leading-[1.85] text-left">
              संस्थान <strong className="text-[#801818] font-bold">बहुविषयक अनुसंधान और शिक्षा</strong> पर विशेष बल देता है। यहाँ <strong className="text-[#801818] font-bold">अत्याधुनिक प्रयोगशालाएँ</strong>, अनुसंधान केंद्र और नवीनतम तकनीकों से सुसज्जित शैक्षणिक पाठ्यक्रम उपलब्ध है। भा.प्रौ.सं. इंदौर में शैक्षणिक कार्यक्रम विभिन्न विभागों व स्कूलों के माध्यम से संचालित किए जाते हैं, जबकि अनुसंधान कार्य विभिन्न केंद्रों और प्रयोगशालाओं के माध्यम से किया जाता है।
            </p>

            {/* Key Academic Pillars */}
            <div id="pillars" className="scroll-mt-24 pt-8 grid grid-cols-3 gap-6 sm:gap-8 border-t-2 border-[#E2DBD0]">
              <div>
                <div className="font-heading-sub text-4xl sm:text-5xl md:text-6xl font-bold text-[#801818]">
                  शिक्षण
                </div>
                <div className="font-matter-text text-lg sm:text-xl md:text-2xl text-stone-700 mt-2.5 font-medium leading-snug">
                  विश्वस्तरीय पाठ्यक्रम एवं नवाचार
                </div>
              </div>
              <div>
                <div className="font-heading-sub text-4xl sm:text-5xl md:text-6xl font-bold text-[#801818]">
                  अनुसंधान
                </div>
                <div className="font-matter-text text-lg sm:text-xl md:text-2xl text-stone-700 mt-2.5 font-medium leading-snug">
                  बहुविषयक एवं अत्याधुनिक लैब
                </div>
              </div>
              <div>
                <div className="font-heading-sub text-4xl sm:text-5xl md:text-6xl font-bold text-[#801818]">
                  नवाचार
                </div>
                <div className="font-matter-text text-lg sm:text-xl md:text-2xl text-stone-700 mt-2.5 font-medium leading-snug">
                  राष्ट्रहित व सामाजिक योगदान
                </div>
              </div>
            </div>
          </div>

          {/* Photo & Movable Sticky Note */}
          <div id="campus" className="scroll-mt-24 lg:col-span-5 flex flex-col items-center lg:items-end gap-3 pt-2">
            <DraggableStickyNote
              kicker="संस्थान परिचय"
              badge="वर्ष 2009"
              lines={[
                'स्थापना: वर्ष 2009 (भारत सरकार)।',
                'शिक्षण, अनुसंधान व नवाचार 3 स्तंभ।',
                'अत्याधुनिक लैब व बहुविषयक शोध।',
              ]}
              footer="राष्ट्रहित व सामाजिक योगदान"
              constraintsRef={aboutSectionRef}
            />

            {/* Photo */}
            <figure className="m-0 p-0 w-full mt-4">
              <img
                src="/photos/iit_indore_image.jpeg"
                alt="अभिनंदन भवन, भारतीय प्रौद्योगिकी संस्थान इंदौर"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-500 shadow-xl rounded-xl"
              />
              <figcaption className="font-heading-sub text-base sm:text-lg text-stone-700 mt-3 text-center sm:text-left font-bold">
                अभिनंदन भवन
              </figcaption>
            </figure>
          </div>

        </div>

        {/* Horizontal divider rule after matter finishes */}
        <hr className="editorial-divider mt-20" />
      </section>
    </div>
  );
};
