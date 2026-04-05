import React from 'react';
import './MoodPicker.css';

const MOODS = [
  {
    key: 'happy',
    emoji: '😊',
    label: 'Happy',
    descriptor: 'Radiant',
  },
  {
    key: 'anxious',
    emoji: '😰',
    label: 'Anxious',
    descriptor: 'On edge',
  },
  {
    key: 'tired',
    emoji: '😴',
    label: 'Tired',
    descriptor: 'Drained',
  },
  {
    key: 'sad',
    emoji: '😢',
    label: 'Sad',
    descriptor: 'Heavy',
  },
  {
    key: 'pumped',
    emoji: '🔥',
    label: 'Pumped',
    descriptor: 'Unstoppable',
  },
  {
    key: 'meh',
    emoji: '😑',
    label: 'Meh',
    descriptor: 'Just existing',
  },
];

const createRipple = (event) => {
  const moodCard = event.currentTarget;
  const ripple = document.createElement('span');
  const cardBounds = moodCard.getBoundingClientRect();

  ripple.className = 'mood-ripple';
  ripple.style.left = `${event.clientX - cardBounds.left}px`;
  ripple.style.top = `${event.clientY - cardBounds.top}px`;

  moodCard.appendChild(ripple);
  setTimeout(() => ripple.remove(), 550);
};

function MoodPicker({ selectedMood, onMoodChange }) {
  const handleMoodClick = (event, moodKey) => {
    createRipple(event);
    onMoodChange(moodKey);
  };

  return (
    <section className="mood-picker vibe-card" aria-label="Mood picker">
      <h3>How are you vibing today? 🌈</h3>

      <div className="mood-grid" role="group" aria-label="Mood options">
        {MOODS.map((mood) => {
          const isSelected = mood.key === selectedMood;

          return (
            <button
              key={mood.key}
              type="button"
              className={[
                'mood-card',
                `mood-${mood.key}`,
                isSelected ? 'selected' : 'unselected',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={(event) => handleMoodClick(event, mood.key)}
            >
              <span className="mood-emoji" aria-hidden="true">{mood.emoji}</span>
              <span className="mood-label">{mood.label}</span>
              <span className="mood-descriptor">{mood.descriptor}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default MoodPicker;
