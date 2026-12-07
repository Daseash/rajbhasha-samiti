import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronUp, ChevronDown, ArrowUpRight } from 'lucide-react';
import { yearlyActivities } from '../data/content';

interface CalendarSubEvent {
  id: string;
  title: string;
  dateEnglish: string;
}

interface CalendarMonthEntry {
  key: string;
  yearNum: number;
  monthIndex: number; // 0-11
  monthYearEnglish: string;
  highlightDays: number[];
  events: CalendarSubEvent[];
}

const WEEKDAYS_HI = ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'] as const;

const range = (start: number, end: number): number[] =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

// Year-wise unique months that actually have events (2026 -> 2025 -> 2024 -> 2023)
const BASE_EVENT_MONTH_SHEETS: CalendarMonthEntry[] = [
  // === 2026 ===
  {
    key: '2026-01',
    yearNum: 2026,
    monthIndex: 0,
    monthYearEnglish: 'January 2026',
    highlightDays: [5, 6],
    events: [
      {
        id: 'event-2026-1',
        dateEnglish: '5–6 Jan 2026',
        title: 'तकनीकी हिंदी संगोष्ठी – 2025',
      },
    ],
  },
  {
    key: '2026-10',
    yearNum: 2026,
    monthIndex: 9,
    monthYearEnglish: 'October 2026',
    highlightDays: range(1, 19),
    events: [
      {
        id: 'event-2026-2',
        dateEnglish: '17 Sep – 19 Oct 2026',
        title: 'हिंदी माह–2026',
      },
    ],
  },

  // === 2025 ===
  {
    key: '2025-01',
    yearNum: 2025,
    monthIndex: 0,
    monthYearEnglish: 'January 2025',
    highlightDays: [10],
    events: [
      {
        id: 'event-2025-1',
        dateEnglish: '10 Jan 2025',
        title: 'विश्व हिंदी दिवस – 2025',
      },
    ],
  },
  {
    key: '2025-04',
    yearNum: 2025,
    monthIndex: 3,
    monthYearEnglish: 'April 2025',
    highlightDays: [4],
    events: [
      {
        id: 'event-2025-2',
        dateEnglish: '4 Apr 2025',
        title: 'संस्थान राजभाषा कार्यशाला – 2025',
      },
    ],
  },
  {
    key: '2025-06',
    yearNum: 2025,
    monthIndex: 5,
    monthYearEnglish: 'June 2025',
    highlightDays: [11, 26],
    events: [
      {
        id: 'event-2025-3',
        dateEnglish: '11 Jun 2025',
        title: 'काव्य पाठ प्रतियोगिता (स्वरचित)',
      },
      {
        id: 'event-2025-5',
        dateEnglish: '26 Jun 2025',
        title: 'राजभाषा विभाग स्वर्ण जयंती समारोह',
      },
    ],
  },
  {
    key: '2025-09',
    yearNum: 2025,
    monthIndex: 8,
    monthYearEnglish: 'September 2025',
    highlightDays: range(16, 29),
    events: [
      {
        id: 'event-2025-6',
        dateEnglish: '16–29 Sep 2025',
        title: 'हिंदी पखवाड़ा–2025',
      },
      {
        id: 'event-2025-7',
        dateEnglish: 'Sep 2025',
        title: '‘भारती: काव्य सम्मेलन’ एवं कार्यशाला',
      },
    ],
  },
  {
    key: '2025-10',
    yearNum: 2025,
    monthIndex: 9,
    monthYearEnglish: 'October 2025',
    highlightDays: [6],
    events: [
      {
        id: 'event-2025-8',
        dateEnglish: '6 Oct 2025',
        title: 'संसदीय राजभाषा समिति प्रदर्शनी एवं बैठक',
      },
    ],
  },

  // === 2024 ===
  {
    key: '2024-01',
    yearNum: 2024,
    monthIndex: 0,
    monthYearEnglish: 'January 2024',
    highlightDays: [10],
    events: [
      {
        id: 'event-2024-1',
        dateEnglish: '10 Jan 2024',
        title: 'विश्व हिंदी दिवस – 2024',
      },
    ],
  },
  {
    key: '2024-09',
    yearNum: 2024,
    monthIndex: 8,
    monthYearEnglish: 'September 2024',
    highlightDays: range(17, 27),
    events: [
      {
        id: 'event-2024-2',
        dateEnglish: '17–27 Sep 2024',
        title: 'हिंदी पखवाड़ा – 2024',
      },
    ],
  },
  {
    key: '2024-12',
    yearNum: 2024,
    monthIndex: 11,
    monthYearEnglish: 'December 2024',
    highlightDays: [2, 3],
    events: [
      {
        id: 'event-2024-3',
        dateEnglish: '2–3 Dec 2024',
        title: 'तकनीकी हिंदी संगोष्ठी – 2024',
      },
    ],
  },

  // === 2023 ===
  {
    key: '2023-08',
    yearNum: 2023,
    monthIndex: 7,
    monthYearEnglish: 'August 2023',
    highlightDays: [4],
    events: [
      {
        id: 'event-2023-1',
        dateEnglish: '4 Aug 2023',
        title: 'राजभाषा कार्यान्वयन प्रशिक्षण',
      },
    ],
  },
  {
    key: '2023-09',
    yearNum: 2023,
    monthIndex: 8,
    monthYearEnglish: 'September 2023',
    highlightDays: range(14, 29),
    events: [
      {
        id: 'event-2023-2',
        dateEnglish: '14–29 Sep 2023',
        title: 'हिंदी पखवाड़ा – 2023',
      },
    ],
  },
];

