import React from 'react';
import { 
  patronMember,
  convenerMember,
  activeMembers,
  adminOfficers,
  formerOfficers, 
  formerConveners, 
  formerMembers 
} from '../data/content';
import { CommitteeMemberCard } from '../components/CommitteeMemberCard';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TextReveal } from '../components/TextReveal';

export const CommitteeRoute: React.FC = () => {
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
      <div className="mb-14">
        <span className="text-xs sm:text-sm uppercase tracking-widest text-[#801818] font-bold">
          प्रशासनिक संरचना
        </span>
        <TextReveal
          text="राजभाषा समिति"
          as="h1"
          staggerDelay={0.07}
          duration={0.75}
          className="font-heading-main text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#1c1917] mt-2 block"
        />
        <TextReveal
          text="संस्थान में संघ की राजभाषा नीति के सुगम एवं प्रभावी क्रियान्वयन हेतु गठित समिति"
          as="p"
          staggerDelay={0.05}
          duration={0.75}
          className="font-heading-sub text-lg sm:text-2xl text-stone-600 mt-2 font-semibold max-w-3xl block"
        />
      </div>

      <div className="space-y-16">
        
        {/* 1. मुख्य संरक्षक (Chief Patron) */}
        <div id="patron" className="scroll-mt-24">
          <div className="mb-6 pb-3 border-b-2 border-[#E2DBD0]">
            <span className="text-xs uppercase tracking-wider text-stone-500 font-bold block">
              संस्थान नेतृत्व
            </span>
            <h2 className="font-heading-sub text-2xl sm:text-3xl md:text-4xl font-bold text-[#1c1917]">
              मुख्य संरक्षक
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-sm sm:max-w-none">
            <CommitteeMemberCard member={patronMember} priority={true} />
          </div>
        </div>

        {/* 2. समिति संयोजक (Convener) */}
        <div id="convener" className="scroll-mt-24">
          <div className="mb-6 pb-3 border-b-2 border-[#E2DBD0]">
            <span className="text-xs uppercase tracking-wider text-stone-500 font-bold block">
              समिति समन्वय
            </span>
            <h2 className="font-heading-sub text-2xl sm:text-3xl md:text-4xl font-bold text-[#1c1917]">
              समिति संयोजक
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-sm sm:max-w-none">
            <CommitteeMemberCard member={convenerMember} />
          </div>
        </div>

        {/* 3. समिति सदस्य (Committee Members) */}
        <div id="members" className="scroll-mt-24">
          <div className="mb-6 pb-3 border-b-2 border-[#E2DBD0]">
            <span className="text-xs uppercase tracking-wider text-stone-500 font-bold block">
              समिति सदस्य
            </span>
            <h2 className="font-heading-sub text-2xl sm:text-3xl md:text-4xl font-bold text-[#1c1917]">
              समिति सदस्य
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {activeMembers.map((member, idx) => (
              <CommitteeMemberCard key={idx} member={member} priority={idx === 0} />
            ))}
          </div>
        </div>

        {/* 4. प्रशासनिक अधिकारी एवं सदस्य सचिव (Administrative Officers & Secretary) */}
        <div id="admin" className="scroll-mt-24">
          <div className="mb-6 pb-3 border-b-2 border-[#E2DBD0]">
            <span className="text-xs uppercase tracking-wider text-stone-500 font-bold block">
              प्रशासनिक निष्पादन
            </span>
            <h2 className="font-heading-sub text-2xl sm:text-3xl md:text-4xl font-bold text-[#1c1917]">
              प्रशासनिक अधिकारी एवं सदस्य सचिव
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {adminOfficers.map((member, idx) => (
              <CommitteeMemberCard key={idx} member={member} />
            ))}
          </div>
        </div>

        {/* 5. पूर्व पदाधिकारी एवं पूर्व सदस्य (Former Members & Officers) */}
        <div id="former" className="scroll-mt-24 pt-6">
          <div className="mb-8 pb-3 border-b-2 border-[#E2DBD0]">
            <span className="text-xs uppercase tracking-wider text-stone-500 font-bold block">
              ऐतिहासिक योगदान
            </span>
            <h2 className="font-heading-sub text-2xl sm:text-3xl md:text-4xl font-bold text-[#1c1917]">
              पूर्व पदाधिकारी एवं पूर्व सदस्य
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {/* पूर्व राजभाषा अधिकारी */}
            <div>
              <h3 className="font-heading-sub text-xl sm:text-2xl font-bold text-[#801818] pb-2 border-b border-[#E2DBD0] mb-4">
                पूर्व राजभाषा अधिकारी
              </h3>
              <ul className="space-y-3 font-matter-text text-lg sm:text-xl text-stone-800">
                {formerOfficers.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#801818] font-bold">›</span>
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* पूर्व संयोजक */}
            <div>
              <h3 className="font-heading-sub text-xl sm:text-2xl font-bold text-[#801818] pb-2 border-b border-[#E2DBD0] mb-4">
                पूर्व संयोजक
              </h3>
              <ul className="space-y-3 font-matter-text text-lg sm:text-xl text-stone-800">
                {formerConveners.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#801818] font-bold">›</span>
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* पूर्व सदस्य */}
            <div>
              <h3 className="font-heading-sub text-xl sm:text-2xl font-bold text-[#801818] pb-2 border-b border-[#E2DBD0] mb-4">
                पूर्व सदस्य
              </h3>
              <ul className="space-y-2.5 font-matter-text text-lg sm:text-xl text-stone-800">
                {formerMembers.map((name, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-stone-400 font-bold">›</span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>

      {/* Horizontal divider rule after matter finishes */}
      <hr className="editorial-divider" />
    </div>
  );
};
