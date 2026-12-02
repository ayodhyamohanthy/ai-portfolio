import Link from 'next/link';
export const metadata={title:'Agentic decisions and tradeoffs | Ayodhya Mohanthy',description:'Every agentic design decision and tradeoff across my products and concept work, each traced to its case study and source.'};
type Row={d:string;t:string;w:string;s:string};
const groups:{g:string;href:string;rows:Row[]}[]=[
{g:'Skipwait · own live product',href:'/work/skipwait',rows:[
{d:'D1',t:'Referrers are never automated',w:'A referral is a person with their name on a judgment. Automating it breaks the trust the marketplace sells.',s:'AGENT_ACCESS.md, public repo'},
{d:'D2',t:'No pay-to-win',w:'Bots get the same limits, queue order and daily send limits as people. An API never moves an ask up the queue.',s:'AGENT_ACCESS.md, public repo'},
{d:'D3',t:'Approval over autonomy speed',w:'Every send and every spend asks the human first. Reviewable autonomy beats a faster demo.',s:'Consent and approval screens, public repo'},
{d:'D4',t:'Identity hidden until claim',w:'Seekers reach verified employees without exposure. Protection is the conversion.',s:'PRODUCT.md, public repo'},
{d:'D5',t:'Scope discipline',w:'The developer platform is parked (D-053) until the owner un-parks it.',s:'Decision register, public repo'}]},
{g:'SeatSwap · own build pack',href:'/work/seatswap',rows:[
{d:'D1',t:'Pay only when someone says yes',w:'Free to send to many matches, pay to lock. Lowers the cost of trying.',s:'docs/01-PRD.md, public repo'},
{d:'D2',t:'Razorpay only',w:'India-only for now. Simpler, fewer rails to maintain.',s:'docs/06-PAYMENTS.md, owner ruling'},
{d:'D3',t:'One lane per agent',w:'Ten lanes, each claimed and released. Slower to start, far fewer collisions.',s:'docs/14-LANES.md, public repo'},
{d:'D4',t:'Parity by capture',w:'Design parity is checked by capturing the real screen, not reading code.',s:'Lane board notes, public repo'}]},
{g:'FreeCoffee · own product',href:'/work/freecoffee',rows:[
{d:'D1',t:'Compact text ad in unused menu-bar space',w:'Shown only in categories the user chose. Less revenue per slot, more consent.',s:'DECISIONS.md, public repo'},
{d:'D2',t:'Say what is true',w:'Honest zeros and demo labels over a more impressive dashboard. The manual records misdescription as the costliest bug class.',s:'AGENTS.md rule 6, public repo'},
{d:'D3',t:'Staged launch access',w:'Access opens in stages, not all at once.',s:'Live site banner'}]},
{g:'SciSpace concept · unaffiliated',href:'/work/scispace',rows:[
{d:'D1',t:'Verification over export speed',w:'Flagging unsourced claims slows export. One wrong citation costs more than a minute.',s:'Concept, section 10'},
{d:'D2',t:'Plan screens vs flow',w:'A plan card adds a step. It only appears for multi-step jobs, so reading stays instant.',s:'Concept, section 10'},
{d:'D3',t:'Record inside vs lighter product',w:'A built-in review record adds surface. It appears only when a structured review starts.',s:'Concept, section 10'}]},
{g:'ayodhya. system · own work',href:'/work/ayodhya-system',rows:[
{d:'D1',t:'Open by default',w:'Publishing the rules makes them testable, at the cost of exposing gaps.',s:'This site'},
{d:'D2',t:'Curate, credit, never claim',w:'Third-party tools on the shelves keep authorship clear.',s:'This site'},
{d:'D3',t:'Dated sources over opinion',w:'Benchmarks carry a stamp and a source URL.',s:'/benchmarks'}]}];
export default function Page(){return <main className="agentic-hub dec-page"><header><Link href="/">Ayodhya Mohanthy</Link><p>AGENTIC PRODUCT DESIGN · DECISIONS AND TRADEOFFS</p><h1>Where each design said yes, and what it cost.</h1><span>Every decision across my products and concept work, with the tradeoff it accepted and where it comes from. No decision here is invented for the page; each one is written down in its case study, a public repository, or this site.</span></header>{groups.map(g=><section key={g.g} className="dec-group"><h2><Link href={g.href}>{g.g} ↗</Link></h2><div className="dec-rows">{g.rows.map(r=><article key={r.d}><b>{r.d}</b><div><h3>{r.t}</h3><p>{r.w}</p><span>Source: {r.s}</span></div></article>)}</div></section>)}</main>}
