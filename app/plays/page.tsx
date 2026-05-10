import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JoinForm from '@/components/JoinForm';
import Meander from '@/components/Meander';
import { TRAGEDIES, COMEDIES } from '@/lib/plays';
import { BreadcrumbLd } from '@/components/JsonLd';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://skene.show';

export const metadata: Metadata = {
  title: 'Repertory — every Greek tragedy & comedy SKḖNĒ stages',
  description:
    'The full SKḖNĒ repertory: tragedies of Sophocles (Antigone, Oedipus Rex) and Euripides (Medea, The Bacchae), ' +
    'comedies of Aristophanes (Lysistrata, The Frogs). A short sketch of each play, the year it was written, ' +
    'and why it matters today.',
  keywords: [
    'Greek tragedy plays list',
    'Greek comedy plays list',
    'Antigone plot summary',
    'Oedipus Rex plot summary',
    'Medea Euripides',
    'Lysistrata Aristophanes',
    'The Frogs Aristophanes',
    'The Bacchae Euripides',
    'Sophocles plays',
    'Euripides plays',
    'Aristophanes plays',
    'classical theater repertory',
  ],
  alternates: { canonical: `${BASE}/plays` },
};

export default function PlaysIndex() {
  return (
    <>
      <BreadcrumbLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Repertory', url: '/plays' },
        ]}
      />
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pt-14 pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
              The Repertory
            </p>
            <h1 className="carved text-ink text-4xl sm:text-5xl leading-tight">
              Every play we stage
            </h1>
            <p className="mt-4 font-serif text-xl text-ink-soft leading-relaxed max-w-2xl">
              Greek tragedy and comedy — six plays in our opening repertory, more
              added each season as new adaptations are completed. Each entry is a
              modern sketch of the play, written for someone who has never read it.
            </p>
          </div>
          <aside className="lg:col-span-5 self-start">
            <JoinForm intent="repertory-page" />
          </aside>
        </div>

        <Meander className="my-14" />

        <PlayList title="Tragedies · τραγῳδία" plays={TRAGEDIES} />
        <Meander className="my-14" />
        <PlayList title="Comedies · κωμῳδία" plays={COMEDIES} />
      </main>
      <Footer />
    </>
  );
}

function PlayList({ title, plays }: { title: string; plays: typeof TRAGEDIES }) {
  return (
    <section>
      <h2 className="carved text-ink text-2xl sm:text-3xl mb-8">{title}</h2>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {plays.map((p) => (
          <li
            key={p.slug}
            className="rounded-column border border-marble-300 bg-marble-50 p-6 shadow-stone hover:border-terracotta-500/60 transition"
          >
            <Link href={`/plays/${p.slug}`} className="block">
              <h3 className="carved text-ink text-xl">{p.title}</h3>
              <p className="font-serif italic text-ink-soft mt-1">{p.greek}</p>
              <p className="mt-2 text-sm text-ink-mute">
                {p.playwright} · {p.year}
              </p>
              <p className="mt-4 font-serif text-lg text-ink-soft">{p.oneLine}</p>
              <p className="mt-4 text-xs uppercase tracking-capital text-terracotta-500">
                Read the sketch →
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
