import JoinForm from './JoinForm';

export default function CTA() {
  return (
    <section id="reserve" className="py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
            Take a seat
          </p>
          <h2 className="carved text-ink text-3xl sm:text-4xl leading-tight">
            The chorus enters<br />when the city is ready
          </h2>
          <p className="mt-5 font-serif text-lg sm:text-xl text-ink-soft leading-relaxed max-w-xl">
            Subscribe and we'll write to you once each season — when the next
            program is locked, when tickets open, when a performance is coming
            within an hour's drive of where you live. That is the entire
            promise. No fluff between.
          </p>
          <p className="mt-5 text-sm text-ink-mute italic">
            "All men by nature desire to know." — Aristotle, opening of the Metaphysics.
          </p>
        </div>
        <div className="self-center">
          <JoinForm intent="cta" />
        </div>
      </div>
    </section>
  );
}
