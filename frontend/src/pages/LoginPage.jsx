import React from 'react';
import { SignIn } from '@clerk/clerk-react';

function LoginPage() {
  return (
    <section className="relative isolate flex min-h-screen items-center justify-center bg-gradient-to-br from-[#FDE2E4] via-[#E2F0CB] to-[#D0E6FF] px-4">
      <div className="w-full max-w-md">
        <h1 className="mb-4 text-center text-2xl font-semibold text-gray-700">Welcome Back 💖</h1>
        <p className="mb-6 text-center text-sm text-gray-500">
          Your safe space for health &amp; self-care
        </p>

        <p className="mb-4 text-center text-sm text-gray-600">
          Don&apos;t have an account?{' '}
          <a href="/signup" className="font-semibold text-violet-700 hover:text-violet-900">
            Sign up
          </a>
        </p>

        <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/30 bg-white/60 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur-lg">
          <SignIn
            path="/login"
            routing="path"
            signUpUrl="/signup"
            appearance={{
              elements: {
                card: 'rounded-xl bg-transparent shadow-none',
                headerTitle: 'text-xl font-semibold text-gray-700',
                headerSubtitle: 'text-sm text-gray-500',
                formButtonPrimary:
                  'cursor-pointer bg-[#CDB4DB] hover:bg-[#BFA2DB] text-white rounded-full transition-colors',
                socialButtonsBlockButton:
                  'cursor-pointer rounded-full border border-gray-200 bg-white/80 hover:bg-gray-50 transition-colors',
              },
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default LoginPage;
