/* eslint-disable @next/next/no-img-element */

/* The case run on the landing: one case per screen. Each panel is a full
   viewport tall with a single caption line above the case's own first page, and
   each panel is a scroll snap point, so a scroll lands on a whole case rather
   than between two. The cover is the case page itself, captured from the live
   page, so the panel carries the case's own headline and artifact. */
import Link from 'next/link';
import './deep-studies.css';

type CaseRow = { slug: string; short: string; href: string; line: string; alt: string; proto?: string };

const cases: CaseRow[] = [
  {
    slug: 'scispace',
    short: 'Case 01 · SciSpace, shown not told',
    href: '/work/scispace/visual',
    line: 'SciSpace, shown not told: a near-zero-text visual case for a research platform.',
    alt: 'SciSpace, shown not told: a near-zero-text visual case. First page of the case.',
    proto: '/vibe-proto',
  },
  {
    slug: 'application-automation',
    short: 'Case 02 · An acquired builder, made native',
    href: '/work/application-automation',
    line: 'Make an acquired builder feel like part of the platform. Enterprise systems, product integration.',
    alt: 'Make an acquired builder feel like part of the platform. First page of the case.',
  },
  {
    slug: 'data-product-design',
    short: 'Case 03 · A million-visitor site, rebuilt',
    href: '/work/data-product-design',
    line: 'Rebuild a million-visitor site around what people actually did. Data product.',
    alt: 'Rebuild a million-visitor site around what people actually did. First page of the case.',
  },
  {
    slug: 'ad-platform',
    short: 'Case 04 · A B2B wizard, cut down',
    href: '/work/ad-platform',
    line: 'Cut the steps a B2B wizard did not need. Ad platform, workflow.',
    alt: 'Cut the steps a B2B wizard did not need. First page of the case.',
  },
  {
    slug: 'skipwait',
    short: 'Case 05 · Skipwait, designed agent-first',
    href: '/work/skipwait',
    line: 'Skipwait: a private referral network designed agent-first. Self-initiated.',
    alt: 'Skipwait: a private referral network designed agent-first. First page of the case.',
  },
  {
    slug: 'agentic-work',
    short: 'Case 06 · Four builds, one system',
    href: '/agentic-work',
    line: 'Skipwait, FreeCoffee, SeatSwap and the system they run on. Four builds, one system.',
    alt: 'Skipwait, FreeCoffee, SeatSwap and the system they run on. First page of the collection.',
  },
];

const pad = (i: number) => String(i + 1).padStart(2, '0');

export default function FeaturedStudies() {
  return (
    <div className="case-panels" id="cases">
      {cases.map((c, i) => (
        <section className="case-panel" key={c.slug} aria-label={c.alt}>
          <div className={c.proto ? 'case-cap case-cap-duo' : 'case-cap'}>
            <p>
              <span className="cap-long">
                <b>Case {pad(i)}</b> — {c.line}
              </span>
              <span className="cap-short">{c.short}</span>
            </p>
            <div className="case-cap-actions">
              {c.proto ? (
                <a
                  className="case-proto-go"
                  href={c.proto}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open the interactive SciSpace prototype in a new tab"
                >
                  Open prototype ↗
                </a>
              ) : null}
              <Link className="case-cover-go" href={c.href} aria-label={`Open the ${c.alt}`}>
                Open case ↗
              </Link>
            </div>
          </div>
          <Link className="case-shot" href={c.href} aria-label={c.alt}>
            <picture>
              <source media="(max-width:700px)" srcSet={`/covers/${c.slug}-phone.jpg`} />
              <img
                src={`/covers/${c.slug}.jpg`}
                alt={c.alt}
                width={1600}
                height={1000}
                loading={i < 2 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </picture>
          </Link>
        </section>
      ))}
    </div>
  );
}
