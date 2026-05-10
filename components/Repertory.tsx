import Link from 'next/link';
import { PLAYS } from '@/lib/plays';

const MASKS: Record<string, React.ReactNode> = {
  tragedy: (
    <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden>
      <ellipse cx="32" cy="34" rx="22" ry="28" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M22 30 q4 -6 8 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M34 30 q4 -6 8 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M24 48 q8 -6 16 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  comedy: (
    <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden>
      <ellipse cx="32" cy="34" rx="22" ry="28" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M22 26 q4 6 8 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M34 26 q4 6 8 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M22 44 q10 12 20 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  satyr: (
    <svg viewBox="0 0 64 64" className="h-7 w-7" aria-hidden>
      <ellipse cx="32" cy="36" rx="20" ry="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 20 l6 -8 M48 20 l-6 -8" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="26" cy="34" r="1.5" fill="currentColor" />
      <circle cx="38" cy="34" r="1.5" fill="currentColor" />
    </svg>
  ),
};

export default function Repertory() {
  return (
    <section id="repertory" className="py-20 sm:py-24 bg-marble-100/40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
            The Repertory
          </p>
          <h2 className="carved text-ink text-3xl sm:text-4xl">
            Six plays to begin with
          </h2>
          <p className="mt-4 font-serif text-lg sm:text-xl text-ink-soft leading-relaxed">
            Three tragedies, three comedies. Each performed in a fresh
            adaptation, runtime under two hours. Read the sketch — then come
            see what reading can never give you.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PLAYS.map((p) => (
            <li
              key={p.slug}
              className="group rounded-column border border-marble-300 bg-marble-50 p-6 shadow-stone transition hover:-translate-y-0.5 hover:border-terracotta-500/60"
            >
              <Link href={`/plays/${p.slug}`} className="block h-full">
                <div className="flex items-start justify-between text-ink-mute group-hover:text-terracotta-500 transition-colors">
                  {MASKS[p.genre]}
                  <span className="text-[11px] uppercase tracking-capital">
                    {p.genre}
                  </span>
                </div>
                <h3 className="carved text-ink text-xl mt-5">{p.title}</h3>
                <p className="font-serif italic text-ink-soft mt-1">{p.greek}</p>
                <p className="mt-3 text-sm text-ink-mute">
                  {p.playwright} · {p.year}
                </p>
                <p className="mt-4 font-serif text-lg text-ink-soft leading-snug">
                  {p.oneLine}
                </p>
                <p className="mt-5 text-xs uppercase tracking-capital text-terracotta-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  Read the sketch →
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <Link
            href="/plays"
            className="inline-flex items-center rounded-column border border-ink/70 px-6 py-3 text-xs uppercase tracking-capital text-ink hover:bg-ink hover:text-marble-50 transition"
          >
            All plays in the repertory
          </Link>
        </div>
      </div>
    </section>
  );
}
