import Link from 'next/link';
import {GlimpsePlan,GlimpseLedger,GlimpseRunning} from './story/live';
import type {ReactNode} from 'react';
import Reveal from '../../Reveal';

export const metadata={
title:'SciSpace: an agentic-first concept case study | Ayodhya Mohanthy',
description:'A self-initiated, unaffiliated deep dive on SciSpace, the AI research assistant: market map, 498 public reviews read for themes, academic audits, an agent autonomy ladder, five evidence-backed moves and ten AI-native opportunities. Concept, not client work.'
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
llms:'https://scispace.com/llms.txt',
toolduck:'https://toolduck.com/articles/best-ai-research-tools/',
vert:'https://www.vertechacademy.com/blog/consensus-vs-elicit-vs-scispace-vs-perplexity-pro',
elicitSR:'https://elicit.com/solutions/systematic-review',
scite:'https://scite.ai/assistant',
pricing:'https://scispace.com/pricing',
capterra:'https://www.capterra.com/p/178127/Scispace/reviews/',
tp:'https://www.trustpilot.com/review/scispace.com',
hook:'https://www.nirandfar.com/how-to-manufacture-desire/',
endowed:'https://students.marshall.usc.edu/sites/default/files/jnunes/intellcont/Endowed%20Progress%20Effect-1.pdf',
defaults:'https://www.science.org/doi/10.1126/science.1091721',
prospect:'https://web.mit.edu/curhan/www/docs/Articles/15341%5FReadings/Behavioral%5FDecision%5FTheory/Kahneman%5FTversky%5F1979%5FProspect%5Ftheory.pdf',
cialdini:'https://cialdini.com/principles',
ikea:'https://www.hbs.edu/ris/Publication%20Files/11-091.pdf',
zeigarnik:'https://dictionary.apa.org/zeigarnik-effect'
};
const A=({h,children}:{h:string;children:ReactNode})=><a href={h} target="_blank" rel="noopener noreferrer">{children}</a>;
function Section({n,title,children}:{n:string;title:string;children:ReactNode}){
return <section className="native-story-block text-block" data-rv><div className="native-story-copy"><span>{n}</span><h2>{title}</h2>{children}</div></section>;
}

