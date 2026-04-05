import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Sparkles, X } from 'lucide-react';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Features', path: '/features' },
  { label: 'How It Works', path: '/how-it-works' },
];

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinkBaseClass =
    'rounded-full px-4 py-2 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02]';

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav className="mx-auto max-w-7xl rounded-full border border-white/30 bg-white/60 px-4 py-2 shadow-sm backdrop-blur-md sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-base font-bold text-gray-700 transition hover:text-violet-600 sm:text-lg"
          >
            <Sparkles className="h-4 w-4 text-violet-500" />
            <span>Radiant Sanctuary</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `${navLinkBaseClass} ${
                    isActive
                      ? 'bg-violet-100 text-violet-700'
                      : 'text-gray-600 hover:bg-white/70 hover:text-violet-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href="/login"
              className="rounded-full border border-violet-300 bg-white/70 px-4 py-2 text-sm font-semibold text-violet-700 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:border-violet-400 hover:bg-violet-50"
            >
              Login
            </a>
            <a
              href="/signup"
              className="rounded-full bg-gradient-to-r from-violet-500 to-pink-400 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-200/80 transition duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg"
            >
              Sign Up
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((previousOpenState) => !previousOpenState)}
            className="rounded-full bg-white/80 p-2 text-gray-700 transition hover:bg-white md:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            isMobileMenuOpen ? 'max-h-96 pt-3' : 'max-h-0'
          }`}
        >
          <div className="flex flex-col gap-2 pb-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-violet-100 text-violet-700'
                      : 'text-gray-700 hover:bg-white/80 hover:text-violet-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-1 flex gap-2">
              <a
                href="/login"
                className="flex-1 rounded-full border border-violet-300 bg-white px-4 py-2 text-center text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
              >
                Login
              </a>
              <a
                href="/signup"
                className="flex-1 rounded-full bg-gradient-to-r from-violet-500 to-pink-400 px-4 py-2 text-center text-sm font-semibold text-white"
              >
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
