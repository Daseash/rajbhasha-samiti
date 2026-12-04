import React, { useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion';

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'] as const;

const toDevanagariDigits = (num: number): string =>
  String(num)
    .split('')
    .map((ch) => DEVANAGARI_DIGITS[Number(ch)] ?? ch)
    .join('');

/**
 * Skiper95 - Scroll progress 003
 * A Vertical scroll progress indicator with animated percentage display that follows scroll position,
 * featuring smooth clip-path animations and visual feedback.
 * 
 * Recreated with exact styling from skiper-ui.com/v1/skiper95 (@skiper-ui/skiper95).
 */
export const Skiper95: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { scrollYProgress } = useScroll();
  
  // Smooth spring physics matching Skiper UI
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
    restDelta: 0.001,
  });

  const [percentage, setPercentage] = useState(0);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    setPercentage(Math.round(latest * 100));
  });

  // Total ruler height: 120px (balanced size; explicit px avoids root font-size rem scaling drift)
  const clipPath = useTransform(smoothProgress, (val) => {
    const bottomInset = Math.max(0, Math.min(100, 100 - val * 100));
    return `inset(0px 0px ${bottomInset}% 0px)`;
  });

  const translateY = useTransform(smoothProgress, (val) => {
    return `translateY(${val * 119}px)`;
  });

  return (
    <div
      className={`fixed left-1.5 sm:left-2.5 xl:left-4 top-[88px] sm:top-[92px] z-40 hidden sm:flex h-[120px] w-3 flex-col items-center justify-center pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <div className="relative h-full w-full">
        {/* Unfilled Base Tick Marks */}
        <div
          className="absolute inset-0 text-stone-400"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, currentColor 0, currentColor 1px, transparent 1px, transparent 5px)',
            opacity: 0.22,
          }}
        />

        {/* Filled Active Tick Marks with Smooth Clip-Path */}
        <motion.div
          className="absolute inset-0 text-[#801818]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, #801818 0, #801818 1px, transparent 1px, transparent 5px)',
            clipPath,
          }}
        />
      </div>

      {/* Floating Active Progress Line & Percentage Display */}
      <motion.div
        className="bg-[#801818] text-[#801818] absolute left-0 top-0 flex h-px w-4 sm:w-5 items-center justify-center text-xs font-semibold tracking-tight"
        style={{ transform: translateY }}
      >
        <span className="absolute -right-1 translate-x-full tabular-nums font-matter-text text-[11px] sm:text-xs font-bold text-[#801818]">
          {toDevanagariDigits(percentage)}
        </span>
      </motion.div>
    </div>
  );
};

export default Skiper95;

