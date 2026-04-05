import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './CycleCalendar.css';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const CYCLE_LENGTH = 28;
const PERIOD_DURATION = 5;

const toDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const fromDateKey = (dateKey) => {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
};

function CycleCalendar({ periodDays, selectedDate, onTogglePeriodDay, onSelectDate }) {
  const [displayMonth, setDisplayMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [slideDirection, setSlideDirection] = useState('slide-left');
  const [animationKey, setAnimationKey] = useState(0);

  const todayKey = toDateKey(new Date());

  const predictionData = useMemo(() => {
    const sortedPeriodDays = [...periodDays].sort();
    const cycleAnchor =
      sortedPeriodDays.length > 0 ? fromDateKey(sortedPeriodDays[0]) : new Date();

    const predictedStartDate = new Date(cycleAnchor);
    predictedStartDate.setDate(predictedStartDate.getDate() + CYCLE_LENGTH);

    const predictedPeriodDays = new Set();
    for (let dayOffset = 0; dayOffset < PERIOD_DURATION; dayOffset += 1) {
      const nextDate = new Date(predictedStartDate);
      nextDate.setDate(predictedStartDate.getDate() + dayOffset);
      predictedPeriodDays.add(toDateKey(nextDate));
    }

    const ovulationDate = new Date(predictedStartDate);
    ovulationDate.setDate(predictedStartDate.getDate() - 14);

    const fertileDays = new Set();
    for (let dayOffset = -4; dayOffset <= 1; dayOffset += 1) {
      const fertileDate = new Date(ovulationDate);
      fertileDate.setDate(ovulationDate.getDate() + dayOffset);
      fertileDays.add(toDateKey(fertileDate));
    }

    return {
      predictedPeriodDays,
      fertileDays,
      ovulationDayKey: toDateKey(ovulationDate),
    };
  }, [periodDays]);

  const daysInCalendar = useMemo(() => {
    const year = displayMonth.getFullYear();
    const month = displayMonth.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const gridStartDate = new Date(year, month, 1 - firstDayOfMonth.getDay());

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(gridStartDate);
      date.setDate(gridStartDate.getDate() + index);
      return date;
    });
  }, [displayMonth]);

  const switchMonth = (direction) => {
    setSlideDirection(direction > 0 ? 'slide-left' : 'slide-right');
    setDisplayMonth((previousMonth) =>
      new Date(previousMonth.getFullYear(), previousMonth.getMonth() + direction, 1),
    );
    setAnimationKey((value) => value + 1);
  };

  const monthLabel = displayMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="cycle-calendar tracker-soft-card" aria-label="Cycle calendar">
      <div className="calendar-header">
        <div>
          <h3>Cycle Calendar</h3>
          <p>Tap any day to mark or unmark period days.</p>
        </div>

        <div className="month-nav-group" aria-label="Month navigation">
          <button
            type="button"
            className="month-nav-btn float-hover"
            onClick={() => switchMonth(-1)}
            aria-label="Previous month"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="month-label">{monthLabel}</span>
          <button
            type="button"
            className="month-nav-btn float-hover"
            onClick={() => switchMonth(1)}
            aria-label="Next month"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="calendar-weekdays-grid">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="weekday-pill">
            {weekday}
          </span>
        ))}
      </div>

      <div key={animationKey} className={`calendar-days-grid ${slideDirection}`}>
        {daysInCalendar.map((date) => {
          const dateKey = toDateKey(date);
          const isCurrentMonth = date.getMonth() === displayMonth.getMonth();
          const isSelectedDate = selectedDate === dateKey;
          const isPeriodDay = periodDays.includes(dateKey);
          const isPredictedDay = predictionData.predictedPeriodDays.has(dateKey) && !isPeriodDay;
          const isFertileDay = predictionData.fertileDays.has(dateKey);
          const isOvulationDay = predictionData.ovulationDayKey === dateKey;
          const isToday = todayKey === dateKey;

          const classNames = [
            'calendar-day',
            isCurrentMonth ? 'in-month' : 'out-month',
            isSelectedDate ? 'selected-day' : '',
            isPeriodDay ? 'period-day' : '',
            isPredictedDay ? 'predicted-day' : '',
            isFertileDay ? 'fertile-day' : '',
            isOvulationDay ? 'ovulation-day' : '',
            isToday ? 'today-day' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={dateKey}
              type="button"
              className={classNames}
              onClick={() => {
                if (!isCurrentMonth) {
                  return;
                }
                onSelectDate(dateKey);
                onTogglePeriodDay(dateKey);
              }}
              aria-label={`Calendar day ${date.getDate()}`}
            >
              <span className="day-number">{date.getDate()}</span>
              {isPeriodDay && <span className="period-dot" aria-hidden="true" />}
              {isFertileDay && <span className="fertile-icon" aria-hidden="true">🌿</span>}
              {isOvulationDay && <span className="ovulation-icon" aria-hidden="true">✨</span>}
              {isToday && <span className="today-dot" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <div className="calendar-legend" aria-label="Calendar legend">
        <span><strong>Period</strong> 🔴</span>
        <span><strong>Predicted</strong> 🩷</span>
        <span><strong>Fertile</strong> 🌿</span>
        <span><strong>Ovulation</strong> ✨</span>
      </div>
    </section>
  );
}

export default CycleCalendar;
