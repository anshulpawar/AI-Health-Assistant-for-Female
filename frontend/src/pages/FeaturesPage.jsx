import React from 'react';
import { Bot, HeartPulse, Sparkles, Target } from 'lucide-react';

const features = [
  {
    title: 'Mood Tracking',
    description: 'Capture your emotional flow and understand patterns that influence your daily wellbeing.',
    icon: HeartPulse,
    color: 'from-pink-200 to-rose-200 text-rose-600',
  },
  {
    title: 'Cycle-Aware Insights',
    description: 'Get phase-aware recommendations for food, movement, and rest tailored to your cycle.',
    icon: Sparkles,
    color: 'from-violet-200 to-indigo-200 text-violet-600',
  },
  {
    title: 'AI Suggestions',
    description: 'Receive gentle prompts and practical suggestions based on your logged health signals.',
    icon: Bot,
    color: 'from-emerald-200 to-lime-200 text-emerald-600',
  },
  {
    title: 'Glow Score',
    description: 'Track your wellness momentum through a simple score built from daily habits and mood trends.',
    icon: Target,
    color: 'from-yellow-200 to-orange-200 text-amber-600',
  },
];

function FeaturesPage() {
  return (
    <section className="space-y-8 py-8">
      <header className="space-y-3 text-center">
        <h1 className="text-4xl font-extrabold text-gray-700 sm:text-5xl">Features that care for you 💖</h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-500">
          Everything is designed to feel soft, smart, and supportive while fitting naturally into your day.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.title}
              className="group rounded-2xl border border-white/30 bg-white/60 p-6 shadow-soft backdrop-blur-lg transition duration-200 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(155,114,207,0.2)]"
            >
              <div className={`mb-5 inline-flex rounded-2xl bg-gradient-to-br p-3 ${feature.color}`}>
                <Icon className="h-6 w-6" />
              </div>

              <h2 className="mb-3 text-xl font-bold text-gray-700">{feature.title}</h2>
              <p className="text-sm leading-relaxed text-gray-500">{feature.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default FeaturesPage;
