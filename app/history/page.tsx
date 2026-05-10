import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JoinForm from '@/components/JoinForm';
import Meander from '@/components/Meander';
import { BreadcrumbLd } from '@/components/JsonLd';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://skene.show';

export const metadata: Metadata = {
  title: 'The history of Greek theater — a plain-English guide',
  description:
    'A clear, modern introduction to ancient Greek theater: the City Dionysia, the invention of tragedy and comedy, ' +
    'the role of the chorus, the architecture of the Greek amphitheater, and the playwrights — Aeschylus, Sophocles, ' +
    'Euripides, Aristophanes, Menander — whose work survives.',
  keywords: [
    'history of Greek theater',
    'history of Greek theatre',
    'ancient Greek drama',
    'City Dionysia',
    'Theater of Dionysus',
    'Greek amphitheater architecture',
    'Greek chorus',
    'Aeschylus',
    'Sophocles',
    'Euripides',
    'Aristophanes',
    'Menander',
    'Aristotle Poetics',
    'origin of tragedy',
    'origin of comedy',
    'satyr play',
    'orchestra skene parodos',
    'classical Athens theater',
  ],
  alternates: { canonical: `${BASE}/history` },
};

export default function HistoryPage() {
  return (
    <>
      <BreadcrumbLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'History of Greek theater', url: '/history' },
        ]}
      />
      <Navbar />
      <main>
        <section className="mx-auto max-w-6xl px-6 pt-14 pb-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
              History
            </p>
            <h1 className="carved text-ink text-4xl sm:text-5xl leading-tight">
              The history of<br />Greek theater
            </h1>
            <p className="mt-5 font-serif text-2xl italic text-ink-soft leading-snug max-w-xl">
              From a goat-song on a hillside in Attica to the most influential
              art form in the Western world — in twelve minutes of reading.
            </p>
          </div>
          <aside className="lg:col-span-5 self-start">
            <JoinForm intent="history-page" />
          </aside>
        </section>

        <article className="mx-auto max-w-3xl px-6 pb-20 font-serif text-lg sm:text-xl text-ink-soft leading-relaxed">
          <h2 className="carved text-ink text-2xl mt-4 mb-4">
            Where it began: Dionysus and the dithyramb
          </h2>
          <p>
            Greek theater begins, as far as we can reconstruct it, in the
            worship of <strong className="text-ink font-display tracking-capital text-base">Dionysus</strong>{' '}
            — the god of wine, vegetation, and ecstatic transformation. In the
            sixth century BCE, choruses of fifty men sang a hymn called the{' '}
            <em>dithyramb</em> in honor of the god, dressed as satyrs, dancing
            in a circle. Aristotle, writing two centuries later in the{' '}
            <em>Poetics</em>, says that tragedy was born when one chorus member
            stepped out and answered the chorus back. That single step — from
            choral song to dialogue — invented Western drama.
          </p>

          <Meander className="my-10" />

          <h2 className="carved text-ink text-2xl mb-4">
            The City Dionysia: theater as civic festival
          </h2>
          <p>
            By 534 BCE, the city of Athens had institutionalized this new art
            into a state festival, the{' '}
            <strong className="text-ink font-display tracking-capital text-base">
              City Dionysia
            </strong>
            , held each spring. Three tragedians were selected to compete. Each
            wrote three tragedies and one satyr play, performed in a single
            day, before an audience of as many as seventeen thousand citizens
            seated on the south slope of the Acropolis in the Theater of
            Dionysus. The festival was funded by wealthy Athenians (the{' '}
            <em>choregoi</em>) and judged by a panel chosen by lot. Winning
            playwrights were crowned with ivy.
          </p>
          <p className="mt-5">
            Theater in Athens was never private entertainment. It was
            religious observance, civic gathering, political argument, and
            athletic competition all at once. Slaves attended. Foreigners
            attended. Theater tickets were subsidized for the poor by the{' '}
            <em>theoric fund</em>. To miss the festival was to miss the city
            talking to itself.
          </p>

          <Meander className="my-10" />

          <h2 className="carved text-ink text-2xl mb-4">
            The architecture: orchestra, skēnē, theatron
          </h2>
          <p>
            A Greek theater had three main parts. The{' '}
            <strong className="text-ink font-display tracking-capital text-base">orchestra</strong>{' '}
            was the circular dancing-floor where the chorus performed. Behind
            it stood the{' '}
            <strong className="text-ink font-display tracking-capital text-base">skēnē</strong>{' '}
            — a wooden building that gave actors a place to change costume and
            doubled as the play's painted backdrop. From this single word
            comes the English <em>scene</em>, <em>scenery</em>, and{' '}
            <em>proscenium</em>. The audience sat in the{' '}
            <strong className="text-ink font-display tracking-capital text-base">theatron</strong>{' '}
            (literally "viewing place"), tiers of stone benches cut into a
            hillside in a half-circle around the orchestra.
          </p>
          <p className="mt-5">
            The acoustics of these open-air amphitheaters are legendary. At
            Epidaurus, built in the fourth century BCE, a coin dropped on the
            orchestra can still be heard clearly in the back row, fifty-five
            meters away. The Greeks worked out the geometry by trial; modern
            engineers are still studying how.
          </p>

          <Meander className="my-10" />

          <h2 className="carved text-ink text-2xl mb-4">
            The chorus: the city watching itself
          </h2>
          <p>
            The most distinctive feature of Greek drama — and the one most
            often cut by modern productions — is the{' '}
            <strong className="text-ink font-display tracking-capital text-base">chorus</strong>.
            Twelve to fifteen citizens, masked and costumed, who entered
            singing through a side passage called the <em>parodos</em>,
            occupied the orchestra for the entire play, and commented on the
            action in elaborate sung verse. The chorus is the play's
            collective voice — the people of Thebes, the women of Argos, the
            old men of Colonus. Without it, Greek theater becomes something
            else. We refuse to perform without one.
          </p>

          <Meander className="my-10" />

          <h2 className="carved text-ink text-2xl mb-4">The four playwrights who survive</h2>
          <p>
            Of the hundreds of plays written in fifth-century Athens, only
            forty-three survive complete. They come from four authors.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                name: 'Aeschylus',
                gk: 'Αἰσχύλος',
                years: 'c. 525–456 BCE',
                line:
                  'The oldest surviving tragedian. Seven plays remain, including the only complete trilogy we have — the Oresteia. Fought at Marathon. Wrote his own epitaph and left out the playwright part.',
              },
              {
                name: 'Sophocles',
                gk: 'Σοφοκλῆς',
                years: 'c. 497–406 BCE',
                line:
                  'Won the Dionysia twenty-four times. Seven plays survive: Antigone, Oedipus Rex, Oedipus at Colonus, Electra, Ajax, Trachiniae, Philoctetes. Aristotle held him up as the model.',
              },
              {
                name: 'Euripides',
                gk: 'Εὐριπίδης',
                years: 'c. 480–406 BCE',
                line:
                  'Eighteen tragedies survive — more than the other two tragedians combined. Wrote difficult women, skeptical theology, and the bleakest endings in the canon. Medea. The Bacchae. Hippolytus.',
              },
              {
                name: 'Aristophanes',
                gk: 'Ἀριστοφάνης',
                years: 'c. 446–386 BCE',
                line:
                  'The only Old Comedy author whose plays survive. Eleven of them: Lysistrata, The Frogs, The Birds, The Clouds, The Wasps, Peace, and the rest. Filthy, political, and not afraid of any name.',
              },
            ].map((p) => (
              <div
                key={p.name}
                className="rounded-column border border-marble-300 bg-marble-50/70 p-6"
              >
                <h3 className="carved text-ink text-xl">{p.name}</h3>
                <p className="font-serif italic text-ink-soft mt-1">{p.gk}</p>
                <p className="text-sm uppercase tracking-capital text-ink-mute mt-2">
                  {p.years}
                </p>
                <p className="font-serif text-base text-ink-soft mt-3 leading-snug">
                  {p.line}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6">
            One author of New Comedy survives in any complete form:{' '}
            <strong className="text-ink font-display tracking-capital text-base">Menander</strong>{' '}
            (c. 342–290 BCE), recovered largely from papyrus fragments dug up
            in Egypt in the twentieth century. His situation comedies became
            the basis for Roman Plautus and Terence, and through them for
            every sitcom ever written.
          </p>

          <Meander className="my-10" />

          <h2 className="carved text-ink text-2xl mb-4">
            Why the Greeks still matter
          </h2>
          <p>
            Every Western dramatic form — tragedy, comedy, tragicomedy, satire,
            farce, the protagonist, the antagonist, the chorus, the plot
            twist, the recognition scene, the messenger speech — was either
            invented or first refined in fifth-century Athens. Aristotle's{' '}
            <em>Poetics</em>, written from the surviving plays, remains the
            most-cited work of dramatic theory in the world. Shakespeare read
            the Greeks (in Latin translation). Racine and Corneille rewrote
            them in French. Brecht argued with them. Anouilh, O'Neill,
            Soyinka, Kushner, McCarthy: every serious dramatist of the last
            century has gone back to Athens.
          </p>
          <p className="mt-5">
            The plays are not difficult. They were written for an audience
            that included shoemakers and farmers. We perform them in plain
            English, in the open air, with the chorus the playwrights wrote
            for. The barrier is not the work. It is the translations.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <Link
              href="/plays"
              className="inline-flex items-center rounded-column border border-ink/70 px-5 py-3 text-xs uppercase tracking-capital text-ink hover:bg-ink hover:text-marble-50 transition"
            >
              See the plays we stage →
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center rounded-column px-5 py-3 text-xs uppercase tracking-capital text-ink-soft hover:text-terracotta-500"
            >
              Find a performance near you
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
