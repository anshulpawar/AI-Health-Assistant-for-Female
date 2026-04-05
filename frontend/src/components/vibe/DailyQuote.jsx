import React, { useEffect, useMemo, useState } from 'react';
import './DailyQuote.css';

const QUOTES_BY_MOOD = {
  happy: [
    { text: 'Joy is not in things; it is in us.', author: 'Richard Wagner' },
    { text: 'Let your smile change the world, not the other way around.', author: 'Unknown' },
    { text: 'The sun is new each day, and so are you.', author: 'Heraclitus' },
    { text: 'Happiness blooms where gratitude is watered.', author: 'Unknown' },
    { text: 'Carry your calm confidence like perfume.', author: 'Unknown' },
  ],
  anxious: [
    { text: 'You do not have to control every thought. Just notice and breathe.', author: 'Dan Millman' },
    { text: 'Feelings come in waves. You can learn to surf.', author: 'Jon Kabat-Zinn' },
    { text: 'Slow is smooth. Smooth is calm.', author: 'Unknown' },
    { text: 'A gentle breath is a powerful reset.', author: 'Unknown' },
    { text: 'Ground yourself in this moment. You are here, and you are safe.', author: 'Unknown' },
  ],
  tired: [
    { text: 'Rest is not a reward, it is a requirement.', author: 'Unknown' },
    { text: 'Pause. Your body is speaking in whispers before it has to shout.', author: 'Unknown' },
    { text: 'Even the moon rests between phases.', author: 'Unknown' },
    { text: 'Gentle effort can still move mountains over time.', author: 'Unknown' },
    { text: 'Protect your peace like it is medicine.', author: 'Unknown' },
  ],
  sad: [
    { text: 'Tears are words that the heart cannot say.', author: 'Saint Augustine' },
    { text: 'Healing is not linear, but it is real.', author: 'Unknown' },
    { text: 'Your softness is a strength, not a flaw.', author: 'Unknown' },
    { text: 'You are allowed to rest while you rebuild.', author: 'Unknown' },
    { text: 'This feeling is a chapter, not your whole story.', author: 'Unknown' },
  ],
  pumped: [
    { text: 'Discipline is a love letter to your future self.', author: 'Unknown' },
    { text: 'You are made of stardust and deadlines. You can do both.', author: 'Unknown' },
    { text: 'Momentum loves consistency.', author: 'Unknown' },
    { text: 'Your fire is meant to be used, not hidden.', author: 'Unknown' },
    { text: 'Own your energy and move with purpose.', author: 'Unknown' },
  ],
  meh: [
    { text: 'Neutral days are still part of a beautiful life.', author: 'Unknown' },
    { text: 'You can be in-between and still be becoming.', author: 'Unknown' },
    { text: 'Small care counts, especially on ordinary days.', author: 'Unknown' },
    { text: 'Not every day needs to sparkle to matter.', author: 'Unknown' },
    { text: 'You are enough, even in low-power mode.', author: 'Unknown' },
  ],
};

const randomIndex = (length, currentIndex = -1) => {
  if (length <= 1) {
    return 0;
  }

  // Avoid repeating the current quote when selecting a new random one.
  let nextIndex = currentIndex;
  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * length);
  }

  return nextIndex;
};

function DailyQuote({ mood }) {
  const quotes = useMemo(() => QUOTES_BY_MOOD[mood], [mood]);
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(() => randomIndex(QUOTES_BY_MOOD.happy.length));
  const [animationSeed, setAnimationSeed] = useState(0);

  useEffect(() => {
    setActiveQuoteIndex(randomIndex(quotes.length));
    setAnimationSeed((previousValue) => previousValue + 1);
  }, [mood, quotes]);

  const handleNewQuote = () => {
    setActiveQuoteIndex((previousIndex) => randomIndex(quotes.length, previousIndex));
    setAnimationSeed((previousValue) => previousValue + 1);
  };

  const handleDotNavigation = (quoteIndex) => {
    setActiveQuoteIndex(quoteIndex);
    setAnimationSeed((previousValue) => previousValue + 1);
  };

  const activeQuote = quotes[activeQuoteIndex];

  return (
    <section className={`daily-quote vibe-card tone-${mood}`} aria-label="Daily quote">
      <h3>Words for Your Soul 💬</h3>

      <article className="quote-surface">
        <span className="quote-mark" aria-hidden="true">&ldquo;</span>

        <div key={`${mood}-${activeQuoteIndex}-${animationSeed}`} className="quote-fade-content">
          <p className="quote-text">{activeQuote.text}</p>
          <div className="quote-divider" />
          <p className="quote-author">{activeQuote.author}</p>
        </div>
      </article>

      <div className="quote-actions">
        <button type="button" className="new-quote-button" onClick={handleNewQuote}>
          New Quote 🔄
        </button>

        <div className="quote-dot-row" role="tablist" aria-label="Quote navigation">
          {quotes.map((quote, quoteIndex) => (
            <button
              key={`${quote.author}-${quoteIndex}`}
              type="button"
              className={`quote-dot ${activeQuoteIndex === quoteIndex ? 'active' : ''}`}
              onClick={() => handleDotNavigation(quoteIndex)}
              aria-label={`Show quote ${quoteIndex + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default DailyQuote;
