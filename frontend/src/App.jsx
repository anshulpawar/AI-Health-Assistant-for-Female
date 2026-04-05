import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VibeCard from './components/VibeCard';
import StepsTracker from './components/StepsTracker';
import WaterTracker from './components/WaterTracker';
import SleepQuality from './components/SleepQuality';
import MoodChecker from './components/MoodChecker';
import SmartTips from './components/SmartTips';
import TrackerPage from './components/tracker/TrackerPage';
import VibePage from './components/vibe/VibePage';

function DashboardHome() {
  return (
    <>
      <div className="dashboard-grid">
        <div className="vibe-section">
          <VibeCard />
        </div>

        <div className="trackers-section">
          <StepsTracker />
          <WaterTracker />
        </div>

        <div className="sleep-section">
          <SleepQuality />
        </div>

        <div className="mood-section">
          <MoodChecker />
        </div>
      </div>

      <SmartTips />
    </>
  );
}

function ProfilePlaceholder() {
  return (
    <section className="route-placeholder float-hover">
      <div className="route-placeholder-emoji">👤</div>
      <h2>Your Profile</h2>
      <p>
        Profile tools are back in your old dashboard flow. Update your info, preferences, and goals from here.
      </p>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('radiant-theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('radiant-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((previousTheme) => (previousTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className="app-container">
      <Sidebar theme={theme} />

      <main className="main-content">
        <Header theme={theme} onToggleTheme={handleToggleTheme} />

        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/tracker" element={<TrackerPage />} />
          <Route path="/vibe" element={<VibePage />} />
          <Route path="/wellbeing" element={<VibePage />} />
          <Route path="/profile" element={<ProfilePlaceholder />} />
          <Route path="/login/*" element={<Navigate to="/" replace />} />
          <Route path="/signup/*" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
