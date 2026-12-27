import React, { useEffect, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  id?: string;
  value: string; // YYYY-MM-DD
  onChange: (val: string) => void;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export const CalendarDatePicker: React.FC<Props> = ({ id, value, onChange }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const hasValue = Boolean(value && /^\d{4}-\d{2}-\d{2}$/.test(value));
  const parsedParts = (hasValue ? value : '1998-05-15').split('-').map(Number);
  const selectedYear = parsedParts[0] || 1998;
  const selectedMonth = (parsedParts[1] || 5) - 1; // 0..11
  const selectedDay = parsedParts[2] || 15;

  const [viewYear, setViewYear] = useState(selectedYear);
  const [viewMonth, setViewMonth] = useState(selectedMonth);

  useEffect(() => {
    setViewYear(selectedYear);
    setViewMonth(selectedMonth);
  }, [selectedYear, selectedMonth]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();

  const years: number[] = [];
  for (let y = 2026; y >= 1940; y--) {
    years.push(y);
  }

  const handleSelectDay = (day: number) => {
    const mm = String(viewMonth + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    onChange(`${viewYear}-${mm}-${dd}`);
    setOpen(false);
  };

  const shiftMonth = (delta: number) => {
    let m = viewMonth + delta;
    let y = viewYear;
    if (m < 0) {
      m = 11;
      y -= 1;
    } else if (m > 11) {
      m = 0;
      y += 1;
    }
    setViewMonth(m);
    setViewYear(y);
  };

  const formattedDisplay = hasValue
    ? `${String(selectedDay).padStart(2, '0')} ${MONTH_NAMES[selectedMonth]} ${selectedYear}`
    : 'Select Date of Birth';

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <button
        id={id}
        type="button"
        className="input-box"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          textAlign: 'left',
          color: hasValue ? '#f8fafc' : '#7080a0',
        }}
      >
        <span>{formattedDisplay}</span>
        <Calendar size={17} color="#f5c451" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Calendar date picker"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            zIndex: 55,
            width: '100%',
            minWidth: 280,
            maxWidth: 330,
            background: '#131730',
            border: '1px solid rgba(245, 196, 81, 0.45)',
            borderRadius: 16,
            padding: 14,
            boxShadow: '0 18px 40px rgba(0, 0, 0, 0.6)',
          }}
        >
          {/* Month & Year Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 10 }}>
            <button
              type="button"
              className="icon-btn"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              style={{ padding: '6px 8px' }}
            >
              <ChevronLeft size={15} />
            </button>

            <div style={{ display: 'flex', gap: 6, flex: 1 }}>
              <select
                aria-label="Month"
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                style={{
                  flex: 1,
                  background: 'rgba(8,10,22,0.85)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#f8fafc',
                  borderRadius: 8,
                  padding: '5px 6px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                }}
              >
                {MONTH_NAMES.map((m, idx) => (
                  <option key={m} value={idx}>{m.slice(0, 3)}</option>
                ))}
              </select>

              <select
                aria-label="Year"
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                style={{
                  width: 78,
                  background: 'rgba(8,10,22,0.85)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#f5c451',
                  borderRadius: 8,
                  padding: '5px 6px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                }}
              >
                {years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              style={{ padding: '6px 8px' }}
            >
              <ChevronRight size={15} />
            </button>
          </div>

          {/* Weekday Headers */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center', marginBottom: 6 }}>
            {WEEKDAYS.map((w) => (
              <span key={w} style={{ fontSize: '0.72rem', color: '#7080a0', fontWeight: 700 }}>
                {w}
              </span>
            ))}
          </div>

          {/* Day Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {Array.from({ length: firstWeekday }, (_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const dayNum = i + 1;
              const isSelected =
                dayNum === selectedDay && viewMonth === selectedMonth && viewYear === selectedYear;

              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() => handleSelectDay(dayNum)}
                  style={{
                    padding: '7px 0',
                    borderRadius: 8,
                    border: isSelected ? '1px solid #f5c451' : '1px solid transparent',
                    background: isSelected ? 'rgba(245, 196, 81, 0.22)' : 'rgba(255, 255, 255, 0.04)',
                    color: isSelected ? '#f5c451' : '#e2e8f0',
                    fontSize: '0.82rem',
                    fontWeight: isSelected ? 700 : 500,
                    cursor: 'pointer',
                  }}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
