import Link from 'next/link';
import type {ReactNode} from 'react';
import {GlimpsePlan,GlimpseLedger,CoverageScreen,RecoveryScreen,RoleScreen,ShareScreen,ChatRedesign} from '../story/live';
import SiteRedesign from './redesign';
import {Frame as GFrame,CiteTrust,GenUI,AgentSteps,Artifact,Atomic,Funnel,Bandwidth,Materials} from './genui';

export const metadata={
  title:'SciSpace, shown not told: a near-zero-text visual case (concept) - Ayodhya Mohanthy',
  description:'A design-only walkthrough: SciSpace today, six pains shown as UI, six fixes shown as UI, and a chat-first redesign. Real captures credited; concepts labelled with made-up data.',
};

const Tag=({children,tone}:{children:ReactNode;tone?:'real'|'concept'|'est'})=>(
  <span className={`vz-tag ${tone?'vz-'+tone:''}`}>{children}</span>
);

const Sec=({n,children}:{n:string;children:ReactNode})=>(
  <div className="vz-sec"><span>{n}</span><b>{children}</b></div>
);

const PainCredits=()=><div className="ss-device">
  <div className="sd-row"><div className="sd-title">Run finished</div></div>
  <div className="sd-card">
    <div className="sd-row"><span>Estimate</span><span className="sd-chip chip-bad">&#10005;</span></div>
    <div className="sd-row" style={{marginTop:6}}><span>This run used</span><b style={{color:'#b3261e',fontSize:20}}>62 credits</b></div>
    <div className="sd-row" style={{marginTop:6}}><span>Your balance</span><b>3 left</b></div>
  </div>
</div>;

const PainTrust=()=><div className="ss-device">
  <div className="sd-title">Report</div>
  <div className="sd-card">
    <div className="sd-sent">Naps improve recall by 30%.<span className="sd-chip chip-warn">?</span></div>
    <div className="sd-sent">Melatonin helps older adults sleep.<span className="sd-chip chip-warn">?</span></div>
    <div className="sd-sent">Exercise beats medication.<span className="sd-chip chip-warn">?</span></div>
  </div>
</div>;

const PainCoverage=()=><div className="ss-device">
  <div className="sd-title">Literature review</div>
  <div className="sd-card"><div className="sd-row"><b>6 sections, 41 citations</b><span className="sd-chip chip-ok">Complete</span></div></div>
</div>;

const PainDeadRun=()=><div className="ss-device">
  <div className="sd-title">Run failed</div>
  <div className="sd-card"><div className="vz-steps"><span className="vz-st vz-st-lost"/><span className="vz-st vz-st-lost"/><span className="vz-st vz-st-x">&#10005;</span><span className="vz-st"/><span className="vz-st"/></div></div>
  <div className="sd-btn">Start over</div>
</div>;

const PainLost=()=><div className="ss-device">
  <div className="sd-title">Welcome</div>
  <div className="sd-card"><div className="vz-empty">?</div></div>
</div>;

const PainExport=()=><div className="ss-device">
  <div className="sd-title">Export</div>
  <div className="sd-card"><div className="sd-row"><b>review.pdf</b></div><div className="sd-row" style={{marginTop:6}}><span className="sd-muted">Record</span><span className="sd-chip chip-bad">&#10005;</span></div></div>
</div>;

const Proof=({src,alt,tag}:{src:string;alt:string;tag:string})=>(
  <figure className="vz-proof">
    <img loading="lazy" src={src} alt={alt}/>
    <figcaption><Tag tone="real">{tag}</Tag></figcaption>
  </figure>
);

const Pair=({n,pain,fix,proof}:{n:string;pain:ReactNode;fix:ReactNode;proof?:ReactNode})=>(
  <div className="vz-pair">
    <div className="vz-cell"><span className="vz-badge vz-x">&#10005;</span><span className="vz-n">{n}</span>{pain}</div>
    <div className="ps-arrow">&#8594;</div>
    <div className="vz-cell"><span className="vz-badge vz-ok">&#10003;</span>{fix}</div>
    {proof}
  </div>
);

