import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JoinForm from '@/components/JoinForm';
import Meander from '@/components/Meander';
import { EventsLd, BreadcrumbLd } from '@/components/JsonLd';
import { SEASON } from '@/lib/season';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://skene.show';

export const metadata: Metadata = {
  title: 'Season — upcoming Greek tragedy & comedy performances',
  description:
    'The full SKḖNĒ touring season of Greek tragedy and comedy: Antigone in NYC, Lysistrata at UC Berkeley, ' +
    'Oedipus Rex at Caramoor, The Frogs at the Getty Villa, Medea at Tanglewood, The Bacchae at Princeton. ' +
    'Outdoor amphitheater performances by a touring classical theater company.',
  keywords: [
    'Greek tragedy near me',
    'Greek comedy performances',
    'Antigone NYC',
    'Lysistrata Berkeley',
    'Oedipus Rex Caramoor',
    'Aristophanes Getty Villa',
    'Medea Tanglewood',
    'Bacchae Princeton',
    'outdoor theater 2026',
    'classical theater touring company',
    'amphitheater performance',
  ],
  alternates: { canonical: `${BASE}/events` },
};

export default function EventsPage() {
  return (
    <>
      <EventsLd events={SEASON} />
      <BreadcrumbLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Season', url: '/events' },
        ]}
      />
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pt-14 pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
              The Season
            </p>
            <h1 className="carved text-ink text-4xl sm:text-5xl leading-tight">
              Where to find us
            </h1>
            <p className="mt-4 font-serif text-xl text-ink-soft leading-relaxed max-w-xl">
              Six performances confirmed across the United States — Greek tragedy
              and comedy in outdoor amphitheaters, on college quads, and in
              courtyards. More added through the summer as partner venues lock
              dates.
            </p>
          </div>
          <aside className="lg:col-span-5 self-start">
            <JoinForm intent="season-page" />
          </aside>
        </div>

        <Meander className="my-12" />

        <ul className="divide-y divide-marble-300/70 border-y border-marble-300/70">
          {SEASON.map((s) => (
            <li
              key={s.date + s.title}
              id={s.url.split('#')[1]}
              className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:items-baseline"
            >
              <div className="sm:col-span-3 font-display tracking-capital text-terracotta-500 text-sm">
                {s.display}
              </div>
              <div className="sm:col-span-3">
                <Link href={`/plays/${s.playSlug}`} className="hover:text-terracotta-500">
                  <h2 className="carved text-ink text-xl">{s.title}</h2>
                </Link>
              </div>
              <div className="sm:col-span-3 font-serif italic text-ink-soft text-lg">
                {s.venue} · {s.city}, {s.region}
              </div>
              <div className="sm:col-span-3 text-sm text-ink-mute">
                <p>{s.note}</p>
                <p className="mt-1 text-ink-soft">{s.tickets}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-12 font-serif italic text-ink-soft text-lg max-w-2xl">
          Want SKḖNĒ to come to your city, your school, your courtyard? Use the
          form above and tell us where the stone half-circle is. We will find
          a way.
        </p>
      </main>
      <Footer />
    </>
  );
}
