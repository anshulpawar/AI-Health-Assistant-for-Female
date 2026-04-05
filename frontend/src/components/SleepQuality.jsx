import React, { useEffect, useState } from 'react';
import './SleepQuality.css';
import { Moon } from 'lucide-react';

const SleepQuality = () => {
  const [animate, setAnimate] = useState(false);
  
  // Example weekly data (Monday-Sunday)
  const weeklyData = [
    { day: 'M', value: 65 },
    { day: 'T', value: 80 },
    { day: 'W', value: 75 },
    { day: 'T', value: 90 },
    { day: 'F', value: 50 },
    { day: 'S', value: 95 },
    { day: 'S', value: 85 },
  ];

  useEffect(() => {
    // Trigger the bar chart animation after a short delay
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="sleep-card float-hover">
      <div className="sleep-header-row">
        <div className="sleep-info">
          <div className="sleep-title">
            <Moon size={20} color="var(--accent-purple)" fill="var(--moon-fill)" />
            <h4>Sleep Quality</h4>
          </div>
          <p className="sleep-value">7.5 hrs</p>
          <p className="sleep-subtitle">Deep & Restorative</p>
        </div>
      </div>

      <div className="sleep-chart">
        {weeklyData.map((data, index) => (
          <div key={index} className="bar-wrapper">
            <div className="bar-bg">
              <div 
                className={`bar-fill ${animate ? 'animate' : ''} ${index === 5 ? 'active-day' : ''}`}
                style={{ 
                  height: animate ? `${data.value}%` : '0%',
                  transitionDelay: `${index * 0.1}s` 
                }}
              />
            </div>
            <span className="bar-label">{data.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SleepQuality;
