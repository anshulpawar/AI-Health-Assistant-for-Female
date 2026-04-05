import React from 'react';
import './VibeCard.css';
import { Sun } from 'lucide-react';

const VibeCard = () => {
  return (
    <div className="vibe-card float-hover">
      <div className="vibe-card-inner">
        <div className="vibe-header">
          <span className="vibe-label">Today's Vibe</span>
          <Sun className="vibe-icon" size={24} color="var(--sun-color)" />
        </div>
        
        <h3 className="vibe-quote">
          "The universe is in no hurry. Neither am I."
        </h3>
        
        <div className="vibe-footer">
          <div className="lotus-avatar">
             <span role="img" aria-label="lotus">🪷</span>
          </div>
          <p className="vibe-message">Keep manifesting your peace, Maya.</p>
        </div>
      </div>
    </div>
  );
};

export default VibeCard;
