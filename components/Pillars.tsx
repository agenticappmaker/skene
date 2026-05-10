import Link from 'next/link';

// "Three pillars" — visually a Parthenon colonnade in HTML, semantically
// a deep on-page content block targeting the queries people actually type
// when they want to learn about Greek theater: history, tragedy/comedy
// distinction, and where to see it live. Every block links inward.

const PILLARS = [
  {
    label: 'I · History',
    title: 'Where Greek theater came from',
    body:
      'Greek drama begins in the worship of Dionysus and the dithyramb on the south slope of the Acropolis. ' +
      'By the City Dionysia of 534 BCE, Athens had a state festival, three competing tragedians, and an audience of seventeen thousand. ' +
      'Read the plain-English history — from goat-song to Aristotle\'s Poetics — in twelve minutes.',
    cta: 'Read the history →',
    href: '/history',
  },
  {
    label: 'II · Form',
    title: 'Tragedy and comedy, defined',
    body:
      'Tragedy: a great person meets a force they cannot bend, and falls. Comedy: an ordinary person has a wild idea, executes it, and wins. ' +
      'The Greeks invented both forms in the same century, in the same city, in the same festival. ' +
      'They thought you needed both to understand a life.',
    cta: 'See the difference ↓',
    href: '#why-greeks',
  },
  {
    label: 'III · Performance',
    title: 'Where to see the plays now',
    body:
      'SKḖNĒ tours an active repertory of six adaptations — Antigone, Oedipus Rex, Medea, Lysistrata, The Frogs, The Bacchae — ' +
      'in amphitheaters and outdoor venues across the United States. Plain modern English, full chorus, no microphones.',
    cta: 'See the season →',
    href: '/events',
  },
];

export default function Pillars() {
  return (
    <section className="relative py-20 sm:py-24 border-y border-marble-200/70 bg-marble-50/50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
            Three pillars
          </p>
          <h2 className="carved text-ink text-3xl sm:text-4xl">
            Greek theater, plainly
          </h2>
          <p className="mt-4 font-serif text-lg sm:text-xl text-ink-soft leading-relaxed">
            Most introductions to Greek tragedy and comedy start with a wall of
            footnotes. Ours starts with the question you actually have. Pick a
            pillar and walk in.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((p) => (
            <li
              key={p.title}
              className="relative rounded-column border border-marble-300 bg-marble-50 p-7 shadow-stone"
            >
              {/* Decorative column capital — a thin marble cap on top of each card */}
              <div
                aria-hidden
                className="absolute -top-3 left-1/2 -translate-x-1/2 h-2 w-24 rounded-column bg-marble-300"
              />
              <p className="font-display tracking-capital text-terracotta-500 text-xs">
                {p.label}
              </p>
              <h3 className="carved text-ink text-xl mt-3">{p.title}</h3>
              <p className="mt-4 font-serif text-base sm:text-lg text-ink-soft leading-relaxed">
                {p.body}
              </p>
              <Link
                href={p.href}
                className="mt-5 inline-block text-xs uppercase tracking-capital text-ink hover:text-terracotta-500"
              >
                {p.cta}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
