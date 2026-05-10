import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JoinForm from '@/components/JoinForm';
import Meander from '@/components/Meander';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://skene.show';

export const metadata: Metadata = {
  title: 'About SKḖNĒ — a touring Greek-theater company',
  description:
    'SKḖNĒ stages Greek tragedy and comedy for modern audiences. Plain English, full chorus, ' +
    'amphitheaters and college quads from coast to coast. Read what we are doing and why.',
  keywords: [
    'Greek theater company',
    'Greek tragedy adaptation',
    'classical theater touring company',
    'amphitheater performance company',
    'modern Greek tragedy in English',
  ],
  alternates: { canonical: `${BASE}/about` },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="mx-auto max-w-6xl px-6 pt-14 pb-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">About</p>
            <h1 className="carved text-ink text-4xl sm:text-5xl leading-tight">
              The room behind<br />the actors
            </h1>
            <p className="mt-5 font-serif text-2xl italic text-ink-soft leading-snug">
              σκηνή — the original stage.
            </p>
          </div>
          <aside className="lg:col-span-5 self-start">
            <JoinForm intent="about-page" />
          </aside>
        </section>

        <section className="mx-auto max-w-3xl px-6 pb-20">
          <div className="space-y-6 font-serif text-lg sm:text-xl text-ink-soft leading-relaxed">
            <p>
              In the fifth century before Christ, a small wooden building was
              put up behind the dancing-floor at the Theater of Dionysus in
              Athens. It was where the actors changed costume. It was where
              they prepared to enter. It was, eventually, where the painted
              scenery hung. The Greeks called it the <em>skēnē</em>. The
              English word <em>scene</em> still carries the building inside it.
            </p>
            <p>
              We took that name because it is the most honest one available.
              Theater, before anything else, is a room you walk out of into
              the light. Everything we do — the adaptations, the touring, the
              chorus we insist on bringing every time — is in service of that
              first walk.
            </p>
            <Meander className="my-10" />
            <h2 className="carved text-ink text-2xl mb-2 not-italic font-display">
              What we believe
            </h2>
            <ul className="space-y-4 list-none">
              <li>
                <span className="font-display tracking-capital text-terracotta-500 text-sm block mb-1">One.</span>
                The Greek plays are not museum pieces. They were written for
                seventeen thousand people sitting outside on stone, eating
                bread, drinking wine, and yelling at the actors. We perform
                them with that audience in mind, not the other one.
              </li>
              <li>
                <span className="font-display tracking-capital text-terracotta-500 text-sm block mb-1">Two.</span>
                Adaptation is not betrayal. The Greeks adapted each other
                constantly — Sophocles re-told what Aeschylus had told,
                Euripides argued back. We work in plain modern English so the
                shape of the play comes through, not the translator's
                vocabulary.
              </li>
              <li>
                <span className="font-display tracking-capital text-terracotta-500 text-sm block mb-1">Three.</span>
                The chorus is non-negotiable. We will travel without a fly
                system, without a backstage, without microphones. We will not
                travel without the chorus. It is the part of Greek theater
                that has no English-language equivalent, and removing it
                turns the play into a different art form.
              </li>
              <li>
                <span className="font-display tracking-capital text-terracotta-500 text-sm block mb-1">Four.</span>
                If a city has a half-circle of stone and a hundred chairs, it
                deserves a play. Most of our work happens outside ticketed
                venues — in parks, on quads, in courtyards, on a dock once.
                The Greeks built theater in the open air. We see no reason
                to put it in a box.
              </li>
            </ul>
            <Meander className="my-10" />
            <p>
              SKḖNĒ is small. The administrative office is two desks and a
              kettle. The touring company is twelve people in a van with a
              trailer. We mean for both numbers to grow only as far as they
              must to keep doing the work well.
            </p>
            <p className="font-sans text-base text-ink-mute italic">
              Want to host a performance, propose an adaptation, or join the
              chorus? Use the form on this page. A real person reads every
              note.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
