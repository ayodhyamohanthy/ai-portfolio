import Link from 'next/link';
import { dossiers, dossierCounts, provenanceNotes } from './data';

export const metadata = {
  title: 'Process records: every project, stage by stage | Ayodhya Mohanthy',
  description:
    'The full design process behind each project: the problem, the evidence, the directions rejected, the states designed, the measurement limits and the gaps. Seven records, each stage labeled with where it comes from.',
};

const repeats = [
  { b: '01', h: 'Evidence before direction', p: 'In every record the first move is the same: find out where people actually stop. Analytics, interviews, recordings, a live product or a repository. The design starts after that, not instead of it.' },
  { b: '02', h: 'Scope chosen, not inherited', p: 'The enterprise work picked one workflow by task severity and delivery effort. The products picked one promise each. Scope was argued for in writing every time, and the argument is in the record.' },
  { b: '03', h: 'States are the design material', p: 'Blocked forms, failed runs, unclaimed requests, honest zeros, a match that never replies. The states carry the product more than the happy path does, so they are listed per project rather than described once.' },
  { b: '04', h: 'Provenance on every claim', p: 'Each stage says where it comes from: the published case, a public repository, the live product, my own decision log, or nowhere. The last one is a gap, and it stays visible.' },
  { b: '05', h: 'Limits stated where the number is', p: 'Where a figure exists it comes with what it cannot support: no baseline, no control, seven participants, source-reported. Where no figure exists, the record says that instead of reaching for one.' },
];

export default function ProcessHub() {
  const totalStages = dossiers.reduce((n, d) => n + d.stages.length, 0);
  const totalDecisions = dossiers.reduce((n, d) => n + d.decisions.length, 0);
  const totalStates = dossiers.reduce((n, d) => n + d.states.length, 0);
  return (
    <main className="agentic-hub">
      <header>
        <Link href="/">Ayodhya Mohanthy</Link>
        <p>PROCESS RECORDS · SEVEN PROJECTS · STAGE BY STAGE</p>
        <h1>Every project, with the process that produced it.</h1>
        <span>
          Each record runs the same way: the problem and its constraints, the people it was for, how the evidence was
          gathered, what that evidence changed, the directions rejected, the interface decisions, the states, the
          measurement limits, and the gaps. {totalStages} stages, {totalDecisions} decisions and {totalStates} designed
          states across seven projects. Every stage is labeled with where it comes from, and a stage with no artifact
          behind it is listed as a gap rather than filled in.
        </span>
      </header>

      <section className="agentic-facts" aria-label="What these records contain">
        <article><b>PROJECTS</b><span>Seven: three published enterprise and growth projects, three live products of my own, and the design system this site runs on.</span></article>
        <article><b>RANGE</b><span>Enterprise integration, growth and data-led positioning, B2B workflow prioritisation, a live referral marketplace, an ad product, a multi-agent PWA, and an agent-readable design system.</span></article>
        <article><b>DEPTH</b><span>{totalStages} stages, {totalDecisions} decisions with the alternative rejected and its cost, {totalStates} designed states, and the measurement limit written next to each outcome.</span></article>
        <article><b>RULE</b><span>Nothing is filled in. Where the record has no artifact for a step, the step says so. That is why some stages read as gaps.</span></article>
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
        <p>The same five moves show up in all seven projects. That repetition is the method; the cases are where it gets tested.</p>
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
        <p>A stage is only as strong as the artifact behind it, so the label is part of the claim.</p>
        <div className="agentic-facts">
          {provenanceNotes.map(p => (
            <article key={p.label}><b>{p.label}</b><span>{p.note}</span></article>
          ))}
        </div>
      </section>

      <section className="hub-internal">
        <h2>The work itself</h2>
        <div className="agentic-hub-grid">
          <Link href="/cases"><span>ONE WALK</span><b>Every case in one place</b><p>All case studies and all seven process records on a single page, so nothing depends on guessing which door leads where.</p><i>Open the index ↗</i></Link>
          <Link href="/#cases"><span>SELECTED WORK</span><b>Three deep case studies</b><p>The published projects, with every original artifact and the evidence notes.</p><i>Read the cases ↗</i></Link>
          <Link href="/agentic-work"><span>OWN PRODUCTS</span><b>Agentic and AI-native work</b><p>Every project of mine, each as its own case study with the step-by-step process.</p><i>Open the hub ↗</i></Link>
          <Link href="/process"><span>METHOD</span><b>The process manual</b><p>The ten-step AI-native process this site documents, with tools, templates and failure modes.</p><i>Open the manual ↗</i></Link>
          <Link href="/decisions"><span>DECISIONS</span><b>Decisions and tradeoffs</b><p>Every agentic decision across the works, with the tradeoff it accepted and its source.</p><i>Open the log ↗</i></Link>
        </div>
      </section>
    </main>
  );
}
