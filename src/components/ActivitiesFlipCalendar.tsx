import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronUp, ChevronDown, ArrowUpRight } from 'lucide-react';
import { yearlyActivities } from '../data/content';

interface CalendarEventEntry {
  id: string;
  title: string;
  dateEnglish: string;
  yearNum: number;
  monthIndex: number; // 0-11
  monthYearEnglish: string;
  spanStart?: number;
  spanEnd?: number;
}

const WEEKDAYS_HI = ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'] as const;

const EVENT_CALENDAR_META: Record<
  string,
  Omit<CalendarEventEntry, 'id' | 'title'>
> = {
  'event-2026-2': {
    dateEnglish: '17 Sep – 19 Oct 2026',
    yearNum: 2026,
    monthIndex: 9,
    monthYearEnglish: 'October 2026 (17 Sep – 19 Oct)',
    spanStart: 1,
    spanEnd: 19,
  },
  'event-2026-1': {
    dateEnglish: '5–6 January 2026',
    yearNum: 2026,
    monthIndex: 0,
    monthYearEnglish: 'January 2026',
    spanStart: 5,
    spanEnd: 6,
  },
  'event-2025-8': {
    dateEnglish: '6 October 2025',
    yearNum: 2025,
    monthIndex: 9,
    monthYearEnglish: 'October 2025',
    spanStart: 6,
    spanEnd: 6,
  },
  'event-2025-7': {
    dateEnglish: '16–29 September 2025',
    yearNum: 2025,
    monthIndex: 8,
    monthYearEnglish: 'September 2025',
    spanStart: 16,
    spanEnd: 29,
  },
  'event-2025-6': {
    dateEnglish: '16–29 September 2025',
    yearNum: 2025,
    monthIndex: 8,
    monthYearEnglish: 'September 2025',
    spanStart: 16,
    spanEnd: 29,
  },
  'event-2025-5': {
    dateEnglish: '26 June 2025',
    yearNum: 2025,
    monthIndex: 5,
    monthYearEnglish: 'June 2025',
    spanStart: 26,
    spanEnd: 26,
  },
  'event-2025-4': {
    dateEnglish: 'Year 2025',
    yearNum: 2025,
    monthIndex: 0,
    monthYearEnglish: 'Year 2025',
  },
  'event-2025-3': {
    dateEnglish: '11 June 2025',
    yearNum: 2025,
    monthIndex: 5,
    monthYearEnglish: 'June 2025',
    spanStart: 11,
    spanEnd: 11,
  },
  'event-2025-2': {
    dateEnglish: '4 April 2025',
    yearNum: 2025,
    monthIndex: 3,
    monthYearEnglish: 'April 2025',
    spanStart: 4,
    spanEnd: 4,
  },
  'event-2025-1': {
    dateEnglish: '10 January 2025',
    yearNum: 2025,
    monthIndex: 0,
    monthYearEnglish: 'January 2025',
    spanStart: 10,
    spanEnd: 10,
  },
  'event-2024-3': {
    dateEnglish: '2–3 December 2024',
    yearNum: 2024,
    monthIndex: 11,
    monthYearEnglish: 'December 2024',
    spanStart: 2,
    spanEnd: 3,
  },
  'event-2024-2': {
    dateEnglish: '17–27 September 2024',
    yearNum: 2024,
    monthIndex: 8,
    monthYearEnglish: 'September 2024',
    spanStart: 17,
    spanEnd: 27,
  },
  'event-2024-1': {
    dateEnglish: '10 January 2024',
    yearNum: 2024,
    monthIndex: 0,
    monthYearEnglish: 'January 2024',
    spanStart: 10,
    spanEnd: 10,
  },
  'event-2023-2': {
    dateEnglish: '14–29 September 2023',
    yearNum: 2023,
    monthIndex: 8,
    monthYearEnglish: 'September 2023',
    spanStart: 14,
    spanEnd: 29,
  },
  'event-2023-1': {
    dateEnglish: '4 August 2023',
    yearNum: 2023,
    monthIndex: 7,
    monthYearEnglish: 'August 2023',
    spanStart: 4,
    spanEnd: 4,
  },
};

const CALENDAR_ENTRIES: CalendarEventEntry[] = yearlyActivities.flatMap((group) =>
  [...group.events].reverse().map((ev) => {
    const meta = EVENT_CALENDAR_META[ev.id] || {
      dateEnglish: group.year,
      yearNum: Number(group.year),
      monthIndex: 0,
      monthYearEnglish: group.year,
    };
    return {
      id: ev.id,
      title: ev.title,
      ...meta,
    };
  })
);

function buildMonthSlots(yearNum: number, monthIndex: number): (number | null)[] {
  const firstJsDay = new Date(yearNum, monthIndex, 1).getDay(); // 0=Sun..6=Sat
  const mondayOffset = (firstJsDay + 6) % 7; // 0=Mon..6=Sun
  const daysInMonth = new Date(yearNum, monthIndex + 1, 0).getDate();
  const totalCells = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;

  const cells: (number | null)[] = [];
  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - mondayOffset + 1;
    cells.push(dayNum >= 1 && dayNum <= daysInMonth ? dayNum : null);
  }
  return cells;
}

