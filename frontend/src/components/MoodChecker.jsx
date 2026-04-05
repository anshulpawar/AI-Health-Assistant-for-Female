import React, { useState } from 'react';
import './MoodChecker.css';

const MoodChecker = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  const symptoms = ['Cramps', 'Headache', 'Fatigue', 'Mood Swings', 'Bloating'];

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const handleAiCheck = () => {
    console.log('Checking with AI for symptoms:', selectedSymptoms);
  };

  return (
    <div className="mood-card float-hover">
      <h3 className="mood-title">How are you feeling today?</h3>
      
      <div className="symptoms-container">
        {symptoms.map((symptom) => (
          <button
            key={symptom}
            className={`symptom-pill float-hover ${
              selectedSymptoms.includes(symptom) ? 'selected' : ''
            }`}
            onClick={() => toggleSymptom(symptom)}
          >
            {symptom}
          </button>
        ))}
      </div>

      <button className="ai-check-btn float-hover" onClick={handleAiCheck}>
        Check with AI ✨
      </button>
    </div>
  );
};

export default MoodChecker;
