import React, { useMemo, useState } from 'react';
import './FlowLogger.css';

const FLOW_OPTIONS = [
  { key: 'light', label: 'Light', emoji: '🌸', tone: 'light-tone' },
  { key: 'medium', label: 'Medium', emoji: '💧', tone: 'medium-tone' },
  { key: 'heavy', label: 'Heavy', emoji: '🌊', tone: 'heavy-tone' },
];

const formatDateLabel = (dateKey) => {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
  });
};

function FlowLogger({ selectedDate, isActive, selectedFlow, onSelectFlow }) {
  const [pressedOption, setPressedOption] = useState('');

  const selectedFlowData = useMemo(
    () => FLOW_OPTIONS.find((option) => option.key === selectedFlow),
    [selectedFlow],
  );

  const handleOptionClick = (flowKey) => {
    if (!isActive) {
      return;
    }

    onSelectFlow(flowKey);
    setPressedOption(flowKey);
    setTimeout(() => setPressedOption(''), 160);
  };

  return (
    <section className="flow-logger tracker-soft-card" aria-label="Flow intensity logger">
      <h3>How&apos;s your flow today? 🩸</h3>
      <p className="flow-date-label">{formatDateLabel(selectedDate)}</p>

      {!isActive && (
        <p className="flow-empty-state">
          Select a calendar date and mark it as a period day to log flow intensity.
        </p>
      )}

      <div className="flow-options" role="group" aria-label="Flow options">
        {FLOW_OPTIONS.map((option) => (
          <button
            key={option.key}
            type="button"
            disabled={!isActive}
            className={[
              'flow-option',
              option.tone,
              selectedFlow === option.key ? 'selected' : '',
              pressedOption === option.key ? 'pressed' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => handleOptionClick(option.key)}
          >
            <span>{option.label}</span>
            <span aria-hidden="true">{option.emoji}</span>
          </button>
        ))}
      </div>

      <div className={`flow-wave-shell ${isActive ? 'active' : 'inactive'}`}>
        <svg className={`flow-wave-svg ${selectedFlow || 'light'}`} viewBox="0 0 120 28" aria-hidden="true">
          <path
            className="wave-fill"
            d="M0 18 C10 10, 20 26, 30 18 C40 10, 50 26, 60 18 C70 10, 80 26, 90 18 C100 10, 110 26, 120 18 L120 28 L0 28 Z"
          />
        </svg>

        <p className="flow-wave-caption">
          {selectedFlowData ? `${selectedFlowData.label} flow logged` : 'Choose a flow level to log your day'}
        </p>
      </div>
    </section>
  );
}

export default FlowLogger;
