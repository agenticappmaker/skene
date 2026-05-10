// A single quote slab. Greek source on top, modern translation big and
// readable below, attribution small. Replaces a generic testimonials block —
// we let the playwrights speak for themselves.

const QUOTES = [
  {
    greek: 'παθήματα μαθήματα',
    en: 'Sufferings are teachings.',
    by: 'Herodotus, Histories I.207',
  },
  {
    greek: 'πάντα ῥεῖ',
    en: 'Everything flows.',
    by: 'Heraclitus, c. 500 BCE',
  },
  {
    greek: 'γνῶθι σεαυτόν',
    en: 'Know yourself.',
    by: 'inscribed at the Temple of Apollo, Delphi',
  },
];

export default function Quote() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <ul className="grid grid-cols-1 gap-12 sm:grid-cols-3">
          {QUOTES.map((q) => (
            <li key={q.greek} className="text-center">
              <p className="font-display tracking-capital text-terracotta-500 text-sm">
                {q.greek}
              </p>
              <p className="font-serif italic text-2xl sm:text-3xl text-ink mt-3 leading-snug">
                "{q.en}"
              </p>
              <p className="mt-4 text-xs uppercase tracking-capital text-ink-mute">
                {q.by}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
