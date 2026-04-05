import React, { useEffect, useState } from 'react';
import './WaterTracker.css';
import { Droplet } from 'lucide-react';

const WaterTracker = () => {
  const [offset, setOffset] = useState(251); // 2 * pi * r (r=40)
  const percentage = 48; // 48% progress

  useEffect(() => {
    // Animate to proper offset on load
    const targetOffset = 251 - (251 * percentage) / 100;
    setTimeout(() => {
      setOffset(targetOffset);
    }, 100);
  }, []);

  return (
    <div className="water-card float-hover">
      <div className="water-info">
        <div className="water-header">
          <Droplet size={20} color="var(--water-icon)" fill="var(--water-icon-fill)" />
          <h4>Water</h4>
        </div>
        <p className="water-volume">1200ml</p>
        <p className="water-goal">Goal: 2500ml</p>
      </div>

      <div className="water-chart">
        <svg
          className="progress-ring"
          width="100"
          height="100"
        >
          {/* Background circle */}
          <circle
            className="progress-ring-bg"
            stroke="var(--water-ring-track)"
            strokeWidth="10"
            fill="transparent"
            r="40"
            cx="50"
            cy="50"
          />
          {/* Progress circle */}
          <circle
            className="progress-ring-fg"
            stroke="url(#water-gradient)"
            strokeWidth="10"
            strokeLinecap="round"
            fill="transparent"
            r="40"
            cx="50"
            cy="50"
            style={{ strokeDashoffset: offset }}
          />
          
          <defs>
            <linearGradient id="water-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--water-gradient-start)" />
              <stop offset="100%" stopColor="var(--water-gradient-end)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="chart-center">
          <span className="percentage">{percentage}%</span>
        </div>
      </div>
    </div>
  );
};

export default WaterTracker;
