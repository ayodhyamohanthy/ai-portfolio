import Link from 'next/link';
export const metadata={title:'Agentic and AI-native work | Ayodhya Mohanthy',description:'Every agentic-first and AI-native project of mine, each as its own case study with the step-by-step process and real artifacts, labeled by provenance.'};
const items=[
{href:'/work/skipwait',n:'01',t:'Skipwait',k:'OWN PRODUCT · LIVE · PUBLIC BUILD',d:'A private referral network designed agent-first: consent-gated assistants, approval cards, reviewable activity. Full step-by-step case.'},
{href:'/work/freecoffee',n:'02',t:'FreeCoffee',k:'OWN PRODUCT · PUBLIC REPO · DEMO DATA',d:'Mac advertising on your terms. An operating manual for AI engineers and honest states as the design rule.'},
{href:'/work/seatswap',n:'03',t:'SeatSwap',k:'OWN PRODUCT · PUBLIC BUILD PACK · LIVE PWA',d:'A train berth-swap PWA designed as a build pack for many AI agents working in claimed lanes.'},
{href:'/work/ayodhya-system',n:'04',t:'ayodhya. design system',k:'OWN WORK · LIVE ON THIS SITE',d:'An agent-readable design system, process kit, harness reference and dated benchmark mirror.'},
{href:'/decisions',n:'00',t:'Decisions and tradeoffs',k:'LIBRARY · ALL WORKS',d:'Every agentic decision across the works below, with the tradeoff it accepted and its source.'},{href:'/process/in-practice',n:'05',t:'The process, applied',k:'PROCESS KIT · 10 STEPS',d:'The AI-native design process run end to end on Skipwait, with copyable artifacts and provenance chips.'},
{href:'/process/ai-native',n:'06',t:'The process, in a prototype',k:'LIVE PROTOTYPE · CONCEPT · SAMPLE DATA',d:'The five moves of my AI-native process, with a working AI research workspace you can click through at the top of the page.'}];

const internal=[
{n:'07',t:'ayodhya.lens',k:'IN DEVELOPMENT · NO PUBLIC ARTIFACT YET',d:'A local design-review layer I am building as a Chrome extension: four lenses (States, Authority, Evidence, Craft), overlay markers on the page, and a "copy for agent" export. Shown here because it is mine and in progress; there is no public build to link yet.'},
{n:'08',t:'Application desk',k:'INTERNAL WORKFLOW · NO PUBLIC ARTIFACT',d:'An agent-operated workflow I run for my own applications: it tracks applications, bounces and follow-ups toward a stated goal, with daily reviews. Internal only, so no artifacts are public.'}];
const workingSet=[
{href:'https://github.com/ayodhyamohanthy/agent.md',t:'AGENT.md format',d:'A format that lets a codebase speak to agentic tools.'},
{href:'https://github.com/ayodhyamohanthy/anti-slop',t:'anti-slop',d:'Rules for an AI coding agent to filter generic output.'},
{href:'https://github.com/ayodhyamohanthy/taste-skill',t:'taste-skill',d:'A skill that pushes AI output away from generic sameness.'},
{href:'https://github.com/ayodhyamohanthy/open-design',t:'open-design',d:'A local-first design harness.'},
{href:'https://github.com/ayodhyamohanthy/impeccable',t:'impeccable',d:'A design language aimed at better AI design work.'},
{href:'https://github.com/ayodhyamohanthy/skills',t:'skills',d:'Skills for designers and engineers.'}];
export default function Page(){return <main className="agentic-hub"><header><Link href="/">Ayodhya Mohanthy</Link><p>AGENTIC-FIRST · AI-NATIVE · ALL WORK</p><h1>Every agentic and AI-native project, as a case study.</h1><span>Each page walks through the process step by step, with the real artifact at each step. Labels say what each artifact is: from the build, from the repo, concept or planned. Projects that are not mine are not listed.</span></header><div className="agentic-hub-grid">{items.map(i=><Link key={i.href} href={i.href}><span>{i.n} · {i.k}</span><b>{i.t}</b><p>{i.d}</p><i>Read the case ↗</i></Link>)}</div>
<section className="hub-internal"><h2>In progress and internal</h2><p>Also mine, but with no public artifacts to show yet. Labeled honestly instead of left out.</p><div className="agentic-hub-grid">{internal.map(i=><article key={i.n}><span>{i.n} · {i.k}</span><b>{i.t}</b><p>{i.d}</p></article>)}</div></section>
<section className="hub-internal"><h2>My working set</h2><p>Tools I work with. These are not my work and I claim no authorship of them; they are here because they shape how I work with agents.</p><div className="agentic-hub-grid">{workingSet.map(i=><a key={i.href} href={i.href} target="_blank" rel="noopener noreferrer"><span>CURATED TOOL · NOT MY WORK</span><b>{i.t}</b><p>{i.d}</p><i>Open ↗</i></a>)}</div></section>
</main>}
