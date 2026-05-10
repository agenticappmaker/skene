// The starting repertory. Six plays — three tragedies, three comedies — that
// frame what SKḖNĒ is. Each is a real surviving Greek text; dates and
// playwrights are factual, summaries are written for a modern first-time
// reader (no academic gatekeeping).

export type Genre = 'tragedy' | 'comedy' | 'satyr';

export interface Play {
  slug: string;
  title: string;
  greek: string;
  playwright: string;
  year: string;
  genre: Genre;
  oneLine: string;
  hook: string;
  why: string;
  modernEcho: string;
  runtime: string;
}

export const PLAYS: Play[] = [
  {
    slug: 'oedipus-rex',
    title: 'Oedipus Rex',
    greek: 'Οἰδίπους Τύραννος',
    playwright: 'Sophocles',
    year: 'c. 429 BCE',
    genre: 'tragedy',
    oneLine: 'A king investigates a murder and discovers he is the killer.',
    hook:
      'The first detective story ever staged. The detective and the criminal ' +
      'are the same man — and he does not know it yet.',
    why:
      'Aristotle held this up as the perfect tragedy. The plot turns on a single ' +
      'irreversible reveal: every fact Oedipus uncovers tightens the noose he ' +
      'himself tied.',
    modernEcho: 'Every prestige whodunit owes a debt — from Chinatown to True Detective.',
    runtime: '95 minutes, no intermission',
  },
  {
    slug: 'antigone',
    title: 'Antigone',
    greek: 'Ἀντιγόνη',
    playwright: 'Sophocles',
    year: 'c. 441 BCE',
    genre: 'tragedy',
    oneLine: 'A young woman defies the state to bury her brother.',
    hook:
      'The original civil-disobedience play. One law says obey the king. Another, ' +
      'older law says bury your dead. Antigone chooses — and the choice destroys her.',
    why:
      'Hegel called it the central tragedy of Western literature: two competing ' +
      'goods, no compromise possible. It has been re-staged in every century since.',
    modernEcho: 'Performed in occupied France, apartheid South Africa, modern Tehran.',
    runtime: '110 minutes with one intermission',
  },
  {
    slug: 'medea',
    title: 'Medea',
    greek: 'Μήδεια',
    playwright: 'Euripides',
    year: '431 BCE',
    genre: 'tragedy',
    oneLine: 'A foreign wife, betrayed by her husband, takes a vengeance no one can match.',
    hook:
      'Jason left her for a younger, well-connected bride. Medea is brilliant, ' +
      'a sorceress, and a mother — and what she does next is the most shocking ' +
      'final scene in surviving Greek theater.',
    why:
      'Euripides put a woman at the center of a tragedy and wrote her ' +
      'unanswerable. Twenty-five centuries later the speech where she ' +
      'argues women suffer most still lands like a brick.',
    modernEcho: 'A direct ancestor of Gone Girl, Beloved, and every revenge film since.',
    runtime: '100 minutes, no intermission',
  },
  {
    slug: 'lysistrata',
    title: 'Lysistrata',
    greek: 'Λυσιστράτη',
    playwright: 'Aristophanes',
    year: '411 BCE',
    genre: 'comedy',
    oneLine: 'The women of Greece end a war by refusing to sleep with their husbands.',
    hook:
      'Athens has been at war with Sparta for twenty years. Lysistrata convinces ' +
      'the women on both sides to go on strike — sex strike — until the men sign ' +
      'peace. It is filthy, it is funny, and the politics still bite.',
    why:
      'The oldest surviving anti-war comedy. Banned, censored, and re-staged ' +
      'every time a war drags on too long.',
    modernEcho: 'Spike Lee adapted it as Chi-Raq in 2015. The structure still works.',
    runtime: '105 minutes with one intermission',
  },
  {
    slug: 'the-frogs',
    title: 'The Frogs',
    greek: 'Βάτραχοι',
    playwright: 'Aristophanes',
    year: '405 BCE',
    genre: 'comedy',
    oneLine: 'Dionysus goes to the underworld to bring a great poet back to a dying city.',
    hook:
      'The god of theater himself, dressed as Hercules, descends to Hades to ' +
      'judge a poetry contest between Aeschylus and Euripides. It is theater ' +
      'criticism written as a buddy comedy with frogs.',
    why:
      'Aristophanes asks the question every culture eventually has to: who do ' +
      'we read when the city is failing? The answer he gives is unexpectedly ' +
      'serious.',
    modernEcho: 'The blueprint for every "writers in the afterlife" sketch ever made.',
    runtime: '110 minutes with one intermission',
  },
  {
    slug: 'the-bacchae',
    title: 'The Bacchae',
    greek: 'Βάκχαι',
    playwright: 'Euripides',
    year: '405 BCE',
    genre: 'tragedy',
    oneLine: 'A king refuses to honor a new god. The god arrives in person.',
    hook:
      'Pentheus, young king of Thebes, bans the worship of Dionysus. Dionysus ' +
      'walks into his city in disguise. What follows is the most unsettling ' +
      'final image in Greek theater — a mother holding her son\'s head and not ' +
      'knowing whose it is.',
    why:
      'Written when Euripides was an old man in exile. It is his answer to ' +
      'every rationalist who thought ecstasy and the irrational could be ' +
      'legislated away.',
    modernEcho: 'Every story about a community refusing to see what is happening to it.',
    runtime: '115 minutes with one intermission',
  },
];

export const TRAGEDIES = PLAYS.filter((p) => p.genre === 'tragedy');
export const COMEDIES = PLAYS.filter((p) => p.genre === 'comedy');

export function getPlay(slug: string): Play | undefined {
  return PLAYS.find((p) => p.slug === slug);
}
