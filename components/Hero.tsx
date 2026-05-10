import JoinForm from './JoinForm';
import Amphitheater from './Amphitheater';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Amphitheater />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pb-16 pt-14 lg:grid-cols-2 lg:gap-14 lg:pb-24 lg:pt-20">
        <div className="rise">
          <p className="text-xs uppercase tracking-capital text-ink-mute mb-5">
            Σκηνή · Stage · Scene
          </p>
          <h1 className="carved text-ink text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            Sk<span className="text-terracotta-500">ē</span>n<span className="text-terracotta-500">ē</span>
          </h1>
          <p className="font-serif italic text-ink-soft text-2xl sm:text-3xl mt-5 max-w-xl leading-snug">
            Greek tragedy and comedy, staged for our age — under marble, under
            starlight, with the dust still on it.
          </p>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-ink-soft">
            We adapt Sophocles, Euripides, Aristophanes and the dramatists
            who invented the form. No museum velvet, no academic gatekeeping.
            Just the plays — alive, in plain English, with the chorus
            speaking in the voice of the city outside.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#repertory"
              className="inline-flex items-center rounded-column border border-ink/70 px-5 py-3 text-xs uppercase tracking-capital text-ink hover:bg-ink hover:text-marble-50 transition"
            >
              See the repertory
            </a>
            <a
              href="#why-greeks"
              className="inline-flex items-center rounded-column px-5 py-3 text-xs uppercase tracking-capital text-ink-soft hover:text-terracotta-500 transition"
            >
              Why the Greeks ↓
            </a>
          </div>
        </div>

        <div id="join" className="rise-2 self-center">
          <JoinForm />
        </div>
      </div>
    </section>
  );
}
