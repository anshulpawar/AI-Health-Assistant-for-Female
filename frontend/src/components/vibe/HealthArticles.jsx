import React, { useEffect, useMemo, useState } from 'react';
import './HealthArticles.css';

const MOOD_ARTICLES = {
  happy: [
    {
      id: 'happy-mental',
      category: 'Mental Health',
      title: 'How Gratitude Improves Mood and Emotional Resilience',
      source: 'Healthline',
      url: 'https://www.healthline.com/health/benefits-of-gratitude',
      emoji: '🌞',
      bannerClass: 'banner-happy',
      reason:
        'Because your mood is bright today, this helps you anchor that positivity and carry it forward 🌸',
    },
    {
      id: 'happy-movement',
      category: 'Fitness',
      title: 'Why Joyful Movement Supports Hormones and Energy',
      source: 'Well+Good',
      url: 'https://www.wellandgood.com/joyful-movement-benefits/',
      emoji: '💃',
      bannerClass: 'banner-peach',
      reason:
        'Your happy vibe makes this a great time to move in ways that feel fun, not forced ✨',
    },
    {
      id: 'happy-nutrition',
      category: 'Nutrition',
      title: 'How Balanced Blood Sugar Helps You Keep Steady Energy',
      source: 'Medical News Today',
      url: 'https://www.medicalnewstoday.com/articles/317300',
      emoji: '🥗',
      bannerClass: 'banner-mint',
      reason:
        'A stable meal rhythm can help this good energy last through the rest of your day 💛',
    },
  ],
  anxious: [
    {
      id: 'anxious-breathing',
      category: 'Mental Health',
      title: 'Box Breathing for Anxiety: What the Research Shows',
      source: 'Healthline',
      url: 'https://www.healthline.com/health/box-breathing',
      emoji: '🫁',
      bannerClass: 'banner-lavender',
      reason:
        'You are feeling anxious, so this practical breathing method can calm your nervous system quickly 🌿',
    },
    {
      id: 'anxious-sleep',
      category: 'Sleep',
      title: 'How Anxiety Affects Sleep and What Helps Most',
      source: 'Medical News Today',
      url: 'https://www.medicalnewstoday.com/articles/anxiety-and-sleep',
      emoji: '🌙',
      bannerClass: 'banner-blue',
      reason:
        'Better sleep quality can make tomorrow feel lighter and reduce anxiety loops 💜',
    },
    {
      id: 'anxious-grounding',
      category: 'Mindfulness',
      title: 'Simple Grounding Techniques for Overthinking Days',
      source: 'Well+Good',
      url: 'https://www.wellandgood.com/grounding-techniques/',
      emoji: '🪷',
      bannerClass: 'banner-sage',
      reason:
        'This gives you quick grounding actions for moments when thoughts start racing 🫶',
    },
  ],
  tired: [
    {
      id: 'tired-rest',
      category: 'Recovery',
      title: 'Why Rest Days Improve Energy and Hormonal Balance',
      source: 'Healthline',
      url: 'https://www.healthline.com/health/fitness/rest-day',
      emoji: '😴',
      bannerClass: 'banner-blue',
      reason:
        'Because you are tired, this reminds you that intentional recovery is productive too 🌙',
    },
    {
      id: 'tired-iron',
      category: 'Nutrition',
      title: 'Low Iron and Fatigue: Signs You Should Know',
      source: 'Medical News Today',
      url: 'https://www.medicalnewstoday.com/articles/321642',
      emoji: '🩸',
      bannerClass: 'banner-rose',
      reason:
        'Fatigue and cycle health can connect, and this helps you spot patterns early 💡',
    },
    {
      id: 'tired-routine',
      category: 'Wellness',
      title: 'Gentle Evening Habits to Recharge Your Body',
      source: 'Well+Good',
      url: 'https://www.wellandgood.com/evening-routine-ideas/',
      emoji: '🛌',
      bannerClass: 'banner-lilac',
      reason:
        'A softer night routine can improve sleep depth and restore next-day energy faster 🌸',
    },
  ],
  sad: [
    {
      id: 'sad-selfcompassion',
      category: 'Mental Health',
      title: 'How Self-Compassion Helps During Low-Mood Days',
      source: 'Healthline',
      url: 'https://www.healthline.com/health/mental-health/self-compassion',
      emoji: '💗',
      bannerClass: 'banner-rose',
      reason:
        'When sadness is heavy, gentle self-talk can reduce emotional overwhelm and shame 🤍',
    },
    {
      id: 'sad-hormones',
      category: 'Hormones',
      title: 'How Hormonal Fluctuations Influence Mood Across the Cycle',
      source: 'Medical News Today',
      url: 'https://www.medicalnewstoday.com/articles/321486',
      emoji: '🧬',
      bannerClass: 'banner-lavender',
      reason:
        'This article connects mood shifts to cycle phases, so your feelings feel less confusing 🌙',
    },
    {
      id: 'sad-support',
      category: 'Emotional Care',
      title: 'When to Reach Out for Support if You Feel Persistently Low',
      source: 'Well+Good',
      url: 'https://www.wellandgood.com/how-to-ask-for-emotional-support/',
      emoji: '🤝',
      bannerClass: 'banner-peach',
      reason:
        'It offers practical steps for asking support in a safe, kind, low-pressure way 💜',
    },
  ],
  pumped: [
    {
      id: 'pumped-training',
      category: 'Fitness',
      title: 'How to Use High-Energy Days for Smarter Training',
      source: 'Healthline',
      url: 'https://www.healthline.com/health/fitness/workout-routine',
      emoji: '🔥',
      bannerClass: 'banner-coral',
      reason:
        'You are pumped today, so this helps you channel that energy with better recovery too ⚡',
    },
    {
      id: 'pumped-protein',
      category: 'Nutrition',
      title: 'Protein Timing and Recovery: What Actually Matters',
      source: 'Medical News Today',
      url: 'https://www.medicalnewstoday.com/articles/322825',
      emoji: '🍳',
      bannerClass: 'banner-mint',
      reason:
        'Fueling this mood well can improve performance now and reduce fatigue later 💪',
    },
    {
      id: 'pumped-focus',
      category: 'Productivity',
      title: 'Turn Motivation Into Consistency With Tiny Habits',
      source: 'Well+Good',
      url: 'https://www.wellandgood.com/how-to-build-healthy-habits/',
      emoji: '🚀',
      bannerClass: 'banner-happy',
      reason:
        'Your momentum is high, making this the perfect moment to lock in sustainable routines ✨',
    },
  ],
  meh: [
    {
      id: 'meh-walk',
      category: 'Mental Health',
      title: 'Why a 10-Minute Walk Can Shift a Flat Mood',
      source: 'Healthline',
      url: 'https://www.healthline.com/health/depression/walking-for-depression',
      emoji: '🚶‍♀️',
      bannerClass: 'banner-sage',
      reason:
        'On meh days, tiny movement can gently improve mood without needing huge effort 🌿',
    },
    {
      id: 'meh-hydration',
      category: 'Hydration',
      title: 'Mild Dehydration and Mood: What You Might Notice',
      source: 'Medical News Today',
      url: 'https://www.medicalnewstoday.com/articles/322154',
      emoji: '💧',
      bannerClass: 'banner-blue',
      reason:
        'A small hydration reset can boost clarity and reduce that foggy in-between feeling 💎',
    },
    {
      id: 'meh-reset',
      category: 'Wellness',
      title: 'How to Create a Gentle Reset Routine for Low-Motivation Days',
      source: 'Well+Good',
      url: 'https://www.wellandgood.com/how-to-reset-routine/',
      emoji: '🧘‍♀️',
      bannerClass: 'banner-lilac',
      reason:
        'This gives calm structure when you feel neutral and helps you rebuild rhythm softly 🌸',
    },
  ],
};

