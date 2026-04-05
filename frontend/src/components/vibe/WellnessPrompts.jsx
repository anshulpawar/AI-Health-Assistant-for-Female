import React, { useEffect, useRef, useState } from 'react';
import './WellnessPrompts.css';

const BREATH_STEPS = ['Inhale... 4s', 'Hold... 4s', 'Exhale... 4s', 'Hold... 4s'];

const STRETCH_TIPS = [
  'Neck rolls: tilt side to side slowly for 30 seconds 🌀',
  'Shoulder circles: 10 reps forward + backward 💫',
  'Seated spinal twist: hold each side for 20 seconds 🌿',
  'Cat-cow stretch: 8 gentle rounds for your spine 🐈',
  'Hamstring fold: breathe deeply for 30 seconds 🫧',
];

function WellnessPrompts({ mood }) {
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathStepIndex, setBreathStepIndex] = useState(0);
  const [breathRound, setBreathRound] = useState(1);

  const [stretchTipIndex, setStretchTipIndex] = useState(0);
  const [isStretchFlipping, setIsStretchFlipping] = useState(false);
  const [showReminderToast, setShowReminderToast] = useState(false);

  const [glassesCount, setGlassesCount] = useState(0);

  const reminderTimerRef = useRef(null);

  useEffect(() => {
    if (!isBreathing) {
      return undefined;
    }

    // Advance breathing text every 4 seconds and roll rounds up to 4 cycles.
    const interval = setInterval(() => {
      setBreathStepIndex((previousStep) => {
        if (previousStep === BREATH_STEPS.length - 1) {
          setBreathRound((previousRound) => {
            if (previousRound >= 4) {
              setIsBreathing(false);
              return 4;
            }

            return previousRound + 1;
          });

          return 0;
        }

        return previousStep + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isBreathing]);

  useEffect(
    () => () => {
      if (reminderTimerRef.current) {
        clearTimeout(reminderTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    setIsStretchFlipping(true);
    const timer = setTimeout(() => setIsStretchFlipping(false), 260);
    return () => clearTimeout(timer);
  }, [mood]);

  const handleStartBreathing = () => {
    setIsBreathing(true);
    setBreathStepIndex(0);
    setBreathRound(1);
  };

  const handleStopBreathing = () => {
    setIsBreathing(false);
    setBreathStepIndex(0);
    setBreathRound(1);
  };

  const handleNextStretch = () => {
    setIsStretchFlipping(true);
    setTimeout(() => {
      setStretchTipIndex((previousTipIndex) => (previousTipIndex + 1) % STRETCH_TIPS.length);
      setIsStretchFlipping(false);
    }, 200);
  };

  const handleSetReminder = () => {
    setShowReminderToast(true);

    if (reminderTimerRef.current) {
      clearTimeout(reminderTimerRef.current);
    }

    reminderTimerRef.current = setTimeout(() => {
      setShowReminderToast(false);
    }, 3000);
  };

  const handleDrinkWater = () => {
    setGlassesCount((previousCount) => Math.min(8, previousCount + 1));
  };

  const handleResetWater = () => {
    setGlassesCount(0);
  };

  const hydrationComplete = glassesCount >= 8;

  return (
    <section className="wellness-prompts vibe-card" aria-label="Wellness prompts">
      <h3>Mini Moments of Care 🌿</h3>

      <div className="wellness-grid">
        <article className="wellness-card breathing-card">
          <h4>Box Breathing Exercise 🫁</h4>
          <div className={`breath-circle ${isBreathing ? 'breathing' : ''}`}>
            <span>{BREATH_STEPS[breathStepIndex]}</span>
          </div>

          <p className="breath-round-label">Round {breathRound} of 4</p>

          {!isBreathing ? (
            <button type="button" className="prompt-btn" onClick={handleStartBreathing}>
              Start Breathing 🌬️
            </button>
          ) : (
            <button type="button" className="prompt-btn stop-btn" onClick={handleStopBreathing}>
              Stop
            </button>
          )}
        </article>

        <article className="wellness-card stretch-card">
          <h4>Time to Stretch! 🧘‍♀️</h4>

          <div className="stretch-figure" aria-hidden="true">
            <span className="figure-head" />
            <span className="figure-body" />
            <span className="figure-arm arm-left" />
            <span className="figure-arm arm-right" />
            <span className="figure-leg leg-left" />
            <span className="figure-leg leg-right" />
          </div>

          <div className={`stretch-tip ${isStretchFlipping ? 'flip' : ''}`}>
            {STRETCH_TIPS[stretchTipIndex]}
          </div>

          <div className="stretch-button-row">
            <button type="button" className="prompt-btn" onClick={handleNextStretch}>
              New Stretch 🔄
            </button>
            <button type="button" className="prompt-btn alt-btn" onClick={handleSetReminder}>
              Set Reminder ⏰
            </button>
          </div>

          {showReminderToast && <div className="reminder-toast">Reminder set for every 2 hours! 🌸</div>}
        </article>

        <article className="wellness-card hydration-card">
          <h4>Drink Up, Gorgeous! 💧</h4>

          <div className={`glass-shell level-${glassesCount} ${hydrationComplete ? 'full' : ''}`}>
            <div className="glass-water">
              <span className="water-wave" />
            </div>
          </div>

          <p className="hydration-count">{glassesCount} of 8 glasses today</p>

          <button
            type="button"
            className="prompt-btn"
            onClick={handleDrinkWater}
            disabled={hydrationComplete}
          >
            I drank a glass! 💧
          </button>

          <button type="button" className="reset-water-link" onClick={handleResetWater}>
            Reset
          </button>

          {hydrationComplete && <p className="hydration-complete">You&apos;re glowing! Fully hydrated 💎✨</p>}
        </article>
      </div>
    </section>
  );
}

export default WellnessPrompts;
