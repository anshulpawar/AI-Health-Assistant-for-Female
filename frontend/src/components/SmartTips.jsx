import React from 'react';
import './SmartTips.css';
import { Moon, Droplets } from 'lucide-react';

const SmartTips = () => {
  return (
    <div className="smart-tips-section">
      <h3 className="section-title">Smart Tips for You 🌿</h3>
      
      <div className="tips-grid">
        {/* Tip Card 1 */}
        <div className="tip-card float-hover">
          <div className="tip-icon-wrapper teal-bg">
            <Moon size={24} color="var(--accent-green)" />
          </div>
          <div className="tip-content">
            <h4>Sleep is the best meditation. 🌙</h4>
            <p>Try going to bed 20 minutes earlier tonight to improve your restorative sleep phase.</p>
          </div>
        </div>

        {/* Tip Card 2 */}
        <div className="tip-card float-hover">
          <div className="tip-icon-wrapper pink-bg">
            <Droplets size={24} color="var(--accent-purple)" />
          </div>
          <div className="tip-content">
            <h4>Keep it up! 🌸</h4>
            <p>You're halfway to your hydration goal. Drinking a glass of water now boosts metabolism.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartTips;
