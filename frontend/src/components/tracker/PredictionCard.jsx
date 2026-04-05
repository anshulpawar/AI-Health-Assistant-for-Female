import React, { useEffect, useMemo, useState } from 'react';
import './PredictionCard.css';

const addDays = (date, daysToAdd) => {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + daysToAdd);
  return nextDate;
};

const formatDateShort = (date) =>
  date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

function PredictionCard({ cycleDay, cycleLength, periodDuration }) {
  const daysUntilNextPeriod = Math.max(cycleLength - cycleDay + 1, 0);
  const daysUntilOvulation = cycleDay <= 14 ? 14 - cycleDay : cycleLength - cycleDay + 14;
  const daysUntilFertile = Math.max(daysUntilOvulation - 4, 0);

  const nextPeriodDate = useMemo(() => addDays(new Date(), daysUntilNextPeriod), [daysUntilNextPeriod]);
  const fertileWindowStart = useMemo(() => addDays(new Date(), daysUntilFertile), [daysUntilFertile]);
  const fertileWindowEnd = useMemo(() => addDays(fertileWindowStart, 5), [fertileWindowStart]);

  const [animatedPeriodDays, setAnimatedPeriodDays] = useState(0);
  const [animatedFertileDays, setAnimatedFertileDays] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 24;

    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;

      setAnimatedPeriodDays(Math.round(daysUntilNextPeriod * progress));
      setAnimatedFertileDays(Math.round(daysUntilFertile * progress));

      if (frame >= totalFrames) {
        clearInterval(timer);
      }
    }, 28);

    return () => clearInterval(timer);
  }, [daysUntilNextPeriod, daysUntilFertile]);

  return (
    <section className="prediction-card tracker-soft-card" aria-label="Cycle predictions">
      <h3>Cycle Predictions 🔮</h3>

      <div className="prediction-grid">
        <article className="prediction-block next-period float-hover">
          <p className="prediction-title">Next Period 🩸</p>
          <p className="prediction-date">{formatDateShort(nextPeriodDate)}</p>
          <p className="prediction-countdown">in {animatedPeriodDays} days</p>
          <progress className="prediction-progress" value={cycleDay} max={cycleLength} />
        </article>

        <article className="prediction-block fertile-window float-hover">
          <p className="prediction-title">Fertile Window 🌿</p>
          <p className="prediction-date">
            {formatDateShort(fertileWindowStart)} - {formatDateShort(fertileWindowEnd)}
          </p>
          <p className="prediction-countdown">in {animatedFertileDays} days</p>
          <progress className="prediction-progress" value={cycleDay} max={cycleLength} />
        </article>
      </div>

      <p className="prediction-meta">
        Cycle Length: {cycleLength} days 🔄 | Period Duration: {periodDuration} days
      </p>
    </section>
  );
}

export default PredictionCard;
