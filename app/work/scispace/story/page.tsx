import Link from 'next/link';
import type {ReactNode} from 'react';
import {GlimpsePlan,GlimpseLedger,GlimpseRunning,PainFixMap,ChatRedesign,PlanScreen,LedgerScreen,CoverageScreen,RecoveryScreen,RoleScreen,ShareScreen,EmptyScreen,RunningScreen,LowCreditsScreen,RetractionScreen,ReturnScreen,UploadScreen,DesktopScreen} from './live';

export const metadata={
  title:'SciSpace in 12 screens, a visual design story (concept) - Ayodhya Mohanthy',
  description:'A self-initiated, evidence-labeled visual story: how SciSpace agents can show what ran, what it cost, and whether it holds up. Concept screens with made-up data; estimates labeled.',
};

const Facts=({rows}:{rows:[string,ReactNode][]})=>(
  <dl className="ss-facts">{rows.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
);

const Scene=({n,act,label,title,children}:{n:string;act:string;label?:string;title:string;children:ReactNode})=>(
  <section className="ss-scene">
    {label?<span className="ss-label">{label}</span>:null}
    <h3><span className="ss-num">{n} / 23 &middot; {act}</span><br/>{title}</h3>
    {children}
  </section>
);

export default function SciSpaceStory(){
return <main className="ss-story">
  <nav className="ss-nav">
    <Link className="ss-word" href="/">Ayodhya Mohanthy</Link>
    <div>
      <Link href="/work/scispace/visual">Visual</Link>
      <Link href="/work/scispace">Deep dive</Link>
      <Link href="/work/skipwait">Skipwait</Link>
      <Link href="/process/human-agent">Process</Link>
    </div>
  </nav>

  <header className="ss-hero">
    <span className="ss-eyebrow">Concept &middot; Self-initiated &middot; Not affiliated with SciSpace</span>
    <h1>SciSpace in 12 screens: a design case study.</h1>
    <p>Agents now do long, costly work. This story asks: can a researcher see what ran, what it cost, and whether it holds up? Told in four acts and twenty-three scenes.</p>
    <p style={{fontFamily:'Manrope,sans-serif',fontSize:'clamp(19px,2.4vw,28px)',letterSpacing:'-.02em',color:'#e9e7e2',maxWidth:760,marginTop:26}}>AI-native design: the screen shows what the agent did, what it cost, and whether it holds up.</p>
    <div className="ss-honest"><b>Honest label.</b> Built from public sources only. Each line says whether it is evidence or my own hypothesis. The components below are live HTML, not images: concept screens with made-up data, not tested with users. Build costs are estimates. The goal below is a goal, not a claim.</div>
  </header>

  <section className="ss-glimpse">
    <span className="ss-eyebrow">The 5-second glimpse</span>
    <p className="ss-cap" style={{marginTop:10}}>Three live concept components, not screenshots. They render with no image loading and no scripts. Made-up data, not SciSpace screens.</p>
    <div className="ss-glimpse-grid">
      <GlimpsePlan/>
      <GlimpseLedger/>
      <GlimpseRunning/>
    </div>
  </section>

  <section className="ss-today">
    <span className="ss-eyebrow">Where SciSpace starts today</span>
    <p className="ss-cap" style={{marginTop:10}}>SciSpace already ships a chat-first surface: one composer, &quot;Give me any task to work on&quot;, with Search Papers, Literature Review, Draft, Diagrams and Presentation one tap away, and their claim of 11 million+ researchers. This case starts from what is real, then asks what the agent&apos;s work should show on it.</p>
    <figure><img loading="eager" src="/scispace-story/real-today-chat.png" alt="SciSpace's real product home at scispace.com: a chat-first composer with task chips for Search Papers, Literature Review, Draft, Diagrams and Presentation"/><figcaption>SciSpace&apos;s real product home, captured 8 Dec 2026 from scispace.com. Their screen and their claims, shown as the starting point. Everything after this section is my concept, not their product.</figcaption></figure>
  </section>

  <section className="ps-wrap">
    <span className="ss-eyebrow">Problems &rarr; solutions, at a glance</span>
    <p className="ss-cap" style={{marginTop:10}}>Each pain point, its design fix, and the data behind the call: evidence strength, build cost and risk. Estimates are labelled estimates; strength labels follow the evidence rules in scene 05.</p>
    <PainFixMap/>
  </section>

  <section className="ss-today" style={{paddingTop:0}}>
    <span className="ss-eyebrow">The redesign, chat-first</span>
    <p className="ss-cap" style={{marginTop:10}}>The same trust layer inside the conversational style researchers already know from ChatGPT: a clean thread, a rounded composer, and the agent&apos;s plan, cost, steps, verdicts and coverage visible in the reply. Live HTML below, no image, no scripts.</p>
    <ChatRedesign/>
    <p className="ss-device-cap">Live HTML component. Concept redesign in a chat-first style inspired by ChatGPT; not an OpenAI product and not endorsed by OpenAI or SciSpace. Made-up data.</p>
  </section>

  <div className="ss-act"><b>ACT I</b><h2>The question</h2></div>

  <Scene n="01" act="ACT I" label="A goal, not a claim" title="Make SciSpace the number one AI-native platform for research">
    <p className="ss-cap">This is the goal as I was given it, and what follows is a proposal. SciSpace is not #1 today by any measure I can verify, and I do not claim it will become #1. I have no inside data, so every baseline below is unknown until week one.</p>
    <p className="ss-cap">Everything after this is a proposal from public sources. The full evidence is in the <Link href="/work/scispace">deep dive</Link>.</p>
  </Scene>

  <Scene n="02" act="ACT I" title="Agents do longer, costlier work. People cannot see it.">
    <p className="ss-cap">As SciSpace agents run longer tasks, a researcher needs to see what ran, what it cost, and whether the result can be defended. The same way, on every surface.</p>
    <p className="ss-cap"><em>My reading of the job post and public pages. A hypothesis for the interview, not a fact about SciSpace&apos;s roadmap.</em></p>
  </Scene>

  <Scene n="03" act="ACT I" label="Composite archetype" title="A second-year PhD student with a Friday meeting">
    <p className="ss-cap">A second-year PhD student with a reading list and a supervisor meeting on Friday.</p>
    <p className="ss-cap">A composite archetype, not a real person and not an interview. Early-career researchers use AI often for gathering and editing more than established ones (48% against 34%), and 70% of researchers use a free tool. <b>Evidence.</b></p>
  </Scene>

  <Scene n="04" act="ACT I" title="Where the tool meets her day">
    <Facts rows={[
      ['9:30',<>Opens a paper, cannot follow the methods section, asks for a plain explanation. <i>Hypothesis</i></>],
      ['11:00',<>Needs ten more papers on one topic. Runs a search and skims results. <i>Hypothesis</i></>],
      ['14:00',<>Writes a related-work paragraph and needs the citations right. <i>Hypothesis</i></>],
      ['16:30',<>Checks the credit balance and wonders what is safe to run. <i>Evidence</i></>],
      ['21:00',<>Returns to finish a draft for Friday. <i>Hypothesis</i></>],
    ]}/>
    <p className="ss-cap">Times are illustrative. Hypothesis lines need the week-one sessions to confirm.</p>
  </Scene>

  <Scene n="05" act="ACT I" title="Seven gaps, each with how sure I am">
    <Facts rows={[
      ['Gap 1',<>Credits are hard to predict, so people feel ambushed. <b>Strong:</b> SciSpace&apos;s own help text plus independent reviews.</>],
      ['Gap 2',<>Researchers cannot tell which answers to trust. <b>Strong at category level.</b> Weak for SciSpace&apos;s main product specifically.</>],
      ['Gap 3',<>Verification is a separate audit you have to ask for. <b>Medium:</b> from SciSpace&apos;s own launch post, with my interpretation.</>],
      ['Gap 4',<>Most researchers have not heard of tools like this. <b>Strong:</b> two large independent surveys.</>],
      ['Gap 5',<>Price meets people who pay out of pocket. <b>Medium:</b> survey data plus reviewer sentiment.</>],
      ['Gap 6',<>New users cannot see what the agent can do. <b>Weak to medium:</b> one practitioner essay plus design guidance.</>],
      ['Gap 7',<>Privacy worries are rising and uploads feel risky. <b>Medium:</b> survey data.</>],
    ]}/>
    <p className="ss-cap">Strong means SciSpace&apos;s own text. Medium means repeated reviews. Weak means one anecdote. Sources are on the <Link href="/work/scispace">deep dive page</Link>.</p>
  </Scene>

  <Scene n="06" act="ACT I" title="Six small, testable moves">
    <ol className="ss-moves">
      <li>Plan and price before the run</li>
      <li>A live claim ledger</li>
      <li>Coverage you can read</li>
      <li>Recovery as a first-class screen</li>
      <li>A menu of jobs, by role</li>
      <li>A run record that travels</li>
    </ol>
    <p className="ss-cap">Next: each move as a screen, with the decision, its cost and what could go wrong. Concepts, not tested with real users.</p>
  </Scene>

  <div className="ss-act"><b>ACT II</b><h2>Six moves</h2></div>

  <Scene n="07" act="ACT II" label="Concept screen, move 1 of 6. Made-up data." title="Plan and price before the run">
    <PlanScreen/>
    <p className="ss-cap">Every multi-step task opens as a plan: steps, sources, an estimated credit range and a cap the user sets. Edit any step. Approve once. Finished steps stay if the run stops. Answers gap 1. Cost becomes a choice, not a surprise.</p>
    <Facts rows={[
      ['Verdict','Good'],
      ['Evidence',<>Strong: SciSpace&apos;s own help text, Capterra and Trustpilot reviews.</>],
      ['Build (estimate)','3 to 5 engineer-weeks (estimate), mostly the estimator'],
      ['User cost','One extra screen per run. Mitigate by skipping it for light tasks.'],
      ['Opportunity','Delays other agent work by about one sprint (estimate).'],
      ['Risk','A wrong estimate erodes trust. Start with a ceiling.'],
      ['Reversal','Low. Behind a flag.'],
      ['How I would test it','Does the share of runs started from an approved plan rise, and do credit-related support tickets fall?'],
    ]}/>
  </Scene>

  <Scene n="08" act="ACT II" label="Concept screen, move 2 of 6. Made-up data." title="A live claim ledger">
    <LedgerScreen/>
    <p className="ss-cap">Each sentence in a report carries one of the Citation Verifier verdicts, shown inline and updated as the agent writes. Unchecked claims are counted at the top. Export asks for a decision on each flagged claim. Answers gaps 2 and 3. Turns an audit into a state of the document.</p>
    <Facts rows={[
      ['Verdict','Good, with a condition'],
      ['Evidence',<>Medium. Strong demand signal (hallucination concern 64%), but I have no evidence yet that inline verdicts change behaviour.</>],
      ['Build (estimate)','6 to 10 engineer-weeks (estimate)'],
      ['User cost','Visual noise and some latency. Verdict compute may cost credits, which is unknown.'],
      ['Opportunity','Competes with other agent work for the same engineers.'],
      ['Risk','A wrong verdict that looks sure damages trust more than no verdict.'],
      ['Reversal','Medium. The data model carries verdict state.'],
      ['How I would test it','Share of claims checked at export, and share of exports with zero unchecked claims.'],
    ]}/>
    <div className="ss-honest"><b>One of my own ideas was wrong.</b> Hard-block export when claims are unchecked. Verdict: Bad as first proposed. Replaced by a soft block. This is why I changed it: export asks for an acknowledgement per flagged claim, with a count, and never blocks.</div>
  </Scene>

  <Scene n="09" act="ACT II" label="Concept screen, move 3 of 6. Made-up data." title="Coverage you can read">
    <CoverageScreen/>
    <p className="ss-cap">A one-line coverage strip on every result: papers found, full texts read, abstract-only count, sources it could not open. Tap to see which. Answers gap 2. It shows how well the system did, not only what it did.</p>
    <Facts rows={[
      ['Verdict','Good'],
      ['Evidence',<>Medium. Rests on category-wide trust concern and Microsoft&apos;s guideline to show how well the system can do what it does.</>],
      ['Build (estimate)','2 to 3 engineer-weeks (estimate)'],
      ['User cost','One extra line of text.'],
      ['Opportunity','Low.'],
      ['Risk','Low numbers may alarm users. That is honest and shows where retrieval needs work.'],
      ['Reversal','Low.'],
      ['How I would test it','Rate at which users open the coverage detail, and whether abstract-only claims get checked more often.'],
    ]}/>
  </Scene>

  <Scene n="10" act="ACT II" label="Concept screen, move 4 of 6. Made-up data." title="Recovery as a first-class screen">
    <RecoveryScreen/>
    <p className="ss-cap">When a run stops: what finished, what failed and why in plain words, resume from the failed step, a smaller scope offered. Credits spent on a failed step are shown, and refunding them is a policy question for the team. Answers gap 1. Failure is expected, so design it.</p>
    <Facts rows={[
      ['Verdict','Good'],
      ['Evidence',<>Medium. Reviewer complaints about credits plus basic error-recovery guidance (Google PAIR, NN/g). I have no failure-rate data.</>],
      ['Build (estimate)','4 to 8 engineer-weeks (estimate), step state must persist'],
      ['User cost','Low.'],
      ['Opportunity','Medium. Needs agent infrastructure work.'],
      ['Risk','Refunding failed-step credits is a business decision with a cost I cannot see.'],
      ['Reversal','High. Once users expect resume, removing it hurts.'],
      ['How I would test it','Share of failed runs that are resumed instead of restarted.'],
    ]}/>
  </Scene>

  <Scene n="11" act="ACT II" label="Concept screen, move 5 of 6. Made-up data." title="A menu of jobs, by role">
    <RoleScreen/>
    <p className="ss-cap">First run asks one question: student, reviewer or writer. Then three starter jobs with a sample result, a cost range and a stated limit. Answers gaps 4, 5 and 6.</p>
    <Facts rows={[
      ['Verdict','Good, unproven'],
      ['Evidence',<>Weak to medium: one practitioner essay and design guidance. Test before building.</>],
      ['Build (estimate)','2 to 3 engineer-weeks (estimate)'],
      ['User cost','One question at the start. Allow skipping.'],
      ['Opportunity','Low.'],
      ['Risk','Locks people into the wrong segment. Keep an all-tasks list.'],
      ['Reversal','Low.'],
      ['How I would test it','Time to first completed task and week-one return rate, by role.'],
    ]}/>
  </Scene>

  <Scene n="12" act="ACT II" label="Concept screen, move 6 of 6. Made-up data." title="A run record that travels">
    <ShareScreen/>
    <p className="ss-cap">Every run produces a log: queries, sources, dates, filters, counts, who decided each call. It exports with an AI-use statement and in a machine-readable form so other agents and tools can read the provenance. Answers gaps 2 and 7. Reviewers get a record outside any one tool.</p>
    <Facts rows={[
      ['Verdict','Good for the long term'],
      ['Evidence',<>Medium. SciSpace&apos;s own rule is to verify and decide, and the concept case draws on public guidance for systematic reviews. I have no evidence of demand from journals.</>],
      ['Build (estimate)','5 to 8 engineer-weeks (estimate)'],
      ['User cost','Low.'],
      ['Opportunity','Medium.'],
      ['Risk','Logs hold sensitive queries. Privacy review is required.'],
      ['Reversal','High. A public format becomes a contract with users and tools.'],
      ['How I would test it','Share of reviews exported with a record, and any journal or institution that accepts it.'],
    ]}/>
  </Scene>

  <div className="ss-act"><b>ACT III</b><h2>When it breaks</h2></div>
  <p className="ss-cap" style={{padding:'0 5vw',maxWidth:1200}}>Design is also what happens when it is empty, slow, low on credits, wrong, or private.</p>

  <Scene n="13" act="ACT III" label="Concept screen, state 1 of 6. Made-up data." title="First visit, empty library">
    <EmptyScreen/>
    <p className="ss-cap">Role pick (student, reviewer, writer), then three starter jobs with a cost shown. Show all tasks is one tap away.</p>
    <Facts rows={[
      ['What the user expects','To see what this does for me in one look, and to start without setup.'],
      ['I would measure','Time to first completed task'],
    ]}/>
  </Scene>

  <Scene n="14" act="ACT III" label="Concept screen, state 2 of 6. Made-up data." title="Running">
    <RunningScreen/>
    <p className="ss-cap">Live strip: current step, papers read, cost so far, pause. No fake progress bars.</p>
    <Facts rows={[
      ['What the user expects','Proof that it is working, and how long.'],
      ['I would measure','Run abandonment while running'],
    ]}/>
  </Scene>

  <Scene n="15" act="ACT III" label="Concept screen, state 3 of 6. Made-up data." title="Credits too low for the plan">
    <LowCreditsScreen/>
    <p className="ss-cap">Show the part of the plan the balance covers, offer a smaller scope, and show when credits reset. Upgrade is one option, not the only one.</p>
    <Facts rows={[
      ['What the user expects','To know what I can still do, not a wall.'],
      ['I would measure','Share who continue with a smaller scope vs leave'],
    ]}/>
  </Scene>

  <Scene n="16" act="ACT III" label="Concept screen, state 4 of 6. Made-up data." title="Cited paper retracted or corrected">
    <RetractionScreen/>
    <p className="ss-cap">Flag the claim, show the notice, offer replacement sources. Requires a retraction data source, which I have not confirmed SciSpace has.</p>
    <Facts rows={[
      ['What the user expects','To be told before a reviewer tells me.'],
      ['I would measure','Retracted citations at export'],
    ]}/>
  </Scene>

  <Scene n="17" act="ACT III" label="Concept screen, state 5 of 6. Made-up data." title="Returning after weeks">
    <ReturnScreen/>
    <p className="ss-cap">Library opens on the last record with Run again on new sources.</p>
    <Facts rows={[
      ['What the user expects','To resume where I was.'],
      ['I would measure','Week-4 return rate'],
    ]}/>
  </Scene>

  <Scene n="18" act="ACT III" label="Concept screen, state 6 of 6. Made-up data." title="Confidential upload">
    <UploadScreen/>
    <p className="ss-cap">Say how an upload is stored and used before it is added, in one line with a link. The policy itself is SciSpace&apos;s, which I have not seen in full.</p>
    <Facts rows={[
      ['What the user expects','To know who sees my paper and whether it trains a model.'],
      ['I would measure','Upload completion on first try'],
    ]}/>
  </Scene>

  <Scene n="19" act="ACT III" label="Concept screen, made-up data." title="On desktop: plan, report and evidence side by side">
    <DesktopScreen/>
  </Scene>

  <div className="ss-act"><b>ACT IV</b><h2>The system and the proof</h2></div>

  <Scene n="20" act="ACT IV" title="Components for chat, dashboards and agents">
    <p className="ss-cap">The <Link href="/work/scispace">deep dive</Link> has a concept component library in three families. Each component links to a state and a test.</p>
    <ul className="ss-cards">
      <li><b>Family</b>Conversational AI</li>
      <li><b>Family</b>Data-heavy dashboard</li>
      <li><b>Family</b>Agentic AI</li>
    </ul>
    <p className="ss-cap">17 added components cover conversation, data tables and dashboards, and generated surfaces. Charts, saved views and KPI tiles have no public source I could cite, so they are tagged Hypothesis.</p>
  </Scene>

  <Scene n="21" act="ACT IV" label="Hypothesis" title="The agent may compose the screen, but only from a fixed menu">
    <ul className="ss-cards">
      <li><b>Catalog</b>The agent returns structured data. The app draws it from a fixed catalog of components.</li>
      <li><b>Fallback</b>An unknown component or an invented verdict falls back to plain text. Nothing is run.</li>
      <li><b>Fixed screens</b>No generated pay or approve buttons. Cost and consent screens stay fixed.</li>
      <li><b>Not here</b>Do not generate UI where a stable layout matters, such as export and billing.</li>
    </ul>
    <p className="ss-cap">My proposal, tagged Hypothesis, with a working demo on the <Link href="/work/scispace">deep dive</Link>. Public references: NN/g, A2UI spec, Vercel AI SDK.</p>
  </Scene>

  <Scene n="22" act="ACT IV" title="Evidence, hypothesis, and what I do not know">
    <Facts rows={[
      ['Evidence','Traces to a cited public source.'],
      ['Hypothesis','My inference. Has a test.'],
      ['Estimates','Build costs are in engineer-weeks, plus or minus 50% or worse.'],
      ['Not done','No interviews. No SciSpace data. Screens untested with users or assistive tech.'],
    ]}/>
  </Scene>

  <Scene n="23" act="ACT IV" title="How I work, and a second case">
    <Facts rows={[
      ['Start with the evidence, then say how sure I am','Every gap on this page has a strength label. Strong means SciSpace&apos;s own text. Medium means repeated reviews. Weak means one anecdote.'],
      ['Make the decision and its cost visible','The log shows verdict, build cost, user cost, opportunity cost, risk and reversal cost. I score my own proposals too, and one of them is wrong as first proposed.'],
      ['Smallest test first','Each move starts behind a flag on one task type, with a measure and a stop rule.'],
      ['Disagree with a reason, then commit','I show the evidence, shrink the proposal and offer a metric. If the founders choose differently, I build theirs well.'],
      ['Own the detail through the build','Design is done when the state it describes (running, paused, stopped, over cap) is built, not when the frame is drawn.'],
    ]}/>
    <p className="ss-cap"><Link href="/work/scispace">Open the full deep dive</Link>. A second self-initiated case, on my own product: <Link href="/work/skipwait">AI-native design, shown on skipwait.me</Link>.</p>
  </Scene>

  <footer className="ss-credits">
    <p>8 DEC 2026</p>
    <p>Made by Ayodhya Mohanthy. Self-initiated. Not commissioned by SciSpace. Public sources only; sources are on the <Link href="/work/scispace">deep dive</Link>. Concept screens, made-up data, not tested with users.</p>
  </footer>
</main>;
}
