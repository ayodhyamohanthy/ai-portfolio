import Link from 'next/link';
import Image from 'next/image';
import { deepStudies } from '../deepStudyData';
import { cases } from '../data';
import { dossiers } from '../work/process/data';

export const metadata = {
  title: 'Every case, every record, one page | Ayodhya Mohanthy',
  description:
    'Three published cases, three live products, the design system, and the process record behind each, on one page. Every artifact is hosted here.',
};

const own = [
  { slug: 'skipwait', href: '/work/skipwait', label: 'Skipwait', kicker: 'OWN PRODUCT · LIVE · PUBLIC BUILD', line: 'A private referral network where assistants ask before they act: consent gates, approval cards, an activity log you can read.', img: '/cases/skipwait/01.jpg' },
  { slug: 'freecoffee', href: '/work/freecoffee', label: 'FreeCoffee', kicker: 'OWN PRODUCT · PUBLIC REPO · DEMO DATA', line: 'An ad product that shows the auction and the payout split, and prints a zero rather than a fake number.', img: '/cases/freecoffee/fc-home.jpg' },
  { slug: 'seatswap', href: '/work/seatswap', label: 'SeatSwap', kicker: 'OWN PRODUCT · BUILD PACK · LIVE PWA', line: 'A train berth-swap PWA shipped as a build pack, so several agents build in claimed lanes without colliding.', img: '/cases/seatswap/design-01-start.jpg' },
  { slug: 'ayodhya-system', href: '/work/ayodhya-system', label: 'ayodhya. design system', kicker: 'OWN SYSTEM · LIVE ON THIS SITE', line: 'The tokens, patterns and components this site runs on, readable by an agent and validated before release.', img: '/cases/system/system-live.png' },
];

export default function AllWork() {
  const published = deepStudies;
  const archive = cases.filter(c => !published.some(s => s.slug === c.slug) && !own.some(o => o.slug === c.slug));

  return (
    <main className="agentic-hub">
      <header>
        <Link href="/">Ayodhya Mohanthy</Link>
        <p>EVERY PROJECT · ONE PAGE · EVERY ARTIFACT HOSTED HERE</p>
        <h1>Every project, on one page.</h1>
        <span>
          Three published cases, three live products, the design system this site runs on, and the process record behind
          each. Nothing here sends you somewhere else to read the work.
        </span>
      </header>

      <section className="hub-internal">
        <h2>01 · Published cases</h2>
        <p>Client work, published as case studies. The outcome figures are the ones in the published material, and each case says what they cannot support.</p>
        <div className="agentic-hub-grid">
          {published.map((s, i) => (
            <article key={s.slug}>
              <Link href={`/work/${s.slug}`}>
                <Image src={`/cases/${s.slug}/${s.image}`} alt={`${s.title}: original project artifact`} width={800} height={520} style={{ width: '100%', height: 'auto', borderRadius: 12, border: '1px solid #e3e3e6' }} />
              </Link>
              <span>{String(i + 1).padStart(2, '0')} · {s.category}</span>
              <b>{s.title}</b>
              <p>{s.summary}</p>
              <p style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 6 }}><Link href={`/work/${s.slug}`}>Case study ↗</Link><Link href={`/work/process/${s.slug}`}>Process record ↗</Link></p>
            </article>
          ))}
        </div>
      </section>

      <section className="hub-internal">
        <h2>02 · My own products</h2>
        <p>Live or public builds, each with a case study and a process record. No outcome metric is claimed on any of them.</p>
        <div className="agentic-hub-grid">
          {own.map((o, i) => (
            <article key={o.slug}>
              <Link href={o.href}>
                <Image src={o.img} alt={`${o.label}: product artifact`} width={800} height={520} style={{ width: '100%', height: 'auto', borderRadius: 12, border: '1px solid #e3e3e6' }} />
              </Link>
              <span>{String(i + 4).padStart(2, '0')} · {o.kicker}</span>
              <b>{o.label}</b>
              <p>{o.line}</p>
              <p style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 6 }}><Link href={o.href}>Case study ↗</Link><Link href={`/work/process/${o.slug}`}>Process record ↗</Link></p>
            </article>
          ))}
        </div>
      </section>

      <section className="hub-internal">
        <h2>03 · The process behind each case</h2>
        <p>Twelve stages each: the problem, the evidence and what it changed, the directions rejected, the states, the tools, the limits, the gaps.</p>
        <div className="agentic-hub-grid">
          {dossiers.map((d, i) => (
            <Link key={d.slug} href={`/work/process/${d.slug}`}>
              <span>{String(i + 1).padStart(2, '0')} · {d.status}</span>
              <b>{d.title}</b>
              <p>{d.oneLine}</p>
              <i>Read the record ↗</i>
            </Link>
          ))}
        </div>
      </section>

      {archive.length > 0 && (
        <section className="hub-internal">
          <h2>04 · Earlier work in the archive</h2>
          <p>Studies outside the three deep dives, rebuilt here with their own artifacts. Concepts stay labeled as concepts.</p>
          <div className="agentic-facts">
            {archive.map(c => (
              <article key={c.slug}>
                <b>{c.category[0]}</b>
                <span><Link href={`/work/${c.slug}`}>{c.title} ↗</Link> {c.summary}</span>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="hub-internal">
        <h2>05 · The method behind it</h2>
        <div className="agentic-hub-grid">
          <Link href="/process"><span>MANUAL</span><b>Ten-step process manual</b><p>Brief to release, with the tools, templates and failure modes named.</p><i>Open ↗</i></Link>
          <Link href="/process/human-agent"><span>METHOD</span><b>The Checkable Loop</b><p>Humans at the center, agents in the loop, three gates.</p><i>Open ↗</i></Link>
          <Link href="/decisions"><span>DECISIONS</span><b>Decisions and tradeoffs</b><p>Every agentic decision, the alternative rejected, and where it came from.</p><i>Open ↗</i></Link>
          <Link href="/system"><span>SYSTEM</span><b>The design system</b><p>Tokens and rules an agent can read.</p><i>Open ↗</i></Link>
        </div>
      </section>
    </main>
  );
}
