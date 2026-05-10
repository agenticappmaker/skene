// The full touring season — single source of truth shared by the homepage
// strip, the /events page, and the JSON-LD Event schema.

export interface Show {
  date: string; // ISO 8601 with timezone
  display: string;
  title: string;
  playSlug: string;
  venue: string;
  city: string;
  region: string;
  note: string;
  tickets: string;
  url: string;
}

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://skene.show';

export const SEASON: Show[] = [
  {
    date: '2026-06-21T20:00:00-04:00',
    display: 'Saturday, June 21',
    title: 'Antigone',
    playSlug: 'antigone',
    venue: 'Riverside Park Amphitheater',
    city: 'New York',
    region: 'NY',
    note: 'Solstice opening. Free admission, reserved seating.',
    tickets: 'Reserve by joining',
    url: `${BASE}/events#antigone-nyc`,
  },
  {
    date: '2026-07-19T19:30:00-07:00',
    display: 'Saturday, July 19',
    title: 'Lysistrata',
    playSlug: 'lysistrata',
    venue: 'Greek Theatre at UC Berkeley',
    city: 'Berkeley',
    region: 'CA',
    note: 'New adaptation premiere.',
    tickets: 'Pay what you can',
    url: `${BASE}/events#lysistrata-berkeley`,
  },
  {
    date: '2026-08-09T20:00:00-04:00',
    display: 'Friday, August 9',
    title: 'Oedipus Rex',
    playSlug: 'oedipus-rex',
    venue: 'Caramoor Center for Music and the Arts',
    city: 'Katonah',
    region: 'NY',
    note: 'One night only, under starlight.',
    tickets: '$20 general · $5 students',
    url: `${BASE}/events#oedipus-caramoor`,
  },
  {
    date: '2026-09-13T19:00:00-07:00',
    display: 'Saturday, September 13',
    title: 'The Frogs',
    playSlug: 'the-frogs',
    venue: 'Getty Villa Outdoor Theater',
    city: 'Pacific Palisades',
    region: 'CA',
    note: 'Aristophanes by the Pacific.',
    tickets: 'Hosted by the Villa',
    url: `${BASE}/events#frogs-getty`,
  },
  {
    date: '2026-10-04T19:00:00-04:00',
    display: 'Saturday, October 4',
    title: 'Medea',
    playSlug: 'medea',
    venue: 'Tanglewood',
    city: 'Lenox',
    region: 'MA',
    note: 'Autumn closing of the touring season.',
    tickets: 'Reserve by joining',
    url: `${BASE}/events#medea-tanglewood`,
  },
  {
    date: '2026-10-24T20:00:00-04:00',
    display: 'Friday, October 24',
    title: 'The Bacchae',
    playSlug: 'the-bacchae',
    venue: 'Princeton McCarter Outdoor Stage',
    city: 'Princeton',
    region: 'NJ',
    note: 'Single performance, capped at 200 seats.',
    tickets: '$25 general',
    url: `${BASE}/events#bacchae-princeton`,
  },
];
