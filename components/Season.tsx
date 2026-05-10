import Link from 'next/link';
import { SEASON } from '@/lib/season';

export default function Season() {
  const upcoming = SEASON.slice(0, 4);
  return (
    <section id="season" className="py-20 sm:py-24 bg-marble-100/40">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
              Upcoming Season
            </p>
            <h2 className="carved text-ink text-3xl sm:text-4xl">
              Where to find us
            </h2>
          </div>
          <Link
            href="/events"
            className="text-xs uppercase tracking-capital text-ink-soft hover:text-terracotta-500"
          >
            Full season →
          </Link>
        </div>

        <ul className="divide-y divide-marble-300/70 border-y border-marble-300/70">
          {upcoming.map((s) => (
            <li
              key={s.date + s.title}
              className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="sm:col-span-2 font-display tracking-capital text-terracotta-500 text-sm">
                {s.display}
              </div>
              <div className="sm:col-span-3">
                <Link href={`/plays/${s.playSlug}`} className="hover:text-terracotta-500">
                  <h3 className="carved text-ink text-xl">{s.title}</h3>
                </Link>
              </div>
              <div className="sm:col-span-4 font-serif italic text-ink-soft text-lg">
                {s.venue} · {s.city}, {s.region}
              </div>
              <div className="sm:col-span-3 text-sm text-ink-mute">
                {s.note}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
