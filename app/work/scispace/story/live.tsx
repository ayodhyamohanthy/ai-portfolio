import type {ReactNode} from 'react';

const Cap=({children}:{children:ReactNode})=><p className="ss-device-cap">{children}</p>;

export function GlimpsePlan(){return <div className="ss-device">
  <div className="sd-title">Plan before run</div>
  <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
  <div className="sd-card"><div className="sd-row"><span>1. Search 3 sources</span><span className="sd-muted">1-2 credits</span></div></div>
  <div className="sd-card"><div className="sd-row"><span>2. Screen titles and abstracts</span><span className="sd-muted">4-8</span></div></div>
  <div className="sd-card"><div className="sd-row"><span>3. Extract methods</span><span className="sd-muted">6-12</span></div></div>
  <div className="sd-card tint"><div className="sd-muted">Estimated cost</div><b style={{fontSize:22}}>11 to 22 credits</b><div className="sd-row"><span className="sd-muted">Spend cap</span><b>25</b></div></div>
  <div className="sd-btn">Approve plan</div>
</div>;}

export function GlimpseLedger(){return <div className="ss-device">
  <div className="sd-title">Claim ledger</div>
  <div className="sd-sub">Every sentence carries a verdict, live.</div>
  <div className="sd-card">
    <div className="sd-sent">Short sleep is linked to weaker recall.<span className="sd-chip chip-ok">Supports</span></div>
    <div className="sd-sent">Naps improve recall by 30%.<span className="sd-chip chip-bad">Not in the source</span></div>
    <div className="sd-sent">Findings hold for adults over 60.<span className="sd-chip chip-warn">Could not be checked</span></div>
    <div className="sd-flag">3 unchecked. Export with them flagged.</div>
  </div>
</div>;}

export function GlimpseRunning(){return <div className="ss-device">
  <div className="sd-row"><div className="sd-title">Run in progress</div><span className="sd-live">Live</span></div>
  <div className="sd-sub">Step 3 of 5: extract methods</div>
  <div className="sd-card">
    <div className="sd-row"><span>Papers read</span><b>41 of 48</b></div>
    <div className="sd-bar"><i style={{width:'85%'}}/></div>
    <div className="sd-row" style={{marginTop:8}}><span>Cost so far</span><b>9 of 22 credits</b></div>
    <div className="sd-bar"><i style={{width:'41%'}}/></div>
  </div>
  <div className="sd-btn-row"><div className="sd-btn ghost">Pause</div><div className="sd-btn ghost">Stop and keep</div></div>
</div>;}

