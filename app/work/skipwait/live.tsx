export function ApprovalCard(){return <div className="ss-device">
  <div className="sd-title">Approval needed</div>
  <div className="sd-sub">Skippy, your assistant, drafted this. Nothing sends without you.</div>
  <div className="sd-card"><b>Send a referral request</b><br/><span className="sd-muted">To: Priya S., verified referrer at Acme<br/>For: Senior PM opening</span></div>
  <div className="sd-card tint"><span className="sd-muted">Draft</span><br/>&quot;Hi Priya - I saw the Senior PM opening on your team. My background is 6 years in platform PM. Could we talk for 15 minutes?&quot;</div>
  <div className="sd-btn">Approve and send</div>
  <div className="sd-btn-row"><div className="sd-btn ghost">Edit draft</div><div className="sd-btn ghost">Decline</div></div>
  <div className="sd-note">Example data, no live user data.</div>
</div>;}

export function ActivityLog(){return <div className="ss-device">
  <div className="sd-title">Assistant activity</div>
  <div className="sd-sub">Every action logged, reviewable any time.</div>
  <div className="sd-card">
    <div className="sd-sent"><span className="sd-chip chip-ok">Done</span> Searched 14 verified referrers</div>
    <div className="sd-sent"><span className="sd-chip chip-ok">Done</span> Ranked by team and skill match</div>
    <div className="sd-sent"><span className="sd-chip chip-ok">Done</span> Drafted the referral request</div>
    <div className="sd-sent"><span className="sd-chip chip-warn">Held</span> Sending waits for your approval</div>
  </div>
  <div className="sd-muted">The assistant searches and drafts. It never sends, spends or shares on its own.</div>
</div>;}

export function AutonomyCard(){return <div className="ss-device">
  <div className="sd-title">Autonomy, by level</div>
  <div className="sd-sub">The design sets what AI may do, per action.</div>
  <div className="sd-card">
    <div className="sd-sent"><b>L0</b> Answers questions<span className="sd-chip chip-ok">Free</span></div>
    <div className="sd-sent"><b>L1</b> Drafts text<span className="sd-chip chip-ok">Free</span></div>
    <div className="sd-sent"><b>L2</b> Prepares actions<span className="sd-chip chip-warn">You approve</span></div>
    <div className="sd-sent"><b>L3</b> Acts on your behalf<span className="sd-chip chip-bad">Always gated</span></div>
  </div>
  <div className="sd-muted">The last decision stays with the person. Consent is the interface, not a setting.</div>
</div>;}
