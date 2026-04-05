import React, { useState } from 'react';
import './SymptomTags.css';

const SYMPTOMS = [
  { label: '😣 Cramps', tone: 'pain' },
  { label: '🤰 Bloating', tone: 'body' },
  { label: '😢 Mood Swings', tone: 'mood' },
  { label: '🌤️ Skin Breakouts', tone: 'skin' },
  { label: '😴 Fatigue', tone: 'energy' },
  { label: '🤯 Headache', tone: 'pain' },
  { label: '🥵 Hot Flashes', tone: 'body' },
  { label: '💤 Insomnia', tone: 'energy' },
  { label: '🍫 Cravings', tone: 'mood' },
  { label: '💪 Back Pain', tone: 'pain' },
  { label: '🤢 Nausea', tone: 'body' },
  { label: '❤️ Breast Tenderness', tone: 'body' },
];

const readableDate = (dateKey) => {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });
};

function SymptomTags({ selectedDate, selectedSymptoms, onToggleSymptom, onSaveLog }) {
  const [pressedTag, setPressedTag] = useState('');

  const handleToggle = (label) => {
    onToggleSymptom(label);
    setPressedTag(label);
    setTimeout(() => setPressedTag(''), 160);
  };

  return (
    <section className="symptom-tags tracker-soft-card" aria-label="Symptom logger">
      <h3>Log today&apos;s symptoms 🌸</h3>
      <p className="symptom-date-label">{readableDate(selectedDate)}</p>

      <div className="symptom-grid" role="group" aria-label="Symptom tags">
        {SYMPTOMS.map((symptom) => {
          const isSelected = selectedSymptoms.includes(symptom.label);

          return (
            <button
              key={symptom.label}
              type="button"
              className={[
                'symptom-pill-tag',
                `tone-${symptom.tone}`,
                isSelected ? 'selected' : '',
                pressedTag === symptom.label ? 'pressed' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => handleToggle(symptom.label)}
            >
              {symptom.label}
            </button>
          );
        })}
      </div>

      <button type="button" className="save-log-button" onClick={onSaveLog}>
        Save Today&apos;s Log ✨
      </button>
    </section>
  );
}

export default SymptomTags;
