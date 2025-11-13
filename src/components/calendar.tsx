import React from 'react';
import './calendar.css';

interface CalendarProps {
  date: Date;
}

const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const Calendar: React.FC<CalendarProps> = ({ date }) => {
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const weeks: (number | null)[][] = [];
  let week: (number | null)[] = Array(firstDay).fill(null);

  for (let day = 1; day <= daysInMonth; day++) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  if (week.length > 0) weeks.push([...week, ...Array(7 - week.length).fill(null)]);

  return (
    <div className="calendar">
      <h3 className="month-year">
        {date.toLocaleString('default', { month: 'long' })} {year}
      </h3>
      <div className="calendar-grid">
        {daysOfWeek.map((d) => (
          <div key={d} className="day-header">{d}</div>
        ))}
        {weeks.flat().map((day, i) => {
          const isToday = day === date.getDate();
          return (
            <div key={i} className={`day-cell ${isToday ? 'highlight' : ''}`}>
              {day ?? ''}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
