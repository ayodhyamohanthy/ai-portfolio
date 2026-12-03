import Link from 'next/link';

export const metadata={
title:'The Checkable Loop: an AI design process with humans and agents at the center | Ayodhya Mohanthy',
description:'A named AI design process: agents do the work, humans own the call, and three gates decide what passes. Designed for human psychology and agent failure modes alike, with cited sources on both sides.'
};

const S={
leeSee:'https://journals.sagepub.com/doi/10.1518/hfes.46.1.50_30392',
para:'https://journals.sagepub.com/doi/10.1177/0018720810376055',
kt:'https://web.mit.edu/curhan/www/docs/Articles/15341%5FReadings/Behavioral%5FDecision%5FTheory/Kahneman%5FTversky%5F1979%5FProspect%5Ftheory.pdf',
jg:'https://www.science.org/doi/10.1126/science.1091721',
nd:'https://students.marshall.usc.edu/sites/default/files/jnunes/intellcont/Endowed%20Progress%20Effect-1.pdf',
hallu:'https://arxiv.org/abs/2202.03629',
gpt4:'https://arxiv.org/abs/2303.08774',
uncert:'https://arxiv.org/abs/2205.14334',
lost:'https://arxiv.org/abs/2307.03172',
amershi:'https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/'
};

const loop=[
{lane:'HUMAN',t:'Set the brief and the boundaries',d:'What done means, what evidence counts, and what the agent may never do.'},
{lane:'AGENT',t:'Gather and cluster the evidence',d:'Public sources, product docs, user reviews, the repo itself. Wide first, sorted second.'},
{gate:'GATE 1 · EVIDENCE',d:'The human admits what is citable. Repetition dressed as consensus is dropped here.'},
{lane:'AGENT',t:'Draft the option space',d:'Competing frames, structures and first variants. Cheap to make, easy to reject.'},
{lane:'HUMAN',t:'Choose the direction',d:'Write the principles and the autonomy ladder: where the agent acts alone, where it asks, where it may not go.'},
{lane:'AGENT',t:'Build the artifact as code',d:'Screens, copy and the validators that will check them, written in the same pass.'},
{gate:'GATE 2 · DIRECTION',d:'The human inspects against the eval. Contradictions and false certainty get caught here, not in production.'},
{lane:'AGENT',t:'Run the checks',d:'Build, validators, overflow at desktop and phone widths. Machine-verifiable first.'},
{gate:'GATE 3 · SHIP',d:'The human verifies the live page and approves, or holds. Nothing ships on the agent\'s word alone.'},
{lane:'BOTH',t:'Feed the outcome into the next brief',d:'Outcomes and fresh evidence enter the next loop. Each loop starts smarter than the last.'}
];

const humanSide:[string,string,string,string][]=[
['Trust calibrates to what is shown','Lee and See, Human Factors, 2004','Trust in automation settles at the reliability the system actually demonstrates. So every artifact in this process carries a provenance label: SOURCED, CONCEPT, PLANNED, FROM THE BUILD. Trust gets something accurate to calibrate to.',S.leeSee],
['Automation bias','Parasuraman and Manzey, Human Factors, 2010','People over-trust machine output and stop checking. Gates sit where a mistake would cost the most, and declining or editing is a normal path, never an error.',S.para],
['Loss aversion','Kahneman and Tversky, Econometrica, 1979','Losses weigh more than gains. Costs and consequences are stated before a run, never discovered mid-way.',S.kt],
['Defaults decide','Johnson and Goldstein, Science, 2003','Most people keep the default. The defaults here are the choice the user would defend: sources shown, approval on, disclosure generated.',S.jg],
['Progress motivates','Nunes and Drèze, J Consumer Research, 2006','People finish what they feel they have started. Progress shown counts real work only; an inflated bar is a lie with good typography.',S.nd]
];

const agentSide:[string,string,string,string|null][]=[
['Hallucination','Ji et al., ACM Computing Surveys, 2023','Models generate fluent text that may have no basis in any source. So no claim without a source: unsourced statements are flagged, never smoothed over.',S.hallu],
['Overconfidence','GPT-4 Technical Report, 2023 · Lin et al., 2022','Models state guesses with certainty, and their verbalized confidence is unreliable. So this process never asks the agent "are you sure?"; it checks the source. Confidence is not evidence.',S.gpt4],
['Lost in the middle','Liu et al., 2023','Long contexts lose what sits in the middle. The brief and the boundaries are restated in writing at every handoff, not trusted to survive in context.',S.lost],
['Tool use fails quietly','Failure states F1 to F5 in both cases','Wrong arguments, partial runs, silent stalls. Every agent action in the products I design gets a named failure state and a resume point.',null],
['Correction must be cheap','Amershi et al., CHI 2019 guidelines','Human-AI guidelines call for efficient correction and dismissal. Edit and override are one tap and logged, so the human steers without fighting the tool.',S.amershi]
];

