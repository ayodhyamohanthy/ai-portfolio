import Link from 'next/link';
import { dossiers, dossierCounts, provenanceNotes } from './data';

export const metadata = {
  title: 'Seven process records: every project, stage by stage | Ayodhya Mohanthy',
  description:
    'The design process behind each project: the evidence, the directions rejected, the states designed, the limits and the gaps. Seven records, each stage labeled with where it comes from.',
};

const repeats = [
  { b: '01', h: 'The first move is always the same', p: 'Find out where people actually stop: analytics, interviews, recordings, a live product, a repository. Design starts after that, not instead of it.' },
  { b: '02', h: 'Scope was argued for in writing', p: 'The enterprise work picked one workflow by task severity and delivery effort. The products picked one promise each, and the argument for it is in the record.' },
  { b: '03', h: 'The states carry the product', p: 'Blocked forms, failed runs, unclaimed requests, honest zeros, a match that never replies. They are listed per project, because each project had to answer for different ones.' },
  { b: '04', h: 'Every stage says where it came from', p: 'The published case, a public repository, the live product, my own decision log, or nowhere. The last one is a gap, and it stays visible.' },
  { b: '05', h: 'The limit sits next to the number', p: 'No baseline, no control, seven participants, source-reported. Where no figure exists, the record says so instead of reaching for one.' },
];

export default function ProcessHub() {
  const totalStages = dossiers.reduce((n, d) => n + d.stages.length, 0);
  const totalDecisions = dossiers.reduce((n, d) => n + d.decisions.length, 0);
  const totalStates = dossiers.reduce((n, d) => n + d.states.length, 0);
  return (
    <main className="agentic-hub">
      <header>
        <Link href="/">Ayodhya Mohanthy</Link>
        <p>SEVEN RECORDS · 84 STAGES · A LABEL ON EVERY ONE</p>
        <h1>Seven projects, and what each stage actually produced.</h1>
        <span>
          Each record runs the same way: the problem, the evidence and what it changed, the directions rejected, the
          states designed, the limits, the gaps. {totalStages} stages, {totalDecisions} decisions and {totalStates} states
          across seven projects, every one labeled with where it comes from. A stage with no artifact behind it is listed
          as a gap, not filled in.
        </span>
      </header>

      <section className="agentic-facts" aria-label="What these records contain">
        <article><b>PROJECTS</b><span>Three published enterprise and growth projects, three live products of mine, and the design system this site runs on.</span></article>
        <article><b>RANGE</b><span>Enterprise integration, growth and positioning, B2B workflow prioritization, a referral marketplace, an ad product, a multi-agent PWA, and a design system.</span></article>
        <article><b>DEPTH</b><span>{totalStages} stages, {totalDecisions} decisions with the alternative rejected and its cost, {totalStates} states, and the measurement limit written next to each outcome.</span></article>
        <article><b>RULE</b><span>Nothing is filled in. Where the record has no artifact for a step, the step says so, which is why some stages read as gaps.</span></article>
      </section>

      <div className="agentic-hub-grid">
        {dossiers.map((d, i) => {
          const c = dossierCounts(d);
          return (
            <Link key={d.slug} href={`/work/process/${d.slug}`}>
              <span>{String(i + 1).padStart(2, '0')} · {d.status}</span>
              <b>{d.title}</b>
              <p>{d.oneLine}</p>
              <i>
                {c.stages} stages · {c.decisions} decisions · {c.gaps} stated gaps · Read the record ↗
              </i>
            </Link>
          );
        })}
      </div>

      <section className="hub-internal">
        <h2>What repeats across the records</h2>
        <p>Five moves show up in all seven projects. The repetition is the method; the cases are where it gets tested.</p>
        <div className="agentic-hub-grid">
          {repeats.map(r => (
            <article key={r.b}>
              <span>{r.b} · METHOD</span>
              <b>{r.h}</b>
              <p>{r.p}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="hub-internal">
        <h2>How to read a label</h2>
        <p>A stage is only as strong as the artifact behind it. The label is part of the claim.</p>
        <div className="agentic-facts">
          {provenanceNotes.map(p => (
            <article key={p.label}><b>{p.label}</b><span>{p.note}</span></article>
          ))}
        </div>
      </section>

      <section className="hub-internal">
        <h2>The work itself</h2>
        <div className="agentic-hub-grid">
          <Link href="/cases"><span>ONE WALK</span><b>Every case in one place</b><p>All the case studies and all seven records on one page, so nobody has to guess which door leads where.</p><i>Open the index ↗</i></Link>
          <Link href="/#cases"><span>SELECTED WORK</span><b>Three published cases</b><p>The enterprise projects, with every original artifact and the evidence notes.</p><i>Read the cases ↗</i></Link>
          <Link href="/agentic-work"><span>OWN PRODUCTS</span><b>What I built with agents</b><p>Four products of mine, each with its case study and its process record.</p><i>Open the hub ↗</i></Link>
          <Link href="/process"><span>METHOD</span><b>The process manual</b><p>The ten steps, with the tools, templates and failure modes I hit on the way.</p><i>Open the manual ↗</i></Link>
          <Link href="/decisions"><span>DECISIONS</span><b>Decisions and tradeoffs</b><p>Every agentic decision, the alternative rejected, and where it came from.</p><i>Open the log ↗</i></Link>
        </div>
      </section>
    </main>
  );
}
