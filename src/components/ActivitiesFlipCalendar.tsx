import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronUp, ChevronDown, ArrowUpRight } from 'lucide-react';
import { yearlyActivities } from '../data/content';

interface CalendarEventEntry {
  id: string;
  title: string;
  dateLabel: string;
  yearNum: number;
  monthIndex: number; // 0-11
  monthYearHindi: string;
  highlightDays: number[]; // exact active day numbers to render on the blank calendar grid
  rangeStart?: number;
  rangeEnd?: number;
}

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'] as const;
const toDevanagari = (n: number, pad = 1): string =>
  String(n)
    .padStart(pad, '0')
    .split('')
    .map((c) => DEVANAGARI_DIGITS[Number(c)] ?? c)
    .join('');

const WEEKDAYS_HI = ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'] as const;

const EVENT_CALENDAR_META: Record<
  string,
  Omit<CalendarEventEntry, 'id' | 'title' | 'dateLabel'>
> = {
  'event-2026-2': {
    yearNum: 2026,
    monthIndex: 9,
    monthYearHindi: 'सितंबर – अक्टूबर २०२६',
    highlightDays: [19],
  },
  'event-2026-1': {
    yearNum: 2026,
    monthIndex: 0,
    monthYearHindi: 'जनवरी २०२६',
    highlightDays: [5, 6],
  },
  'event-2025-8': {
    yearNum: 2025,
    monthIndex: 9,
    monthYearHindi: 'अक्टूबर २०२५',
    highlightDays: [6],
  },
  'event-2025-7': {
    yearNum: 2025,
    monthIndex: 8,
    monthYearHindi: 'सितंबर २०२५',
    highlightDays: [16, 29],
    rangeStart: 16,
    rangeEnd: 29,
  },
  'event-2025-6': {
    yearNum: 2025,
    monthIndex: 8,
    monthYearHindi: 'सितंबर २०२५',
    highlightDays: [16, 29],
    rangeStart: 16,
    rangeEnd: 29,
  },
  'event-2025-5': {
    yearNum: 2025,
    monthIndex: 5,
    monthYearHindi: 'जून २०२५',
    highlightDays: [26],
  },
  'event-2025-4': {
    yearNum: 2025,
    monthIndex: 0,
    monthYearHindi: 'वर्ष २०२५',
    highlightDays: [],
  },
  'event-2025-3': {
    yearNum: 2025,
    monthIndex: 5,
    monthYearHindi: 'जून २०२५',
    highlightDays: [11],
  },
  'event-2025-2': {
    yearNum: 2025,
    monthIndex: 3,
    monthYearHindi: 'अप्रैल २०२५',
    highlightDays: [4],
  },
  'event-2025-1': {
    yearNum: 2025,
    monthIndex: 0,
    monthYearHindi: 'जनवरी २०२५',
    highlightDays: [10],
  },
  'event-2024-3': {
    yearNum: 2024,
    monthIndex: 11,
    monthYearHindi: 'दिसंबर २०२४',
    highlightDays: [2, 3],
  },
  'event-2024-2': {
    yearNum: 2024,
    monthIndex: 8,
    monthYearHindi: 'सितंबर २०२४',
    highlightDays: [17, 27],
    rangeStart: 17,
    rangeEnd: 27,
  },
  'event-2024-1': {
    yearNum: 2024,
    monthIndex: 0,
    monthYearHindi: 'जनवरी २०२४',
    highlightDays: [10],
  },
  'event-2023-2': {
    yearNum: 2023,
    monthIndex: 8,
    monthYearHindi: 'सितंबर २०२३',
    highlightDays: [14, 29],
    rangeStart: 14,
    rangeEnd: 29,
  },
  'event-2023-1': {
    yearNum: 2023,
    monthIndex: 7,
    monthYearHindi: 'अगस्त २०२३',
    highlightDays: [4],
  },
};

