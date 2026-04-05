import React, { useState } from 'react';
import './KnowYourBody.css';

const INFO_CARDS = [
  {
    id: 'menarche',
    emoji: '🌸',
    title: 'What is Menarche?',
    summary: 'The first menstrual period marks your body entering reproductive maturity.',
    details:
      'Most girls get menarche between ages 10 and 15. Early cycles can be irregular while hormones settle.',
    theme: 'theme-rose',
  },
  {
    id: 'normal-cycle',
    emoji: '🔄',
    title: "What's a Normal Cycle?",
    summary: 'A healthy cycle can range from 21-35 days and still be considered normal.',
    details:
      'Cycle length can shift slightly month to month. Tracking patterns matters more than one exact number.',
    theme: 'theme-lavender',
  },
  {
    id: 'pcos-basics',
    emoji: '🩺',
    title: 'PCOS Basics',
    summary: 'PCOS can affect ovulation, skin, mood, and metabolism in different ways.',
    details:
      'If you notice persistent irregular cycles, acne, or excess hair growth, ask your doctor about screening.',
    theme: 'theme-mint',
  },
  {
    id: 'doctor-signals',
    emoji: '👩‍⚕️',
    title: 'When to See a Doctor',
    summary: 'Heavy bleeding, severe pain, or skipped periods can be worth medical guidance.',
    details:
      'Seek care if pain disrupts daily life, bleeding is very heavy, or cycles stop for 3+ months unexpectedly.',
    theme: 'theme-peach',
  },
  {
    id: 'hormones',
    emoji: '🧬',
    title: 'Hormones Explained',
    summary: 'Estrogen and progesterone rise and fall to guide each cycle phase.',
    details:
      'These hormone shifts influence mood, sleep, energy, skin, appetite, and body temperature.',
    theme: 'theme-butter',
  },
  {
    id: 'nutrition',
    emoji: '🥗',
    title: 'Cycle & Nutrition',
    summary: 'Food can support energy, iron levels, and hormone balance during each phase.',
    details:
      'Include leafy greens, lean protein, omega-3 fats, and hydration across the month for steadier symptoms.',
    theme: 'theme-sage',
  },
];

function KnowYourBody() {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCard = (cardId) => {
    setFlippedCards((previous) => ({
      ...previous,
      [cardId]: !previous[cardId],
    }));
  };

  const handleCardKeyDown = (event, cardId) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleCard(cardId);
    }
  };

  return (
    <section className="know-your-body tracker-soft-card" aria-label="Know your body information">
      <div className="kyb-header">
        <h3>Know Your Body 💕</h3>
        <p>Understanding your cycle is self-care</p>
      </div>

      <div className="kyb-scroll hide-scrollbar">
        {INFO_CARDS.map((card) => {
          const isFlipped = Boolean(flippedCards[card.id]);

          return (
            <article
              key={card.id}
              className={`kyb-card-shell ${isFlipped ? 'flipped' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => toggleCard(card.id)}
              onKeyDown={(event) => handleCardKeyDown(event, card.id)}
              aria-label={`${card.title} info card`}
            >
              <div className="kyb-card-inner">
                <div className={`kyb-card-face kyb-front ${card.theme}`}>
                  <span className="kyb-emoji" aria-hidden="true">{card.emoji}</span>
                  <h4>{card.title}</h4>
                  <p>{card.summary}</p>
                </div>

                <div className="kyb-card-face kyb-back">
                  <h4>{card.title}</h4>
                  <p>{card.details}</p>
                  <a
                    href="#"
                    className="learn-more-pill"
                    onClick={(event) => event.preventDefault()}
                  >
                    Learn More 🔗
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default KnowYourBody;
