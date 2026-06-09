import { useState } from 'react';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Calendar component
 * Props:
 *   - markedDates: Array of { date: Date, type: 'period'|'fertile'|'ovulation'|'checkup' }
 *   - onDayClick: fn(date)
 */
export default function Calendar({ markedDates = [], onDayClick }) {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const MONTH_NAMES = [
    'January','February','March','April','May','June',
    'July','August','September','October','November','December',
  ];

  const getMarkType = (day) => {
    const d = new Date(year, month, day);
    const mark = markedDates.find(
      (m) => new Date(m.date).toDateString() === d.toDateString()
    );
    return mark?.type || null;
  };

  const typeColors = {
    period:    { bg: 'rgba(251,113,133,0.25)', border: '#fb7185', dot: '#fb7185' },
    fertile:   { bg: 'rgba(52,211,153,0.2)',   border: '#34d399', dot: '#34d399' },
    ovulation: { bg: 'rgba(251,191,36,0.2)',   border: '#fbbf24', dot: '#fbbf24' },
    checkup:   { bg: 'rgba(192,132,252,0.2)',  border: '#c084fc', dot: '#c084fc' },
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isToday = (day) =>
    day && today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;

  return (
    <div style={{
      background: 'var(--grad-card)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius)',
      padding: '1.5rem',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <button
          id="cal-prev-month"
          onClick={prevMonth}
          style={{ background: 'none', border: 'none', color: 'var(--color-text)', cursor: 'pointer', fontSize: '1.2rem' }}
          aria-label="Previous month"
        >←</button>
        <span style={{ fontWeight: 700, fontSize: '1rem' }}>
          {MONTH_NAMES[month]} {year}
        </span>
        <button
          id="cal-next-month"
          onClick={nextMonth}
          style={{ background: 'none', border: 'none', color: 'var(--color-text)', cursor: 'pointer', fontSize: '1.2rem' }}
          aria-label="Next month"
        >→</button>
      </div>

      {/* Day headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '0.5rem' }}>
        {DAYS.map((d) => (
          <div key={d} style={{ textAlign: 'center', fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', padding: '0.25rem 0' }}>
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
        {cells.map((day, i) => {
          const mark = day ? getMarkType(day) : null;
          const colors = mark ? typeColors[mark] : null;
          return (
            <button
              key={i}
              id={day ? `cal-day-${day}` : undefined}
              onClick={() => day && onDayClick?.(new Date(year, month, day))}
              disabled={!day}
              style={{
                aspectRatio: '1',
                border: colors ? `1.5px solid ${colors.border}` : isToday(day) ? '1.5px solid var(--color-primary)' : '1px solid transparent',
                borderRadius: '8px',
                background: colors ? colors.bg : isToday(day) ? 'rgba(192,132,252,0.1)' : 'transparent',
                color: isToday(day) ? 'var(--color-primary)' : 'var(--color-text)',
                cursor: day ? 'pointer' : 'default',
                fontSize: '0.85rem',
                fontWeight: isToday(day) ? 700 : 400,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative',
                transition: 'all 0.15s',
              }}
              aria-label={day ? `Day ${day}${mark ? ` - ${mark}` : ''}` : undefined}
            >
              {day}
              {mark && (
                <span style={{
                  position: 'absolute', bottom: '3px', left: '50%',
                  transform: 'translateX(-50%)',
                  width: '4px', height: '4px', borderRadius: '50%',
                  background: colors.dot,
                }}/>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem', justifyContent: 'center' }}>
        {Object.entries(typeColors).map(([type, c]) => (
          <div key={type} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: c.dot, display: 'block' }}/>
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </div>
        ))}
      </div>
    </div>
  );
}
