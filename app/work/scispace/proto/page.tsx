'use client';
import Link from 'next/link';
import {useState} from 'react';

const chips=['Search Papers','Literature Review','Draft','Diagrams','Presentation'];

export default function Proto(){
  const [q,setQ]=useState('');
  const [sent,setSent]=useState(false);
  const [approved,setApproved]=useState(false);
  const [paused,setPaused]=useState(false);
  const [undone,setUndone]=useState(false);
  const [open,setOpen]=useState(3);
  const [verified,setVerified]=useState(false);
  const [tab,setTab]=useState<'table'|'matrix'|'diagram'>('table');
  const [tabbed,setTabbed]=useState(false);
  const [fail,setFail]=useState<'failed'|'running'|'done'>('failed');
  const [took,setTook]=useState<'no'|'copy'|'insert'>('no');

  const done=[sent,approved,paused||undone||open!==3,verified,tabbed,fail!=='failed',took!=='no'];
  const n=done.filter(Boolean).length;

  const reset=()=>{setQ('');setSent(false);setApproved(false);setPaused(false);setUndone(false);setOpen(3);setVerified(false);setTab('table');setTabbed(false);setFail('failed');setTook('no');};

  const send=(t?:string)=>{const v=t||q;if(!v)return;setQ(v);setSent(true);};
  const resume=()=>{setFail('running');setTimeout(()=>setFail('done'),1400);};
  const copy=(k:'copy'|'insert')=>{setTook(k);if(k==='copy'&&navigator.clipboard){navigator.clipboard.writeText('Short sleep is linked to weaker recall in older adults [1][3]. Evidence for naps is mixed [2].').catch(()=>{});}setTimeout(()=>setTook('no'),1600);};

  return <main className="ss-story vz-page pi-page">
    <nav className="ss-nav">
      <Link className="ss-word" href="/">Ayodhya Mohanthy</Link>
      <div>
        <Link href="/work/scispace/visual">Visual</Link>
        <Link href="/work/scispace/story">Story</Link>
        <Link href="/work/scispace">Deep dive</Link>
      </div>
    </nav>
    <header className="ss-hero" style={{paddingBottom:'2vw'}}>
      <span className="ss-eyebrow">Interactive prototype &middot; Concept &middot; Not affiliated with SciSpace &middot; Made-up data</span>
      <h1>Tap through it.</h1>
    </header>

    <section className="pi-stage">
      <span className="pi-num">1 &middot; Ask</span>
      <div className="rd-frame"><div className="rd-page">
        {sent?<div className="rd-qbar"><span>{q}</span><span className="rd-send">&#8593;</span></div>:
        <div className="rd-composer" style={{maxWidth:'100%'}}>
          <span className="rd-plus">+</span>
          <span className="rd-ph">{q||'Ask anything'}</span>
          <button className="rd-send pi-btn" onClick={()=>send('sleep and memory in older adults')} aria-label="Send">&#8593;</button>
        </div>}
        <div className="rd-chips">{chips.map(c=><button key={c} className="rd-chip pi-btn" onClick={()=>send(c+' · sleep and memory')}>{c}</button>)}</div>
      </div></div>
    </section>

    <section className="pi-stage">
      <span className="pi-num">2 &middot; Approve the plan</span>
      <div className="rd-frame"><div className="rd-page">
        <div className="gu-step"><div className="gu-step-t">1. Search 3 sources<span className="gu-meta">1&ndash;2 credits</span></div></div>
        <div className="gu-step"><div className="gu-step-t">2. Screen titles and abstracts<span className="gu-meta">4&ndash;8</span></div></div>
        <div className="gu-step"><div className="gu-step-t">3. Extract methods<span className="gu-meta">6&ndash;12</span></div></div>
        <div className="gu-step"><div className="gu-step-t"><b>11&ndash;22 credits</b><span className="gu-meta">cap 25</span></div></div>
        <button className={approved?'gu-btn pi-btn pi-on':'gu-btn pi-btn'} onClick={()=>setApproved(!approved)}>{approved?'Approved ✓':'Approve plan'}</button>
      </div></div>
    </section>

    <section className="pi-stage">
      <span className="pi-num">3 &middot; Watch the run</span>
      <div className="rd-frame"><div className="rd-page">
        <button className="gu-step pi-step" onClick={()=>setOpen(open===1?0:1)}><div className="gu-step-t"><span className="gu-ck">&#10003;</span>1. Search 3 sources<span className="gu-meta">48 papers</span></div>
          {open===1&&<div className="gu-sub">Semantic Scholar &middot; PubMed &middot; CORE</div>}</button>
        <button className={undone?'gu-step pi-step gu-dim':'gu-step pi-step'} onClick={()=>setOpen(open===2?0:2)}><div className="gu-step-t"><span className="gu-ck">&#10003;</span>2. Screen abstracts<span className="gu-meta">{undone?'undone':'12 kept'}</span></div>
          {open===2&&<div className="gu-sub">Title &amp; abstract screen &middot; 36 excluded</div>}</button>
        <button className="gu-step pi-step gu-open" onClick={()=>setOpen(open===3?0:3)}><div className="gu-step-t"><span className="gu-caret">{open===3?'▾':'▸'}</span>3. Extract methods<span className="gu-live">{paused?'paused':'running'}</span></div>
          {open===3&&<>
            <div className="gu-sub">Read 41 of 48 full texts<div className={paused?'gu-bar':'gu-bar pi-anim'}><i style={{width:'85%'}}/></div></div>
            <div className="gu-sub">Cost 9 of 22 credits<div className="gu-bar"><i style={{width:'41%'}}/></div></div>
          </>}</button>
        <div className="gu-btnrow">
          <button className="gu-btn pi-btn" onClick={()=>setPaused(!paused)}>{paused?'▶ Resume':'❚❚ Pause'}</button>
          <button className="gu-btn pi-btn" onClick={()=>setUndone(!undone)}>{undone?'Redo step 2':'↩ Undo step 2'}</button>
        </div>
      </div></div>
    </section>

    <section className="pi-stage">
      <span className="pi-num">4 &middot; Verify a claim</span>
      <div className="rd-frame"><div className="rd-page">
        <div className="gu-sent gu-sent-on"><span><span className={verified?'gu-dot gu-dot-lo':'gu-dot gu-dot-mid'}/>Naps improve recall by 30%.</span>
          {verified?<span className="rd-v rd-v-no">Not in the source</span>:<button className="gu-verify pi-btn" onClick={()=>setVerified(true)}>Verify</button>}
        </div>
        <div className={verified?'gu-src':'gu-src pi-dim'}>
          <div className="gu-src-bar">J Sleep Res 2024 &middot; p.114</div>
          <div className="gu-src-txt">&hellip;nap frequency was associated with <mark>no significant change in memory scores</mark> in adults over 60&hellip;</div>
          <div className="gu-src-foot"><span className="gu-conf">confidence 0.86</span></div>
        </div>
      </div></div>
    </section>

    <section className="pi-stage">
      <span className="pi-num">5 &middot; Switch the render</span>
      <div className="rd-frame"><div className="rd-page">
        <div className="rd-chips">{(['table','matrix','diagram'] as const).map(t=><button key={t} className={tab===t?'rd-chip rd-chip-on pi-btn':'rd-chip pi-btn'} onClick={()=>{setTab(t);setTabbed(true);}}>{t==='table'?'Comparison table':t==='matrix'?'Matrix':'Diagram'}</button>)}</div>
        {tab==='table'&&<table className="gu-table"><thead><tr><th/><th>Melatonin</th><th>Exercise</th></tr></thead><tbody>
          <tr><td>Effect</td><td><span className="rd-v rd-v-mid">Mixed</span></td><td><span className="rd-v rd-v-ok">Supports</span></td></tr>
          <tr><td>Full texts</td><td>9</td><td>14</td></tr>
        </tbody></table>}
        {tab==='matrix'&&<div className="gu-matrix">{[2,1,3,0,3,3,1,0,1,0,2,0].map((v,i)=><span key={i} className={'gu-mc gu-mc'+v}/>)}</div>}
        {tab==='diagram'&&<div className="gu-diag"><span className="gu-node">Sleep onset<span className="gu-edit">&#9998;</span></span><span className="gu-edge"/><span className="gu-node">14 RCTs<span className="gu-edit">&#9998;</span></span></div>}
      </div></div>
    </section>

    <section className="pi-stage">
      <span className="pi-num">6 &middot; Recover</span>
      <div className="rd-frame"><div className="rd-page">
        <div className="gu-sent"><span><span className={fail==='done'?'gu-dot gu-dot-hi':'gu-dot gu-dot-lo'}/>3. Extract methods</span>
          {fail==='failed'&&<span className="rd-v rd-v-no">Failed &middot; 6 credits spent</span>}
          {fail==='running'&&<span className="gm-stream">&#9608;&#9608;&#9613;</span>}
          {fail==='done'&&<span className="rd-v rd-v-ok">Finished &middot; kept</span>}
        </div>
        {fail==='failed'&&<div className="gu-btnrow"><button className="gu-btn pi-btn" onClick={resume}>Resume</button><button className="gu-btn pi-btn" onClick={resume}>Narrow scope</button><button className="gu-btn pi-btn" onClick={()=>setFail('done')}>Keep 2 steps</button></div>}
      </div></div>
    </section>

    <section className="pi-stage">
      <span className="pi-num">7 &middot; Take the artifact</span>
      <div className="rd-frame"><div className="rd-page">
        <div className="gu-art">
          <div className="gu-art-txt">Short sleep is linked to weaker recall in older adults [1][3]. Evidence for naps is mixed [2].</div>
          <div className="gu-art-foot">
            <button className="rd-pill-dark pi-btn" onClick={()=>copy('copy')}>{took==='copy'?'Copied ✓':'Copy'}</button>
            <button className="gu-insert pi-btn" onClick={()=>copy('insert')}>{took==='insert'?'Inserted ✓':'Insert'}</button>
          </div>
        </div>
      </div></div>
    </section>

    <footer className="ss-credits">
      <p>8 DEC 2026 &middot; Concept prototype by Ayodhya Mohanthy. Self-initiated, not affiliated with SciSpace. Made-up data; chat style inspired by ChatGPT, not an OpenAI product.</p>
    </footer>

    <div className="pi-bar">
      <div className="pi-dots">{done.map((d,i)=><span key={i} className={d?'pi-d pi-d-on':'pi-d'}/>)}</div>
      <span className="pi-count">{n}/7</span>
      <button className="gu-btn pi-btn" onClick={reset}>Reset</button>
    </div>
  </main>;
}
