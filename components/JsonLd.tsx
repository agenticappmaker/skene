// Schema.org JSON-LD building blocks. Rendered as a single <script> tag per
// page. Google parses these to put the site into Knowledge Panel, Sitelinks,
// and Event-rich-result eligibility.

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://skene.show';

interface ScriptProps {
  data: object;
  id?: string;
}

function Script({ data, id }: ScriptProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// PerformingGroup is the most specific schema.org type for a theater company.
// We add TheaterGroup as an additionalType for stronger semantic signal.
export function OrganizationLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': ['PerformingGroup', 'TheaterGroup'],
    '@id': `${BASE}/#org`,
    name: 'SKḖNĒ',
    alternateName: ['Skene', 'Skēnē', 'Σκηνή'],
    url: BASE,
    logo: `${BASE}/favicon.svg`,
    description:
      'SKḖNĒ stages adaptations of Greek tragedy and comedy — Sophocles, Euripides, Aristophanes, Aeschylus — for modern audiences in amphitheaters and outdoor venues.',
    foundingLocation: { '@type': 'Place', name: 'New York, NY' },
    areaServed: 'United States',
    sameAs: [],
    keywords:
      'Greek tragedy, Greek comedy, Greek theater, Greek theatre, Sophocles, Euripides, Aristophanes, Aeschylus, Antigone, Oedipus Rex, Medea, Lysistrata, The Frogs, The Bacchae, classical theater, ancient Greek drama, amphitheater performance',
    genre: ['Greek Tragedy', 'Greek Comedy', 'Classical Theater', 'Adaptation'],
  };
  return <Script id="ld-org" data={data} />;
}

export function WebSiteLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE}/#site`,
    url: BASE,
    name: 'SKḖNĒ',
    publisher: { '@id': `${BASE}/#org` },
    inLanguage: 'en-US',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${BASE}/plays?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
  return <Script id="ld-site" data={data} />;
}

export function BreadcrumbLd({ items }: { items: { name: string; url: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url.startsWith('http') ? it.url : `${BASE}${it.url}`,
    })),
  };
  return <Script id="ld-crumbs" data={data} />;
}

interface PlayInput {
  slug: string;
  title: string;
  greek: string;
  playwright: string;
  year: string;
  genre: string;
  oneLine: string;
  hook: string;
}

// CreativeWork + Play schema for each repertory entry. Surfaces as
// "performances of [Play Name]" in Google when paired with Event records.
export function PlayLd({ play }: { play: PlayInput }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': ['CreativeWork', 'Play'],
    '@id': `${BASE}/plays/${play.slug}#play`,
    name: play.title,
    alternateName: play.greek,
    inLanguage: 'en',
    translationOfWork: {
      '@type': 'CreativeWork',
      name: play.greek,
      inLanguage: 'grc',
      author: { '@type': 'Person', name: play.playwright },
      datePublished: play.year,
    },
    author: { '@type': 'Person', name: play.playwright },
    genre: play.genre === 'tragedy' ? 'Greek Tragedy' : 'Greek Comedy',
    abstract: play.oneLine,
    description: play.hook,
    isPartOf: { '@id': `${BASE}/plays#repertory` },
    publisher: { '@id': `${BASE}/#org` },
  };
  return <Script id={`ld-play-${play.slug}`} data={data} />;
}

interface EventInput {
  date: string; // ISO 8601
  title: string;
  venue: string;
  city: string;
  region: string;
  url: string;
  playSlug?: string;
}

// Event schema for upcoming performances. Each one is eligible for the
// Google Events rich result when date, location, and name are present.
export function EventsLd({ events }: { events: EventInput[] }) {
  const data = events.map((e) => ({
    '@context': 'https://schema.org',
    '@type': 'TheaterEvent',
    name: `${e.title} — performed by SKḖNĒ`,
    startDate: e.date,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: e.venue,
      address: {
        '@type': 'PostalAddress',
        addressLocality: e.city,
        addressRegion: e.region,
        addressCountry: 'US',
      },
    },
    performer: { '@id': `${BASE}/#org` },
    organizer: { '@id': `${BASE}/#org` },
    workPerformed: e.playSlug
      ? { '@id': `${BASE}/plays/${e.playSlug}#play` }
      : undefined,
    url: e.url,
    image: `${BASE}/og.png`,
  }));
  return <Script id="ld-events" data={data} />;
}

// FAQPage schema lifts the homepage FAQ into Google's expandable FAQ
// rich result. Mirrors the visible content one-for-one.
export function FAQLd({ items }: { items: { q: string; a: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
  return <Script id="ld-faq" data={data} />;
}