export const ActivitiesFlipCalendar: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % CALENDAR_ENTRIES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const entry = CALENDAR_ENTRIES[index];
  const cells = buildMonthSlots(entry.yearNum, entry.monthIndex);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev - 1 + CALENDAR_ENTRIES.length) % CALENDAR_ENTRIES.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % CALENDAR_ENTRIES.length);
  };

  const handleOpenActivity = () => {
    navigate(`/activities#${entry.id}`);
  };

  return (
    <div
      className="w-full max-w-[360px] self-center lg:self-end select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle Top Prompt */}
      <div className="flex items-center justify-between text-[10px] font-latin-clean text-stone-500 font-bold mb-1.5 px-1">
        <span className="font-matter-text">गतिविधि पंचांग (क्लिक करें)</span>
        <span className="tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(CALENDAR_ENTRIES.length).padStart(2, '0')}
        </span>
      </div>

      {/* Flip-Book Perspective Frame */}
      <div className="relative" style={{ perspective: '1100px' }}>
        {/* Stacked Paper Desk Calendar Base */}
        <div className="relative bg-white rounded-xl border border-stone-200/90 shadow-[0_16px_36px_-10px_rgba(28,25,23,0.26),0_3px_0_0_#e7e1d6,0_6px_0_0_#d8d0c3] overflow-hidden">
          {/* Spiral Binding Header */}
          <div className="bg-[#801818] px-3 py-1.5 flex items-center justify-between text-white relative">
            {/* Spiral Holes */}
            <div className="absolute -top-0.5 inset-x-7 flex justify-between pointer-events-none">
              {[0, 1, 2, 3, 4, 5].map((ring) => (
                <span
                  key={ring}
                  className="w-2 h-2.5 rounded-b-full bg-stone-200 border border-stone-400/60 shadow-inner block"
                />
              ))}
            </div>

            <div className="pt-1">
              <span className="font-latin-clean text-xs sm:text-sm font-bold tracking-wide block">
                {entry.monthYearEnglish}
              </span>
            </div>

            {/* Manual Flip Up/Down Controls */}
            <div className="flex items-center gap-0.5 pt-0.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Activity"
                className="p-0.5 rounded hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Activity"
                className="p-0.5 rounded hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Flip-Book Animated Page Area (Down-to-Top Flip) */}
          <div className="relative overflow-hidden bg-[#FFFDF9]" style={{ transformStyle: 'preserve-3d' }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={entry.id}
                initial={{
                  rotateX: -32,
                  y: 22,
                  opacity: 0,
                  transformOrigin: 'top center',
                }}
                animate={{
                  rotateX: 0,
                  y: 0,
                  opacity: 1,
                  transformOrigin: 'top center',
                }}
                exit={{
                  rotateX: 88,
                  y: -14,
                  opacity: 0,
                  transformOrigin: 'top center',
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={handleOpenActivity}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenActivity();
                  }
                }}
                className="p-2.5 sm:p-3 cursor-pointer group focus:outline-none flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-3"
                title={`${entry.title} (${entry.dateEnglish})`}
              >
                {/* Left Side: Blank-Day Calendar Grid with Full Date Span Highlighted in English */}
                <div className="w-full sm:w-[172px] shrink-0">
                  {/* Weekday Header Row */}
                  <div className="grid grid-cols-7 gap-0.5 text-center mb-1 pb-1 border-b border-stone-200/80">
                    {WEEKDAYS_HI.map((d) => (
                      <span
                        key={d}
                        className="text-[8.5px] font-matter-text font-bold text-stone-500"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  {/* Day Grid: All non-event days blank; ALL dates inside span highlighted */}
                  <div className="grid grid-cols-7 gap-0.5">
                    {cells.map((day, i) => {
                      const isHighlighted =
                        day !== null &&
                        entry.spanStart !== undefined &&
                        entry.spanEnd !== undefined &&
                        day >= entry.spanStart &&
                        day <= entry.spanEnd;

                      return (
                        <div
                          key={i}
                          className={`h-5 rounded-[3px] flex items-center justify-center text-[10px] font-latin-clean tabular-nums transition-colors ${
                            day === null
                              ? 'bg-transparent'
                              : isHighlighted
                              ? 'bg-[#801818] text-white font-bold shadow-xs group-hover:bg-[#641111]'
                              : 'bg-stone-100/75 text-transparent'
                          }`}
                        >
                          {isHighlighted && day !== null ? day : ''}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Side (Beside Calendar): English Date + Event Name */}
                <div className="flex-1 sm:border-l border-t sm:border-t-0 border-stone-200/80 pt-2 sm:pt-0 sm:pl-2.5 flex flex-col justify-between min-w-0">
                  <div>
                    <span className="font-latin-clean text-[10px] font-bold text-[#801818] block">
                      {entry.dateEnglish}
                    </span>
                    <p className="font-heading-sub text-xs sm:text-[13px] font-bold text-stone-900 group-hover:text-[#801818] transition-colors leading-snug mt-0.5">
                      {entry.title}
                    </p>
                  </div>

                  <div className="mt-2 flex items-center gap-1 text-[10px] font-matter-text font-semibold text-stone-500 group-hover:text-[#801818] transition-colors">
                    <span>विवरण देखें</span>
                    <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
