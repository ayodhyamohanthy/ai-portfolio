/* eslint-disable @next/next/no-img-element */

/* The case sequence on the landing: one cover per screenful, and each cover is
   the case's own first page, captured from the live page. No paragraph, no
   card chrome, no summary - a screener scrolls one cover after another and
   opens the one that interests them. The cover carries the case's own headline
   and artifact, so the page does not repeat them. */
import Link from 'next/link';
import './deep-studies.css';

const covers = [
  {
    slug: 'scispace',
    href: '/work/scispace/visual',
    alt: 'SciSpace, shown not told: a near-zero-text visual case. First page of the case.',
  },
  {
    slug: 'application-automation',
    href: '/work/application-automation',
    alt: 'Make an acquired builder feel like part of the platform. First page of the case.',
  },
  {
    slug: 'data-product-design',
    href: '/work/data-product-design',
    alt: 'Rebuild a million-visitor site around what people actually did. First page of the case.',
  },
  {
    slug: 'ad-platform',
    href: '/work/ad-platform',
    alt: 'Cut the steps a B2B wizard did not need. First page of the case.',
  },
  {
    slug: 'skipwait',
    href: '/work/skipwait',
    alt: 'Skipwait: a private referral network designed agent-first. First page of the case.',
  },
  {
    slug: 'agentic-work',
    href: '/agentic-work',
    alt: 'Skipwait, FreeCoffee, SeatSwap and the system they run on. First page of the collection.',
  },
];

export default function FeaturedStudies() {
  return (
    <section className="case-covers" id="cases" aria-label="Case studies, one cover each">
      <p className="case-covers-note">Case covers · open the one you want to read</p>
      {covers.map((c) => (
        <div className="case-item" key={c.slug}>
          <div className="case-item-head">
            <Link className="case-cover-go" href={c.href} aria-label={`Open ${c.alt}`}>
              Open case ↗
            </Link>
          </div>
          <Link className="case-cover" href={c.href} aria-label={`${c.alt} Open the case.`}>
            <picture>
              <source media="(max-width:700px)" srcSet={`/covers/${c.slug}-phone.jpg`} />
              <img src={`/covers/${c.slug}.jpg`} alt={c.alt} width={1600} height={1000} loading="lazy" />
            </picture>
          </Link>
        </div>
      ))}
    </section>
  );
}
