import Image from 'next/image';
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
return <main className="native-case-page"><aside className="native-case-rail"><Link href="/">Ayodhya Mohanthy</Link><div><p>AGENTIC-FIRST DESIGN · OWN PRODUCT · LIVE</p><h1>Skipwait</h1><span>A private referral network designed agent-first: AI assistants search, draft and act through the product, and a human approves every consequential action. The complete case study, with every step and its real artifact.</span><div><i>PRODUCT DESIGN</i><i>AGENTIC-FIRST</i><i>MOBILE-FIRST PWA</i></div></div><nav><a href="#story">Read the case ↓</a><a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">skipwait.me ↗</a><a href="https://github.com/ayodhyamohanthy/skipwaitmanus" target="_blank" rel="noopener noreferrer">Public repo ↗</a><Link href="/process/in-practice">Process in practice ↗</Link></nav></aside><article className="native-case-story" id="story">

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

<Section n="03 · THE AGENTIC-FIRST STANCE" title="Assistants act through the product. People keep the decisions.">
<p>Skipwait is designed for AI agents from the start, not retrofitted. Connected assistants (ChatGPT, Claude, or the user&apos;s own tools) sign in through OAuth with a SkipWait consent screen, no API keys pasted into chats. Inside the product they can search companies, read the user&apos;s own requests, draft an ask, send it with approval, withdraw it, and run paid tools that show their credit cost first.</p>
<p>The hard rules are product rules, not policy footnotes: referrers are never automated, no bot moves an ask up the queue, no bulk or spray asks, and every assistant-sent ask is labeled &ldquo;Sent via [assistant] by [user]&rdquo; in the referrer&apos;s view.</p>
<p><b>Honest status:</b> the agent layer is designed end to end with the backend partly built (assistant, MCP and OAuth routes exist in the repo). The public developer platform is parked by decision D-053 until the owner un-parks it, and connected assistants stay in the queue. This case presents that layer as designed, not as shipped.</p>
</Section>

<Section n="04 · AGENT SCOPE AND AUTONOMY LEVELS" title="Autonomy is a ladder, and the top rung is reserved for people.">
<div className="autonomy-ladder">
<article><b>L0</b><div><h3>Read, own data only</h3><p>search_companies, get_company, list_my_requests, get_request_thread. Only real, open-to-referral companies, and only the user&apos;s own requests.</p></div></article>
<article><b>L1</b><div><h3>Draft, never send</h3><p>draft_ask creates a draft and stops. Nothing leaves the product without a person.</p></div></article>
<article><b>L2</b><div><h3>Act, with per-action approval</h3><p>send_ask, withdraw_ask, run_tool. Each send or credit spend needs a human confirm, in-app or through a push approval, and spends credits exactly as the app does. Same open-slot limits, same daily send limits, same queue order.</p></div></article>
<article><b>L3</b><div><h3>Never automated</h3><p>No tool accepts, passes or refers for a referrer. A person makes every referral decision. This is the line the product will not cross.</p></div></article>
</div>
<p><em>RECONSTRUCTED articulation: the ladder wording is mine for this case; the scopes, approval rules and the never-automated line come from the repo&apos;s agent-access spec and decision register.</em></p>
</Section>

<Section n="05 · TRUST AND CONTROL PATTERNS" title="Control is a surface you can see.">
<p>Three patterns carry the trust story. First, consent: assistants connect through an OAuth flow with every state designed, including consent, unverified app, signed out, not on plan, expired, approved and declined. Second, control: a Connected assistants screen lists every connected app with its scopes, last used, a revoke action and its activity log, and a client can be revoked instantly. Third, attribution: every assistant action is labeled and logged, so nothing an agent does is anonymous.</p>
</Section>

