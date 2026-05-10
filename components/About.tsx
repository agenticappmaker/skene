export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
            About SKḖNĒ
          </p>
          <h2 className="carved text-ink text-3xl sm:text-4xl leading-tight">
            The stage<br />before the stage
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-5 font-serif text-lg sm:text-xl text-ink-soft leading-relaxed">
          <p>
            <span className="font-display tracking-capital text-ink">SKḖNĒ</span>{' '}
            (σκηνή) is the Greek word for the wooden hut behind the actors —
            the room they emerged from in costume, the room a god could appear on
            top of, the room the word <em>scene</em> still carries inside it.
            Twenty-five centuries later, almost everything we call theater
            traces back to that little building.
          </p>
          <p>
            We make the plays the Greeks wrote sound the way they were meant to
            sound: spoken, public, alive in a city. Our adaptations are in plain
            modern English, performed in the round, with a chorus of locals
            instead of academics. No subtitles, no apologies — just the work
            that invented tragedy and comedy, given back to the people they
            were written for.
          </p>
          <p className="font-sans text-base text-ink-mute italic">
            We tour amphitheaters, courtyards, and college quads. If you have a
            stone half-circle and a hundred chairs, we'll find you.
          </p>
        </div>
      </div>
    </section>
  );
}
