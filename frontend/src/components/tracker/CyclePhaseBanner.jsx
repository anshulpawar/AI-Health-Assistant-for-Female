import React from 'react';
import './CyclePhaseBanner.css';

const getPhaseContent = (cycleDay) => {
  if (cycleDay <= 5) {
    return {
      id: 'menstrual',
      icon: '🌺',
      title: 'Menstrual Phase',
      insight: 'Your body is resetting. Slow and gentle is enough today.',
      chips: [
        { label: 'What to expect', value: 'Lower energy, need more rest', emoji: '🛌' },
        { label: 'Food tips', value: 'Iron-rich meals and warm soups 🥗', emoji: '🍲' },
        { label: 'Mood forecast', value: 'Reflective and inward', emoji: '🌙' },
        { label: 'Self-care', value: 'Heat pad, naps, soft movement', emoji: '🧘‍♀️' },
      ],
    };
  }

  if (cycleDay <= 13) {
    return {
      id: 'follicular',
      icon: '🌿',
      title: 'Follicular Phase',
      insight: 'Energy is rising and motivation starts to bloom.',
      chips: [
        { label: 'What to expect', value: 'Mental clarity and creativity', emoji: '💡' },
        { label: 'Food tips', value: 'Fresh greens and lean proteins', emoji: '🥗' },
        { label: 'Mood forecast', value: 'Social & optimistic 😊', emoji: '😊' },
        { label: 'Self-care', value: 'Try new routines and walks', emoji: '🚶‍♀️' },
      ],
    };
  }

  if (cycleDay === 14) {
    return {
      id: 'ovulation',
      icon: '✨',
      title: 'Ovulation Phase',
      insight: 'You may feel your brightest and most expressive now.',
      chips: [
        { label: 'What to expect', value: 'Confidence and peak energy', emoji: '⚡' },
        { label: 'Food tips', value: 'Hydration + colorful fruits', emoji: '🍓' },
        { label: 'Mood forecast', value: 'Open-hearted and connected', emoji: '💞' },
        { label: 'Self-care', value: 'Light cardio, joyful plans', emoji: '💃' },
      ],
    };
  }

  return {
    id: 'luteal',
    icon: '🍂',
    title: 'Luteal Phase',
    insight: 'Protect your energy and stay grounded with gentle rhythms.',
    chips: [
      { label: 'What to expect', value: 'Energy dips and deeper focus', emoji: '🌾' },
      { label: 'Food tips', value: 'Magnesium-rich snacks and fiber', emoji: '🥜' },
      { label: 'Mood forecast', value: 'More sensitive, seek calm', emoji: '🫶' },
      { label: 'Self-care', value: 'Stretching, journaling, early sleep', emoji: '📓' },
    ],
  };
};

function CyclePhaseBanner({ cycleDay }) {
  const phase = getPhaseContent(cycleDay);

  return (
    <section className={`cycle-phase-banner phase-${phase.id} tracker-soft-card`}>
      <div className="phase-top-row">
        <div className="phase-title-wrap">
          <span className="phase-icon" aria-hidden="true">{phase.icon}</span>
          <div>
            <h2>{phase.title}</h2>
            <p>Cycle Day {cycleDay}</p>
          </div>
        </div>

        <p className="phase-insight">{phase.insight}</p>
      </div>

      <div className="phase-chip-grid">
        {phase.chips.map((chip) => (
          <article key={chip.label} className="phase-chip">
            <p className="chip-title">{chip.label}</p>
            <p className="chip-value">{chip.emoji} {chip.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CyclePhaseBanner;