function HealthArticles({ mood }) {
  const [expandedArticleId, setExpandedArticleId] = useState('');
  const articles = useMemo(() => MOOD_ARTICLES[mood], [mood]);

  useEffect(() => {
    setExpandedArticleId('');
  }, [mood]);

  const toggleExpanded = (articleId) => {
    setExpandedArticleId((previousArticleId) => (previousArticleId === articleId ? '' : articleId));
  };

  return (
    <section className="health-articles vibe-card" aria-label="Curated health articles">
      <div className="article-header">
        <h3>Reads Curated For You 📖</h3>
        <p>AI-picked articles based on your vibe today 🤍</p>
      </div>

      <div className="article-grid" key={mood}>
        {articles.map((article, index) => {
          const isExpanded = expandedArticleId === article.id;

          return (
            <article key={article.id} className={`article-card fade-card delay-${index + 1}`}>
              <div className={`article-banner ${article.bannerClass}`}>
                <span className="article-tag">{article.category}</span>
                <span className="article-emoji" aria-hidden="true">{article.emoji}</span>
              </div>

              <div className="article-body">
                <h4 title={article.title}>{article.title}</h4>
                <p className="article-source">{article.source}</p>

                <span className="ai-pick-badge">🤖✨ AI Pick</span>

                <button
                  type="button"
                  className={`why-toggle ${isExpanded ? 'open' : ''}`}
                  onClick={() => toggleExpanded(article.id)}
                >
                  Why read this? 💡
                </button>

                <div className={`why-content ${isExpanded ? 'open' : ''}`}>
                  <p>{article.reason}</p>
                </div>

                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="read-article-button"
                >
                  Read Article →
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default HealthArticles;