export default function HumanAgentProcess(){return <main>
<nav><Link href="/" className="wordmark">Ayodhya Mohanthy</Link><div><Link href="/process">Process manual</Link><Link href="/process/in-practice">In practice</Link><Link href="/work/skipwait">Skipwait case</Link><Link href="/work/scispace">SciSpace case</Link></div></nav>
<header className="process-hero hal-hero">
<p className="eyebrow">THE CHECKABLE LOOP · A NAMED AI DESIGN PROCESS</p>
<h1>Humans at the center.<br/>Agents in the loop.<br/>Every step checkable.</h1>
<p className="lede">This is the process the case studies on this site were actually built with, named and drawn here. It is designed for two psychologies at once: the human&apos;s, with its biases and its need to calibrate trust, and the agent&apos;s, with its fluent failures and short memory. Agents do the work. Humans own the call. Three gates decide what passes.</p>
<div className="chips"><span>TWO PSYCHOLOGIES</span><span>THREE GATES</span><span>ONE LOOP</span></div>
</header>

<section className="hal-loop" aria-label="The Checkable Loop diagram">
<p className="eyebrow">THE LOOP</p>
<div className="hal-lanehead" aria-hidden="true"><span>Human</span><span></span><span>Agent</span></div>
{loop.map((s,i)=>'gate' in s
?<div className="hal-row" key={i}><div className="hal-gate"><b>{s.gate}</b><p>{s.d}</p></div></div>
:s.lane==='HUMAN'
?<div className="hal-row" key={i}><div className="hal-card h-human"><span className="hal-lane">Human</span><b>{s.t}</b><p>{s.d}</p></div><div className="hal-mid" aria-hidden="true">→</div><div/></div>
:s.lane==='AGENT'
?<div className="hal-row" key={i}><div/><div className="hal-mid" aria-hidden="true">←</div><div className="hal-card h-agent"><span className="hal-lane">Agent</span><b>{s.t}</b><p>{s.d}</p></div></div>
:<div className="hal-row" key={i}><div className="hal-card h-both hal-full"><span className="hal-lane">Both</span><b>{s.t}</b><p>{s.d}</p></div></div>)}
</section>

<section className="hal-psy">
<p className="eyebrow">TWO PSYCHOLOGIES</p>
<h2 className="hal-h2">Designed for how humans actually work.</h2>
<div className="hal-table">
{humanSide.map(([t,src,d,href])=><div key={t}><b>{t}</b><span>{d}<a className="hal-src" href={href} target="_blank" rel="noopener noreferrer">Source: {src} ↗</a></span></div>)}
</div>
<h2 className="hal-h2">Designed for how agents actually fail.</h2>
<div className="hal-table">
{agentSide.map(([t,src,d,href])=><div key={t}><b>{t}</b><span>{d}{href?<a className="hal-src" href={href} target="_blank" rel="noopener noreferrer">Source: {src} ↗</a>:<span className="hal-src">Source: {src}</span>}</span></div>)}
</div>
<p className="hal-note">The human side of this table is applied to a full product concept in the <Link href="/work/scispace">SciSpace case, section 14</Link>; the agent side becomes shipped rules in the <Link href="/work/skipwait">Skipwait case</Link>.</p>
</section>

<section className="hal-gatesec">
<p className="eyebrow">WHY GATES, NOT REVIEW</p>
<h2 className="hal-h2">A gate is a designed moment, not a vibe.</h2>
<p className="hal-body">Most &quot;human in the loop&quot; claims mean someone glances at the output at the end. A gate is different: a named point the work cannot pass without a human decision, placed where a mistake would cost the most. The same thinking runs inside the products this process designs: the SciSpace concept&apos;s plan-before-run card, evidence tray and review record, and Skipwait&apos;s approval cards and autonomy ladder, are gates too, drawn for the person using the product.</p>
</section>

<section className="principles hal-rules">
<h2>What I never delegate.</h2>
<div>
<p><b>Source checking.</b> A fluent answer is not evidence.</p>
<p><b>Direction choice.</b> More variants only help when the decision has a reason.</p>
<p><b>Product taste.</b> Restraint, hierarchy and timing are judgment calls.</p>
<p><b>Accountability.</b> A wrong claim that ships is the human&apos;s fault, never the model&apos;s.</p>
</div>
</section>

<section className="hal-run">
<p className="eyebrow">WHERE THE LOOP HAS RUN</p>
<h2 className="hal-h2">Not a poster. A working method.</h2>
<p className="hal-body"><Link href="/work/skipwait">Skipwait</Link> ran it over months, brief to a live product with a public repo. The <Link href="/work/scispace">SciSpace concept</Link> ran it in a day, from a job link to this deep-dive case. The <Link href="/process">process manual</Link> holds the ten steps and templates; <Link href="/process/in-practice">process in practice</Link> shows them filled for a real product, block by block.</p>
</section>

<footer className="hal-foot"><span>Ayodhya Mohanthy · The Checkable Loop</span><span>Named 3 Dec 2026 · sources linked inline · no invented claims</span></footer>
</main>}
