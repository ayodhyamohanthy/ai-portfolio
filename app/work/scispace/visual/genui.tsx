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

export const CiteTrust=()=>(
  <div className="gu-split">
    <div className="gu-pane">
      <div className="gu-sent"><span><span className="gu-dot gu-dot-hi"/>Short sleep is linked to weaker recall.</span><span className="rd-v rd-v-ok">Supports</span></div>
      <div className="gu-sent gu-sent-on"><span><span className="gu-dot gu-dot-lo"/>Naps improve recall by 30%.</span><span className="gu-verify">Verify</span></div>
      <div className="gu-sent"><span><span className="gu-dot gu-dot-mid"/>Exercise beats medication.</span><span className="rd-v rd-v-mid">Mixed</span></div>
    </div>
    <div className="gu-pane">
      <div className="gu-src">
        <div className="gu-src-bar">J Sleep Res 2024 &middot; p.114</div>
        <div className="gu-src-txt">&hellip;nap frequency was associated with <mark>no significant change in memory scores</mark> in adults over 60&hellip;</div>
        <div className="gu-src-foot"><span className="rd-v rd-v-no">Not in the source</span><span className="gu-conf">confidence 0.86</span></div>
      </div>
    </div>
  </div>
);

export const GenUI=()=>(
  <div className="rd-page">
    <div className="rd-qbar"><span>melatonin vs exercise for sleep onset</span><span className="rd-send">&#8593;</span></div>
    <div className="rd-chips">{['Comparison table','Matrix','Diagram'].map((t,i)=><span key={t} className={i===0?'rd-chip rd-chip-on':'rd-chip'}>{t}</span>)}</div>
    <table className="gu-table">
      <thead><tr><th/><th>Melatonin</th><th>Exercise</th></tr></thead>
      <tbody>
        <tr><td>Effect</td><td><span className="rd-v rd-v-mid">Mixed</span></td><td><span className="rd-v rd-v-ok">Supports</span></td></tr>
        <tr><td>Full texts</td><td>9</td><td>14</td></tr>
        <tr><td>Abstract only</td><td><b className="gu-warn">3</b></td><td>1</td></tr>
      </tbody>
    </table>
    <div className="gu-duo">
      <div className="gu-mini">
        <span className="gu-lab">Matrix</span>
        <div className="gu-matrix">
          {[2,1,3,0, 3,3,1,0, 1,0,2,0].map((v,i)=><span key={i} className={'gu-mc gu-mc'+v}/>)}
        </div>
        <span className="gu-axes">papers &times; methods</span>
      </div>
      <div className="gu-mini">
        <span className="gu-lab">Diagram</span>
        <div className="gu-diag">
          <span className="gu-node">Sleep onset<span className="gu-edit">&#9998;</span></span>
          <span className="gu-edge"/>
          <span className="gu-node">14 RCTs<span className="gu-edit">&#9998;</span></span>
        </div>
        <span className="gu-axes">editable nodes</span>
      </div>
    </div>
  </div>
);

export const AgentSteps=()=>(
  <div className="rd-page">
    <div className="gu-step"><div className="gu-step-t"><span className="gu-ck">&#10003;</span>1. Search 3 sources<span className="gu-meta">48 papers</span></div></div>
    <div className="gu-step"><div className="gu-step-t"><span className="gu-ck">&#10003;</span>2. Screen abstracts<span className="gu-meta">12 kept</span><span className="gu-undo" title="Undo">&#8617;</span></div></div>
    <div className="gu-step gu-open">
      <div className="gu-step-t"><span className="gu-caret">&#9662;</span>3. Extract methods<span className="gu-live">running</span></div>
      <div className="gu-sub">Read 41 of 48 full texts<div className="gu-bar"><i style={{width:'85%'}}/></div></div>
      <div className="gu-sub">Skip 7 abstract-only</div>
      <div className="gu-sub">Cost 9 of 22 credits<div className="gu-bar"><i style={{width:'41%'}}/></div></div>
    </div>
    <div className="gu-step gu-dim"><div className="gu-step-t"><span className="gu-caret">&#9656;</span>4. Draft related work</div></div>
    <div className="gu-btnrow"><span className="gu-btn">&#10074;&#10074; Pause</span><span className="gu-btn">&#9998; Steer</span><span className="gu-btn">&#8617; Undo step 2</span></div>
  </div>
);

export const Artifact=()=>(
  <div className="gu-split">
    <div className="gu-pane">
      <div className="gu-filler"><s>Sure! I&rsquo;d be happy to help with that. Here is a summary of the related work based on your request. Let me walk you through it&hellip;</s></div>
    </div>
    <div className="gu-pane">
      <div className="gu-art">
        <div className="gu-art-txt">Short sleep is linked to weaker recall in older adults [1][3]. Evidence for naps is mixed [2].</div>
        <div className="gu-art-foot"><span className="rd-pill-dark">Copy</span><span className="gu-insert">Insert</span></div>
      </div>
    </div>
  </div>
);

