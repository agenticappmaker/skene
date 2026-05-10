export default function TragedyVsComedy() {
  return (
    <section id="why-greeks" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
            Tragedy & Comedy
          </p>
          <h2 className="carved text-ink text-3xl sm:text-4xl">
            The two masks, explained simply
          </h2>
          <p className="mt-4 font-serif text-lg sm:text-xl text-ink-soft leading-relaxed">
            The Greeks invented both forms in the same city, in the same
            century, in the same festival. They thought you needed both to
            understand a life.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <article className="rounded-column border border-marble-300 bg-marble-50 p-8 shadow-stone">
            <p className="text-xs uppercase tracking-capital text-terracotta-500 mb-3">
              τραγῳδία · Tragedy
            </p>
            <h3 className="carved text-ink text-2xl">A great person falls</h3>
            <p className="mt-4 font-serif text-lg text-ink-soft leading-relaxed">
              A character we recognize as serious — a king, a queen, a
              general — meets a force they cannot bend: fate, the gods,
              their own nature. The play shows the fall slowly, step by
              step, until we feel both <em>pity</em> for the person and
              <em> fear</em> that the same shape of disaster could find us.
            </p>
            <p className="mt-4 text-sm text-ink-mute">
              Aristotle named the result <em>katharsis</em> — a clean-out, a
              release. You leave a tragedy lighter, not heavier.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink-soft">
              <li>· Performed at the City Dionysia each spring</li>
              <li>· Three plays + one satyr play, performed in a single day</li>
              <li>· The chorus speaks for the city watching</li>
            </ul>
          </article>

          <article className="rounded-column border border-marble-300 bg-marble-50 p-8 shadow-stone">
            <p className="text-xs uppercase tracking-capital text-terracotta-500 mb-3">
              κωμῳδία · Comedy
            </p>
            <h3 className="carved text-ink text-2xl">An ordinary person wins</h3>
            <p className="mt-4 font-serif text-lg text-ink-soft leading-relaxed">
              A character we recognize as ordinary — a farmer, a baker, a
              wife tired of war — has a wild idea, executes it with full
              commitment, and against every reasonable expectation, succeeds.
              The plays are filthy, political, and unembarrassed about
              naming politicians by name.
            </p>
            <p className="mt-4 text-sm text-ink-mute">
              Old Comedy was the city's release valve. You could not insult
              the archon in the agora. You could insult him on stage, by
              name, with the archon in the front row.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink-soft">
              <li>· Performed at the Lenaia each winter and at the Dionysia</li>
              <li>· The chorus often dressed as animals, clouds, or wasps</li>
              <li>· Only Aristophanes survives in any number — eleven plays</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
