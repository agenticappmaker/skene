'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const NAV = [
  { href: '/plays', label: 'Repertory' },
  { href: '/events', label: 'Season' },
  { href: '/history', label: 'Greek Theater' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-marble-50/85 backdrop-blur-md shadow-carve'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="carved text-ink text-xl sm:text-2xl"
          aria-label="SKḖNĒ home"
        >
          Sk<span className="text-terracotta-500">ē</span>n<span className="text-terracotta-500">ē</span>
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                className="text-sm uppercase tracking-capital text-ink-soft hover:text-terracotta-500 transition-colors"
              >
                {n.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/#join"
              className="rounded-column border border-ink/70 px-4 py-2 text-xs uppercase tracking-capital text-ink hover:bg-ink hover:text-marble-50 transition-colors"
            >
              Reserve
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="md:hidden text-ink"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {open ? (
        <div className="md:hidden border-t border-marble-200 bg-marble-50">
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-4 gap-4">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block text-base uppercase tracking-capital text-ink-soft"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