export const Atomic=()=>(
  <div className="rd-page gu-atomic">
    <div className="gu-row"><span className="gu-lv">Tokens</span><div className="gu-line">
      <span className="gu-sw" style={{background:'#171717'}}/><span className="gu-sw" style={{background:'#f7f7f5'}}/><span className="gu-sw" style={{background:'#e7f4ec'}}/><span className="gu-sw" style={{background:'#fbeae8'}}/>
      <span className="gu-tk">r28</span><span className="gu-tk">r12</span><span className="gu-tk">14/20</span>
    </div></div>
    <div className="gu-arr">&#8595;</div>
    <div className="gu-row"><span className="gu-lv">Atoms</span><div className="gu-line">
      <span className="rd-chip">Chip</span><span className="rd-v rd-v-ok">Supports</span><span className="rd-cost">2&ndash;6 credits</span><span className="rd-run">Run</span><span className="rd-send">&#8593;</span>
    </div></div>
    <div className="gu-arr">&#8595;</div>
    <div className="gu-row"><span className="gu-lv">Molecules</span><div className="gu-line gu-col">
      <div className="gu-mol">Short sleep is linked to weaker recall.<span className="rd-v rd-v-ok">Supports</span></div>
      <div className="gu-mol">2. Screen abstracts<span className="rd-cost">4&ndash;8</span></div>
    </div></div>
    <div className="gu-arr">&#8595;</div>
    <div className="gu-row"><span className="gu-lv">Organisms</span><div className="gu-line gu-col">
      <div className="gu-mol gu-org">
        <div className="gu-mol">Naps improve recall by 30%.<span className="rd-v rd-v-no">Not in the source</span></div>
        <div className="gu-mol">Exercise beats medication.<span className="rd-v rd-v-mid">Mixed</span></div>
      </div>
    </div></div>
    <div className="gu-arr">&#8595;</div>
    <div className="gu-row"><span className="gu-lv">Template</span><div className="gu-line gu-col">
      <div className="gu-tpl"><div className="gu-tpl-nav"/><div className="gu-tpl-hero"><div className="gu-tpl-comp"/></div></div>
    </div></div>
  </div>
);

export const Funnel=()=>(
  <div className="rd-page">
    {[['Discover',100],['Screen',78],['Read',52],['Extract',38],['Verify',21],['Draft',12],['Export',9]].map(([l,v],i,a)=>{
      const prev=i>0?(a[i-1][1] as number):null;
      const drop=prev!==null?prev-(v as number):0;
      return <div className="gu-frow" key={l as string}>
        <span className="gu-fl">{l}</span>
        <span className="gu-fbar" style={{width:((v as number)*0.72)+'%'}}/>
        <span className="gu-fv">{v}</span>
        {drop>=15?<span className="gu-drop">&darr;{drop}</span>:null}
      </div>;
    })}
  </div>
);

export const Bandwidth=()=>(
  <div className="rd-page">
    {[['Standard chat layout','1\u20132 wks',14],['Custom generative UI','6\u201310 wks',88],['Composed from atoms','1\u20133 wks',26]].map(([l,w,p])=>(
      <div className="gu-bw" key={l as string}>
        <div className="gu-bw-l"><span>{l}</span><b>{w}</b></div>
        <div className="gu-bw-track"><i style={{width:(p as number)+'%'}}/></div>
      </div>
    ))}
  </div>
);

export {Frame};

export const Materials=()=>(
  <div className="gm-grid">
    <div className="gm-tile">
      <span className="gu-lab">Latency &middot; 20s deep search</span>
      <div className="gm-tl"><i style={{width:'40%'}}/></div>
      <span className="gm-tl-t">8s of 20s</span>
      <div className="gm-skel">
        <div className="gm-sk-txt">12 papers screened &middot; 6 kept</div>
        <div className="gm-sk-row"/>
        <div className="gm-sk-row gm-sk-2"/>
      </div>
      <span className="rd-chip">Partial results</span>
    </div>
    <div className="gm-tile">
      <span className="gu-lab">Streaming tool calls</span>
      <div className="gm-tool"><span>search_papers</span><span className="rd-v rd-v-ok">done &middot; 1.2s</span></div>
      <div className="gm-tool"><span>read_full_text</span><span className="gm-stream">&#9608;&#9608;&#9613;</span></div>
      <div className="gm-tool gm-queued"><span>extract_methods</span><span className="gu-meta">queued</span></div>
    </div>
    <div className="gm-tile">
      <span className="gu-lab">Ambiguous query</span>
      <div className="rd-qbar"><span>&ldquo;effect of sleep&rdquo;</span></div>
      <div className="rd-chips"><span className="rd-chip">Duration or quality?</span><span className="rd-chip">Which population?</span><span className="rd-chip">Memory or mood?</span></div>
    </div>
    <div className="gm-tile">
      <span className="gu-lab">Imperfect output</span>
      <div className="gu-sent"><span><span className="gu-dot gu-dot-mid"/>Melatonin helps older adults sleep.</span><span className="rd-v rd-v-warn2">Could not be checked</span></div>
      <div className="gu-btnrow"><span className="gu-btn">Show anyway</span><span className="gu-btn">Regenerate</span></div>
    </div>
    <div className="gm-tile">
      <span className="gu-lab">Failure recovery</span>
      <div className="gu-sent"><span><span className="gu-dot gu-dot-lo"/>3. Extract methods</span><span className="rd-v rd-v-no">Failed &middot; 6 credits spent</span></div>
      <div className="gu-btnrow"><span className="gu-btn">Resume</span><span className="gu-btn">Narrow scope</span><span className="gu-btn">Keep 2 steps</span></div>
    </div>
    <div className="gm-tile">
      <span className="gu-lab">Prompt &amp; context</span>
      <div className="rd-chips"><span className="rd-chip">sleep &amp; memory review <span className="gm-x">&#10005;</span></span><span className="rd-chip">41 papers <span className="gm-x">&#10005;</span></span><span className="rd-chip">cap 25 credits <span className="gm-x">&#10005;</span></span></div>
      <div className="gu-sub">Context 62%<div className="gu-bar"><i style={{width:'62%'}}/></div></div>
      <div className="gu-sub">Credits 9 of 22<div className="gu-bar"><i style={{width:'41%'}}/></div></div>
    </div>
  </div>
);
