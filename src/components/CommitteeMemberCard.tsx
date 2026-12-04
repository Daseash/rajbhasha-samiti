import React from 'react';
import { CommitteeMember } from '../data/content';

interface CommitteeMemberCardProps {
  member: CommitteeMember;
  priority?: boolean;
}

export const CommitteeMemberCard: React.FC<CommitteeMemberCardProps> = ({ member, priority = false }) => {
  const hasPhoto = Boolean(member.photo);

  return (
    <div
      tabIndex={0}
      className="group relative aspect-[4/5] sm:aspect-square w-full overflow-hidden rounded-2xl border border-stone-200/90 bg-stone-100 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.08)] hover:shadow-[0_24px_48px_-12px_rgba(128,24,24,0.28),0_12px_24px_-8px_rgba(0,0,0,0.12)] hover:border-[#801818]/60 transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:scale-[1.02] focus:outline-none cursor-pointer transform-gpu will-change-transform"
    >
      {hasPhoto ? (
        <>
          <picture className="h-full w-full">
            {member.photo?.endsWith('.webp') && (
              <source srcSet={member.photo} type="image/webp" />
            )}
            <img
              src={member.photo}
              alt={member.name}
              loading={priority ? "eager" : "lazy"}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108 filter contrast-105"
            />
          </picture>
          
          {/* Bottom Info Overlay: Hidden initially, slides up on hover */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-white via-white/95 to-transparent pt-14 pb-3.5 px-4 sm:pb-4 sm:px-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 pointer-events-none">
            <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#801818] mb-0.5 font-sub-heading">
              {member.role}
            </span>
            <h4 className="font-heading-sub text-base sm:text-lg md:text-xl font-bold tracking-tight text-stone-900 leading-snug">
              {member.name}
            </h4>
            {member.department && (
              <p className="mt-0.5 text-xs sm:text-sm font-matter-text text-stone-600 leading-snug line-clamp-2">
                {member.department}
              </p>
            )}
          </div>
        </>
      ) : (
        /* Typographic Member Card without any generic icon */
        <div className="h-full w-full bg-gradient-to-b from-stone-50 via-white to-stone-100/80 p-5 sm:p-6 flex flex-col justify-between border-t-2 border-[#801818]/40">
          <div>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#801818] font-sub-heading block mb-2">
              {member.role}
            </span>
            <h4 className="font-heading-main text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
              {member.name}
            </h4>
          </div>

          {member.department && (
            <div className="pt-3 border-t border-stone-200">
              <p className="text-xs sm:text-sm font-matter-text text-stone-600 leading-relaxed">
                {member.department}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
