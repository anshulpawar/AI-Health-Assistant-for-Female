import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, CalendarHeart, Sparkles } from 'lucide-react';

function HomePage() {
  return (
    <section className="grid min-h-[calc(100vh-8rem)] items-center gap-10 py-10 lg:grid-cols-2">
      <div className="space-y-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/70 px-4 py-2 text-sm font-semibold text-violet-700 shadow-soft">
          <Sparkles className="h-4 w-4" />
          Your daily wellness companion
        </p>

        <h1 className="text-4xl font-extrabold leading-tight text-gray-700 sm:text-5xl lg:text-6xl">
          Your Smart Wellness Bestie 💖
        </h1>

        <p className="max-w-xl text-lg text-gray-500">
          Track your health, understand your body, and glow every day.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="/signup"
            className="rounded-full bg-gradient-to-r from-violet-500 to-pink-400 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200/90 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.03]"
          >
            Get Started
          </a>
          <a
            href="/login"
            className="rounded-full border border-violet-300 bg-white/80 px-6 py-3 text-sm font-semibold text-violet-700 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-violet-50"
          >
            Login
          </a>
        </div>
      </div>

      <article className="rounded-2xl border border-white/30 bg-white/60 p-6 shadow-soft backdrop-blur-lg">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500">Today&apos;s Wellness Snapshot</p>
            <h2 className="text-xl font-bold text-gray-700">Hi Maya, you&apos;re glowing ✨</h2>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            Balanced
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/50 bg-white/70 p-4">
            <div className="mb-2 flex items-center gap-2 text-violet-600">
              <Activity className="h-4 w-4" />
              <span className="text-sm font-semibold">Mood Tracking</span>
            </div>
            <p className="text-sm text-gray-500">Calm + Energetic</p>
          </div>

          <div className="rounded-xl border border-white/50 bg-white/70 p-4">
            <div className="mb-2 flex items-center gap-2 text-pink-500">
              <CalendarHeart className="h-4 w-4" />
              <span className="text-sm font-semibold">Cycle-Aware</span>
            </div>
            <p className="text-sm text-gray-500">Follicular Day 12</p>
          </div>
        </div>

        <div className="mt-5 space-y-3 rounded-xl border border-white/50 bg-white/70 p-4">
          <p className="text-sm font-semibold text-gray-600">Glow Score</p>
          <div className="h-2 overflow-hidden rounded-full bg-violet-100">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-violet-500 via-pink-400 to-emerald-400" />
          </div>
          <p className="text-sm text-gray-500">82/100 – amazing momentum today 🌸</p>
        </div>
      </article>
    </section>
  );
}

export default HomePage;
