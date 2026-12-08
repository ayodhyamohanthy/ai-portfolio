import type {ReactNode} from 'react';

const Frame=({label,children}:{label:string;children:ReactNode})=>(
  <figure className="rd-frame-wrap">
    <div className="rd-frame">
      <div className="rd-chrome"><span className="rd-dot"/><span className="rd-dot"/><span className="rd-dot"/></div>
      {children}
    </div>
    <figcaption><span className="vz-tag vz-concept">{label}</span></figcaption>
  </figure>
);

const Home=()=>(
  <div>
    <div className="rd-nav">
      <span className="rd-word">SciSpace</span>
      <span className="rd-nav-right"><span className="rd-ghost">Log in</span><span className="rd-pill-dark">Sign up</span></span>
    </div>
    <div className="rd-main-grid">
      <aside className="rd-side">
        <div className="rd-new">+ New chat</div>
        <div className="rd-side-label">Chats</div>
        <div className="rd-side-item">Sleep &amp; memory review</div>
        <div className="rd-side-item">PCR protocol draft</div>
        <div className="rd-side-item">Grant introduction</div>
        <div className="rd-side-sep"/>
        <div className="rd-side-item rd-side-dim">Library</div>
        <div className="rd-side-item rd-side-dim">Agents</div>
        <div className="rd-side-item rd-side-dim">Pricing</div>
      </aside>
      <div className="rd-hero">
        <div className="rd-hello">What are you researching today?</div>
        <div className="rd-composer"><span className="rd-plus">+</span><span className="rd-ph">Ask anything</span><span className="rd-send">&#8593;</span></div>
        <div className="rd-chips">{['Search Papers','Literature Review','Draft','Diagrams','Presentation'].map(c=><span key={c} className="rd-chip">{c}</span>)}</div>
      </div>
    </div>
  </div>
);

const Search=()=>(
  <div className="rd-page">
    <div className="rd-qbar"><span>sleep and memory in older adults</span><span className="rd-send">&#8593;</span></div>
    <div className="rd-chips">{['Standard','High Quality','Deep Review'].map((m,i)=><span key={m} className={i===2?'rd-chip rd-chip-on':'rd-chip'}>{m}</span>)}</div>
    <div className="rd-cover">48 found · 41 full texts read · <b>7 abstract only</b></div>
    <div className="rd-res"><div className="rd-res-t">Short sleep is linked to weaker recall in older adults.</div><div className="rd-res-m"><span className="rd-v rd-v-ok">Supports</span><span className="rd-src">Full text</span></div></div>
    <div className="rd-res"><div className="rd-res-t">Naps improve recall by 30%.</div><div className="rd-res-m"><span className="rd-v rd-v-no">Not in the source</span><span className="rd-src rd-src-warn">Abstract only</span></div></div>
    <div className="rd-res"><div className="rd-res-t">Exercise beats medication for sleep onset.</div><div className="rd-res-m"><span className="rd-v rd-v-mid">Mixed</span><span className="rd-src">Full text</span></div></div>
    <div className="rd-foot-note">Every result shows its verdict and how it was read.</div>
  </div>
);

const Agents=()=>(
  <div className="rd-page">
    <div className="rd-qbar"><span className="rd-ph">Search agents</span></div>
    <div className="rd-chips">{['All','Extract + Analyse','Literature Review','Create + Write','Deep Search'].map((c,i)=><span key={c} className={i===0?'rd-chip rd-chip-on':'rd-chip'}>{c}</span>)}</div>
    <div className="rd-grid2">
      {[
        ['Systematic Literature Review','Screen, extract, report','2–6 credits'],
        ['PubMed Search Using AI','Biomedical citations','1–2 credits'],
        ['Scientific Poster Maker','Poster from your paper','3–5 credits'],
        ['SLR: PRISMA Flow Diagram','Audit-ready flow','1–3 credits'],
      ].map(([n,r,c])=>(
        <div className="rd-agent" key={n}>
          <span className="rd-a-dot"/>
          <div className="rd-a-name">{n}</div>
          <div className="rd-a-role">{r}</div>
          <div className="rd-a-foot"><span className="rd-cost">{c}</span><span className="rd-run">Run</span></div>
        </div>
      ))}
    </div>
    <div className="rd-foot-note">Cost shown before the run. Agent names from SciSpace&apos;s real gallery; costs made up.</div>
  </div>
);

const Pricing=()=>(
  <div className="rd-page">
    <div className="rd-plans">
      {[
        ['Premium','₹700',''],
        ['Advanced','₹5,000','Popular'],
        ['Max','₹13,500',''],
      ].map(([n,p,tag])=>(
        <div className={tag?'rd-plan rd-plan-on':'rd-plan'} key={n}>
          {tag?<span className="rd-pop">{tag}</span>:null}
          <div className="rd-p-name">{n}</div>
          <div className="rd-p-price">{p}<span className="rd-p-per">/mo</span></div>
          <div className="rd-p-bill">billed annually</div>
          <div className="rd-p-choose">Choose</div>
        </div>
      ))}
    </div>
    <div className="rd-foot-note">24-hour money-back. <b>Real prices</b> from the dated capture.</div>
  </div>
);

export default function SiteRedesign(){
  return <div className="rd-wrap">
    <Frame label="Home · nav + sidebar · concept · made-up chats"><Home/></Frame>
    <Frame label="Literature search · real modes · concept · made-up data"><Search/></Frame>
    <Frame label="Agent gallery · real names · concept · made-up costs"><Agents/></Frame>
    <Frame label="Pricing · concept layout · real prices · 8 Dec 2026 · can change"><Pricing/></Frame>
  </div>;
}
