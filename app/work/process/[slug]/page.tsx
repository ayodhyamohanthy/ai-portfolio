import Link from 'next/link';
import { notFound } from 'next/navigation';
import { dossiers, dossierCounts, craft, artifacts, leadership, stageDetail } from '../data';

export function generateStaticParams() {
  return dossiers.map(d => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = dossiers.find(x => x.slug === slug);
  return d
    ? { title: `${d.title}: the full process record | Ayodhya Mohanthy`, description: d.oneLine }
    : { title: 'Process record | Ayodhya Mohanthy' };
}

export default async function ProcessRecord({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = dossiers.find(x => x.slug === slug);
  if (!d) notFound();
  const idx = dossiers.indexOf(d);
  const next = dossiers[(idx + 1) % dossiers.length];
  const c = dossierCounts(d);
  const detail = stageDetail[d.slug] ?? [];

  return (
    <main className="native-case-page process-record">
      <aside className="native-case-rail">
        <Link href="/">Ayodhya Mohanthy</Link>
        <div>
          <p>{d.kicker}</p>
          <h1>{d.title}</h1>
          <span>{d.oneLine}</span>
          <div>{d.chips.map(chip => <i key={chip}>{chip}</i>)}</div>
        </div>
        <nav>
          <a href="#glance">The glance ↓</a>
          <a href="#leadership">Leadership ↓</a>
          <a href="#stages">The stages ↓</a>
          <a href="#decisions">Decisions ↓</a>
          <a href="#states">States ↓</a>
          <a href="#system">Tools and governance ↓</a>
          <a href="#artifacts">The artifacts ↓</a>
          <a href="#limits">Limits and gaps ↓</a>
          <Link href={d.caseHref}>{d.caseLabel} ↗</Link>
          {d.links.map(l => l.href.startsWith('/')
            ? <Link key={l.href} href={l.href}>{l.label} ↗</Link>
            : <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}
          <Link href="/work/process">All process records ↗</Link>
        </nav>
      </aside>

      <article className="native-case-story" id="story">
        <header className="native-case-hero dense" id="glance" data-rv>
          <div>
            <p>{d.status} · UPDATED {d.updated}</p>
            <h2>{d.title}, stage by stage.</h2>
            <div className="native-impact-line">
              <span>How to read this</span>
              <b>
                Every stage carries a label saying where it comes from. A stage with no artifact behind it is marked as a
                gap, not filled in. The case study holds the artifacts; this record holds the reasoning, the alternatives
                rejected and the limits.
              </b>
            </div>
            <div className="agentic-facts">
              <article><b>MY ROLE</b><span>{d.role}</span></article>
              <article><b>SCOPE</b><span>{d.scope}</span></article>
              <article><b>THE RECORD</b><span>{c.stages} stages, {c.evidenced} of them backed by an artifact · {c.decisions} decisions · {c.states} states · {c.gaps} stated gaps</span></article>
            </div>
            <div className="native-impact-line">
              <span>Measurement</span>
              <b>{d.measure}</b>
            </div>
          </div>
        </header>


        <section className="native-story-block text-block" id="leadership" data-rv>
          <div className="native-story-copy">
            <span>THE LEADERSHIP READ</span>
            <h2>What a head-of-design reader looks for.</h2>
            <p>
              The org, the operating model, the call that had to be argued for, the business outcome and its limits, and
              what was done by hand. Where the record has nothing, the row says so instead of inventing a team.
            </p>
            <div className="autonomy-ladder">
              {(leadership[d.slug] ?? []).map(item => (
                <article key={item.label}>
                  <b>{item.prov === 'NOT IN THE PUBLIC RECORD' ? 'GAP' : 'HERE'}</b>
                  <div>
                    <h3>{item.label}</h3>
                    <p>{item.body}</p>
                    <p style={{ fontSize: 11, letterSpacing: '.08em', color: '#9a9a9a', textTransform: 'uppercase' }}>{item.prov}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="native-story-block text-block" id="stages" data-rv>
          <div className="native-story-copy">
            <span>01–{String(c.stages).padStart(2, '0')} · THE PROCESS</span>
            <h2>The stages, in the order they happened.</h2>
            <p>
              Read top to bottom for the process, or jump to the stage you care about. Each one states what happened and
              what artifact supports it.
            </p>
          </div>
        </section>

        {d.stages.map((s, idx) => (
          <section className="native-story-block text-block" key={s.n} data-rv>
            <div className="native-story-copy">
              <span>{s.n} · {s.prov}</span>
              <h2>{s.name}</h2>
              <p>{s.what}</p>
              {detail[idx] && <p>{detail[idx]}</p>}
              <div className="agentic-facts">
                {s.artifacts.map(a => (
                  <article key={a}><b>ARTIFACT</b><span>{a}</span></article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="native-story-block text-block" id="decisions" data-rv>
          <div className="native-story-copy">
            <span>DECISIONS</span>
            <h2>What I chose, what I rejected, and what it cost.</h2>
            <p>A decision without the alternative and its cost is a preference. Each of these carries both.</p>
            <div className="autonomy-ladder">
              {d.decisions.map(x => (
                <article key={x.id}>
                  <b>{x.id}</b>
                  <div>
                    <h3>{x.chose}</h3>
                    <p><strong>Rejected:</strong> {x.rejected}</p>
                    <p><strong>Why:</strong> {x.why}</p>
                    <p><strong>Cost accepted:</strong> {x.cost}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="native-story-block text-block" id="states" data-rv>
          <div className="native-story-copy">
            <span>STATES</span>
            <h2>The states this work had to design.</h2>
            <p>Not a checklist of every state in software: the ones this project actually had to answer for, and where the evidence for each sits.</p>
            <div className="agentic-facts">
              {d.states.map(s => (
                <article key={s.state}><b>{s.state}</b><span>{s.designed} · Evidence: {s.evidence}</span></article>
              ))}
            </div>
          </div>
        </section>

        <section className="native-story-block text-block" id="system" data-rv>
          <div className="native-story-copy">
            <span>SYSTEM, TOOLS AND GOVERNANCE</span>
            <h2>The system work behind the screens.</h2>
            <p>
              Tools by name, the system and governance decisions, who the work was done with, and the guardrails that
              kept it honest. Where a tool or a ritual is not in the record, it says that rather than filling the gap.
            </p>
            <div className="agentic-facts">
              {(craft[d.slug] ?? []).map(item => (
                <article key={item.label}><b>{item.label}</b><span>{item.body}</span></article>
              ))}
            </div>
          </div>
        </section>

        <section className="native-story-block text-block" id="artifacts" data-rv>
          <div className="native-story-copy">
            <span>THE ARTIFACTS</span>
            <h2>The real screens, hosted here.</h2>
            <p>
              Every artifact below lives on this site rather than behind a link to somewhere else. Each caption says what
              the screen is and where it comes from. Select one to open it full size.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 20, marginTop: 8 }}>
              {(artifacts[d.slug] ?? []).map(a => (
                <figure key={a.src} style={{ margin: 0, display: 'grid', gap: 8, alignContent: 'start' }}>
                  <a href={a.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${a.caption}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={a.src} alt={a.caption} loading="lazy" style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'contain', objectPosition: 'top center', display: 'block', border: '1px solid #e3e3e6', borderRadius: 12, background: '#fff' }} />
                  </a>
                  <figcaption style={{ fontSize: 12, lineHeight: 1.5, color: '#5c5c5c' }}>
                    <b style={{ display: 'block', color: '#9a9a9a', fontSize: 10, letterSpacing: '.08em', marginBottom: 4 }}>{a.prov}</b>
                    {a.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="native-story-block text-block" id="limits" data-rv>
          <div className="native-story-copy">
            <span>LIMITS AND GAPS</span>
            <h2>Where this record stops.</h2>
            <p>{d.measure}</p>
            <div className="agentic-facts">
              {d.gaps.map(g => (
                <article key={g}><b>GAP</b><span>{g}</span></article>
              ))}
            </div>
          </div>
        </section>

        <section className="native-story-block text-block" data-rv>
          <div className="native-story-copy">
            <span>NEXT LOOP</span>
            <h2>What I would do with the next iteration.</h2>
            <p>{d.nextLoop}</p>
          </div>
        </section>

        <section className="native-story-block text-block" data-rv>
          <div className="native-story-copy">
            <span>KEEP READING</span>
            <h2>Next record</h2>
            <div className="agentic-facts">
              <article><b>THIS PROJECT</b><span><Link href={d.caseHref}>{d.caseLabel} ↗</Link></span></article>
              <article><b>NEXT</b><span><Link href={`/work/process/${next.slug}`}>{next.title}: process record ↗</Link></span></article>
              <article><b>ALL SEVEN</b><span><Link href="/work/process">Process records ↗</Link></span></article>
              <article><b>THE METHOD</b><span><Link href="/process">Ten-step process manual ↗</Link></span></article>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
