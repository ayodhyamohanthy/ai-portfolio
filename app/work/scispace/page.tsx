import Link from 'next/link';
import type {ReactNode} from 'react';
import Reveal from '../../Reveal';

export const metadata={
title:'SciSpace: an agentic-first concept case study | Ayodhya Mohanthy',
description:'A self-initiated, unaffiliated design exploration of SciSpace, the AI research assistant: public-source research, agent autonomy levels, evidence and approval patterns, failure states and five differentiation moves. Concept, not client work.'
};

const S={
scispaceAgent:'https://scispace.com/guides/scispace-ai-research-super-agent',
scispacePitfalls:'https://learn.scispace.com/tutorials/research-workflow-scispace-agent-discovery-writing',
compare:'https://academiainsider.com/elicit-vs-consensus-vs-scispace/',
pilot:'https://aiforacademic.world/blog/elicit-consensus-scispace-undermind-2026',
jchm:'https://jchm.in/archive/volume/13/issue/2/article/27050/pdf',
arxiv:'https://arxiv.org/abs/2312.03769',
ph:'https://www.producthunt.com/products/typeset',
ijels:'https://e-journal.usd.ac.id/index.php/IJELS/article/download/9146/4265',
tay:'https://aarontay.substack.com/p/using-large-language-models-to-generate',
ubc:'https://wiki.ubc.ca/AI-powered_search_tools_at-a-glance_comparison,_2025',
llms:'https://scispace.com/llms.txt'
};
const A=({h,children}:{h:string;children:ReactNode})=><a href={h} target="_blank" rel="noopener noreferrer">{children}</a>;
function Section({n,title,children}:{n:string;title:string;children:ReactNode}){
return <section className="native-story-block text-block" data-rv><div className="native-story-copy"><span>{n}</span><h2>{title}</h2>{children}</div></section>;
}