// Build chronological / newest-first rotation list matching yearlyActivities
const CALENDAR_ENTRIES: CalendarEventEntry[] = yearlyActivities.flatMap((group) =>
  [...group.events].reverse().map((ev) => {
    const meta = EVENT_CALENDAR_META[ev.id] || {
      yearNum: Number(group.year),
      monthIndex: 0,
      monthYearHindi: group.yearHindi,
      highlightDays: [],
    };
    return {
      id: ev.id,
      title: ev.title,
      dateLabel: ev.date,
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
      className="w-72 sm:w-80 self-center lg:self-end select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle Top Prompt */}
      <div className="flex items-center justify-between text-[11px] font-mono text-stone-500 font-bold mb-2 px-1">
        <span>गतिविधि पंचांग (क्लिक करें)</span>
        <span>
          {toDevanagari(index + 1, 2)} / {toDevanagari(CALENDAR_ENTRIES.length, 2)}
        </span>
      </div>

      {/* Flip-Book Perspective Frame */}
      <div
        className="relative"
        style={{ perspective: '1100px' }}
      >
        {/* Stacked Paper Desk Calendar Base */}
        <div className="relative bg-white rounded-xl border border-stone-200/90 shadow-[0_20px_45px_-12px_rgba(28,25,23,0.28),0_4px_0_0_#e7e1d6,0_8px_0_0_#d8d0c3] overflow-hidden">
          {/* Spiral Binding Rings Strip */}
          <div className="bg-[#801818] px-4 py-2.5 flex items-center justify-between text-white relative">
            {/* Spiral Holes */}
            <div className="absolute -top-1 inset-x-6 flex justify-between pointer-events-none">
              {[0, 1, 2, 3, 4, 5].map((ring) => (
                <span
                  key={ring}
                  className="w-2.5 h-3.5 rounded-b-full bg-stone-200 border border-stone-400/60 shadow-inner block"
                />
              ))}
            </div>

            <div className="pt-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-red-100/90 block">
                आयोजन तिथि
              </span>
              <span className="font-heading-sub text-base sm:text-lg font-bold tracking-wide">
                {entry.monthYearHindi}
              </span>
            </div>

            {/* Manual Flip Up/Down Controls */}
            <div className="flex items-center gap-1 pt-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="पिछली गतिविधि"
                className="p-1 rounded hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="अगली गतिविधि"
                className="p-1 rounded hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Flip-Book Animated Page Area (Bottom-to-Top Flip) */}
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
                className="p-4 cursor-pointer group focus:outline-none"
                title={`${entry.title} — विवरण देखने के लिए क्लिक करें`}
              >
                {/* Weekday Header Row (Kept Consistent) */}
                <div className="grid grid-cols-7 gap-1 text-center mb-1.5 pb-1.5 border-b border-stone-200/80">
                  {WEEKDAYS_HI.map((d) => (
                    <span
                      key={d}
                      className="text-[10px] font-matter-text font-bold text-stone-500"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                {/* Calendar Grid: Non-event days left cleanly blank; ONLY event dates shown */}
                <div className="grid grid-cols-7 gap-1 mb-3.5">
                  {cells.map((day, i) => {
                    const isActive = day !== null && entry.highlightDays.includes(day);
                    const isInRange =
                      day !== null &&
                      entry.rangeStart !== undefined &&
                      entry.rangeEnd !== undefined &&
                      day >= entry.rangeStart &&
                      day <= entry.rangeEnd;

                    return (
                      <div
                        key={i}
                        className={`h-6 rounded flex items-center justify-center text-[11px] font-matter-text transition-colors ${
                          day === null
                            ? 'bg-transparent'
                            : isActive
                            ? 'bg-[#801818] text-white font-bold shadow-xs group-hover:bg-[#641111]'
                            : isInRange
                            ? 'bg-[#801818]/12 text-transparent'
                            : 'bg-stone-100/75 text-transparent'
                        }`}
                      >
                        {isActive && day !== null ? toDevanagari(day) : ''}
                      </div>
                    );
                  })}
                </div>

                {/* Clickable Activity Date & Name */}
                <div className="pt-2.5 border-t border-stone-200/90 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[11px] font-matter-text font-bold text-[#801818] block">
                      {entry.dateLabel}
                    </span>
                    <p className="font-heading-sub text-sm sm:text-[15px] font-bold text-stone-900 group-hover:text-[#801818] transition-colors leading-snug line-clamp-2 mt-0.5">
                      {entry.title}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-[#801818] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
