import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-marble-300/70 bg-marble-50/60">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <p className="carved text-ink text-2xl">
              Sk<span className="text-terracotta-500">ē</span>n<span className="text-terracotta-500">ē</span>
            </p>
            <p className="mt-3 font-serif italic text-ink-soft text-lg max-w-xs">
              The room behind the actors — and the room you are about to enter.
            </p>
          </div>

          <nav className="sm:col-span-3">
            <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">Visit</p>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li><Link href="/plays" className="hover:text-terracotta-500">Repertory</Link></li>
              <li><Link href="/events" className="hover:text-terracotta-500">Season</Link></li>
              <li><Link href="/history" className="hover:text-terracotta-500">History of Greek theater</Link></li>
              <li><Link href="/about" className="hover:text-terracotta-500">About SKḖNĒ</Link></li>
              <li><Link href="/#join" className="hover:text-terracotta-500">Join</Link></li>
            </ul>
          </nav>

          <div className="sm:col-span-4">
            <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">Company</p>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>Touring company · Northeast US + travelling</li>
              <li>Booking inquiries via the form on any page</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-marble-300/70 pt-6 text-xs text-ink-mute sm:flex-row sm:items-center">
          <p>© {year} SKḖNĒ. Performed in adaptation under marble.</p>
          <p className="font-display tracking-capital">
            σκηνή · stage · scene
          </p>
        </div>
      </div>
    </footer>
  );
}
