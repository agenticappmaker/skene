const Q = [
  {
    q: 'Are the plays performed in ancient Greek?',
    a: "No. We perform in plain modern English. The chorus sometimes opens with a single Greek phrase — projected with a translation — to remind everyone whose room we're in. Then the play moves at the speed of speech.",
  },
  {
    q: 'I have never seen a Greek play. Where do I start?',
    a: "Antigone or Lysistrata. Antigone is the most accessible tragedy — one woman, one decision, ninety minutes. Lysistrata is the most accessible comedy — a war is on, the women have had it, hilarity follows. Either will turn you into a person who quotes the Greeks at dinner.",
  },
  {
    q: 'How long is a performance?',
    a: 'Each adaptation runs between 95 and 115 minutes. Tragedies are usually performed straight through; comedies have one intermission so the bar can do its work.',
  },
  {
    q: 'Are the shows family-friendly?',
    a: 'The tragedies are appropriate for ages 14+. The comedies are unambiguously adult — Aristophanes wrote about sex and politics in the same breath, and we keep it that way. Each show page lists the rating.',
  },
  {
    q: 'Can my school, club, or city host a performance?',
    a: "Almost certainly. We tour with a small ensemble and minimal set. If you have a half-circle of stone, an outdoor courtyard, or a college quad, we'll travel. Use the form to start the conversation.",
  },
  {
    q: 'Is there a way to support the company beyond buying tickets?',
    a: "Yes. Subscribers receive the season's program; founding members underwrite the chorus, which is the most expensive and least negotiable part of any Greek play. Reach out and we'll send the patron one-pager.",
  },
];

export default function FAQ() {
  return (
    <section className="py-20 sm:py-24 bg-marble-100/40">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-xs uppercase tracking-capital text-ink-mute mb-3 text-center">
          Common Questions
        </p>
        <h2 className="carved text-ink text-3xl sm:text-4xl text-center">
          What you might be wondering
        </h2>

        <div className="mt-12 divide-y divide-marble-300/70 border-y border-marble-300/70">
          {Q.map((item, i) => (
            <details key={i} className="group py-6">
              <summary className="flex cursor-pointer items-start justify-between gap-6 list-none">
                <h3 className="font-display tracking-capital text-ink text-base sm:text-lg">
                  {item.q}
                </h3>
                <span
                  aria-hidden
                  className="text-2xl text-ink-mute transition-transform group-open:rotate-45 leading-none"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 font-serif text-lg text-ink-soft leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
