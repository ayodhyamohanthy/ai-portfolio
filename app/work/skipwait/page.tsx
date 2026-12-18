import Image from 'next/image';
import {ApprovalCard,ActivityLog,AutonomyCard} from './live';
import Link from 'next/link';
import type {ReactNode} from 'react';
import {skipwaitArtifacts} from '../../skipwaitArtifacts';
import {appliedSteps} from '../../process/in-practice/data';
import Reveal from '../../Reveal';

export const metadata={
title:'Skipwait: an agentic-first case study | Ayodhya Mohanthy',
description:'The complete agentic-first design case study for Skipwait, a live private referral network designed for AI assistants that act: problem, users, agent scope and autonomy levels, trust and control patterns, human-in-the-loop, failure and recovery states, evaluation, architecture, decisions, outcomes and the full step-by-step process with real artifacts.'
};

function Section({n,title,children}:{n:string;title:string;children:ReactNode}){
return <section className="native-story-block text-block" data-rv><div className="native-story-copy"><span>{n}</span><h2>{title}</h2>{children}</div></section>;
}

export default function SkipwaitCase(){
return <main className="native-case-page"><aside className="native-case-rail"><Link href="/">Ayodhya Mohanthy</Link><div><p>AGENTIC-FIRST DESIGN · OWN PRODUCT · LIVE</p><h1>Skipwait</h1><span>A private referral network designed agent-first: AI assistants search, draft and act through the product, and a human approves every consequential action. The complete case study, with every step and its real artifact.</span><div><i>PRODUCT DESIGN</i><i>AGENTIC-FIRST</i><i>MOBILE-FIRST PWA</i></div></div><nav><a href="#story">Read the case ↓</a><Link href="/work/skipwait/sprint">The GV sprint structure ↗</Link><a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">skipwait.me ↗</a><a href="https://github.com/ayodhyamohanthy/skipwaitmanus" target="_blank" rel="noopener noreferrer">Public repo ↗</a><Link href="/process/in-practice">Process in practice ↗</Link><Link href="/process/human-agent">The Checkable Loop ↗</Link><Link href="/work/process/skipwait">Process record ↗</Link></nav></aside><article className="native-case-story" id="story">
<section className="home-glimpse" data-rv><span className="hg-eyebrow">Agentic-first, live on this page &middot; not screenshots</span><h2>AI that acts, with a person on every consequential call.</h2><p>Three live components of the Skipwait assistant pattern: an approval card, the activity log, and the autonomy levels. Rendered with no images and no scripts. Example data, no live user data.</p><div className="ss-glimpse-grid"><ApprovalCard/><ActivityLog/><AutonomyCard/></div><a className="hg-link" href="https://skipwait.me" target="_blank" rel="noopener noreferrer">Try the live product ↗</a></section>

<header data-rv className="native-case-hero dense"><div><p>AGENTIC-FIRST CASE STUDY · BRIEF TO SHIP TO ITERATE</p><h2>Designing for AI that acts, not just answers.</h2><div className="native-impact-line"><span>First-party scope</span><b>My own live product and public build. No client framing, no invented metrics: every claim below traces to the shipped product or the public repository, and reconstructed parts are labeled.</b></div></div><Image src="/cases/skipwait/01.jpg" alt="Skipwait mobile product design artifact" width={1400} height={1676} priority/></header>

<Section n="01 · THE BRIEF" title="Referrals work. Getting one should not require a network.">
<p>Public job applications disappear into portals. Referrals convert far better, but they stay locked inside closed personal networks: you need to already know an employee who will put their name on you. Skipwait opens that door without exposing anyone. A job seeker shares one real job link and a resume. Only verified employees of that exact employer can review the request, and employee identities stay hidden until a referrer claims and approves it.</p>
<p>Trust and identity-hiding are the product. The voice is calm, factual, protective: identity stays hidden, no hype, short sentences.</p>
<div className="agentic-facts">
<article><b>STATUS</b><span>Live at <a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">skipwait.me</a>, a mobile-first progressive web app.</span></article>
<article><b>BUILD</b><span>Public repository: <a href="https://github.com/ayodhyamohanthy/skipwaitmanus" target="_blank" rel="noopener noreferrer">github.com/ayodhyamohanthy/skipwaitmanus</a>. Every screen below is a real route in it.</span></article>
<article><b>MY ROLE</b><span>Owner and product designer. Brief, flows, screens, system, decisions, ship, iterate.</span></article>
<article><b>EVIDENCE RULE</b><span>Design previews carry example data, no live user data. No outcome metrics are claimed anywhere in this case.</span></article>
</div>
</Section>

<Section n="02 · USERS AND JOBS" title="Three users, three jobs, one trust boundary.">
<div className="agentic-facts">
<article><b>JOB SEEKER</b><span>Wants a referral at a specific company, privately. Shares a job link and resume, tracks every request, and chats with a referrer only after one claims the request. Trust and identity-hiding are the job.</span></article>
<article><b>REFERRER</b><span>A verified employee (work-email OTP) who reviews requests on mobile, in spare minutes. Speed and safety matter: preview, accept or decline, then a private conversation.</span></article>
<article><b>ADMIN</b><span>Moderates the unified approval queue, payments, refunds and flow health in a standalone operations console, direct URL only.</span></article>
</div>
<p>The marketplace only works if both sides feel protected, so the design treats the trust boundary as a first-class surface: &ldquo;Identity hidden&rdquo; chips on every referral surface, and privacy copy on every success and confirmation screen.</p>
</Section>

<Section n="03 · THE MARKETPLACE RULES" title="The product rules that make the market fair.">
<p>The economy is explicit. A free account gets three referrals a month (D-039); referral packs are sold through Chargebee with Razorpay for INR and PayPal for USD. A withdraw before pickup returns the referral (D-034); a decline keeps the credit spent (D-147). Fixed-term passes and Keep warm are not sold (D-146). The queue is FIFO: oldest queued work first, by owner direction recorded in the register.</p>
<p>PRODUCT.md lists what the design must never break: identity hiding on every referral surface, the privacy copy on success and confirmation screens, the credit accounting, and WCAG AA contrast, verified 4.55 to 17.85 on the key pairs. (docs/PRODUCT.md, public repo.)</p>
</Section>

<Section n="04 · THE AGENTIC-FIRST STANCE" title="Assistants act through the product. People keep the decisions.">
<p>Skipwait is designed for AI agents from the start, not retrofitted. Connected assistants (ChatGPT, Claude, or the user&apos;s own tools) sign in through OAuth with a SkipWait consent screen, no API keys pasted into chats. Inside the product they can search companies, read the user&apos;s own requests, draft an ask, send it with approval, withdraw it, and run paid tools that show their credit cost first.</p>
<p>The hard rules are product rules, not policy footnotes: referrers are never automated, no bot moves an ask up the queue, no bulk or spray asks, and every assistant-sent ask is labeled &ldquo;Sent via [assistant] by [user]&rdquo; in the referrer&apos;s view.</p>
<p><b>Honest status:</b> the agent layer is designed end to end with the backend partly built (assistant, MCP and OAuth routes exist in the repo). The public developer platform is parked by decision D-053 until the owner un-parks it, and connected assistants stay in the queue. This case presents that layer as designed, not as shipped.</p>
</Section>

<Section n="05 · AGENT SCOPE AND AUTONOMY LEVELS" title="Autonomy is a ladder, and the top rung is reserved for people.">
<div className="autonomy-ladder">
<article><b>L0</b><div><h3>Read, own data only</h3><p>search_companies, get_company, list_my_requests, get_request_thread. Only real, open-to-referral companies, and only the user&apos;s own requests.</p></div></article>
<article><b>L1</b><div><h3>Draft, never send</h3><p>draft_ask creates a draft and stops. Nothing leaves the product without a person.</p></div></article>
<article><b>L2</b><div><h3>Act, with per-action approval</h3><p>send_ask, withdraw_ask, run_tool. Each send or credit spend needs a human confirm, in-app or through a push approval, and spends credits exactly as the app does. Same open-slot limits, same daily send limits, same queue order.</p></div></article>
<article><b>L3</b><div><h3>Never automated</h3><p>No tool accepts, passes or refers for a referrer. A person makes every referral decision. This is the line the product will not cross.</p></div></article>
</div>
<p><em>RECONSTRUCTED articulation: the ladder wording is mine for this case; the scopes, approval rules and the never-automated line come from the repo&apos;s agent-access spec and decision register.</em></p>
</Section>

<Section n="06 · TRUST AND CONTROL PATTERNS" title="Control is a surface you can see.">
<p>Three patterns carry the trust story. First, consent: assistants connect through an OAuth flow with every state designed, including consent, unverified app, signed out, not on plan, expired, approved and declined. Second, control: a Connected assistants screen lists every connected app with its scopes, last used, a revoke action and its activity log, and a client can be revoked instantly. Third, attribution: every assistant action is labeled and logged, so nothing an agent does is anonymous.</p>
</Section>

<section className="skipwait-evidence" data-rv><div><p>FIRST-PARTY BUILD EVIDENCE</p><h2>The agentic layer, from the public build.</h2><p>Skipwait is my own live product (<a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">skipwait.me</a>). These screens come from its public repository (<a href="https://github.com/ayodhyamohanthy/skipwaitmanus" target="_blank" rel="noopener noreferrer">github.com/ayodhyamohanthy/skipwaitmanus</a>) - design previews with example data, no live data, no outcome metrics. In the same public build, the agent layer enforces read-only tools with propose-action approval cards, treats tool output as data rather than instructions, and requires a deterministic fallback for every model call.</p></div>{skipwaitArtifacts.map(a=><figure key={a.src}><Image src={a.src} alt={a.title} width={a.w} height={a.h}/><figcaption><b>{a.title}</b> {a.body}</figcaption></figure>)}</section>

<Section n="07 · HUMAN-IN-THE-LOOP" title="Approval is the default state, not the exception.">
<p>The approval pattern is a phone sheet: &ldquo;Claude wants to send an ask to Wipro · Approve / Edit / Decline.&rdquo; Every paid action asks the human first, shows its credit cost, and lands in the activity log with an explicit state: waiting for approval, approved, or blocked by limits. Declining is a first-class outcome, not an error.</p>
<p>The same discipline runs through operations. The admin activity log records the actor, the action category, the outcome and a minimized metadata summary. It never stores document bytes, resume text, referral-email content, tokens, OTP values or message bodies. Reviewability without surveillance.</p>
</Section>

<Section n="08 · FAILURE AND RECOVERY STATES" title="The blocked, expired and declined states are designed, not improvised.">
<p>Failure states got the same design pass as the happy path: blocked-by-limits in the activity log, unverified-app on the consent screen, expired sessions, declined approvals, duplicate-ask detection and quality checks on every ask, abuse routed to admin review. A revoked client loses access instantly.</p>
<p>Underneath, the build treats model output as data, never as instructions, and requires a deterministic fallback for every model call. When the model fails, the product degrades to a predictable path instead of improvising.</p>
</Section>

<Section n="09 · EVALUATION AND METRICS" title="Five criteria, reviewed weekly, instrumentation labeled honestly.">
<p>The evaluation loop scores the product against five criteria: identity protection, referral speed, mobile completion, marketplace fairness and platform clarity. Scorecards and the metric register are working instruments, and the quantitative instrumentation is labeled PLANNED where it is not yet wired. The verification loop is concrete: every shipped screen traces to a real route in the public repository, which is the check this case itself uses.</p>
<p>No outcome metrics are claimed. The product is live and the loop is running; numbers get published when the instrumentation earns them.</p>
</Section>

<Section n="10 · ARCHITECTURE AND TOOLS" title="A boring-solid stack, so the agent layer can be strict.">
<div className="agentic-facts">
<article><b>APP</b><span>Mobile-first PWA: React 19, Vite, Tailwind 4. Desktop uses a sidebar shell, mobile a bottom tab bar.</span></article>
<article><b>SERVER</b><span>tRPC + Express, Drizzle ORM on MySQL.</span></article>
<article><b>AUTH</b><span>WorkOS AuthKit; referrer verification by work-email OTP (ZeptoMail).</span></article>
<article><b>PAYMENTS</b><span>Chargebee, with Razorpay for INR and PayPal for USD. Credits spent exactly as in the app.</span></article>
<article><b>HOSTING</b><span>Cloudflare Pages + Containers.</span></article>
<article><b>AGENT LAYER</b><span>MCP server at skipwait.me/mcp with OAuth 2.1 (WorkOS as authorization server), plus a public REST API (/api/v1) with revocable personal access tokens. Per-user and per-client rate limits, signed webhooks.</span></article>
</div>
</Section>

<Section n="11 · DESIGN COMPONENTS AND WHY" title="The design contract, rule by rule, and the reason for each.">
<p>The shipping visual contract (DESIGN.md, the &quot;goal UI&quot;, D-048/D-070/D-071, binding by D-120) is a set of rules, each with a reason. The research behind it: approved comps in the repo, a direction set as a triage-desk layout with a quiet type scale, and a compass with four tests: seekers send referral-worthy asks quickly, referrers decide with confidence, trust is visible, money is honest (D-070, D-048). Surfaces migrate one at a time, each gated with captures at 1280 and 390 before it ships.</p>
<div className="autonomy-ladder">
<article><b>R1</b><div><h3>One primary action per screen</h3><p>Exactly one solid element per screen, and it is the commit action (Send referral request, Accept &amp; connect). A screen without a commit gets none. Why: a triage desk stays scannable when there is one decision per view.</p></div></article>
<article><b>R2</b><div><h3>The trust colour appears only on verified marks</h3><p>The trust blue renders only as the verified badge and only when the server verdict says verified, never for links, focus rings or decoration. Why: if trust colour means anything else, it means nothing.</p></div></article>
<article><b>R3</b><div><h3>Mono numerals for anything counted</h3><p>Credits, counts, IDs, clocks and dates render in a mono face, whatever the prose around them. Why: figures are data and should align like data.</p></div></article>
<article><b>R4</b><div><h3>Status is a dot plus text, coloured by role</h3><p>Amber for pending, ink for accepted, crimson only for ended states, no fills or badges in rows. Why: a dense queue stays quiet, and colour carries one meaning.</p></div></article>
<article><b>R5</b><div><h3>No gradients, glass, glows or decorative shadows</h3><p>White surfaces with hairlines. Why: content leads; chrome gets out of the way.</p></div></article>
<article><b>R6</b><div><h3>Day-level clocks only</h3><p>&quot;2 days left&quot;, never hours, minutes, SLAs or &quot;act fast&quot;. Why: no artificial urgency in a product whose voice is calm and protective.</p></div></article>
<article><b>R7</b><div><h3>No public per-referrer metrics</h3><p>No response rates, rankings, fast-responder chips, streaks or read receipts. Why: public metrics would let the marketplace game the people it depends on.</p></div></article>
<article><b>R8</b><div><h3>Honest money lines</h3><p>Money copy says what the code does, and never promises a free referral (D-063). Why: the same say-what-is-true rule as FreeCoffee, enforced in copy.</p></div></article>
<article><b>R9</b><div><h3>Identity stays hidden until acceptance</h3><p>Before accepting, a referrer sees the role, job link, reasons and quality checks, never the seeker&apos;s identity. Why: protection is the product.</p></div></article>
<article><b>R10</b><div><h3>Sample data never ships</h3><p>The comps&apos; fictional names and numbers are barred from production. Why: nothing the product shows may be mistaken for real activity.</p></div></article>
<article><b>R11</b><div><h3>Accessibility as a rule, not a pass</h3><p>Text at least 4.5:1, targets at least 44px at 390px, a visible focus ring on everything. Why: the WCAG bar is written into the contract, so edits can&apos;t quietly break it.</p></div></article>
</div>
<p>Sources: DESIGN.md and docs/DESIGN_SYSTEM_SPEC.md in the public repo. The full binding list is 17 rules; these are the eleven with design rationale a reader can verify on the live product.</p>
</Section>

<Section n="12 · DECISIONS AND TRADEOFFS" title="Where the design said no.">
<div className="autonomy-ladder">
<article><b>D1</b><div><h3>Referrers are never automated</h3><p>A referral is a person&apos;s judgment with their name on it. Automating it would break the trust the marketplace sells. Slower growth, real trust.</p></div></article>
<article><b>D2</b><div><h3>No pay-to-win</h3><p>Bots get the same open-slot limits, queue order and daily send limits as people. An API never moves an ask up the queue. Fairness is the product.</p></div></article>
<article><b>D3</b><div><h3>Approval over autonomy speed</h3><p>Every send and every spend asks the human first. Full autonomy would demo better; reviewable autonomy is what a user can actually trust.</p></div></article>
<article><b>D4</b><div><h3>Identity hidden until claim</h3><p>Seekers reach verified employees without exposure, and referrers stay anonymous until they choose to engage. Protection is the conversion.</p></div></article>
<article><b>D5</b><div><h3>Scope discipline (D-053)</h3><p>The developer platform is parked until the owner un-parks it. Shipping the core loop well beats shipping every surface.</p></div></article>
</div>
<p><em>Sources: the repo&apos;s decision register and agent-access spec, linked from the evidence section above.</em></p>
</Section>

<Section n="13 · OPERATING MODEL" title="How decisions get made when agents build the product.">
<p>The decision register in the public repo is the single source of truth, and it fixes a five-step rule for every change that alters product behaviour, auth, money, data or copy: audit the area and the evidence first; propose with evidence, including the data and its source; run an impact check against every older decision it touches; the owner approves manually, with targeted questions when intent is unclear; record the entry, then sync every doc, code path, copy and test the change touches. An entry counts as synced only when nothing in the repo disagrees with it.</p>
<p>That is the human-in-the-loop pattern at the governance level: agents propose with evidence, the owner rules, the record stays consistent. (docs/DECISIONS.md, public repo.)</p>
</Section>

<Section n="14 · SKIPPY" title="The in-product assistant, ruled by approval cards.">
<p>Skippy is the assistant inside Skipwait, like Sentry&apos;s Seer: it asks, shows an approve or deny card, then acts. The build brief binds it to rules that read like an agentic design checklist: every step ships behind a flag that stays off until proven; a money card shows the exact amount, the currency and what undoing costs, and it is one-use and short-lived; the seeker owns the words and the data, so the seeker writes or confirms the final note; text inside user data, resumes and tool output is data, never an instruction; seeker-granted agent access is scoped, limited, expiring by default and revocable; admin answers hide names and emails, with an audit log of every question and answer.</p>
<p>Status: build brief and decisions in the public repo (docs/SKIPPY.md, D-136 to D-143, D-201). Presented as designed, with the same honesty rule as the rest of this case.</p>
</Section>

<Section n="15 · MODEL PROVENANCE" title="Even the models that build it are accounted for.">
<p>Because external coding models help build the product, the repo separates the operator from the model through a provenance registry (D-311): a task, operator and model route is qualified through a protected review before work starts, and the exact execution receipt is reviewed before completion is accepted. A candidate file, a CLI flag or a comment never counts as qualification. That is the same discipline this portfolio uses for its own claims, applied to the build pipeline itself.</p>
</Section>

<Section n="16 · HOW AGENTS DID THE WORK" title="The AI-native process, across research, design, build and test.">
<p>This is where the agentic process shows in the artifact, not just the story. Four stages, each with its repo trail.</p>
<div className="autonomy-ladder">
<article><b>R</b><div><h3>Research, with agents reading the field</h3><p>A research directory, flow audits and launch research sit in the repo. Decisions require evidence in the proposal: the data, the source, the query. (docs/research/, docs/DECISIONS.md.)</p></div></article>
<article><b>D</b><div><h3>Design, iterated in the open</h3><p>The design system moved through versions in public: an earlier brand-level spec and its retired visual families are marked historical in the repo, and the shipping contract is DESIGN.md, the &quot;goal UI&quot; (D-120: binding, not a proposal). Design previews live in the repo, labeled as previews with no live data. (docs/DESIGN_SYSTEM_SPEC.md, DESIGN.md, screens/.)</p></div></article>
<article><b>B</b><div><h3>Build, behind flags that stay off until proven</h3><p>Agents build surfaces behind flags that stay off in production until proven, with CI green for the exact head before any merge. The product began on an AI app builder and was migrated to its own stack, with the migration plan and transfer guide in the repo. (docs/SKIPPY.md, migration docs.)</p></div></article>
<article><b>T</b><div><h3>Test, by capture and by plan</h3><p>QA reports and a payments test runbook sit in the repo, and screen evidence is captured per surface. A usability test plan covers the five core tasks with task-success criteria and a SUS target of 70, and it is labeled a plan: the human-participant sessions have not run, so no results are claimed. A risk register pairs each design risk with a token-driven rollback. (docs/qa/, docs/evidence/, docs/USABILITY_TEST_PLAN.md, docs/RISK_REGISTER.md.)</p></div></article>
</div>
</Section>

<Section n="17 · HONEST GROWTH" title="Growth with stop rules, not vanity launches.">
<p>The growth strategy is versioned like code, and it says the quiet part out loud: as recorded on 1 Dec 2026 (D-429), 2 of 39 directory companies had a verified referrer, the previous version&apos;s day-14 stop rule passed with no reset, and seeker volume waits behind a go-live gate of 10 real companies with a referrer (D-426). Paid ads and a broad launch are explicitly &quot;not now.&quot; That is the state of the marketplace as the repo records it, and it is the only adoption figure anywhere on this page. (docs/GROWTH_STRATEGY.md, public repo.)</p>
</Section>

<Section n="18 · HUMAN NATURE BY RULE" title="The habit levers, written as binding rules.">
<p>Skipwait is a marketplace where careers are at stake, so the psychology consumer apps use to hook people is governed by written, binding rules in DESIGN.md (public repo), not left to taste. Each row names a documented lever and the rule that aims or refuses it. Here the lines are shipped rules, not proposals.</p>
<div className="sci-table" role="table" aria-label="Psychology levers and Skipwait rules">
<div role="row" className="scimap"><b role="rowheader">Variable reward and streaks: refused</b><span>Rule 11 bans streaks, response-rate chips, rankings, read receipts and per-referrer counts. The only responsiveness signal is company-level, needs a minimum of 3 referrers and 3 answered asks, and otherwise says &quot;Not enough data yet&quot; (D-104).</span></div>
<div role="row" className="scimap"><b role="rowheader">Loss aversion and honest money</b><span>Rule 13: money lines say what the code does; a balance that failed to load says so instead of showing 0; basic referring stays free and referrers are never paid (D-055). Loss framing is never used to push a purchase.</span></div>
<div role="row" className="scimap"><b role="rowheader">Defaults and consent</b><span>A seeker is private until a referrer accepts, and the agent asks before it acts (the autonomy ladder in section 05). The default is the choice the user would defend.</span></div>
<div role="row" className="scimap"><b role="rowheader">Endowed progress, aimed well</b><span>People finish what they feel they have started (Nunes and Drèze, 2006). The goal-focused UI (D-120) makes the seeker&apos;s real progress the interface: one primary action per screen, honest busy labels, real counts only.</span></div>
<div role="row" className="scimap"><b role="rowheader">Social proof, only real</b><span>The single adoption figure on this page is the recorded one: 2 of 39 directory companies with a verified referrer on 1 Dec 2026 (D-429). DESIGN.md bans invented numbers outright.</span></div>
<div role="row" className="scimap"><b role="rowheader">Trust cues by consistency</b><span>Rule 4: every figure the product computes renders in one mono numeral style, so a number always looks like a fact the system stands behind, and prose never disguises one.</span></div>
</div>
<p>The pattern: levers that create anxiety are refused in writing; levers that create momentum are aimed at the seeker&apos;s real progress. Habit mechanics serve the person, or they do not ship.</p>
</Section>

<Section n="19 · STEP BY STEP" title="Every step, brief to ship to iterate, with its real artifact.">
<p>No step skipped. Each row names the step, the artifact it produced and its provenance: FROM THE BUILD for artifacts that are the shipped product, RECONSTRUCTED FROM THE BUILD for retrospective documents, PLANNED for the next loop. The full, copyable artifacts live in <Link href="/process/in-practice">Process in practice</Link>.</p>
<div className="agentic-steps">{appliedSteps.map(s=><article key={s.n}><b>{s.n}</b><div><h3>{s.name}</h3><p>{s.artifactLabel}</p><em>{s.status}</em></div></article>)}</div>
</Section>

<Section n="20 · OUTCOMES" title="What exists today.">
<p>A live product at skipwait.me. A public repository where every screen, flow and decision is inspectable, including a decision register running past D-440. The vision file (D-446) describes the far point, a protocol for verified-insider introductions that people and AI assistants call, and it is explicit that no page claims any of it before it works (D-153). An agentic layer designed end to end, backend partly built, with its honest status printed above instead of a shipped claim. And a repeatable AI-native process, extracted from this build, that now runs as the kit on this site.</p>
<p>No outcome metrics are claimed, by rule. The proof offered here is inspectability: open the product, open the repo, compare them against this case.</p>
</Section>

<Section n="21 · LEARNINGS" title="What this build taught the process.">
<p>Approval-first beats autonomy-first: the approval card is what makes an agent useful to a cautious user, not a demo. Reviewability is the feature: the activity log, the sent-via labels and the consent states do more for trust than any model quality claim. States are the trust surface: blocked, expired, declined and unverified are where trust is won or lost, so they get designed first. The next loop runs the same process on recovery UX and plan-aware assistant access.</p>
</Section>

<footer className="native-case-source"><Reveal/><p>First-party case study, rebuilt from the live product and the public SkipWait build. Reconstructed articulations and planned instrumentation are labeled as such.</p><a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">skipwait.me ↗</a><a href="https://github.com/ayodhyamohanthy/skipwaitmanus" target="_blank" rel="noopener noreferrer">Public repo ↗</a><Link href="/">Back to work ↑</Link></footer></article></main>;
}