const ENGLISH_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

const HINDI_MONTH_PATTERNS: Array<{ monthIndex: number; patterns: string[] }> = [
  { monthIndex: 0, patterns: ['जनवरी', 'jan'] },
  { monthIndex: 1, patterns: ['फरवरी', 'फ़रवरी', 'feb'] },
  { monthIndex: 2, patterns: ['मार्च', 'mar'] },
  { monthIndex: 3, patterns: ['अप्रैल', 'apr'] },
  { monthIndex: 4, patterns: ['मई', 'may'] },
  { monthIndex: 5, patterns: ['जून', 'jun'] },
  { monthIndex: 6, patterns: ['जुलाई', 'jul'] },
  { monthIndex: 7, patterns: ['अगस्त', 'aug'] },
  { monthIndex: 8, patterns: ['सितंबर', 'सितम्बर', 'sep'] },
  { monthIndex: 9, patterns: ['अक्टूबर', 'अक्तूबर', 'oct'] },
  { monthIndex: 10, patterns: ['नवंबर', 'नवम्बर', 'nov'] },
  { monthIndex: 11, patterns: ['दिसंबर', 'दिसम्बर', 'dec'] },
];

const toAsciiDigits = (s: string) =>
  s.replace(/[०-९]/g, (ch) => String('०१२३४५६७८९'.indexOf(ch)));

function parseMonthAndDays(dateStr: string): { monthIndex: number; days: number[] } {
  const normalized = toAsciiDigits(dateStr).toLowerCase();
  let monthIndex = 8; // Default to September (Hindi Diwas / Pakhwada month)
  for (const entry of HINDI_MONTH_PATTERNS) {
    if (entry.patterns.some((p) => normalized.includes(p))) {
      monthIndex = entry.monthIndex;
    }
  }
  const rangeMatch = normalized.match(/(\d{1,2})\s*[–—-]\s*(\d{1,2})/);
  if (rangeMatch) {
    const start = Math.max(1, Math.min(31, Number(rangeMatch[1])));
    const end = Math.max(start, Math.min(31, Number(rangeMatch[2])));
    return { monthIndex, days: range(start, end) };
  }
  const singleMatch = normalized.match(/\b(\d{1,2})\b/);
  if (singleMatch) {
    const d = Number(singleMatch[1]);
    if (d >= 1 && d <= 31) return { monthIndex, days: [d] };
  }
  return { monthIndex, days: [] };
}

function buildEventMonthSheets(): CalendarMonthEntry[] {
  const sheets: CalendarMonthEntry[] = BASE_EVENT_MONTH_SHEETS.map((s) => ({
    ...s,
    highlightDays: [...s.highlightDays],
    events: [...s.events],
  }));
  const knownEventIds = new Set(sheets.flatMap((s) => s.events.map((e) => e.id)));

  for (const group of yearlyActivities) {
    const yearNum = Number(toAsciiDigits(group.year));
    if (!Number.isFinite(yearNum) || yearNum < 2000) continue;

    for (const ev of group.events) {
      if (knownEventIds.has(ev.id)) continue;
      const { monthIndex, days } = parseMonthAndDays(ev.date || '');
      const key = `${yearNum}-${String(monthIndex + 1).padStart(2, '0')}`;
      let sheet = sheets.find((s) => s.key === key);
      if (!sheet) {
        sheet = {
          key,
          yearNum,
          monthIndex,
          monthYearEnglish: `${ENGLISH_MONTHS[monthIndex]} ${yearNum}`,
          highlightDays: [],
          events: [],
        };
        sheets.push(sheet);
      }
      for (const d of days) {
        if (!sheet.highlightDays.includes(d)) sheet.highlightDays.push(d);
      }
      sheet.events.push({
        id: ev.id,
        title: ev.title,
        dateEnglish: ev.date,
      });
    }
  }

  return sheets.sort((a, b) =>
    a.yearNum !== b.yearNum ? b.yearNum - a.yearNum : a.monthIndex - b.monthIndex
  );
}