export default function SciSpaceVisual(){
return <main className="ss-story vz-page">
  <nav className="ss-nav">
    <Link className="ss-word" href="/">Ayodhya Mohanthy</Link>
    <div>
      <Link href="/work/scispace">Deep dive</Link>
      <Link href="/work/skipwait">Skipwait</Link>
    </div>
  </nav>

  <header className="ss-hero" style={{paddingBottom:'3vw'}}>
    <span className="ss-eyebrow">Concept &middot; Self-initiated &middot; Not affiliated with SciSpace</span>
    <h1>SciSpace, shown not told.</h1>
    <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:16}}>
      <Tag tone="real">Real capture &middot; dated</Tag>
      <Tag tone="concept">Concept &middot; made-up data</Tag>
      <Tag tone="est">Estimate &middot; engineer-weeks</Tag>
    </div>
  </header>

  <section className="ss-today" style={{paddingTop:0}}>
    <Sec n="01">The product today</Sec>
    <figure style={{marginTop:0}}>
      <img loading="eager" src="/scispace-story/real-today-chat.png" alt="SciSpace's real product home: a chat-first composer with task chips"/>
      <figcaption><Tag tone="real">Real &middot; scispace.com &middot; 8 Dec 2026</Tag></figcaption>
    </figure>
  </section>

  <section className="ps-wrap" style={{paddingTop:0}}>
    <Sec n="02">Six pains, six fixes</Sec>
    <Pair n="1" pain={<PainCredits/>} fix={<GlimpsePlan/>}/>
    <Pair n="2" pain={<PainTrust/>} fix={<GlimpseLedger/>} proof={<Proof src="/scispace-story/real-citation-verifier.png" alt="SciSpace guide: Citation Verifier checks whether sources support your claims" tag="Real &middot; scispace.com guide &middot; 7 Oct 2026"/>}/>
    <Pair n="3" pain={<PainCoverage/>} fix={<CoverageScreen/>} proof={<Proof src="/scispace-story/real-litsearch.png" alt="SciSpace Literature Search page with Standard, High Quality and Deep Review modes" tag="Real &middot; scispace.com/search &middot; 8 Dec 2026"/>}/>
    <Pair n="4" pain={<PainDeadRun/>} fix={<RecoveryScreen/>}/>
    <Pair n="5" pain={<PainLost/>} fix={<RoleScreen/>} proof={<Proof src="/scispace-story/real-agents.png" alt="SciSpace Agent Gallery showing 200 of 3420 agents" tag="Real &middot; scispace.com/agents &middot; 8 Dec 2026"/>}/>
    <Pair n="6" pain={<PainExport/>} fix={<ShareScreen/>}/>
  </section>

  <section className="ss-today" style={{paddingTop:0}}>
    <Sec n="03">What it costs today</Sec>
    <div className="ss-today-grid">
      <figure style={{marginTop:0}}>
        <img loading="eager" src="/scispace-story/real-pricing.png" alt="SciSpace's real pricing page: Premium, Advanced and Max plans in INR, billed annually"/>
        <figcaption><Tag tone="real">Real &middot; scispace.com/pricing &middot; 8 Dec 2026 &middot; prices can change</Tag></figcaption>
      </figure>
      <figure style={{marginTop:0}}>
        <img loading="eager" src="/scispace-story/real-credits-help.jpg" alt="SciSpace help article: My credits got consumed too fast, April 2026"/>
        <figcaption><Tag tone="real">Real &middot; SciSpace help center &middot; Apr 2026 article</Tag></figcaption>
      </figure>
    </div>
  </section>

  <section className="ss-today" style={{paddingTop:0}}>
    <Sec n="04">Chat-first redesign</Sec>
    <div style={{textAlign:'center',marginBottom:22}}><Tag tone="concept">Redesigned &middot; concept &middot; inspired by ChatGPT &middot; not OpenAI</Tag></div>
    <SiteRedesign/>
  </section>

  <section className="ss-today" style={{paddingTop:0}}>
    <Sec n="05">Generative UI and the atomic system</Sec>
    <div style={{textAlign:'center',marginBottom:22}}><Tag tone="concept">Generative UI &middot; concept &middot; made-up data</Tag></div>
    <div className="rd-wrap">
      <GFrame label="Verify in context &middot; concept &middot; made-up data"><CiteTrust/></GFrame>
      <GFrame label="One query, intent-shaped renders &middot; concept &middot; made-up data"><GenUI/></GFrame>
      <GFrame label="Run control &middot; pause &middot; steer &middot; undo &middot; concept"><AgentSteps/></GFrame>
      <GFrame label="Copy-ready artifact &middot; no filler &middot; concept"><Artifact/></GFrame>
      <GFrame label="Atomic system &middot; tokens to templates &middot; concept"><Atomic/></GFrame>
      <GFrame label="Design materials &middot; latency &middot; streams &middot; ambiguity &middot; failure &middot; context &middot; concept"><Materials/></GFrame>
    </div>
  </section>

  <section className="ss-today" style={{paddingTop:0}}>
    <Sec n="06">Funnel and build cost</Sec>
    <div style={{textAlign:'center',marginBottom:22}}><Tag tone="est">The two questions &middot; hypothesis + estimate &middot; not SciSpace data</Tag></div>
    <div className="rd-wrap">
      <GFrame label="Drop-off hypothesis &middot; made-up shape &middot; validate with SciSpace"><Funnel/></GFrame>
      <GFrame label="Per component &middot; estimate &middot; engineer-weeks &middot; ask their team first"><Bandwidth/></GFrame>
    </div>
  </section>

  <section className="ss-today" style={{paddingTop:0}}>
    <Sec n="07">The agent thread</Sec>
    <div style={{textAlign:'center'}}><Tag tone="concept">The agent thread &middot; chat-first &middot; concept &middot; made-up data</Tag></div>
    <ChatRedesign/>
  </section>

  <section className="ss-today" style={{paddingTop:0}} id="proto">
    <Sec n="08">Try it: the interactive prototype</Sec>
    <div style={{textAlign:'center',marginBottom:22}}><Tag tone="concept">Interactive prototype &middot; concept &middot; made-up data &middot; not affiliated with SciSpace or OpenAI</Tag></div>
    <div className="vz-embed">
      <iframe src="/vibe-proto/" title="Interactive SciSpace concept prototype by Ayodhya Mohanthy" loading="lazy"/>
    </div>
    <p className="vz-embed-cap">Built by Ayodhya. A 2-minute guided tour runs inside. <a href="https://050ce23d187cbfe00c2aeed94607aa9fe7bae16a.web.vibecode.run/" target="_blank" rel="noopener noreferrer">Open full screen &#8599;</a></p>
  </section>

  <footer className="ss-credits">
    <p>8 DEC 2026 &middot; Made by Ayodhya Mohanthy. Self-initiated, not commissioned by SciSpace. Real captures are SciSpace&apos;s own public pages; everything else is concept with made-up data, chat style inspired by ChatGPT, not an OpenAI product. Words and evidence: <Link href="/work/scispace/story">the story</Link> and <Link href="/work/scispace">the deep dive</Link>.</p>
  </footer>
</main>;
}