export default function SciSpaceConcept(){
return <main className="native-case-page"><aside className="native-case-rail"><Link href="/">Ayodhya Mohanthy</Link><div><p>CONCEPT · SELF-INITIATED · NOT AFFILIATED</p><h1>SciSpace, agent-first</h1><span>A design exploration of how an AI research assistant earns a researcher&apos;s trust when it acts for them. Built with my AI-native, agentic-first process, step by step. Not client work, no inside access, no claimed results.</span><div><i>CONCEPT</i><i>AGENTIC-FIRST</i><i>ILLUSTRATIVE</i></div></div><nav><a href="#story">Read the concept ↓</a><Link href="/work/scispace/story">The visual story ↗</Link><Link href="/work/scispace/visual">Shown, not told ↗</Link><Link href="/work/skipwait">The shipped case: Skipwait ↗</Link><Link href="/process/in-practice">The process ↗</Link><Link href="/process/human-agent">The Checkable Loop ↗</Link></nav></aside><article className="native-case-story" id="story">
<section className="home-glimpse" data-rv><span className="hg-eyebrow">AI-native, live on this page &middot; not screenshots</span><h2>The agent&apos;s work, visible. Plan, cost, verdicts, state.</h2><p>Three live concept components from this exploration: a plan with a cost cap, a claim ledger with verdicts, and a running agent. Rendered with no images and no scripts. Concept screens, made-up data, not SciSpace screens.</p><div className="ss-glimpse-grid"><GlimpsePlan/><GlimpseLedger/><GlimpseRunning/></div><Link className="hg-link" href="/work/scispace/story">Open the full visual story ↗</Link></section>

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
<div role="row" className="scimap"><b role="rowheader">Simple, jargon-free articulation</b><span>The page you are reading is the sample. Full mapping: <a href="#role-map">section 18</a> below.</span></div>
</div></div></section>

<section className="native-story-block text-block role-strip" data-rv><div className="native-story-copy"><span>ABSTRACT</span><h2>The field converged on cited answers. The open position is checkable work.</h2>
<div className="sci-table" role="table" aria-label="Abstract of this case">
<div role="row" className="scimap"><b role="rowheader">Problem</b><span>AI research tools all promise cited answers now. Public audits and 498 user reviews still find wrong details, hidden sources and costs that surface mid-run.</span></div>
<div role="row" className="scimap"><b role="rowheader">Method</b><span>A first-principles read of the public record: vendor pages, independent comparisons, academic audits, and 417 Trustpilot plus 81 Capterra reviews. Every source is linked in section 19, all read 3 Dec 2026.</span></div>
<div role="row" className="scimap"><b role="rowheader">Finding</b><span>Citation is table stakes. What is left to win is verifiability: a researcher able to check, price and defend every step the agent takes.</span></div>
<div role="row" className="scimap"><b role="rowheader">Contribution</b><span>A trust layer for a research agent: an autonomy ladder, five evidence-backed moves, ten AI-native opportunities, and work already in motion. Concept, unaffiliated, no invented results.</span></div>
</div></div></section>

<Section n="01 · THE BRIEF" title="Self-set brief: what would make a research agent the one researchers trust most?">
<p>SciSpace says its Agent is built for the scientific community and can search for papers, summarize them, help write, check a draft and prepare slides in one continuous sequence (<A h={S.scispaceAgent}>SciSpace guide</A>). That is a long chain of actions taken on a researcher&apos;s behalf. The design question for any agent like this is not only how much it can do, but how a careful researcher stays in control of it.</p>
<p>I set myself the brief: design the trust layer of a research agent. Where does the agent act alone, where does it ask, how does the researcher verify, and what happens when it is wrong or blocked? Success is a researcher who can defend every claim in their draft.</p>
<div className="agentic-facts"><article><b>STATUS</b><span>Concept, self-initiated. Not commissioned, not reviewed or endorsed by SciSpace.</span></article><article><b>MY ROLE</b><span>Everything: brief, research, structure, directions, screens, evaluation plan.</span></article><article><b>EVIDENCE</b><span>Public sources only, all linked below. No user data, no interviews, no metrics.</span></article></div>
</Section>

<Section n="02 · MARKET MAP 2026" title="Who owns which job in research tooling, from public claims.">
<p>Every figure below is the vendor&apos;s own public claim or an independent reviewer&apos;s, read 3 Dec 2026 and linked in the sources. These numbers change often; treat them as dated.</p>
<div className="sci-table" role="table" aria-label="Market map of AI research tools">
<div role="row" className="scimap"><b role="rowheader">SciSpace</b><span>280M+ paper metadata, 50M+ open-access PDFs, 150+ tools in one agent, 1M+ researchers (<A h={S.scispaceAgent}>own guide</A>, <A h={S.pricing}>pricing page</A>). Pitch: the end-to-end research agent. Checking: inline citations and live run tracking.</span></div>
<div role="row" className="scimap"><b role="rowheader">Elicit</b><span>138M papers and trials (<A h={S.elicitSR}>own page</A>). Pitch: systematic reviews. Checking: PRISMA-auditable screening decisions, sentence-level citations, a quote behind every extraction. Already ships an API and MCP.</span></div>
<div role="row" className="scimap"><b role="rowheader">Consensus</b><span>200M+ papers (<A h={S.vert}>independent matrix</A>). Pitch: yes/no evidence questions. Checking: the Consensus Meter plus a supporting quote per claim.</span></div>
<div role="row" className="scimap"><b role="rowheader">scite</b><span>323M+ full-text articles, including paywalled sources other tools cannot read (<A h={S.scite}>own page</A>). Pitch: citation context. Checking: Smart Citations show whether later papers support, mention or contrast a claim.</span></div>
<div role="row" className="scimap"><b role="rowheader">Perplexity</b><span>The live web (<A h={S.toolduck}>independent review</A>). Pitch: fast sourced answers on anything. Checking: clickable sources and a deep research mode for long reports.</span></div>
<div role="row" className="scimap"><b role="rowheader">NotebookLM</b><span>Only the documents you upload (<A h={S.toolduck}>independent review</A>). Pitch: stay inside your sources. Checking: every answer cites the exact passage in your files.</span></div>
</div>
<p>Three observations. First, citation is now table stakes: as one reviewer puts it, all of these tools cite what they say (<A h={S.toolduck}>ToolDuck</A>). Second, the deepest trust machinery, PRISMA logs at Elicit and citation stance at scite, lives inside single-workflow tools, not in an end-to-end agent. Third, SciSpace is the only one pitching an agent that acts across the whole research lifecycle, so it runs the longest chain of actions taken on a researcher&apos;s behalf. The longest chain has the most to gain from a visible trust layer. That is the open position.</p>
</Section>

<Section n="03 · WHAT RESEARCHERS SAY" title="498 public reviews, read for themes.">
<p>User research from public reviews: 417 on <A h={S.tp}>Trustpilot</A> (4.3 of 5) and 81 on <A h={S.capterra}>Capterra</A> (4.3 of 5), read 3 Dec 2026. Reviews are anecdotes, not a controlled study, so I treat only repeated themes as signals, and I quote nothing I cannot link.</p>
<div className="sci-table" role="table" aria-label="Themes from public reviews">
<div role="row" className="scimap"><b role="rowheader">Loved: plain explanations</b><span>Explaining hard papers in simple words is the most repeated praise across both sites (<A h={S.capterra}>Capterra</A>, <A h={S.tp}>Trustpilot</A>).</span></div>
<div role="row" className="scimap"><b role="rowheader">Loved: real papers behind answers</b><span>Reviewers value links to actual articles they can open, so they can tell the tool is not inventing papers (<A h={S.capterra}>Capterra</A>).</span></div>
<div role="row" className="scimap"><b role="rowheader">Loved: responsive support</b><span>Fast refunds and quick resolutions are a repeated Trustpilot theme, and SciSpace replies to reviews itself (<A h={S.tp}>Trustpilot</A>).</span></div>
<div role="row" className="scimap"><b role="rowheader">Pain: credits surprise mid-work</b><span>One reviewer reports hitting the free-credit wall within minutes, after ads suggested there were no credit limits (<A h={S.tp}>Trustpilot</A>). SciSpace has since made agent usage unlimited on its Advanced and Max plans (its own review replies).</span></div>
<div role="row" className="scimap"><b role="rowheader">Pain: access expectations</b><span>A paying subscriber expected paper downloads the plan does not include and felt scammed (<A h={S.tp}>Trustpilot</A>). Stating access before a run would have prevented it.</span></div>
<div role="row" className="scimap"><b role="rowheader">Pain: price without funding</b><span>Reviewers without institutional funding call the pricing excessive, and students ask for cheaper plans (<A h={S.tp}>Trustpilot</A>, <A h={S.capterra}>Capterra</A>).</span></div>
<div role="row" className="scimap"><b role="rowheader">Pain: silent formatting failures</b><span>A manuscript reformat lost figures and left line-break artifacts; the user redid it by hand (<A h={S.capterra}>Capterra</A>).</span></div>
</div>
<p>Read together, the themes say one thing: researchers do not ask the agent to be right every time. They ask to be able to check it, predict it and afford it. That is the brief the rest of this case answers.</p>
</Section>

<Section n="04 · USERS AND JOBS" title="Three researchers, one shared fear: an unchecked claim in my paper.">
<div className="agentic-facts">
<article><b>THE STUDENT</b><span>Reads many papers fast, needs plain-language explanations and correct citations. Job: understand, then cite without embarrassment.</span></article>
<article><b>THE REVIEWER</b><span>Runs a structured literature or systematic review. Job: a defensible search and screening record. Reviewers and methods guides ask for a reproducible search record outside any one AI tool (<A h={S.pilot}>pilot comparison</A>).</span></article>
<article><b>THE LAB WRITER</b><span>Drafts a manuscript, poster or slides from sources. Job: ship a draft where every claim traces to a source and AI use is disclosable.</span></article>
</div>
<p><em>Illustrative personas drawn from the public use cases and the review themes in section 03, not from interviews.</em></p>
</Section>

<Section n="05 · DEEPER COMPARISON" title="Three academic tools head to head, plus SciSpace&apos;s own rule.">
<p>A comparison written by an independent reviewer, checked against each vendor&apos;s own pages in November 2026 (<A h={S.compare}>Academia Insider</A>), puts the three academic tools head to head. Figures are as that source reports them and change often.</p>
<div className="sci-table" role="table" aria-label="Public comparison of Elicit, Consensus and SciSpace">
<div role="row"><b role="columnheader"></b><b role="columnheader">Elicit</b><b role="columnheader">Consensus</b><b role="columnheader">SciSpace</b></div>
<div role="row"><b role="rowheader">Pitched best for</b><span data-t="Elicit">Literature and systematic reviews with data extraction</span><span data-t="Consensus">Quick &quot;what does the evidence say&quot; questions</span><span data-t="SciSpace">Reading and chatting with PDFs, plus an all-in-one toolkit</span></div>
<div role="row"><b role="rowheader">Citation handling</b><span data-t="Elicit">Sentence-level citations to the exact sentence or figure</span><span data-t="Consensus">Every claim cited, supporting quote shown</span><span data-t="SciSpace">Inline citations, draft checked against cited sources</span></div>
<div role="row"><b role="rowheader">Standout</b><span data-t="Elicit">Systematic review workflow, extraction tables</span><span data-t="Consensus">Consensus Meter for yes/no questions</span><span data-t="SciSpace">Chat with PDF, AI writer, paraphraser, citation generator in one place</span></div>
</div>
<p>Two observations shape the concept. First, the field is converging on one promise: cited answers. The differences left are workflow depth and how visibly a claim is tied to its source. Second, SciSpace&apos;s own tutorial lists the failure modes it wants users to avoid: trusting unchecked citations, accepting summaries without reading the source, uploading confidential data to unapproved tools, and failing to disclose AI use. Its rule: &quot;AI can assist, but you verify and you decide&quot; (<A h={S.scispacePitfalls}>SciSpace Academy</A>). That rule is a design brief. The concept turns it into interface.</p>
<p>The same sources note that credits and plans govern heavier agent use: the free Basic plan is described with a monthly Agent credit allowance (<A h={S.compare}>Academia Insider</A>), which makes cost-before-run a real design surface.</p>
</Section>

<Section n="06 · AGENT SCOPE AND AUTONOMY LEVELS" title="The agent earns autonomy stage by stage.">
<div className="autonomy-ladder">
<article><b>L0</b><div><h3>Orient and read</h3><p>Search, explain a paper, answer a question about a PDF. Reversible and cheap, so the agent runs freely and always shows its sources.</p></div></article>
<article><b>L1</b><div><h3>Screen and extract, shown as a plan</h3><p>Multi-step jobs (screen 50 papers, extract fields) start as a visible plan with an estimated credit cost. The researcher edits and approves the plan before it runs.</p></div></article>
<article><b>L2</b><div><h3>Draft, with every claim linked</h3><p>The agent writes text only with each claim pinned to a source passage. Unsourced sentences are flagged, not hidden.</p></div></article>
<article><b>L3</b><div><h3>Decisions stay with the researcher</h3><p>Inclusion and exclusion calls, the argument, and the final citation list are the researcher&apos;s. The agent proposes, the researcher decides.</p></div></article>
</div>
<p><em>Illustrative concept: the ladder is my design proposal, shaped by the &quot;you verify and you decide&quot; rule in SciSpace&apos;s own guidance.</em></p>
</Section>

<Section n="07 · TRUST AND CONTROL PATTERNS" title="Three screens, drawn as concepts.">
<p>Illustrative wireframes, drawn by me. They are not SciSpace screens.</p>
<div className="sci-wires">
<figure className="sci-wire"><figcaption>PATTERN 1 · PLAN BEFORE RUN</figcaption><div className="w-card"><b>Agent plan · Screen 48 papers for &quot;sleep and memory&quot;</b><ol><li>Search 3 sources</li><li>Screen titles and abstracts</li><li>Extract sample size and method</li></ol><p className="w-meta">Estimated cost: [credits shown here] · You can edit any step</p><div className="w-row"><span className="w-btn">Approve plan</span><span className="w-btn ghost">Edit</span><span className="w-btn ghost">Cancel</span></div></div></figure>
<figure className="sci-wire"><figcaption>PATTERN 2 · EVIDENCE TRAY</figcaption><div className="w-card"><b>&quot;Sleep consolidates declarative memory.&quot;</b><p className="w-meta">Source passage · Paper title, p. 4, para 2</p><blockquote>The exact sentence from the paper appears here, highlighted.</blockquote><div className="w-row"><span className="w-chip ok">Checked by you</span><span className="w-chip warn">Unchecked claims: 3</span></div></div></figure>
<figure className="sci-wire"><figcaption>PATTERN 3 · REVIEW RECORD</figcaption><div className="w-card"><b>Search log</b><ul><li>Query, source, date, filters</li><li>Papers screened · included · excluded, with who decided</li><li>AI-use statement, generated from this log</li></ul><div className="w-row"><span className="w-btn">Export record</span></div></div></figure>
</div>
</Section>

<Section n="08 · HUMAN-IN-THE-LOOP" title="Approval happens where a mistake would cost the most.">
<p>The researcher approves plans before multi-step runs, confirms every inclusion decision, and clears or edits flagged claims before export. Declining or editing a step is a normal path, never an error. Reading and explaining stay frictionless, so approval costs attention only where it protects the researcher.</p>
</Section>

<Section n="09 · FAILURE AND RECOVERY STATES" title="The states a trustworthy agent has to design for.">
<div className="agentic-steps">
<article><b>F1</b><div><h3>No source found for a claim</h3><p>The sentence is flagged &quot;unsourced&quot; and cannot be exported without a decision: add a source, rewrite, or remove.</p></div></article>
<article><b>F2</b><div><h3>Only the abstract is available</h3><p>The agent says so, and labels any claim as abstract-based. It offers to find the full text rather than guessing.</p></div></article>
<article><b>F3</b><div><h3>Plan would exceed the credit allowance</h3><p>The plan shows the shortfall before running and offers a smaller scope. Nothing starts half-funded.</p></div></article>
<article><b>F4</b><div><h3>The run stops midway</h3><p>Completed steps are kept and listed, the failed step names its reason, and the researcher resumes from there.</p></div></article>
<article><b>F5</b><div><h3>Researcher disagrees with a screening call</h3><p>Overriding is one tap, logged with who decided, and later steps recompute.</p></div></article>
</div>
<p><em>Illustrative concept states. Real product behaviour may differ.</em></p>
</Section>

<Section n="10 · EVALUATION AND METRICS" title="How I would test it. Planned, not run.">
<p>No results exist for this concept, and none are claimed. The plan: (1) a known-item check, where researchers answer questions whose sources they already know, measuring how often they catch a seeded wrong citation with and without the evidence tray; (2) a plan-approval test, measuring whether researchers can predict what a run will do and cost before approving; (3) a task test on the review record, measuring time to produce a defensible search log. Success is judged on error catch rate and confidence, not engagement. Marked <b>PLANNED</b>.</p>
</Section>

<Section n="11 · WHY REDESIGN, WITH EVIDENCE" title="Where the product falls short today, from public sources.">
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

<Section n="12 · FIVE MOVES" title="Five moves that could make the agent the one researchers trust.">
<div className="autonomy-ladder">
<article><b>1</b><div><h3>Make every claim checkable in one tap</h3><p>Pin each generated claim to its source passage, and show checked and unchecked counts. Competitors already cite; the opening is making verification the default posture, not an extra click.</p><p className="proof-line">First proof: known-item test, seeded wrong citation, catch rate with and without the tray.</p></div></article>
<article><b>2</b><div><h3>Plan, price, then run</h3><p>Show a plan and its credit estimate before any multi-step agent job, with edit and resume. Control over a long chain of actions is what researchers will pay attention to.</p><p className="proof-line">First proof: can a researcher predict the run and its cost from the plan card alone?</p></div></article>
<article><b>3</b><div><h3>Bring the review record inside</h3><p>Methods guides say the formal search record lives outside the AI tool. Keep it inside: queries, sources, screening decisions and who made them, exportable.</p><p className="proof-line">First proof: time to produce a defensible search log, record inside vs outside.</p></div></article>
<article><b>4</b><div><h3>Reserve the decisions for the researcher</h3><p>Inclusion calls, the argument and the final citations stay human, and the interface says so. It turns &quot;you verify and you decide&quot; into product behaviour.</p><p className="proof-line">First proof: do researchers trust the tool more when the boundary is stated in the UI?</p></div></article>
<article><b>5</b><div><h3>Generate the AI-use disclosure</h3><p>Journals and institutions ask researchers to disclose AI use. Produce the statement automatically from the activity log.</p><p className="proof-line">First proof: does the generated statement pass a journal-style checklist without edits?</p></div></article>
</div>
<p><em>These are design hypotheses from public sources, untested. They are not claims about what SciSpace does or plans, and they do not guarantee market position.</em></p>
</Section>

<Section n="13 · AI-NATIVE OPPORTUNITY MAP" title="Everything an agent could do here, each row tied to evidence.">
<p>Ten opportunities for agentic, AI-native design at SciSpace, drawn from the market map and the review evidence above. Each is a concept: unaffiliated, untested, no promised impact. Autonomy levels refer to the ladder in section 06.</p>
<div className="sci-table" role="table" aria-label="AI-native opportunity map">
<div role="row" className="scimap"><b role="rowheader">1 · Plan-before-run agent runs</b><span>Multi-step jobs start as a visible plan with a credit estimate and an edit path. Answers: credit surprises (E2, review themes). Autonomy L1.</span></div>
<div role="row" className="scimap"><b role="rowheader">2 · Claim-to-passage pinning</b><span>Every generated claim is pinned to its source passage, and a citation resolves its DOI before it can enter a draft. Answers: wrong details and bad DOIs (E1, E4). Autonomy L2.</span></div>
<div role="row" className="scimap"><b role="rowheader">3 · Screening record, built in</b><span>Queries, screening decisions and who made them, exportable for a methods section. Answers: top-5 opacity (E3); Elicit already markets PRISMA-auditable screening (market map). Autonomy L1.</span></div>
<div role="row" className="scimap"><b role="rowheader">4 · Cost and access stated up front</b><span>Before a run: its credit cost, and per paper whether full text or abstract only. Answers: access and credit complaints (review themes); failure state F2. Autonomy L1.</span></div>
<div role="row" className="scimap"><b role="rowheader">5 · Watch agents on saved questions</b><span>A saved question keeps running; new matching papers arrive as a short sourced brief, not a bare alert. New ground: extends the agent&apos;s live tracking, no direct evidence yet. Autonomy L1.</span></div>
<div role="row" className="scimap"><b role="rowheader">6 · Manuscript-integrity pass</b><span>Before download: figures present, formatting consistent, citations matched to the reference list. Answers: the silent formatting failure in the reviews. Autonomy L2.</span></div>
<div role="row" className="scimap"><b role="rowheader">7 · AI-use disclosure, drafted</b><span>The disclosure statement journals ask for, generated from the activity log. Answers: disclosure asks (move 5). Autonomy L2.</span></div>
<div role="row" className="scimap"><b role="rowheader">8 · Consent for confidential uploads</b><span>The agent asks before unpublished data leaves the device, matched to the researcher&apos;s institution rules. Answers: SciSpace&apos;s own pitfall guidance (section 05). Autonomy L0.</span></div>
<div role="row" className="scimap"><b role="rowheader">9 · Agent-readable product</b><span>API and MCP access so a researcher&apos;s own tools can drive runs under the same guardrails. Answers: Elicit already ships an API and MCP; the agent era will expect it. Autonomy L1.</span></div>
<div role="row" className="scimap"><b role="rowheader">10 · Explanations tuned per reader</b><span>Plain-language explanations adjusted to the reader, visually separate from sourced claims so simplification never masquerades as evidence. Answers: explanation praise vs oversimplification risk (review themes, E4). Autonomy L0.</span></div>
</div>
<p>Rows 1 to 4 and 6 to 8 extend the five moves in section 12. Rows 5, 9 and 10 are new ground the current evidence does not demand; they are on the map because a map should show what is missing, not only what hurts. All ten stay concepts until tested.</p>
</Section>

<Section n="14 · HUMAN NATURE LAYER" title="Habit mechanics, aimed at the researcher&apos;s own side.">
<p>The largest consumer products are designed around human nature, and a research tool is not exempt from psychology. The question is aim. In a trust product, each lever either pulls toward the researcher&apos;s long-term interest or it is a dark pattern. Each row names a documented effect with its source, the SciSpace moment it could shape, and the line it must not cross. The effects are established research; the applications are my concepts.</p>
<div className="sci-table" role="table" aria-label="Psychology effects mapped to SciSpace moments">
<div role="row" className="scimap"><b role="rowheader">The Hook loop</b><span>Trigger, action, reward, investment: the loop behind habit-forming products (<A h={S.hook}>Nir Eyal</A>). Moment: watch agents (opportunity 5) supply the external trigger; the library, saved questions and review record are the investment that makes each visit better than the last. Line: investment must stay exportable, because value that cannot leave is lock-in, not a hook.</span></div>
<div role="row" className="scimap"><b role="rowheader">Variable reward</b><span>Variable reward is the loop&apos;s engine, but the variable can be real. Moment: new-paper briefs arrive when science moves, so the variable is whether the field advanced, not whether the app pinged. Line: no streaks, no manufactured randomness, no infinite scroll of papers.</span></div>
<div role="row" className="scimap"><b role="rowheader">Endowed progress</b><span>People push harder toward a goal they feel they have started; a car-wash card with two free stamps was completed far more often (<A h={S.endowed}>Nunes and Drèze, J Consumer Research, 2006</A>). Moment: a screening run shows 48 of 200 screened with decisions logged; the review record visibly grows each session. Line: progress must count real work, never pre-inflated.</span></div>
<div role="row" className="scimap"><b role="rowheader">Open loops</b><span>Unfinished tasks stay on the mind (the <A h={S.zeigarnik}>Zeigarnik effect</A>). Moment: a paused agent run (state F4) sits as a named, resumable loop instead of vanishing. Line: the loop is surfaced so it can be closed, never to nag.</span></div>
<div role="row" className="scimap"><b role="rowheader">Loss aversion</b><span>Losses weigh more than equivalent gains (<A h={S.prospect}>Kahneman and Tversky, Econometrica, 1979</A>). Moment: a run states its credit cost before it starts, so nothing feels taken mid-work, the top complaint in the reviews. Line: clarity about real cost only; no fake scarcity, no countdown timers.</span></div>
<div role="row" className="scimap"><b role="rowheader">Default effects</b><span>Defaults decide outcomes as large as organ-donation rates across countries (<A h={S.defaults}>Johnson and Goldstein, Science, 2003</A>). Moment: the defaults here are sources shown, plan approval on, disclosure generated. Line: every default must be the choice the researcher would defend to their co-authors.</span></div>
<div role="row" className="scimap"><b role="rowheader">Social proof</b><span>People follow people like them (<A h={S.cialdini}>Cialdini&apos;s principles</A>). Moment: SciSpace&apos;s own &quot;1 million+ researchers&quot; claim already works this lever in marketing; inside the product, show only real verification counts. Line: never a fabricated number or an unverifiable testimonial.</span></div>
<div role="row" className="scimap"><b role="rowheader">The IKEA effect</b><span>People value what they help build (<A h={S.ikea}>Norton, Mochon and Ariely, 2011</A>). Moment: the plan-edit step and custom extraction templates make the output partly the researcher&apos;s own work. Line: co-creation is real control, not busywork dressed as agency.</span></div>
</div>
<p>The pattern across all eight: the levers that make consumer apps compulsive are redirected to make careful work easier to finish. If a lever ever has to choose between engagement and the researcher, this concept drops the lever. That is &quot;no dark patterns&quot; as a design rule, not a slogan.</p>
</Section>

<Section n="15 · DECISIONS AND TRADEOFFS" title="What the concept gives up.">
<div className="autonomy-ladder">
<article><b>D1</b><div><h3>Speed vs verification</h3><p>Flagging unsourced claims slows export. I accept that: one wrong citation costs a researcher more than a minute.</p></div></article>
<article><b>D2</b><div><h3>Plan screens vs flow</h3><p>A plan card adds a step. It only appears for multi-step jobs, so reading and chatting stay instant.</p></div></article>
<article><b>D3</b><div><h3>Record inside vs lighter product</h3><p>A built-in review record adds surface area. It is optional and appears only when someone starts a structured review.</p></div></article>
</div>
</Section>

<Section n="16 · STEP BY STEP" title="The process I used, with the artifact each step produced.">
<p>This is the same AI-native, agentic-first process as the <Link href="/work/skipwait">Skipwait case</Link> and the <Link href="/process/in-practice">process kit</Link>. Provenance on every row: CONCEPT means I drew it for this exploration, SOURCED means it comes from the public pages listed below, PLANNED means not yet run.</p>
<div className="agentic-steps">
<article><b>01</b><div><h3>Brief</h3><p>Section 01 above · the trust-layer brief</p><em>CONCEPT</em></div></article>
<article><b>02</b><div><h3>Users and jobs</h3><p>Section 04 · three illustrative researcher jobs</p><em>CONCEPT</em></div></article>
<article><b>03</b><div><h3>Evidence file</h3><p>Sections 02, 03, 05 · market map, review themes, head-to-head comparison and SciSpace&apos;s own guidance</p><em>SOURCED</em></div></article>
<article><b>04</b><div><h3>Agent scope and autonomy</h3><p>Section 06 · the L0 to L3 ladder</p><em>CONCEPT</em></div></article>
<article><b>05</b><div><h3>Directions and patterns</h3><p>Section 07 · plan before run, evidence tray, review record</p><em>CONCEPT</em></div></article>
<article><b>06</b><div><h3>Human-in-the-loop points</h3><p>Section 08 · where approval sits</p><em>CONCEPT</em></div></article>
<article><b>07</b><div><h3>States and recovery</h3><p>Section 09 · five failure states</p><em>CONCEPT</em></div></article>
<article><b>08</b><div><h3>Evaluation plan</h3><p>Section 10 · three tests, none run</p><em>PLANNED</em></div></article>
<article><b>09</b><div><h3>Moves and decisions</h3><p>Sections 11, 12, 15 · five moves, three tradeoffs</p><em>CONCEPT</em></div></article>
<article><b>10</b><div><h3>Opportunity map</h3><p>Section 13 · ten AI-native opportunities</p><em>CONCEPT</em></div></article>
<article><b>11</b><div><h3>Human nature layer</h3><p>Section 14 · eight documented effects, aimed and bounded</p><em>SOURCED + CONCEPT</em></div></article>
<article><b>12</b><div><h3>Next loop</h3><p>Prototype the evidence tray and plan card, then run the known-item test with real researchers</p><em>PLANNED</em></div></article>
</div>
</Section>

<Section n="17 · ALREADY STARTED" title="The job, started before day one.">
<p>This role asks for someone who takes vague, hard problems from research to shipped interfaces. I did not wait for a loop to start. From public sources alone, this page already holds: a market map, 498 reviews read for themes, an evidence file with academic audits, an autonomy ladder, five moves with first proofs, a ten-row opportunity map and an evaluation plan, all live and linked. That is the work the role describes, taken as far as an outsider honestly can.</p>
<p>The next loops are queued, not imagined: prototype the evidence tray and plan card as running code on this site; run the known-item test with five researchers; re-read the review sites quarterly so the evidence file never goes stale; score the opportunity map against SciSpace&apos;s real constraints once inside. Until then, everything here stays concept and unaffiliated, because that is the honest label.</p>
</Section>

<div id="role-map"></div><Section n="18 · FOR THIS ROLE" title="This role, answered by this site.">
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

<Section n="19 · SOURCES" title="Every product fact on this page, with its source.">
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
<li><A h={S.toolduck}>ToolDuck: best AI research tools in 2026</A> (Oct 2026). Field framing; all of the tools cite what they say.</li>
<li><A h={S.vert}>Vertech Academy: Consensus vs Elicit vs SciSpace vs Perplexity Pro</A> (Nov 2026). Pricing and job-by-tool matrix.</li>
<li><A h={S.elicitSR}>Elicit: systematic reviews</A> (elicit.com). 138M papers, PRISMA-auditable screening, sentence-level citations, API and MCP.</li>
<li><A h={S.scite}>scite: AI Research Assistant</A> (scite.ai). 323M+ full-text articles including paywalled sources; Smart Citations.</li>
<li><A h={S.pricing}>SciSpace pricing</A> (scispace.com). The &quot;1 million+ researchers&quot; claim and plan structure.</li>
<li><A h={S.capterra}>Capterra: SciSpace reviews</A> (81 reviews, 4.3 of 5, read 3 Dec 2026). Billing, formatting and pricing complaints; praise for explanations.</li>
<li><A h={S.tp}>Trustpilot: SciSpace reviews</A> (417 reviews, 4.3 of 5, read 3 Dec 2026). Credit-limit and access complaints; support praised; SciSpace replies noting unlimited agent usage on Advanced and Max plans.</li>
<li><A h={S.hook}>Nir Eyal: the Hooked model</A> (nirandfar.com). Trigger, action, variable reward, investment.</li>
<li><A h={S.endowed}>Nunes and Drèze: The Endowed Progress Effect</A> (Journal of Consumer Research, 2006). Artificial advancement increases effort.</li>
<li><A h={S.defaults}>Johnson and Goldstein: Do Defaults Save Lives?</A> (Science, 2003). Default effects on organ-donation consent.</li>
<li><A h={S.prospect}>Kahneman and Tversky: Prospect Theory</A> (Econometrica, 1979). Losses weigh more than gains.</li>
<li><A h={S.cialdini}>Cialdini: principles of persuasion</A> (cialdini.com). Social proof.</li>
<li><A h={S.ikea}>Norton, Mochon and Ariely: The IKEA Effect</A> (Journal of Consumer Psychology, 2012). Labor leads to love.</li>
<li><A h={S.zeigarnik}>APA Dictionary: Zeigarnik effect</A>. Unfinished tasks are remembered better.</li>
</ul>
<p>Facts were read on 3 Dec 2026 and change often. Corrections welcome.</p>
</Section>

<footer className="native-case-source"><Reveal/><p>Concept case study. Not affiliated with, endorsed by or reviewed by SciSpace. Wireframes are illustrative and drawn by me.</p><Link href="/work/skipwait">Read the shipped agentic-first case ↗</Link><Link href="/">Back to work ↑</Link></footer></article></main>;
}
