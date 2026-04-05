import React from 'react';
import { SignUp } from '@clerk/clerk-react';

function SignupPage() {
  return (
    <section className="relative isolate flex min-h-screen items-center justify-center bg-gradient-to-br from-[#FDE2E4] via-[#E2F0CB] to-[#D0E6FF] px-4">
      <div className="w-full max-w-md">
        <h1 className="mb-4 text-center text-2xl font-semibold text-gray-700">Create Your Account 🌸</h1>
        <p className="mb-6 text-center text-sm text-gray-500">Start your wellness journey today</p>

        <p className="mb-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <a href="/login" className="font-semibold text-violet-700 hover:text-violet-900">
            Sign in
          </a>
        </p>

        <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/30 bg-white/60 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur-lg">
          <SignUp
            path="/signup"
            routing="path"
            signInUrl="/login"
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

export default SignupPage;
