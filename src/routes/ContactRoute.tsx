import React, { useState } from 'react';
import { contactInfo } from '../data/content';
import { Mail, Phone, Send, CheckCircle2, ArrowLeft, MapPin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TextReveal } from '../components/TextReveal';

export const ContactRoute: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: '', email: '', message: '' });
      }, 4000);
    }
  };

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
      <div className="mb-12">
        <span className="text-sm uppercase tracking-widest text-[#801818] font-bold">
          संपर्क एवं सहयोग
        </span>
        {/* Main Heading - Font 1 with TextReveal */}
        <TextReveal
          text="संपर्क सूत्र"
          as="h1"
          staggerDelay={0.07}
          duration={0.75}
          className="font-heading-main text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#1c1917] mt-2 block"
        />
        {/* Sub-heading - Font 2 with TextReveal */}
        <TextReveal
          text="राजभाषा प्रकोष्ठ (हिंदी सेल), भारतीय प्रौद्योगिकी संस्थान इंदौर"
          as="p"
          staggerDelay={0.05}
          duration={0.75}
          className="font-heading-sub text-xl sm:text-2xl md:text-3xl text-stone-700 mt-3 font-semibold block"
        />
      </div>

      {/* Editorial Contact Details & Form - Strictly No Boxes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-14">
        
        {/* Left Column: Office Address and Details */}
        <div className="lg:col-span-6 space-y-7">
          <div>
            <h2 className="font-heading-sub text-2xl sm:text-3xl font-bold text-[#801818] mb-3">
              कार्यालय पता
            </h2>
            <div className="font-matter-text text-stone-800 text-lg sm:text-xl leading-relaxed">
              <p className="font-bold">{contactInfo.office}</p>
              <p>{contactInfo.address}</p>
            </div>
          </div>

          <div className="space-y-4 pt-3 border-t border-[#E2DBD0]">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#801818] shrink-0" />
              <div>
                <span className="text-xs uppercase font-mono text-stone-400 block font-bold">आधिकारिक ई-मेल</span>
                <a 
                  href={`mailto:${contactInfo.email}`} 
                  className="font-matter-text text-lg sm:text-xl font-bold text-stone-900 hover:text-[#801818] transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#801818] shrink-0" />
              <div>
                <span className="text-xs uppercase font-mono text-stone-400 block font-bold">दूरभाष संपर्क</span>
                <span className="font-mono text-lg sm:text-xl font-bold text-stone-900">
                  {contactInfo.phone}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E2DBD0]">
            <p className="font-matter-text text-stone-600 text-sm sm:text-base leading-relaxed">
              * कार्यालय समय: सोमवार से शुक्रवार, प्रातः 9:00 बजे से सायं 5:30 बजे तक (संस्थान अवकाशों को छोड़कर)।
            </p>
          </div>
        </div>

        {/* Right Column: Contact Message Form */}
        <div className="lg:col-span-6">
          <h2 className="font-heading-sub text-2xl sm:text-3xl font-bold text-stone-900 mb-6 pb-2 border-b border-[#E2DBD0]">
            संदेश / सुझाव प्रेषित करें
          </h2>

          {submitted ? (
            <div className="py-10 flex items-center gap-4 text-stone-800 font-matter-text">
              <CheckCircle2 className="w-8 h-8 text-green-700 flex-shrink-0" />
              <div>
                <p className="font-bold text-lg sm:text-xl">आपका संदेश सफलतापूर्वक प्राप्त हो गया है!</p>
                <p className="text-base text-stone-600 mt-1">राजभाषा प्रकोष्ठ द्वारा शीघ्र ही आपसे संपर्क किया जाएगा।</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-2">
                  आपका नाम *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="अपना पूरा नाम दर्ज करें"
                  className="w-full bg-transparent border-b-2 border-stone-300 focus:border-[#801818] py-2.5 text-base sm:text-lg outline-none font-matter-text transition-colors placeholder:text-stone-400"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-2">
                  ईमेल पता *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full bg-transparent border-b-2 border-stone-300 focus:border-[#801818] py-2.5 text-base sm:text-lg outline-none font-latin-clean transition-colors placeholder:text-stone-400"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-stone-500 font-bold mb-2">
                  संदेश अथवा परामर्श *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="यहाँ अपना संदेश अथवा सुझाव लिखें..."
                  className="w-full bg-transparent border-b-2 border-stone-300 focus:border-[#801818] py-2.5 text-base sm:text-lg outline-none font-matter-text transition-colors placeholder:text-stone-400 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#801818] hover:bg-[#681313] text-white px-8 py-3.5 rounded-full text-base font-semibold transition-all shadow-sm cursor-pointer leading-normal"
                >
                  <span>संदेश भेजें</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>

      </div>

      {/* Campus Location Map Section - Moved from Footer */}
      <div id="map" className="scroll-mt-24 pb-12 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-6 pb-3 border-b border-[#E2DBD0]">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-6 h-6 text-[#801818] shrink-0" />
            <div>
              <span className="text-xs uppercase tracking-widest text-[#801818] font-bold block">
                स्थान निर्देशिका
              </span>
              <h2 className="font-heading-sub text-2xl sm:text-3xl font-bold text-stone-900 mt-0.5">
                संस्थान परिसर स्थिति एवं मानचित्र
              </h2>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Indian+Institute+of+Technology+Indore,+Simrol"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-matter-text font-bold text-[#801818] hover:underline shrink-0"
          >
            <span>गूगल मैप्स पर बड़ा नक्शा देखें</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Map Container */}
        <div className="w-full h-80 sm:h-96 md:h-[450px] rounded-2xl overflow-hidden border border-stone-200/90 shadow-md bg-stone-100">
          <iframe
            title="IIT Indore Campus Location Map"
            src="https://maps.google.com/maps?q=Indian+Institute+of+Technology+Indore,+Simrol,+Madhya+Pradesh+453552&t=&z=14&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full filter saturate-95 contrast-105"
          />
        </div>
      </div>

      {/* Horizontal divider rule after matter finishes - Strictly No Boxes */}
      <hr className="editorial-divider" />
    </div>
  );
};
