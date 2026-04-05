import React, { useEffect, useState } from 'react';
import './StepsTracker.css';
import { Footprints } from 'lucide-react';

const StepsTracker = () => {
  const [fillWidth, setFillWidth] = useState(0);
  const steps = 8432;
  const percentage = 84;

  useEffect(() => {
    // Animate progress bar fill on load
    setTimeout(() => {
      setFillWidth(percentage);
    }, 150);
  }, []);

  return (
    <div className="steps-card float-hover">
      <div className="steps-header">
        <div className="steps-title-group">
          <Footprints size={20} color="var(--accent-green)" />
          <h4>Steps</h4>
        </div>
        <span className="steps-count">{steps.toLocaleString()}</span>
      </div>
      
      <div className="steps-progress-container">
        <div 
          className="steps-progress-bar" 
          style={{ width: `${fillWidth}%` }}
        />
      </div>
      <p className="steps-subtitle">{percentage}% of daily goal</p>
    </div>
  );
};

export default StepsTracker;
