import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JoinForm from '@/components/JoinForm';
import Meander from '@/components/Meander';
import { PLAYS, getPlay } from '@/lib/plays';
import { PlayLd, BreadcrumbLd } from '@/components/JsonLd';

export function generateStaticParams() {
  return PLAYS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const play = getPlay(slug);
  if (!play) return { title: 'Not found' };
  return {
    title: `${play.title} — ${play.playwright} · ${play.year}`,
    description: play.oneLine + ' ' + play.hook,
  };
}

export default async function PlayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const play = getPlay(slug);
  if (!play) notFound();

  return (
    <>
      <PlayLd play={play} />
      <BreadcrumbLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Repertory', url: '/plays' },
          { name: play.title, url: `/plays/${play.slug}` },
        ]}
      />
      <Navbar />
      <main>
        <section className="border-b border-marble-200/70">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pt-14 pb-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-capital text-terracotta-500 mb-3">
                {play.genre} · {play.year}
              </p>
              <h1 className="carved text-ink text-4xl sm:text-5xl leading-tight">
                {play.title}
              </h1>
              <p className="font-serif italic text-ink-soft text-2xl mt-2">
                {play.greek}
              </p>
              <p className="mt-3 text-sm uppercase tracking-capital text-ink-mute">
                by {play.playwright} · runtime {play.runtime}
              </p>
              <p className="mt-6 font-serif text-2xl sm:text-3xl text-ink leading-snug max-w-2xl">
                {play.oneLine}
              </p>
            </div>
            <aside className="lg:col-span-5 self-start">
              <JoinForm intent={`play:${play.slug}`} />
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-6 py-16">
          <h2 className="carved text-ink text-2xl mb-4">The hook</h2>
          <p className="font-serif text-xl text-ink-soft leading-relaxed">
            {play.hook}
          </p>

          <Meander className="my-12" />

          <h2 className="carved text-ink text-2xl mb-4">Why it endures</h2>
          <p className="font-serif text-xl text-ink-soft leading-relaxed">
            {play.why}
          </p>

          <Meander className="my-12" />

          <h2 className="carved text-ink text-2xl mb-4">Modern echo</h2>
          <p className="font-serif text-xl text-ink-soft leading-relaxed">
            {play.modernEcho}
          </p>

          <div className="mt-14 flex flex-wrap items-center gap-3">
            <Link
              href="/plays"
              className="inline-flex items-center rounded-column border border-ink/70 px-5 py-3 text-xs uppercase tracking-capital text-ink hover:bg-ink hover:text-marble-50 transition"
            >
              ← Back to repertory
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center rounded-column px-5 py-3 text-xs uppercase tracking-capital text-ink-soft hover:text-terracotta-500"
            >
              When is it being performed? →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