const EVENT_MONTH_SHEETS = buildEventMonthSheets();
const YEARS = Array.from(new Set(EVENT_MONTH_SHEETS.map((s) => s.yearNum))).sort((a, b) => b - a);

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
      setIndex((prev) => (prev + 1) % EVENT_MONTH_SHEETS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const entry = EVENT_MONTH_SHEETS[index];
  const cells = buildMonthSlots(entry.yearNum, entry.monthIndex);

  const handleSelectYear = (year: number) => {
    const firstIdx = EVENT_MONTH_SHEETS.findIndex((m) => m.yearNum === year);
    if (firstIdx !== -1) setIndex(firstIdx);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev - 1 + EVENT_MONTH_SHEETS.length) % EVENT_MONTH_SHEETS.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % EVENT_MONTH_SHEETS.length);
  };

  return (
    <div
      className="w-full max-w-[360px] self-center lg:self-end select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Top Row: Year-Wise Selector Pills + Sheet Counter */}
      <div className="flex items-center justify-between gap-2 mb-1.5 px-0.5">
        <div className="flex items-center gap-1" role="tablist" aria-label="Event Years">
          {YEARS.map((yr) => {
            const isActive = entry.yearNum === yr;
            return (
              <button
                key={yr}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectYear(yr)}
                className={`font-latin-clean text-[10.5px] font-bold px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#801818] text-white'
                    : 'text-stone-500 hover:text-stone-900 hover:bg-stone-200/70'
                }`}
              >
                {yr}
              </button>
            );
          })}
        </div>

        <span className="font-latin-clean text-[10px] text-stone-500 font-bold tabular-nums">
          {String(index + 1).padStart(2, '0')} / {String(EVENT_MONTH_SHEETS.length).padStart(2, '0')}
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
                aria-label="Previous Event Month"
                className="p-0.5 rounded hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Event Month"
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
                key={entry.key}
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
                className="p-2.5 sm:p-3 flex flex-col sm:flex-row items-stretch gap-2.5 sm:gap-3"
              >
                {/* Left Side: Blank-Day Calendar Grid with Event Date Span Highlighted in English */}
                <div
                  onClick={() => navigate(`/activities#${entry.events[0].id}`)}
                  className="w-full sm:w-[172px] shrink-0 cursor-pointer"
                >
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

                  {/* Day Grid: All non-event days blank; ALL event dates highlighted */}
                  <div className="grid grid-cols-7 gap-0.5">
                    {cells.map((day, i) => {
                      const isHighlighted =
                        day !== null && entry.highlightDays.includes(day);

                      return (
                        <div
                          key={i}
                          className={`h-5 rounded-[3px] flex items-center justify-center text-[10px] font-latin-clean tabular-nums transition-colors ${
                            day === null
                              ? 'bg-transparent'
                              : isHighlighted
                              ? 'bg-[#801818] text-white font-bold shadow-xs hover:bg-[#641111]'
                              : 'bg-stone-100/75 text-transparent'
                          }`}
                        >
                          {isHighlighted && day !== null ? day : ''}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Side (Beside Calendar): Event Date + Name (Each Clickable) */}
                <div className="flex-1 sm:border-l border-t sm:border-t-0 border-stone-200/80 pt-2 sm:pt-0 sm:pl-2.5 flex flex-col justify-center gap-2 min-w-0">
                  {entry.events.map((ev, evIdx) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => navigate(`/activities#${ev.id}`)}
                      className={`text-left group cursor-pointer focus:outline-none w-full ${
                        evIdx > 0 ? 'pt-2 border-t border-stone-200/70' : ''
                      }`}
                      title={`${ev.title} (${ev.dateEnglish})`}
                    >
                      <div className="flex items-start justify-between gap-1">
                        <span className="font-latin-clean text-[10px] font-bold text-[#801818] block">
                          {ev.dateEnglish}
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-stone-400 group-hover:text-[#801818] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5" />
                      </div>
                      <p className="font-heading-sub text-xs sm:text-[13px] font-bold text-stone-900 group-hover:text-[#801818] transition-colors leading-snug mt-0.5">
                        {ev.title}
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
