import React, { useState } from 'react';
import { constitutionalProvisions } from '../data/content';
import { Search, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TextReveal } from '../components/TextReveal';

const HIGHLIGHT_KEYWORDS = [
  "संघ की राजभाषा हिंदी और लिपि देवनागरी होगी",
  "भारतीय अंकों का अंतर्राष्ट्रीय रूप",
  "संघ की राजभाषा",
  "मातृ-भाषा",
  "मातृभाषा",
  "देवनागरी रूप",
  "देवनागरी",
  "पंद्रह वर्ष",
  "पच्चीस वर्ष",
  "चालीस वर्ष",
  "भाग 17",
];

const renderHighlightedText = (text: string) => {
  const regex = new RegExp(`(${HIGHLIGHT_KEYWORDS.join('|')})`, 'g');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    HIGHLIGHT_KEYWORDS.includes(part) ? (
      <strong key={i} className="text-[#801818] font-bold">
        {part}
      </strong>
    ) : (
      part
    )
  );
};

export const ProvisionsRoute: React.FC = () => {
  const [selectedChapter, setSelectedChapter] = useState('chapter-1');
  const [searchQuery, setSearchQuery] = useState('');

  const currentChapter = constitutionalProvisions.find(
    (c) => c.chapterId === selectedChapter
  ) || constitutionalProvisions[0];

  const filteredArticles = searchQuery.trim() === ''
    ? currentChapter.articles
    : constitutionalProvisions
        .flatMap((c) => c.articles)
        .filter(
          (a) =>
            a.article.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.content.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase()))
        );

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
        <span className="text-sm uppercase tracking-widest text-[#801818] font-bold">
          विधिक एवं संवैधानिक आधार
        </span>
        {/* Main Heading - Font 1 with TextReveal */}
        <TextReveal
          text="राजभाषा संबंधी संवैधानिक प्रावधान"
          as="h1"
          staggerDelay={0.07}
          duration={0.75}
          className="font-heading-main text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#1c1917] mt-2 block"
        />
        {/* Sub-heading - Font 2 with TextReveal */}
        <TextReveal
          text="भारत के संविधान के भाग-17 (अनुच्छेद 343 से 351) तथा संसद व विधानमंडलों में प्रयुक्त भाषा के प्रमुख उपबंध"
          as="p"
          staggerDelay={0.05}
          duration={0.75}
          className="font-heading-sub text-xl sm:text-2xl md:text-3xl text-stone-700 mt-3 font-semibold block"
        />
      </div>

      {/* Search Input - Clean minimal underline input, No Box */}
      <div className="mb-8 flex items-center gap-3.5 pb-2.5 border-b-2 border-[#E2DBD0] max-w-lg">
        <Search className="w-5 h-5 text-stone-400 flex-shrink-0" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="अनुच्छेद या विषय खोजें (उदा. 343, देवनागरी, संघ)..."
          className="w-full bg-transparent text-base sm:text-lg font-matter-text text-stone-900 placeholder-stone-400 focus:outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="text-sm font-medium text-stone-500 hover:text-stone-900 cursor-pointer"
          >
            साफ करें
          </button>
        )}
      </div>

      {/* Chapter Selection Underline Tabs - Strictly No Boxes */}
      {searchQuery.trim() === '' && (
        <div className="flex items-center gap-8 overflow-x-auto pb-4 mb-10 border-b border-[#E2DBD0] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {constitutionalProvisions.map((ch) => (
            <button
              key={ch.chapterId}
              onClick={() => setSelectedChapter(ch.chapterId)}
              className={`whitespace-nowrap pb-2.5 text-base sm:text-lg md:text-xl font-heading-sub transition-all relative cursor-pointer ${
                selectedChapter === ch.chapterId
                  ? 'text-[#801818] font-bold border-b-2 border-[#801818]'
                  : 'text-stone-500 hover:text-stone-900 font-semibold'
              }`}
            >
              {ch.chapterTitle}
            </button>
          ))}
        </div>
      )}

      {/* Articles Display - Editorial Typographic Flow, Strictly No Boxes */}
      <div className="space-y-14">
        {filteredArticles.length === 0 ? (
          <div className="py-12 text-center text-stone-500 text-lg font-matter-text">
            आपकी खोज से संबंधित कोई संवैधानिक अनुच्छेद नहीं मिला।
          </div>
        ) : (
          filteredArticles.map((item, idx) => (
            <article key={idx} className="pb-10 border-b border-[#E2DBD0] last:border-b-0">
              
              {/* Article Badge & Title - Font 2 */}
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-5">
                <span className="font-heading-sub text-3xl sm:text-4xl md:text-5xl font-bold text-[#801818]">
                  {item.article}
                </span>
                <span className="font-heading-sub text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900">
                  : {item.title}
                </span>
                <span className="text-sm sm:text-base text-stone-500 font-matter-text sm:ml-auto">
                  {item.chapter}
                </span>
              </div>

              {/* Full Article Content - Font 3 */}
              <div className="space-y-4 pl-0 sm:pl-3 text-left">
                {item.content.map((paragraph, pIdx) => (
                  <p 
                    key={pIdx} 
                    className="font-matter-text text-stone-900 text-xl sm:text-2xl md:text-[27px] leading-[1.85] text-left"
                  >
                    {renderHighlightedText(paragraph)}
                  </p>
                ))}
              </div>

            </article>
          ))
        )}
      </div>

      {/* Horizontal divider rule after matter finishes - Strictly No Boxes */}
      <hr className="editorial-divider" />
    </div>
  );
};
