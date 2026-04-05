import React, { useEffect, useMemo, useState } from 'react';
import './VibePage.css';
import MoodPicker from './MoodPicker';
import SpotifyEmbed from './SpotifyEmbed';
import DailyQuote from './DailyQuote';
import WellnessPrompts from './WellnessPrompts';
import HealthArticles from './HealthArticles';

const MOOD_BANNER_CONTENT = {
  happy: {
    message: 'You\'re glowing today, Maya! ☀️',
    support: 'Let this joy flow through your body and your day.',
  },
  anxious: {
    message: 'You are safe here. One breath at a time 💜',
    support: 'Slow things down and anchor in tiny moments of calm.',
  },
  tired: {
    message: 'You deserve softness and rest today 🌙',
    support: 'Gentle routines can restore your spark little by little.',
  },
  sad: {
    message: 'It\'s okay to feel low. We\'ve got you 💜',
    support: 'Your feelings are valid, and healing can be tender.',
  },
  pumped: {
    message: 'Your energy is electric today, queen 🔥',
    support: 'Channel that momentum into movement and joy.',
  },
  meh: {
    message: 'You don\'t have to be "on" all the time 🌿',
    support: 'Steady, simple care is still beautiful progress.',
  },
};

function VibePage() {
  // Mood is lifted here so all child sections react consistently.
  const [selectedMood, setSelectedMood] = useState('happy');
  const [bannerAnimationKey, setBannerAnimationKey] = useState(0);

  useEffect(() => {
    setBannerAnimationKey((previousKey) => previousKey + 1);
  }, [selectedMood]);

  const bannerContent = useMemo(() => MOOD_BANNER_CONTENT[selectedMood], [selectedMood]);

  return (
    <section className={`vibe-page mood-${selectedMood}`} aria-label="Vibe and wellbeing page">
      <div className="vibe-bg-orb orb-one" aria-hidden="true" />
      <div className="vibe-bg-orb orb-two" aria-hidden="true" />
      <div className="vibe-bg-orb orb-three" aria-hidden="true" />
      <div className="vibe-bg-orb orb-four" aria-hidden="true" />

      <header className="vibe-page-header fade-slide-up delay-1">
        <h1>Your Vibe &amp; Wellbeing ✨</h1>
        <p>How you feel matters. Let&apos;s take care of your whole self today 💜</p>
      </header>

      <article
        key={`banner-${bannerAnimationKey}`}
        className={`mood-banner banner-${selectedMood} fade-slide-down`}
        aria-live="polite"
      >
        <h2>{bannerContent.message}</h2>
        <p>{bannerContent.support}</p>
      </article>

      <div className="vibe-main-grid">
        <div className="vibe-grid-left fade-slide-up delay-2">
          <MoodPicker selectedMood={selectedMood} onMoodChange={setSelectedMood} />
          <SpotifyEmbed mood={selectedMood} />
        </div>

        <div className="vibe-grid-right fade-slide-up delay-3">
          <DailyQuote mood={selectedMood} />
          <WellnessPrompts mood={selectedMood} />
        </div>
      </div>

      <div className="fade-slide-up delay-4">
        <HealthArticles mood={selectedMood} />
      </div>

      <button type="button" className="vibe-log-fab" aria-label="Log vibe">
        🌸 Log Vibe
      </button>
    </section>
  );
}

export default VibePage;
