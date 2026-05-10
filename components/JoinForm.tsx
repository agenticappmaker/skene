'use client';

import { useState } from 'react';

// Reusable above-the-fold capture form. Posts to /api/contact, shows
// inline success/error, and never blocks the page on a failed submit.

type Status = 'idle' | 'submitting' | 'ok' | 'error';

interface Props {
  variant?: 'hero' | 'inline';
  intent?: string;
}

export default function JoinForm({ variant = 'hero', intent = 'newsletter' }: Props) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string>('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setError('');

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      message: String(fd.get('message') || '').trim(),
      intent,
    };

    if (!payload.email || !/^\S+@\S+\.\S+$/.test(payload.email)) {
      setStatus('error');
      setError('Please enter a valid email.');
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || 'Something went wrong.');
      }
      setStatus('ok');
      e.currentTarget.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (status === 'ok') {
    return (
      <div
        role="status"
        className="rounded-column border border-marble-300 bg-marble-50/80 p-6 text-ink"
      >
        <p className="font-serif text-2xl italic">A seat is held for you.</p>
        <p className="mt-1 text-sm text-ink-soft">
          We'll write before the next show — and never sell your name to a sophist.
        </p>
      </div>
    );
  }

  const isHero = variant === 'hero';

  return (
    <form
      onSubmit={onSubmit}
      className={`rounded-column ${
        isHero
          ? 'border border-marble-300/80 bg-marble-50/85 backdrop-blur-sm shadow-stone p-6 sm:p-7'
          : 'border border-marble-300 bg-marble-50 p-6'
      }`}
      aria-label="Join SKḖNĒ"
    >
      <p className="text-xs uppercase tracking-capital text-ink-mute mb-3">
        Reserve a seat — no charge to subscribe
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="sr-only">Name</span>
          <input
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full rounded-column border border-marble-300 bg-marble-50 px-4 py-3 text-base text-ink placeholder:text-ink-mute focus:border-terracotta-500 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-column border border-marble-300 bg-marble-50 px-4 py-3 text-base text-ink placeholder:text-ink-mute focus:border-terracotta-500 focus:outline-none"
          />
        </label>
      </div>
      <label className="mt-3 block">
        <span className="sr-only">Message</span>
        <textarea
          name="message"
          rows={2}
          placeholder="Which play has been on your mind? (optional)"
          className="w-full rounded-column border border-marble-300 bg-marble-50 px-4 py-3 text-base text-ink placeholder:text-ink-mute focus:border-terracotta-500 focus:outline-none"
        />
      </label>
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center rounded-column bg-ink px-6 py-3 text-sm uppercase tracking-capital text-marble-50 transition hover:bg-terracotta-700 disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending…' : 'Take my seat'}
        </button>
        <p className="text-xs text-ink-mute">
          We'll send the next season's program. One email at a time.
        </p>
      </div>
      {status === 'error' && error ? (
        <p role="alert" className="mt-3 text-sm text-terracotta-700">
          {error}
        </p>
      ) : null}
    </form>
  );
}
