import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Pillars from '@/components/Pillars';
import Repertory from '@/components/Repertory';
import TragedyVsComedy from '@/components/TragedyVsComedy';
import Quote from '@/components/Quote';
import Season from '@/components/Season';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import { OrganizationLd, WebSiteLd, FAQLd, EventsLd } from '@/components/JsonLd';
import { SEASON } from '@/lib/season';

const FAQ_ITEMS = [
  {
    q: 'Are the plays performed in ancient Greek?',
    a: "No. We perform in plain modern English. The chorus sometimes opens with a single Greek phrase — projected with a translation — to remind everyone whose room we're in. Then the play moves at the speed of speech.",
  },
  {
    q: 'I have never seen a Greek play. Where do I start?',
    a: 'Antigone or Lysistrata. Antigone is the most accessible tragedy — one woman, one decision, ninety minutes. Lysistrata is the most accessible comedy — a war is on, the women have had it, hilarity follows.',
  },
  {
    q: 'How long is a performance?',
    a: 'Each adaptation runs between 95 and 115 minutes. Tragedies are usually performed straight through; comedies have one intermission.',
  },
  {
    q: 'Are the shows family-friendly?',
    a: 'Tragedies are appropriate for ages 14 and up. The comedies are unambiguously adult — Aristophanes wrote about sex and politics in the same breath, and we keep it that way.',
  },
  {
    q: 'Can my school, club, or city host a performance?',
    a: 'Almost certainly. We tour with a small ensemble and a minimal set. If you have a half-circle of stone, an outdoor courtyard, or a college quad, we will travel.',
  },
  {
    q: 'Is there a way to support the company beyond buying tickets?',
    a: "Yes. Subscribers receive the season's program; founding members underwrite the chorus, which is the most expensive and least negotiable part of any Greek play.",
  },
];

export default function HomePage() {
  return (
    <>
      <OrganizationLd />
      <WebSiteLd />
      <EventsLd events={SEASON} />
      <FAQLd items={FAQ_ITEMS} />
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Pillars />
        <Repertory />
        <TragedyVsComedy />
        <Quote />
        <Season />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
