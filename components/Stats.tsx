import Meander from './Meander';

const STATS = [
  { n: '2,500+', label: 'years of continuous performance' },
  { n: '32', label: 'surviving Greek tragedies & comedies' },
  { n: '17,000', label: 'seats in the Theater of Dionysus, Athens' },
  { n: '6', label: 'plays in our opening repertory' },
];

export default function Stats() {
  return (
    <section className="py-14 sm:py-16 border-y border-marble-200/70 bg-marble-50/50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-y-10 gap-x-6 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl sm:text-4xl text-ink">
                {s.n}
              </div>
              <div className="mt-2 text-xs uppercase tracking-capital text-ink-mute">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <Meander className="mt-12" />
      </div>
    </section>
  );
}
