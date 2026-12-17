/* eslint-disable @next/next/no-img-element */
'use client';

/* The case sequence on the landing: one case study on screen at a time. The
   cover fills the block, a click anywhere on it brings the next case in from
   the right, and the sixth wraps round to the first. "Open case" in the row
   above is the way into the full case, so advancing and reading stay two
   different jobs. Each cover is the case's own first page, captured from the
   live page: no paragraph, no card chrome, no summary. */
import {useEffect, useRef, useState} from 'react';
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

const n = covers.length;
const pad = (i: number) => String(i + 1).padStart(2, '0');

export default function FeaturedStudies() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const clear = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(clear.current), []);

  const advance = () => {
    setPrev(active);
    setActive((i) => (i + 1) % n);
    window.clearTimeout(clear.current);
    clear.current = window.setTimeout(() => setPrev(null), 700);
  };

  const next = (active + 1) % n;
  const current = covers[active];

  return (
    <section className="case-covers" id="cases" aria-label="Case studies, one cover at a time">
      <div className="case-head">
        <p className="case-covers-note">Case covers · click a cover for the next case</p>
        <div className="case-head-right">
          <span className="case-count" aria-live="polite">
            {pad(active)} / {pad(n - 1)}
          </span>
          <Link className="case-cover-go" href={current.href} aria-label={`Open the ${current.alt}`}>
            Open case ↗
          </Link>
        </div>
      </div>

      <div className="case-frame">
        <button type="button" className="case-stage" onClick={advance} aria-label="Show the next case">
        {covers.map((c, i) => {
          const pos = i === active ? 'active' : i === prev ? 'prev' : 'away';
          return (
            <span className="case-slide" data-pos={pos} key={c.slug} aria-hidden={pos !== 'active'}>
              <picture>
                <source media="(max-width:700px)" srcSet={`/covers/${c.slug}-phone.jpg`} />
                <img
                  src={`/covers/${c.slug}.jpg`}
                  alt={c.alt}
                  width={1600}
                  height={1000}
                  loading={i === active || i === next ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </picture>
            </span>
          );
        })}
        </button>
      </div>
    </section>
  );
}