export function PlanScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">Plan before run</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-card"><b>Screen 48 papers for &quot;sleep and memory&quot;</b></div>
    <div className="sd-card"><div className="sd-row"><span><b>1. Search 3 sources</b><br/><span className="sd-muted">about 1 to 2 credits</span></span><span className="sd-link">Edit</span></div></div>
    <div className="sd-card"><div className="sd-row"><span><b>2. Screen titles and abstracts</b><br/><span className="sd-muted">about 4 to 8 credits</span></span><span className="sd-link">Edit</span></div></div>
    <div className="sd-card"><div className="sd-row"><span><b>3. Extract sample size and method</b><br/><span className="sd-muted">about 6 to 12 credits</span></span><span className="sd-link">Edit</span></div></div>
    <div className="sd-card tint"><div className="sd-muted">Estimated cost</div><b style={{fontSize:24}}>11 to 22 credits</b><div className="sd-muted">Ceiling shown. The run stops at your cap.</div>
      <div className="sd-row" style={{marginTop:8}}><span className="sd-muted">Spend cap</span><span><b>25 credits</b> <span className="sd-muted">of 1,060 left this month</span></span></div></div>
    <div className="sd-muted">Finished steps are kept if the run stops.</div>
    <div className="sd-btn">Approve plan</div>
    <div className="sd-btn-row"><div className="sd-btn ghost">Edit steps</div><div className="sd-btn ghost">Cancel</div></div>
    <div className="sd-note">Illustrative numbers. Real estimates need SciSpace data.</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function LedgerScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">Report with claim ledger</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-card">
      <div className="sd-sent">Short sleep is linked to weaker recall.<span className="sd-chip chip-ok">Supports</span></div>
      <div className="sd-sent">Naps improve recall by 30%.<span className="sd-chip chip-bad">Not in the source</span><br/><span className="sd-muted">No passage in 41 full texts mentions 30%.</span></div>
      <div className="sd-sent">Findings hold for adults over 60.<span className="sd-chip chip-warn">Could not be checked</span></div>
      <div className="sd-flag">3 unchecked. Export asks for a decision on each.</div>
    </div>
    <div className="sd-btn">Export with 3 flagged</div>
    <div className="sd-note">Export never blocks. It asks for an acknowledgement per flagged claim.</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function CoverageScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">Coverage strip</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-card"><b>&quot;sleep and memory in older adults&quot;</b><div className="sd-muted">Report, 6 sections</div></div>
    <div className="sd-card tint">
      <div className="sd-row"><span>Found <b>48</b> papers</span><span>Read <b>41</b> full texts</span></div>
      <div className="sd-row" style={{marginTop:6}}><span><b>7</b> abstract only</span><span className="sd-muted">3 sources could not open</span></div>
      <div className="sd-link" style={{marginTop:8}}>See which papers and sources</div>
    </div>
    <div className="sd-muted vz-hide">How well the system did, not only what it did. One line on every result.</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function RecoveryScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">Run stopped</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-card"><span className="sd-chip chip-ok">Finished</span> <b>1. Search 3 sources</b><br/><span className="sd-muted">48 papers found. Kept.</span></div>
    <div className="sd-card"><span className="sd-chip chip-ok">Finished</span> <b>2. Screen abstracts</b><br/><span className="sd-muted">12 papers shortlisted. Kept.</span></div>
    <div className="sd-card"><span className="sd-chip chip-bad">Failed</span> <b>3. Extract methods</b><br/><span className="sd-muted">The source timed out twice. 6 credits spent on this step.</span></div>
    <div className="sd-btn">Resume from step 3</div>
    <div className="sd-btn-row"><div className="sd-btn ghost">Smaller scope</div><div className="sd-btn ghost">Keep what finished</div></div>
    <div className="sd-note">Refunding failed-step credits is a policy question for the team.</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function RoleScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">What brings you here?</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen. One question, then three starter jobs.</div>
    <div className="sd-role"><b>Student</b><span className="sd-muted">Explain a paper simply. about 1 credit</span></div>
    <div className="sd-role"><b>Reviewer</b><span className="sd-muted">Check the claims in a draft. about 3 to 5 credits</span></div>
    <div className="sd-role"><b>Writer</b><span className="sd-muted">Build a cited related-work section. about 4 to 8 credits</span></div>
    <div className="sd-muted vz-hide">Each starter job shows a sample result, a cost range and a stated limit.</div>
    <div className="sd-btn">Start as a student</div>
    <div className="sd-link" style={{textAlign:'center',marginTop:8}}>Show all tasks</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function ShareScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">Share report</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-field">dr.rao@example.org</div>
    <div className="sd-muted" style={{margin:'6px 0'}}>They will see</div>
    <div className="sd-card"><div className="sd-row"><span>The report</span><span className="sd-toggle">On</span></div></div>
    <div className="sd-card"><div className="sd-row"><span>The claim ledger and verdicts</span><span className="sd-toggle">On</span></div></div>
    <div className="sd-card"><div className="sd-row"><span>The run record</span><span className="sd-toggle">On</span></div></div>
    <div className="vz-hide sd-muted">Edits by others are marked with their name.</div>
    <div className="sd-btn">Share</div>
    <div className="sd-note">Example address. Concept screen.</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function EmptyScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">Your library is empty</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-role"><b>Start with a paper</b><span className="sd-muted">Upload or paste a link. about 1 credit</span></div>
    <div className="sd-role"><b>Screen a topic</b><span className="sd-muted">&quot;sleep and memory&quot;. about 8 to 14 credits</span></div>
    <div className="sd-role"><b>Check a draft</b><span className="sd-muted">Claims and citations. about 3 to 5 credits</span></div>
    <div className="sd-link" style={{textAlign:'center',marginTop:8}}>Show all tasks</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function RunningScreen(){return <div>
  <div className="ss-device">
    <div className="sd-row"><div className="sd-title">Run in progress</div><span className="sd-live">Live</span></div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen. No fake progress bars.</div>
    <div className="sd-card"><div className="sd-row"><span>Current step</span><b>3 of 5</b></div><div className="sd-muted">Extract methods from full texts</div></div>
    <div className="sd-card"><div className="sd-row"><span>Papers read</span><b>41 of 48</b></div><div className="sd-bar"><i style={{width:'85%'}}/></div>
      <div className="sd-row" style={{marginTop:8}}><span>Cost so far</span><b>9 of 22 credits</b></div><div className="sd-bar"><i style={{width:'41%'}}/></div></div>
    <div className="sd-btn-row"><div className="sd-btn ghost">Pause</div><div className="sd-btn">Stop and keep</div></div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function LowCreditsScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">Credits too low for this plan</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-card"><div className="sd-row"><span>Your balance</span><b>9 credits</b></div><div className="sd-row" style={{marginTop:4}}><span>This plan needs</span><b>11 to 22</b></div></div>
    <div className="sd-card tint"><b>Your balance covers steps 1 and 2.</b><br/><span className="sd-muted">Search and screening, about 5 to 10 credits. Extraction waits.</span></div>
    <div className="sd-btn">Continue with 2 steps</div>
    <div className="sd-btn-row"><div className="sd-btn ghost">Upgrade</div><div className="sd-btn ghost">Not now</div></div>
    <div className="sd-muted" style={{marginTop:8}}>Credits reset in 6 days. Upgrade is one option, not the only one.</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function RetractionScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">A cited paper was retracted</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-card"><span className="sd-chip chip-bad">Retracted</span> <b>&quot;Naps and recall in adults&quot;</b><br/><span className="sd-muted">Retracted 14 Mar 2025. One claim in your report cites it.</span></div>
    <div className="sd-card"><div className="sd-sent">Naps improve recall by 30%.<span className="sd-chip chip-bad">Cites retracted paper</span></div></div>
    <div className="sd-card"><b>Replacement sources</b><div className="sd-muted">2 peer-reviewed papers on naps and recall, 2022 and 2024.</div></div>
    <div className="sd-btn">Review replacements</div>
    <div className="sd-note">Needs a retraction data source. Not confirmed SciSpace has one.</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function ReturnScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">Welcome back</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-card tint"><b>Your run finished while you were away.</b><br/>48 papers screened. 41 full texts read.<br/><span className="sd-muted">14 credits used. Offline for 22 minutes.</span></div>
    <div className="sd-btn">Open results</div>
    <div className="sd-muted" style={{marginTop:8}}>Drafts are saved on your device while offline. They sync when you are back.</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function UploadScreen(){return <div>
  <div className="ss-device">
    <div className="sd-title">Add a paper</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen.</div>
    <div className="sd-card"><b>my-draft.pdf</b><br/><span className="sd-muted">2.1 MB. Not yet added.</span><br/><span className="sd-link">Replace file</span></div>
    <div className="sd-card tint"><b>Private to you.</b><br/>Not used to train models.<br/><span className="sd-link">How we store it</span></div>
    <div className="sd-btn">Add to library</div>
    <div className="sd-note">The wording must match SciSpace policy. Placeholder copy.</div>
  </div>
  <Cap>Live HTML component. Concept screen, made-up data. Not a SciSpace screen.</Cap>
</div>;}

export function DesktopScreen(){return <div>
  <div className="ss-wide"><div className="ss-device wide" style={{maxWidth:'none',margin:0}}>
    <div className="sd-title">Desktop agent workspace</div>
    <div className="sd-sub">Concept screen. Not a SciSpace screen. Illustrative content.</div>
    <div className="sd-desk">
      <div className="sd-card tint"><b>Plan and cost</b>
        <div className="sd-sent">1. Search 3 sources. Done.</div>
        <div className="sd-sent">2. Screen abstracts. Done.</div>
        <div className="sd-sent">3. Extract methods. Running.</div>
        <div className="sd-muted" style={{marginTop:8}}>Cost so far 9 of 22. Cap 25.<br/>Coverage: 41 full text, 7 abstract only.</div>
        <div className="sd-btn-row"><div className="sd-btn ghost">Pause</div><div className="sd-btn ghost">Stop and keep</div></div>
      </div>
      <div className="sd-card"><b>Report</b>
        <div className="sd-sent">Short sleep is linked to weaker recall.<span className="sd-chip chip-ok">Supports</span></div>
        <div className="sd-sent">Naps improve recall by 30%.<span className="sd-chip chip-bad">Not in the source</span></div>
        <div className="sd-sent">Findings hold for adults over 60.<span className="sd-chip chip-warn">Could not be checked</span></div>
        <div className="sd-flag">3 unchecked. Export with them flagged.</div>
      </div>
      <div className="sd-card tint"><b>Evidence</b>
        <div className="sd-sent"><b>Paper title, page 4</b><br/><span className="sd-muted">The exact sentence from the paper appears here, highlighted.</span></div>
        <div className="sd-sent"><span style={{color:'#b3261e',fontSize:12}}>Not in the source: no passage in 41 full texts mentions 30%.</span></div>
        <div className="sd-sent"><b>Run record</b><br/><span className="sd-muted">Steps, sources, cost, verdicts. Export as PDF or JSON.</span></div>
      </div>
    </div>
  </div></div>
  <Cap>Live HTML component. Concept screen, made-up data. On a phone, swipe sideways to see the whole screen.</Cap>
</div>;}

const PainFix=({pain,painSub,fix,fixSub,chips}:{pain:string;painSub:string;fix:string;fixSub:string;chips:[string,string][]})=>(
  <div className="ps-row">
    <div className="ps-card ps-pain"><span className="ps-mark">&#10005;</span><b>{pain}</b>{painSub}</div>
    <div className="ps-arrow">&#8594;</div>
    <div className="ps-card ps-fix"><span className="ps-mark">&#10003;</span><b>{fix}</b>{fixSub}</div>
    <div className="ps-chips">{chips.map(([k,v])=><span key={k} className={`ps-chip ${k==='Evidence'?'ev':(k.startsWith('Build')?'est':'')}`}>{k}: {v}</span>)}</div>
  </div>
);

export function PainFixMap(){return <>
  <PainFix
    pain="Credits are hard to predict"
    painSub="People feel ambushed when the bill lands. Gap 1."
    fix="Plan and price before every run"
    fixSub="Steps, a credit range and a spend cap. Approve once. Cost becomes a choice, not a surprise."
    chips={[['Evidence','Strong: SciSpace help text + reviews'],['Build','3-5 engineer-weeks (estimate)'],['User cost','One extra screen per run'],['Risk','Wrong estimate, start with a ceiling']]}
  />
  <PainFix
    pain="No way to tell which answers to trust"
    painSub="Verification is a separate audit you have to ask for. Gaps 2 and 3."
    fix="Every sentence carries a live verdict"
    fixSub="Supports, not in the source, or could not be checked - inline, as the agent writes. Export flags, never blocks."
    chips={[['Evidence','Medium: strong demand signal, behaviour unproven'],['Build','6-10 engineer-weeks (estimate)'],['User cost','Visual noise, some latency'],['Risk','A sure-looking wrong verdict hurts more than none']]}
  />
  <PainFix
    pain="Nobody sees how well the search did"
    painSub="A result hides what was missed. Gap 2."
    fix="A coverage strip on every result"
    fixSub="Found 48, read 41 full texts, 7 abstract only, 3 sources would not open. One line, tap for detail."
    chips={[['Evidence','Medium: category trust concern + Microsoft guidance'],['Build','2-3 engineer-weeks (estimate)'],['User cost','One line of text'],['Risk','Low numbers alarm - honestly shows retrieval gaps']]}
  />
  <PainFix
    pain="A stopped run means lost work"
    painSub="Failure is expected, and today it is a dead end. Gap 1."
    fix="Recovery as a first-class screen"
    fixSub="What finished stays. What failed, in plain words. Resume from the failed step or take a smaller scope."
    chips={[['Evidence','Medium: reviewer complaints + PAIR and NN/g guidance'],['Build','4-8 engineer-weeks (estimate)'],['User cost','Low'],['Risk','Refunding failed-step credits is a business call']]}
  />
  <PainFix
    pain="New users cannot see what the agent can do"
    painSub="Most researchers have not heard of tools like this, and price meets people paying out of pocket. Gaps 4, 5 and 6."
    fix="First run by role, with prices shown"
    fixSub="Student, reviewer or writer. Three starter jobs, each with a sample result, a cost range and a stated limit."
    chips={[['Evidence','Weak to medium: test before building'],['Build','2-3 engineer-weeks (estimate)'],['User cost','One skippable question'],['Risk','Wrong segment, keep an all-tasks list']]}
  />
  <PainFix
    pain="Reviewers cannot verify the process"
    painSub="Trust stops at the tool's border; uploads feel risky. Gaps 2 and 7."
    fix="A run record that travels"
    fixSub="Queries, sources, dates, counts and who decided each call - exported with an AI-use statement, machine-readable."
    chips={[['Evidence','Medium: no journal-demand evidence yet'],['Build','5-8 engineer-weeks (estimate)'],['User cost','Low'],['Risk','Logs hold sensitive queries, privacy review required']]}
  />
</>;}

export function ChatRedesign(){return <div className="cg-chat">
  <div className="cg-head"><b>SciSpace</b><span>Agent &middot; Plan first</span></div>
  <div className="cg-pills"><span className="cg-pill">Search Papers</span><span className="cg-pill">Literature Review</span><span className="cg-pill">Draft</span></div>
  <div className="cg-body">
    <div className="cg-user">Screen 48 papers on sleep and memory in older adults, then draft the related-work paragraph.</div>
    <div className="cg-agent">
      <div className="cg-avatar">&#10022;</div>
      <div className="cg-agentcol">
        <div className="cg-msg vz-hide">Here is the plan before any credits are spent. Edit any step, or approve once.</div>
        <div className="cg-plan">
          <div className="sd-row"><span>1. Search 3 sources</span><span className="sd-muted">1-2 credits</span></div>
          <div className="sd-row" style={{marginTop:4}}><span>2. Screen titles and abstracts</span><span className="sd-muted">4-8</span></div>
          <div className="sd-row" style={{marginTop:4}}><span>3. Extract methods</span><span className="sd-muted">6-12</span></div>
          <div className="sd-row" style={{marginTop:8,borderTop:'1px solid #ececec',paddingTop:8}}><b>Estimate 11-22 credits</b><span className="sd-muted">Cap 25</span></div>
          <span className="cg-approved">Approved by you</span>
        </div>
        <div className="cg-steps">
          <div><span className="cg-ok">&#10003;</span> Search 3 sources. 48 papers found.</div>
          <div><span className="cg-ok">&#10003;</span> Screen titles and abstracts. 12 shortlisted.</div>
          <div><span className="cg-run"/> Extract methods. 41 of 48 full texts read.</div>
        </div>
        <div className="cg-msg">Short sleep is linked to weaker recall in older adults.<span className="sd-chip chip-ok">Supports</span></div>
        <div className="cg-msg" style={{marginTop:6}}>Naps improve recall by 30%.<span className="sd-chip chip-bad">Not in the source</span></div>
        <div className="cg-coverage">Coverage: 48 found &middot; 41 full texts &middot; 7 abstract only &middot; 3 sources could not open</div>
      </div>
    </div>
  </div>
  <div className="cg-composer"><span className="cg-plus">+</span>Message SciSpace&hellip;<span className="cg-send">&#8593;</span></div>
</div>;}
