import Link from 'next/link';

export const metadata = {
  title: 'Home surveying: a home survey concept prototype | Ayodhya Mohanthy',
  description:
    'An independent concept for buying a UK home survey: describe the home, check the details the guide picked up, then read a sample Level 3 report in plain English. Concept prototype, sample data, independent of any survey provider.',
  robots: { index: false, follow: false },
};

const inside: [string, string][] = [
  [
    'Find the survey from the home',
    'Describe the property and what worries you. The guide reads back the age, the extension, the flat roof and asks you to check them before it suggests anything.',
  ],
  [
    'One service, one starting price',
    'Level 2, Level 3 or a valuation, each with the kind of home it fits and the price it starts from, instead of a menu to decode.',
  ],
  [
    'A sample report in plain English',
    "A surveyor's finding beside the everyday explanation, and the question to put to the seller or a tradesperson before exchange.",
  ],
  [
    'The design process, inside it',
    'The brief, the market and buyer research, the three changes I would make first, the before-and-after and the test plan sit in the prototype itself, behind the dock.',
  ],
];

export default function HomeSurveying() {
  return (
    <main className="anp">
      <header className="process-hero">
        <p className="eyebrow">CONCEPT PROTOTYPE · HOME SURVEYS · INDEPENDENT CONCEPT</p>
        <h1>Know what you&apos;re buying, before you book a survey.</h1>
        <p className="lede">
          A buyer choosing a RICS home survey has to work out which level they need, what it costs and what the
          report will actually say. This prototype starts from the home rather than the product list: describe the
          property, check the details the guide picked up, then read a sample Level 3 report with the
          surveyor&apos;s wording explained in everyday language.
        </p>
        <div className="chips">
          <span>Concept prototype</span>
          <span>Sample data, simulated guidance</span>
          <span>Independent of any survey provider</span>
          <span>Built with an AI coding agent, directed by me</span>
        </div>
        <p style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center', margin: '30px 0 0' }}>
          <a
            href="/prototype/home-surveying/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#111',
              color: '#fff',
              padding: '13px 22px',
              borderRadius: 999,
              fontWeight: 600,
              fontSize: 15,
              textDecoration: 'none',
              border: '1px solid #111',
            }}
          >
            Open the prototype full screen ↗
          </a>
          <a href="/prototype/home-surveying/design-process/">The design process inside it ↗</a>
        </p>
      </header>

      <section className="anp-tries">
        {inside.map(([t, d], i) => (
          <article key={t}>
            <span>0{i + 1}</span>
            <h2>{t}</h2>
            <p>{d}</p>
          </article>
        ))}
      </section>

      <p className="anp-note">
        Concept prototype, built as an independent exercise: the AI guidance, estimates and bookings are simulated,
        nothing is submitted to any survey provider and no personal data is stored. Public pages were reviewed in
        December 2026, so prices and ratings inside are snapshots, not service guarantees, and there were no primary
        buyer interviews or internal analytics to work from. AI helped me explore and build it; it did not interview
        a buyer or inspect a home. Back to{' '}
        <Link href="/">the portfolio</Link>.
      </p>
    </main>
  );
}
