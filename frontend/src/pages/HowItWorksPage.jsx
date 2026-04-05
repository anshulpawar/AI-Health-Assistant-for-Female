import React from 'react';
import { ActivitySquare, BrainCircuit, Sparkle } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Track your habits',
    description: 'Log your mood, cycle details, sleep, and hydration in a few taps each day.',
    icon: ActivitySquare,
    gradient: 'from-pink-200 to-rose-200 text-rose-600',
  },
  {
    number: '02',
    title: 'AI understands your patterns',
    description: 'Our assistant spots patterns and connects your emotional + physical wellness signals.',
    icon: BrainCircuit,
    gradient: 'from-violet-200 to-indigo-200 text-violet-600',
  },
  {
    number: '03',
    title: 'Get personalized insights',
    description: 'Receive tailored suggestions and gentle nudges that help you feel your best.',
    icon: Sparkle,
    gradient: 'from-emerald-200 to-lime-200 text-emerald-600',
  },
];

function HowItWorksPage() {
  return (
    <section className="space-y-8 py-8">
      <header className="space-y-3 text-center">
        <h1 className="text-4xl font-extrabold text-gray-700 sm:text-5xl">How it works ✨</h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-500">
          Three simple steps to build a wellness rhythm that feels intuitive, calming, and empowering.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <article
              key={step.number}
              className="rounded-2xl border border-white/30 bg-white/60 p-6 shadow-soft backdrop-blur-lg transition duration-200 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(155,114,207,0.2)]"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className={`inline-flex rounded-2xl bg-gradient-to-br p-3 ${step.gradient}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                  Step {step.number}
                </span>
              </div>

              <h2 className="mb-2 text-2xl font-bold text-gray-700">{step.title}</h2>
              <p className="text-sm leading-relaxed text-gray-500">{step.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default HowItWorksPage;