export default function SciSpaceConcept(){
return <main className="native-case-page"><aside className="native-case-rail"><Link href="/">Ayodhya Mohanthy</Link><div><p>CONCEPT · SELF-INITIATED · NOT AFFILIATED</p><h1>SciSpace, agent-first</h1><span>A design exploration of how an AI research assistant earns a researcher&apos;s trust when it acts for them. Built with my AI-native, agentic-first process, step by step. Not client work, no inside access, no claimed results.</span><div><i>CONCEPT</i><i>AGENTIC-FIRST</i><i>ILLUSTRATIVE</i></div></div><nav><a href="#story">Read the concept ↓</a><Link href="/work/skipwait">The shipped case: Skipwait ↗</Link><Link href="/process/in-practice">The process ↗</Link></nav></aside><article className="native-case-story" id="story">

<header data-rv className="native-case-hero dense"><div><p>CONCEPT CASE STUDY · BRIEF TO NEXT LOOP</p><h2>Make the agent&apos;s work checkable, not just fast.</h2><div className="native-impact-line"><span>Read this first</span><b>I have no affiliation with SciSpace and no inside data. Everything about the product comes from public pages linked in the sources section. Wireframes are illustrative concepts I drew. Nothing here is a result, a metric or a claim about SciSpace&apos;s internals.</b></div></div></header>
<section className="native-story-block text-block role-strip" data-rv><div className="native-story-copy"><span>FOR THE SCISPACE SENIOR AI PRODUCT DESIGNER ROLE</span><h2>Every requirement, answered in this portfolio.</h2>
<div className="sci-table" role="table" aria-label="Role requirements answered">
<div role="row" className="scimap"><b role="rowheader">LLMs, Generative UI, agentic AI</b><span><Link href="/work/skipwait">Skipwait&apos;s agent layer</Link>: autonomy ladder, consent, approval cards. Conversational patterns: <Link href="/components">components</Link>, <Link href="/resources">live patterns</Link>.</span></div>
<div role="row" className="scimap"><b role="rowheader">Conversational AI interfaces</b><span>Skippy, the chat-first assistant inside Skipwait, ruled by approve/deny cards (<Link href="/work/skipwait">case, section 14</Link>).</span></div>
<div role="row" className="scimap"><b role="rowheader">Data-heavy dashboards</b><span><Link href="/work/freecoffee">FreeCoffee ledger dashboard</Link>; <Link href="/benchmarks">207-model benchmark mirror</Link> from a live API.</span></div>
<div role="row" className="scimap"><b role="rowheader">Research-based, data-driven decisions</b><span>This case is built from <a href="#story">cited public sources</a>; hypotheses are labeled, metrics never invented.</span></div>
<div role="row" className="scimap"><b role="rowheader">Ownership across the cycle</b><span>Three owned products, brief to deploy, on the <Link href="/agentic-work">agentic work hub</Link>.</span></div>
<div role="row" className="scimap"><b role="rowheader">Design systems</b><span><Link href="/work/ayodhya-system">ayodhya.</Link>: agent-readable principles, tokens, schemas. Plus two product-level design contracts in the cases.</span></div>
<div role="row" className="scimap"><b role="rowheader">Desktop, web, mobile</b><span>Mobile-first PWAs (Skipwait, SeatSwap); every page here verified at 1440 and 390.</span></div>
<div role="row" className="scimap"><b role="rowheader">Quick prototyping</b><span>This concept went research to live page in a day; <Link href="/resources">interactive prototypes</Link> run on the site.</span></div>
<div role="row" className="scimap"><b role="rowheader">Trends and new tools</b><span><Link href="/fresh">AI-native news</Link> and a dated <Link href="/benchmarks">model benchmark mirror</Link>.</span></div>
<div role="row" className="scimap"><b role="rowheader">Simple, jargon-free articulation</b><span>The page you are reading is the sample. Full mapping: <a href="#role-map">section 14</a> below.</span></div>
</div></div></section>

<Section n="01 · THE BRIEF" title="Self-set brief: what would make a research agent the one researchers trust most?">
<p>SciSpace says its Agent is built for the scientific community and can search for papers, summarize them, help write, check a draft and prepare slides in one continuous sequence (<A h={S.scispaceAgent}>SciSpace guide</A>). That is a long chain of actions taken on a researcher&apos;s behalf. The design question for any agent like this is not only how much it can do, but how a careful researcher stays in control of it.</p>
<p>I set myself the brief: design the trust layer of a research agent. Where does the agent act alone, where does it ask, how does the researcher verify, and what happens when it is wrong or blocked? Success is a researcher who can defend every claim in their draft.</p>
<div className="agentic-facts"><article><b>STATUS</b><span>Concept, self-initiated. Not commissioned, not reviewed or endorsed by SciSpace.</span></article><article><b>MY ROLE</b><span>Everything: brief, research, structure, directions, screens, evaluation plan.</span></article><article><b>EVIDENCE</b><span>Public sources only, all linked below. No user data, no interviews, no metrics.</span></article></div>
</Section>

<Section n="02 · USERS AND JOBS" title="Three researchers, one shared fear: an unchecked claim in my paper.">
<div className="agentic-facts">
<article><b>THE STUDENT</b><span>Reads many papers fast, needs plain-language explanations and correct citations. Job: understand, then cite without embarrassment.</span></article>
<article><b>THE REVIEWER</b><span>Runs a structured literature or systematic review. Job: a defensible search and screening record. Reviewers and methods guides ask for a reproducible search record outside any one AI tool (<A h={S.pilot}>pilot comparison</A>).</span></article>
<article><b>THE LAB WRITER</b><span>Drafts a manuscript, poster or slides from sources. Job: ship a draft where every claim traces to a source and AI use is disclosable.</span></article>
</div>
<p><em>Illustrative personas drawn from the public use cases above, not from interviews.</em></p>
</Section>

<Section n="03 · RESEARCH" title="What the public record says about the field.">
<p>A comparison written by an independent reviewer, checked against each vendor&apos;s own pages in November 2026 (<A h={S.compare}>Academia Insider</A>), lays out the field. Figures are as that source reports them and change often.</p>
<div className="sci-table" role="table" aria-label="Public comparison of Elicit, Consensus and SciSpace">
<div role="row"><b role="columnheader"></b><b role="columnheader">Elicit</b><b role="columnheader">Consensus</b><b role="columnheader">SciSpace</b></div>
<div role="row"><b role="rowheader">Pitched best for</b><span data-t="Elicit">Literature and systematic reviews with data extraction</span><span data-t="Consensus">Quick &quot;what does the evidence say&quot; questions</span><span data-t="SciSpace">Reading and chatting with PDFs, plus an all-in-one toolkit</span></div>
<div role="row"><b role="rowheader">Citation handling</b><span data-t="Elicit">Sentence-level citations to the exact sentence or figure</span><span data-t="Consensus">Every claim cited, supporting quote shown</span><span data-t="SciSpace">Inline citations, draft checked against cited sources</span></div>
<div role="row"><b role="rowheader">Standout</b><span data-t="Elicit">Systematic review workflow, extraction tables</span><span data-t="Consensus">Consensus Meter for yes/no questions</span><span data-t="SciSpace">Chat with PDF, AI writer, paraphraser, citation generator in one place</span></div>
</div>
<p>Two observations shape the concept. First, the field is converging on one promise: cited answers. The differences left are workflow depth and how visibly a claim is tied to its source. Second, SciSpace&apos;s own tutorial lists the failure modes it wants users to avoid: trusting unchecked citations, accepting summaries without reading the source, uploading confidential data to unapproved tools, and failing to disclose AI use. Its rule: &quot;AI can assist, but you verify and you decide&quot; (<A h={S.scispacePitfalls}>SciSpace Academy</A>). That rule is a design brief. The concept turns it into interface.</p>
<p>The same sources note that credits and plans govern heavier agent use: the free Basic plan is described with a monthly Agent credit allowance (<A h={S.compare}>Academia Insider</A>), which makes cost-before-run a real design surface.</p>
</Section>

<Section n="04 · AGENT SCOPE AND AUTONOMY LEVELS" title="The agent earns autonomy stage by stage.">
<div className="autonomy-ladder">
<article><b>L0</b><div><h3>Orient and read</h3><p>Search, explain a paper, answer a question about a PDF. Reversible and cheap, so the agent runs freely and always shows its sources.</p></div></article>
<article><b>L1</b><div><h3>Screen and extract, shown as a plan</h3><p>Multi-step jobs (screen 50 papers, extract fields) start as a visible plan with an estimated credit cost. The researcher edits and approves the plan before it runs.</p></div></article>
<article><b>L2</b><div><h3>Draft, with every claim linked</h3><p>The agent writes text only with each claim pinned to a source passage. Unsourced sentences are flagged, not hidden.</p></div></article>
<article><b>L3</b><div><h3>Decisions stay with the researcher</h3><p>Inclusion and exclusion calls, the argument, and the final citation list are the researcher&apos;s. The agent proposes, the researcher decides.</p></div></article>
</div>
<p><em>Illustrative concept: the ladder is my design proposal, shaped by the &quot;you verify and you decide&quot; rule in SciSpace&apos;s own guidance.</em></p>
</Section>

<Section n="05 · TRUST AND CONTROL PATTERNS" title="Three screens, drawn as concepts.">
<p>Illustrative wireframes, drawn by me. They are not SciSpace screens.</p>
<div className="sci-wires">
<figure className="sci-wire"><figcaption>PATTERN 1 · PLAN BEFORE RUN</figcaption><div className="w-card"><b>Agent plan · Screen 48 papers for &quot;sleep and memory&quot;</b><ol><li>Search 3 sources</li><li>Screen titles and abstracts</li><li>Extract sample size and method</li></ol><p className="w-meta">Estimated cost: [credits shown here] · You can edit any step</p><div className="w-row"><span className="w-btn">Approve plan</span><span className="w-btn ghost">Edit</span><span className="w-btn ghost">Cancel</span></div></div></figure>
<figure className="sci-wire"><figcaption>PATTERN 2 · EVIDENCE TRAY</figcaption><div className="w-card"><b>&quot;Sleep consolidates declarative memory.&quot;</b><p className="w-meta">Source passage · Paper title, p. 4, para 2</p><blockquote>The exact sentence from the paper appears here, highlighted.</blockquote><div className="w-row"><span className="w-chip ok">Checked by you</span><span className="w-chip warn">Unchecked claims: 3</span></div></div></figure>
<figure className="sci-wire"><figcaption>PATTERN 3 · REVIEW RECORD</figcaption><div className="w-card"><b>Search log</b><ul><li>Query, source, date, filters</li><li>Papers screened · included · excluded, with who decided</li><li>AI-use statement, generated from this log</li></ul><div className="w-row"><span className="w-btn">Export record</span></div></div></figure>
</div>
</Section>

<Section n="06 · HUMAN-IN-THE-LOOP" title="Approval happens where a mistake would cost the most.">
<p>The researcher approves plans before multi-step runs, confirms every inclusion decision, and clears or edits flagged claims before export. Declining or editing a step is a normal path, never an error. Reading and explaining stay frictionless, so approval costs attention only where it protects the researcher.</p>
</Section>

<Section n="07 · FAILURE AND RECOVERY STATES" title="The states a trustworthy agent has to design for.">
<div className="agentic-steps">
<article><b>F1</b><div><h3>No source found for a claim</h3><p>The sentence is flagged &quot;unsourced&quot; and cannot be exported without a decision: add a source, rewrite, or remove.</p></div></article>
<article><b>F2</b><div><h3>Only the abstract is available</h3><p>The agent says so, and labels any claim as abstract-based. It offers to find the full text rather than guessing.</p></div></article>
<article><b>F3</b><div><h3>Plan would exceed the credit allowance</h3><p>The plan shows the shortfall before running and offers a smaller scope. Nothing starts half-funded.</p></div></article>
<article><b>F4</b><div><h3>The run stops midway</h3><p>Completed steps are kept and listed, the failed step names its reason, and the researcher resumes from there.</p></div></article>
<article><b>F5</b><div><h3>Researcher disagrees with a screening call</h3><p>Overriding is one tap, logged with who decided, and later steps recompute.</p></div></article>
</div>
<p><em>Illustrative concept states. Real product behaviour may differ.</em></p>
</Section>

<Section n="08 · EVALUATION AND METRICS" title="How I would test it. Planned, not run.">
<p>No results exist for this concept, and none are claimed. The plan: (1) a known-item check, where researchers answer questions whose sources they already know, measuring how often they catch a seeded wrong citation with and without the evidence tray; (2) a plan-approval test, measuring whether researchers can predict what a run will do and cost before approving; (3) a task test on the review record, measuring time to produce a defensible search log. Success is judged on error catch rate and confidence, not engagement. Marked <b>PLANNED</b>.</p>
</Section>

<Section n="09 · WHY REDESIGN, WITH EVIDENCE" title="Where the product falls short today, from public sources.">
<p>Each finding below is from a source I read on 3 Dec 2026, labeled by kind: peer-reviewed audit, arXiv study, independent blog test, technology review, or user reviews. User reviews are anecdotes, not controlled studies, and I say so. Each finding maps to the move it backs.</p>
<div className="autonomy-ladder">
<article><b>E1</b><div><h3>Answers can be wrong on the details that matter</h3><p>In a 13-paper test, 50% of SciSpace&apos;s answers to objective questions aligned with a human reviewer; an informed evaluator rated the human higher in accuracy, SciSpace higher in structure and completeness (<A h={S.arxiv}>arXiv 2312.03769</A>, arXiv study, Dec 2023). A peer-reviewed audit found the SciSpace custom GPT misinterpreted &quot;Cronbach&apos;s alpha if item deleted&quot; across sessions and produced inaccurate DOIs, with in-text citations missing (<A h={S.jchm}>J Community Health Management 13(2)</A>, peer-reviewed audit, 2026). Caveat: that audit tested the custom GPT inside ChatGPT, not the standalone product. <b>Backs moves 1 and 4.</b></p></div></article>
<article><b>E2</b><div><h3>Heavy users hit the credit wall mid-work</h3><p>User reviews report that credits run out fast under heavy use (<A h={S.ph}>Product Hunt reviews</A>, user reviews, read 3 Dec 2026; anecdotes, not a controlled study). <b>Backs move 2.</b></p></div></article>
<article><b>E3</b><div><h3>The answer hides which papers it used</h3><p>An independent reviewer found the literature review page summarizes direct answers from only the top 5 ranked papers (<A h={S.tay}>Aaron Tay</A>, independent blog test, Jul 2023). <b>Backs move 3.</b></p></div></article>
<article><b>E4</b><div><h3>Oversimplification and misread niche terms</h3><p>User reviews report answers that oversimplify or misread niche terms, and one clinical-research reviewer reports fabricated or incorrect references (<A h={S.ph}>Product Hunt reviews</A>, user reviews, read 3 Dec 2026). <b>Backs moves 1 and 4.</b></p></div></article>
<article><b>E5</b><div><h3>Outputs do not fit the formats research needs</h3><p>A technology review notes rigid templates and a Copilot that cannot respond with charts, tables or graphics (<A h={S.ijels}>IJELS 10(2)</A>, technology review, Sep 2024). <b>Backs move 3.</b></p></div></article>
</div>
<p>None of these sources measured SciSpace&apos;s latest version, and none is my measurement. They are cited so the moves below argue from evidence, not taste.</p>
</Section>

<Section n="10 · FIVE MOVES" title="Five moves that could make the agent the one researchers trust.">
<div className="autonomy-ladder">
<article><b>1</b><div><h3>Make every claim checkable in one tap</h3><p>Pin each generated claim to its source passage, and show checked and unchecked counts. Competitors already cite; the opening is making verification the default posture, not an extra click.</p><p className="proof-line">First proof: known-item test, seeded wrong citation, catch rate with and without the tray.</p></div></article>
<article><b>2</b><div><h3>Plan, price, then run</h3><p>Show a plan and its credit estimate before any multi-step agent job, with edit and resume. Control over a long chain of actions is what researchers will pay attention to.</p><p className="proof-line">First proof: can a researcher predict the run and its cost from the plan card alone?</p></div></article>
<article><b>3</b><div><h3>Bring the review record inside</h3><p>Methods guides say the formal search record lives outside the AI tool. Keep it inside: queries, sources, screening decisions and who made them, exportable.</p><p className="proof-line">First proof: time to produce a defensible search log, record inside vs outside.</p></div></article>
<article><b>4</b><div><h3>Reserve the decisions for the researcher</h3><p>Inclusion calls, the argument and the final citations stay human, and the interface says so. It turns &quot;you verify and you decide&quot; into product behaviour.</p><p className="proof-line">First proof: do researchers trust the tool more when the boundary is stated in the UI?</p></div></article>
<article><b>5</b><div><h3>Generate the AI-use disclosure</h3><p>Journals and institutions ask researchers to disclose AI use. Produce the statement automatically from the activity log.</p><p className="proof-line">First proof: does the generated statement pass a journal-style checklist without edits?</p></div></article>
</div>
<p><em>These are design hypotheses from public sources, untested. They are not claims about what SciSpace does or plans, and they do not guarantee market position.</em></p>
</Section>

<Section n="11 · DECISIONS AND TRADEOFFS" title="What the concept gives up.">
<div className="autonomy-ladder">
<article><b>D1</b><div><h3>Speed vs verification</h3><p>Flagging unsourced claims slows export. I accept that: one wrong citation costs a researcher more than a minute.</p></div></article>
<article><b>D2</b><div><h3>Plan screens vs flow</h3><p>A plan card adds a step. It only appears for multi-step jobs, so reading and chatting stay instant.</p></div></article>
<article><b>D3</b><div><h3>Record inside vs lighter product</h3><p>A built-in review record adds surface area. It is optional and appears only when someone starts a structured review.</p></div></article>
</div>
</Section>

<Section n="12 · STEP BY STEP" title="The process I used, with the artifact each step produced.">
<p>This is the same AI-native, agentic-first process as the <Link href="/work/skipwait">Skipwait case</Link> and the <Link href="/process/in-practice">process kit</Link>. Provenance on every row: CONCEPT means I drew it for this exploration, SOURCED means it comes from the public pages listed below, PLANNED means not yet run.</p>
<div className="agentic-steps">
<article><b>01</b><div><h3>Brief</h3><p>Section 01 above · the trust-layer brief</p><em>CONCEPT</em></div></article>
<article><b>02</b><div><h3>Users and jobs</h3><p>Section 02 · three illustrative researcher jobs</p><em>CONCEPT</em></div></article>
<article><b>03</b><div><h3>Evidence file</h3><p>Section 03 · public comparison and SciSpace&apos;s own guidance</p><em>SOURCED</em></div></article>
<article><b>04</b><div><h3>Agent scope and autonomy</h3><p>Section 04 · the L0 to L3 ladder</p><em>CONCEPT</em></div></article>
<article><b>05</b><div><h3>Directions and patterns</h3><p>Section 05 · plan before run, evidence tray, review record</p><em>CONCEPT</em></div></article>
<article><b>06</b><div><h3>Human-in-the-loop points</h3><p>Section 06 · where approval sits</p><em>CONCEPT</em></div></article>
<article><b>07</b><div><h3>States and recovery</h3><p>Section 07 · five failure states</p><em>CONCEPT</em></div></article>
<article><b>08</b><div><h3>Evaluation plan</h3><p>Section 08 · three tests, none run</p><em>PLANNED</em></div></article>
<article><b>09</b><div><h3>Moves and decisions</h3><p>Sections 09 and 10 · five moves, three tradeoffs</p><em>CONCEPT</em></div></article>
<article><b>10</b><div><h3>Next loop</h3><p>Prototype the evidence tray and plan card, then run the known-item test with real researchers</p><em>PLANNED</em></div></article>
</div>
</Section>

<div id="role-map"></div><Section n="14 · FOR THIS ROLE" title="This role, answered by this site.">
<p>SciSpace is hiring a Senior AI Product Designer for the AI Research Co-Scientist. This page and the rest of my portfolio answer each ask in the role description, plainly, in their no-jargon spirit. Every link opens the evidence.</p>
<div className="sci-table" role="table" aria-label="Role requirements mapped to portfolio evidence">
<div role="row" className="scimap"><b role="rowheader">LLMs, Generative UI, conversational and agentic AI</b><span>Skipwait&apos;s agent layer: <Link href="/work/skipwait">autonomy ladder L0 to L3, consent and approval patterns</Link>. Conversational agent patterns: <Link href="/components">components</Link> and <Link href="/resources">live interaction patterns</Link>.</span></div>
<div role="row" className="scimap"><b role="rowheader">Data-heavy interfaces</b><span>The <Link href="/work/freecoffee">FreeCoffee dashboard</Link> renders a full ledger with exact numbers, honestly labeled as simulated. The <Link href="/benchmarks">benchmark mirror</Link> is a 207-model data table refreshed from a live API.</span></div>
<div role="row" className="scimap"><b role="rowheader">Full ownership across the development cycle</b><span>I own Skipwait, FreeCoffee and SeatSwap end to end: brief, decisions register, screens, build with agents, deploy, and validators I run before each ship. The <Link href="/agentic-work">agentic work hub</Link> shows all of them.</span></div>
<div role="row" className="scimap"><b role="rowheader">Research-based, data-driven decisions</b><span>This concept is built from public sources with a <a href="#story">sources section</a> and untested hypotheses labeled as such. Evaluations are planned and labeled PLANNED instead of invented metrics.</span></div>
<div role="row" className="scimap"><b role="rowheader">Working with PM, growth, engineering, founders</b><span>I work as a hands-on IC across the same seams: product calls in the decision registers, engineering tradeoffs like tRPC and Cloudflare choices, and the visual language set solo (the <Link href="/work/ayodhya-system">ayodhya. system</Link>, FreeCoffee&apos;s design authority file).</span></div>
<div role="row" className="scimap"><b role="rowheader">Hard problems and vague requirements</b><span>Skipwait started with no client brief; its decision register runs past D-170. This SciSpace concept started from a job link and a public product, nothing else.</span></div>
<div role="row" className="scimap"><b role="rowheader">High-quality interfaces, fast</b><span>This concept case went from research to a live, reviewed page in one day (3 Dec 2026). The products above are shipped, not mocked.</span></div>
<div role="row" className="scimap"><b role="rowheader">Design systems and guidelines</b><span>The <Link href="/work/ayodhya-system">ayodhya. system</Link> is agent-readable: principles, tokens, component schemas. SeatSwap has a design-system doc in its build pack; FreeCoffee&apos;s DESIGN.md is the code&apos;s authority.</span></div>
<div role="row" className="scimap"><b role="rowheader">Desktop, web, mobile</b><span>SeatSwap and Skipwait are mobile-first PWAs. Every case on this site is verified at desktop and 390px widths before it ships.</span></div>
<div role="row" className="scimap"><b role="rowheader">Quick, effective prototyping</b><span>The wireframes above were drawn as code in the same session as the research. The <Link href="/resources">patterns page</Link> has running, interactive prototypes.</span></div>
<div role="row" className="scimap"><b role="rowheader">Articulate simply, no jargon</b><span>The case pages you are reading are the sample. Short sentences, plain words, every claim traced.</span></div>
<div role="row" className="scimap"><b role="rowheader">Experience and background</b><span>My evidence profile is at <Link href="/capabilities">/capabilities</Link>. I keep resume content off this site by design.</span></div>
</div>
</Section>

<Section n="13 · SOURCES" title="Every product fact on this page, with its source.">
<ul className="sci-sources">
<li><A h={S.scispaceAgent}>SciSpace guide: the SciSpace Agent</A> (scispace.com, 23 Jul 2025). Agent scope and positioning.</li>
<li><A h={S.scispacePitfalls}>SciSpace Academy: AI research workflow, discovery to writing</A>. Pitfalls and the verify-and-decide rule.</li>
<li><A h={S.compare}>Academia Insider: Elicit vs Consensus vs SciSpace (2026)</A>. Independent comparison, checked against vendor pages on 2 Nov 2026; affiliate disclosure on the page.</li>
<li><A h={S.pilot}>AI for Academic: Elicit, Consensus, SciSpace, Undermind comparison</A>. Reproducible-record point.</li>
<li><A h={S.arxiv}>arXiv 2312.03769: GPT vs Human for Scientific Reviews</A> (Wu et al., Dec 2023). 50% objective-answer alignment.</li>
<li><A h={S.jchm}>J Community Health Management 13(2): Evaluation of ScholarAI and SciSpace</A> (Aggarwal et al., 2026). Cronbach&apos;s alpha misread; inaccurate DOIs. Tested the custom GPT, not the standalone product.</li>
<li><A h={S.tay}>Aaron Tay: LLMs for direct answers</A> (Jul 2023). Top-5-papers summaries.</li>
<li><A h={S.ijels}>IJELS 10(2): SciSpace technology review</A> (Sep 2024). Rigid templates, no chart/table output.</li>
<li><A h={S.ph}>Product Hunt reviews of Typeset/SciSpace</A> (read 3 Dec 2026). User anecdotes on credits, oversimplification, incorrect references.</li>
</ul>
<p>Facts were read on 3 Dec 2026 and change often. Corrections welcome.</p>
</Section>

<footer className="native-case-source"><Reveal/><p>Concept case study. Not affiliated with, endorsed by or reviewed by SciSpace. Wireframes are illustrative and drawn by me.</p><Link href="/work/skipwait">Read the shipped agentic-first case ↗</Link><Link href="/">Back to work ↑</Link></footer></article></main>;
}