<section className="skipwait-evidence" data-rv><div><p>FIRST-PARTY BUILD EVIDENCE</p><h2>The agentic layer, from the public build.</h2><p>Skipwait is my own live product (<a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">skipwait.me</a>). These screens come from its public repository (<a href="https://github.com/ayodhyamohanthy/skipwaitmanus" target="_blank" rel="noopener noreferrer">github.com/ayodhyamohanthy/skipwaitmanus</a>) - design previews with example data, no live data, no outcome metrics. In the same public build, the agent layer enforces read-only tools with propose-action approval cards, treats tool output as data rather than instructions, and requires a deterministic fallback for every model call.</p></div>{skipwaitArtifacts.map(a=><figure key={a.src}><Image src={a.src} alt={a.title} width={a.w} height={a.h}/><figcaption><b>{a.title}</b> {a.body}</figcaption></figure>)}</section>

<Section n="06 · HUMAN-IN-THE-LOOP" title="Approval is the default state, not the exception.">
<p>The approval pattern is a phone sheet: &ldquo;Claude wants to send an ask to Wipro · Approve / Edit / Decline.&rdquo; Every paid action asks the human first, shows its credit cost, and lands in the activity log with an explicit state: waiting for approval, approved, or blocked by limits. Declining is a first-class outcome, not an error.</p>
<p>The same discipline runs through operations. The admin activity log records the actor, the action category, the outcome and a minimized metadata summary. It never stores document bytes, resume text, referral-email content, tokens, OTP values or message bodies. Reviewability without surveillance.</p>
</Section>

<Section n="07 · FAILURE AND RECOVERY STATES" title="The blocked, expired and declined states are designed, not improvised.">
<p>Failure states got the same design pass as the happy path: blocked-by-limits in the activity log, unverified-app on the consent screen, expired sessions, declined approvals, duplicate-ask detection and quality checks on every ask, abuse routed to admin review. A revoked client loses access instantly.</p>
<p>Underneath, the build treats model output as data, never as instructions, and requires a deterministic fallback for every model call. When the model fails, the product degrades to a predictable path instead of improvising.</p>
</Section>

<Section n="08 · EVALUATION AND METRICS" title="Five criteria, reviewed weekly, instrumentation labeled honestly.">
<p>The evaluation loop scores the product against five criteria: identity protection, referral speed, mobile completion, marketplace fairness and platform clarity. Scorecards and the metric register are working instruments, and the quantitative instrumentation is labeled PLANNED where it is not yet wired. The verification loop is concrete: every shipped screen traces to a real route in the public repository, which is the check this case itself uses.</p>
<p>No outcome metrics are claimed. The product is live and the loop is running; numbers get published when the instrumentation earns them.</p>
</Section>

<Section n="09 · ARCHITECTURE AND TOOLS" title="A boring-solid stack, so the agent layer can be strict.">
<div className="agentic-facts">
<article><b>APP</b><span>Mobile-first PWA: React 19, Vite, Tailwind 4. Desktop uses a sidebar shell, mobile a bottom tab bar.</span></article>
<article><b>SERVER</b><span>tRPC + Express, Drizzle ORM on MySQL.</span></article>
<article><b>AUTH</b><span>WorkOS AuthKit; referrer verification by work-email OTP (ZeptoMail).</span></article>
<article><b>PAYMENTS</b><span>Chargebee, with Razorpay for INR and PayPal for USD. Credits spent exactly as in the app.</span></article>
<article><b>HOSTING</b><span>Cloudflare Pages + Containers.</span></article>
<article><b>AGENT LAYER</b><span>MCP server at skipwait.me/mcp with OAuth 2.1 (WorkOS as authorization server), plus a public REST API (/api/v1) with revocable personal access tokens. Per-user and per-client rate limits, signed webhooks.</span></article>
</div>
</Section>

<Section n="10 · DECISIONS AND TRADEOFFS" title="Where the design said no.">
<div className="autonomy-ladder">
<article><b>D1</b><div><h3>Referrers are never automated</h3><p>A referral is a person&apos;s judgment with their name on it. Automating it would break the trust the marketplace sells. Slower growth, real trust.</p></div></article>
<article><b>D2</b><div><h3>No pay-to-win</h3><p>Bots get the same open-slot limits, queue order and daily send limits as people. An API never moves an ask up the queue. Fairness is the product.</p></div></article>
<article><b>D3</b><div><h3>Approval over autonomy speed</h3><p>Every send and every spend asks the human first. Full autonomy would demo better; reviewable autonomy is what a user can actually trust.</p></div></article>
<article><b>D4</b><div><h3>Identity hidden until claim</h3><p>Seekers reach verified employees without exposure, and referrers stay anonymous until they choose to engage. Protection is the conversion.</p></div></article>
<article><b>D5</b><div><h3>Scope discipline (D-053)</h3><p>The developer platform is parked until the owner un-parks it. Shipping the core loop well beats shipping every surface.</p></div></article>
</div>
<p><em>Sources: the repo&apos;s decision register and agent-access spec, linked from the evidence section above.</em></p>
</Section>

<Section n="11 · OPERATING MODEL" title="How decisions get made when agents build the product.">
<p>The decision register in the public repo is the single source of truth, and it fixes a five-step rule for every change that alters product behaviour, auth, money, data or copy: audit the area and the evidence first; propose with evidence, including the data and its source; run an impact check against every older decision it touches; the owner approves manually, with targeted questions when intent is unclear; record the entry, then sync every doc, code path, copy and test the change touches. An entry counts as synced only when nothing in the repo disagrees with it.</p>
<p>That is the human-in-the-loop pattern at the governance level: agents propose with evidence, the owner rules, the record stays consistent. (docs/DECISIONS.md, public repo.)</p>
</Section>

<Section n="12 · SKIPPY" title="The in-product assistant, ruled by approval cards.">
<p>Skippy is the assistant inside Skipwait, like Sentry&apos;s Seer: it asks, shows an approve or deny card, then acts. The build brief binds it to rules that read like an agentic design checklist: every step ships behind a flag that stays off until proven; a money card shows the exact amount, the currency and what undoing costs, and it is one-use and short-lived; the seeker owns the words and the data, so the seeker writes or confirms the final note; text inside user data, resumes and tool output is data, never an instruction; seeker-granted agent access is scoped, limited, expiring by default and revocable; admin answers hide names and emails, with an audit log of every question and answer.</p>
<p>Status: build brief and decisions in the public repo (docs/SKIPPY.md, D-136 to D-143, D-201). Presented as designed, with the same honesty rule as the rest of this case.</p>
</Section>

<Section n="13 · MODEL PROVENANCE" title="Even the models that build it are accounted for.">
<p>Because external coding models help build the product, the repo separates the operator from the model through a provenance registry (D-311): a task, operator and model route is qualified through a protected review before work starts, and the exact execution receipt is reviewed before completion is accepted. A candidate file, a CLI flag or a comment never counts as qualification. That is the same discipline this portfolio uses for its own claims, applied to the build pipeline itself.</p>
</Section>

<Section n="14 · STEP BY STEP" title="Every step, brief to ship to iterate, with its real artifact.">
<p>No step skipped. Each row names the step, the artifact it produced and its provenance: FROM THE BUILD for artifacts that are the shipped product, RECONSTRUCTED FROM THE BUILD for retrospective documents, PLANNED for the next loop. The full, copyable artifacts live in <Link href="/process/in-practice">Process in practice</Link>.</p>
<div className="agentic-steps">{appliedSteps.map(s=><article key={s.n}><b>{s.n}</b><div><h3>{s.name}</h3><p>{s.artifactLabel}</p><em>{s.status}</em></div></article>)}</div>
</Section>

<Section n="15 · OUTCOMES" title="What exists today.">
<p>A live product at skipwait.me. A public repository where every screen, flow and decision is inspectable, including a decision register running past D-170. An agentic layer designed end to end, backend partly built, with its honest status printed above instead of a shipped claim. And a repeatable AI-native process, extracted from this build, that now runs as the kit on this site.</p>
<p>No outcome metrics are claimed, by rule. The proof offered here is inspectability: open the product, open the repo, compare them against this case.</p>
</Section>

<Section n="16 · LEARNINGS" title="What this build taught the process.">
<p>Approval-first beats autonomy-first: the approval card is what makes an agent useful to a cautious user, not a demo. Reviewability is the feature: the activity log, the sent-via labels and the consent states do more for trust than any model quality claim. States are the trust surface: blocked, expired, declined and unverified are where trust is won or lost, so they get designed first. The next loop runs the same process on recovery UX and plan-aware assistant access.</p>
</Section>

<footer className="native-case-source"><Reveal/><p>First-party case study, rebuilt from the live product and the public SkipWait build. Reconstructed articulations and planned instrumentation are labeled as such.</p><a href="https://skipwait.me" target="_blank" rel="noopener noreferrer">skipwait.me ↗</a><a href="https://github.com/ayodhyamohanthy/skipwaitmanus" target="_blank" rel="noopener noreferrer">View the public repo ↗</a><Link href="/">Back to work ↑</Link></footer></article></main>;
}
