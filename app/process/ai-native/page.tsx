import Link from 'next/link';
import ScrollReset from './ScrollReset';

export const metadata = {
  title: 'The AI-native design process, in a working prototype | Ayodhya Mohanthy',
  description:
    'Discover, frame, explore, prototype, validate: my AI-native design process shown on a live prototype you can click, with the screen each move produced, what I fed the agent, what I rejected and why, and the evidence I checked.',
};

type Screen = { src: string; alt: string; caption: string };
type Rejected = { what: string; why: string };
type Move = {
  n: string;
  slug: string;
  name: string;
  claim: string;
  screens: Screen[];
  fed: string[];
  rejected: Rejected[];
  evidence: string[];
};

const moves: Move[] = [
  {
    n: '01',
    slug: 'discover',
    name: 'Discover',
    claim: 'Read the product before you change it.',
    screens: [
      {
        src: '/process/ai-native/01-discover.jpg',
        alt: 'The library inside the prototype: 21 saved papers with venues and citation counts.',
        caption:
          'The evidence set, kept as papers. Semantic entropy, RAG, Self-RAG, FActScore, RARR, Chain-of-Verification: real papers, real venues, real citation counts.',
      },
    ],
    fed: [
      "The product's own public pages as they stood in December 2026: the pricing page, the Agent Gallery, the credit guide, the MCP guide.",
      'OpenAlex and PubMed for paper metadata and abstracts, plus the open-access text of Farquhar et al., Nature 630 (2024), used under CC BY 4.0.',
      'The brief: find out what the product already is before deciding what it should become.',
    ],
    rejected: [
      {
        what: 'Invented user interviews and internal data.',
        why: 'I had none, so the case study says it plainly: it uses no internal data and no interviews, so every problem statement in it is a hypothesis to test, not a finding.',
      },
      {
        what: 'A generic premise, that AI search is broken.',
        why: 'The starting point is what the product actually does. Its home page is already an agent, the stand-alone tools are separate destinations, the gallery holds about 3,400 agents, and the same product already runs inside ChatGPT and Claude.',
      },
    ],
    evidence: [
      'Every paper in the library is real, with metadata checked against OpenAlex.',
      'Quoted passages are verbatim from the published abstracts, not paraphrased from memory.',
      "The product's own pricing guide draws the line the concept had to respect: credits meter the agent, the stand-alone tools use none.",
    ],
  },
  {
    n: '02',
    slug: 'frame',
    name: 'Frame',
    claim: 'Pick the frame that makes the work decidable.',
    screens: [
      {
        src: '/process/ai-native/02-frame.jpg',
        alt: 'The prototype home: one composer with the four core tools as chips beneath it.',
        caption:
          'One composer, with the four core tools as chips. Tools are modes of the input, not destinations.',
      },
    ],
    fed: [
      "The comparison I wanted answered, in nine rows: what the product does today, the pattern from OpenAI's published design system for apps in ChatGPT, and what stays its own. It is Fig. 1 in the case study.",
    ],
    rejected: [
      {
        what: 'Make the interface look nicer.',
        why: 'Not decidable, and nothing to test. A restyle gives a screener no way to disagree with me.',
      },
      {
        what: 'A greenfield concept app.',
        why: 'It hides the product the researcher already uses, so there is nothing to compare the new work against.',
      },
      {
        what: 'The frame I chose instead: the site as the full-size version of the app researchers already meet inside ChatGPT and Claude.',
        why: 'The objection travels with it, and the page names it instead of hiding it: the product looks less like itself. The answer is to put the brand in behaviour instead of decoration, so the parts that look different are the parts that work differently.',
      },
    ],
    evidence: [
      'OpenAI publishes the design system for apps in ChatGPT as open source (Apps SDK UI), so the pattern is documented, not guessed.',
      'The product already ships inside both ChatGPT and Claude, searching the same 280 million papers there, so the two-interface problem is real rather than staged.',
    ],
  },
  {
    n: '03',
    slug: 'explore',
    name: 'Explore',
    claim: 'Widen the options, then cut them with rules.',
    screens: [
      {
        src: '/process/ai-native/03-explore.jpg',
        alt: 'A finished literature review answer with a citation card open, showing the passage the sentence rests on.',
        caption:
          'Every claim earns its citation. The card shows the venue, the citation count and the passage the sentence rests on, not only the title.',
      },
      {
        src: '/process/ai-native/03-explore-agents.jpg',
        alt: 'The agent gallery inside the prototype, listing research agents with the plan each one needs.',
        caption:
          'Agents where the model picker was. It is the control people already reach for to change how the assistant behaves.',
      },
    ],
    fed: [
      'Five principles, each one a cut: one door, show the work, every claim earns its citation, chat is for asking and canvas is for keeping, say what you cannot do.',
      "The real product's structure as raw material: the 3,400-agent gallery, the literature matrix with its extractable columns, the PDF reader's page pills.",
    ],
    rejected: [
      {
        what: 'A menu of tools as destinations.',
        why: 'One composer instead, and the trade-off is written down: a table-first reviewer may find chat slower, so Literature Review and Chat with PDF keep direct entries in the sidebar.',
      },
      {
        what: 'Numbered citation chips.',
        why: "Researchers recognise a paper by its author and year, so the pill reads 'Farquhar et al., 2024'. Numbered chips suit web pages.",
      },
      {
        what: 'A model picker.',
        why: 'Most people cannot choose between models and should not have to. They choose the job, so that slot holds agents.',
      },
      {
        what: 'Wall-of-text answers.',
        why: 'Answers are organised around ideas, with the papers cited inside each idea, the way a literature review is actually written.',
      },
    ],
    evidence: [
      "The product's own literature-review guide asks writers to organise sources around ideas, not around authors. That pattern came from their published advice, not from my taste.",
      'Each decision carries its cost in the case study: what gets slower, what gets hidden, what still needs a test.',
    ],
  },
  {
    n: '04',
    slug: 'prototype',
    name: 'Prototype',
    claim: 'Working software, not drawings.',
    screens: [
      {
        src: '/process/ai-native/04-prototype.jpg',
        alt: 'Chat with PDF: the paper open beside the conversation, each statement ending in a page pill.',
        caption:
          'Chat with PDF. The paper stays open beside the conversation, and every statement ends in a page pill that jumps to its sentence and highlights it.',
      },
    ],
    fed: [
      'The brief that it has to run: a working prototype with real papers and checked numbers, so each decision can be tried instead of imagined.',
      'The design tokens and the five patterns from Fig. 1, handed over as the build brief.',
      'Direction throughout. The case study credits the build honestly: an AI coding agent (Claude, on Vibecode) wrote the React and checked the demo content against primary sources, and I set the brief and directed the work.',
    ],
    rejected: [
      {
        what: 'Static screens and a tap-through walkthrough.',
        why: 'A picture cannot test timing, streaming, a failed search, a long run, or a phone. The prototype replaced a step-by-step tap-through that showed the same flow as stills.',
      },
      {
        what: 'Numbers that look measured but are not.',
        why: 'The demo counts are labelled scripted wherever they appear, and the papers and quotations behind them are real.',
      },
    ],
    evidence: [
      "It works from the keyboard with ChatGPT's shortcuts, respects reduced-motion settings, and reflows for a phone, where the canvas takes the full screen.",
      "Contrast measured in the browser, not assumed: the source system's tertiary grey measured 3.2:1 against white where small text needs 4.5:1, so that one token was strengthened in both themes. The foundations figure measures every text colour live.",
    ],
  },
  {
    n: '05',
    slug: 'validate',
    name: 'Validate',
    claim: 'Say what it cannot do, and what would prove it.',
    screens: [
      {
        src: '/process/ai-native/05-validate.jpg',
        alt: 'The limits and open questions page of the case study inside the prototype.',
        caption:
          'The limits page, inside the artifact: scripted answers, credits before a run, chat-first versus table-first, long runs, brand.',
      },
    ],
    fed: [
      'A limits review of the artifact: what is real, what is scripted, what nobody knows yet, and what would have to move for anyone to know it.',
    ],
    rejected: [
      {
        what: "Presenting the demo's counts as usage.",
        why: 'The counts are scripted, and the artifact says so on the page where they appear.',
      },
      {
        what: 'Burying the cost question.',
        why: "A sample request is priced at 24 to 217 credits against 100 a month on the basic plan. The concept tags plans but does not show cost before a run, so that is named as the first thing to design next.",
      },
    ],
    evidence: [
      "Papers, prices, credits and task limits are the product's own, checked against its public pages, and the case study says which page each came from.",
      'The measures list carries no numbers, because none exist yet: time from landing to a first cited answer, share of sessions that start in the composer, citation card opens read against reported errors, columns added per matrix, upgrades that begin from a plan tag.',
    ],
  },
];

const tries: [string, string][] = [
  ['Run a scripted demo', 'Literature Review, Chat with PDF, AI Writer: each runs the whole flow, so the state changes are real.'],
  ['Watch the work', 'Sources, steps and status appear while the agent runs, not after it finishes.'],
  ['Check a citation', 'Every claim opens the passage it came from. Nothing is asserted without evidence.'],
  ['Push a failure', 'Empty states, long runs and failed searches are designed, not skipped.'],
];

export default function AiNativeProcess() {
  return (
    <main className="anp">
      <ScrollReset />
      <header className="process-hero">
        <p className="eyebrow">AI-NATIVE DESIGN PROCESS · LIVE PROTOTYPE · NOT A DIAGRAM</p>
        <h1>The process, in a product you can use.</h1>
        <p className="lede">
          Discover, frame, explore, prototype, validate. Five moves, shown on the artifact instead of described in a diagram: a working AI research workspace with real papers, real citations and answers written in advance. Each move below carries the screen it produced, what I fed the agent, what I rejected and why, and the evidence I checked.
        </p>
        <div className="chips">
          <span>Concept prototype</span>
          <span>Real papers, scripted answers</span>
          <span>Not affiliated with any company</span>
          <span>Built with an AI coding agent, directed by me</span>
        </div>
      </header>

      <section className="anp-live" id="prototype">
        <div className="anp-bar">
          <p>LIVE PROTOTYPE · CLICK ANYTHING<span className="anp-hint"> · IT SCROLLS INSIDE</span></p>
          <a href="/prototype/" target="_blank" rel="noopener noreferrer">Open full screen ↗</a>
        </div>
        <div className="anp-frame">
          <iframe src="/prototype/" title="Interactive AI research workspace prototype by Ayodhya Mohanthy" loading="lazy" />
        </div>
        <p className="anp-note">
          Concept prototype, built from public information, with sample data. Not a client engagement. The demos run end to end; a question you type yourself returns a placeholder, because nothing here calls a live model. The reasoning behind every decision is inside it, under the chat named &quot;Case study: this redesign&quot;.
        </p>
      </section>

      <section className="anp-tries">
        {tries.map(([t, d], i) => (
          <article key={t}>
            <span>0{i + 1}</span>
            <h2>{t}</h2>
            <p>{d}</p>
          </article>
        ))}
      </section>

      <section className="anp-stages">
        <header>
          <p className="eyebrow">THE FIVE MOVES</p>
          <h2>What I fed it. What I rejected. What I checked.</h2>
          <p className="anp-lede">
            Every block below is about this prototype, and each claim is checkable in it. The screens are the artifact, captured as it runs.
          </p>
          <ol className="anp-jump">
            {moves.map((m) => (
              <li key={m.slug}>
                <a href={`#move-${m.slug}`}>
                  <span>{m.n}</span>
                  {m.name}
                </a>
              </li>
            ))}
          </ol>
        </header>
      </section>

      {moves.map((m) => (
        <section className="anp-move" id={`move-${m.slug}`} key={m.slug}>
          <div className="anp-move-head">
            <span>{m.n}</span>
            <div>
              <h3>{m.name}</h3>
              <p className="anp-move-claim">{m.claim}</p>
            </div>
          </div>
          <div className="anp-shots">
            {m.screens.map((s) => (
              <figure className="anp-shot" key={s.src}>
                <img src={s.src} alt={s.alt} loading="lazy" />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="anp-grid">
            <div>
              <h4>What I fed the agent</h4>
              <ul>
                {m.fed.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>What I rejected, and why</h4>
              <ul>
                {m.rejected.map((r) => (
                  <li key={r.what}>
                    <b>{r.what}</b> {r.why}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>The evidence I checked</h4>
              <ul>
                {m.evidence.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="principles">
        <h2>Rules I do not delegate.</h2>
        <div>
          <p><b>Source checking.</b> A fluent answer is not evidence.</p>
          <p><b>Direction choice.</b> More variants only help when the decision has a reason.</p>
          <p><b>Product taste.</b> Restraint, hierarchy and timing are judgment calls.</p>
          <p><b>Accountability.</b> I own what ships and how it affects people.</p>
        </div>
      </section>

      <section className="anp-next">
        <p className="eyebrow">GO DEEPER</p>
        <div>
          <Link href="/process">The manual · ten steps from a brief to shipped ↗</Link>
          <Link href="/process/in-practice">The same process, run end to end on Skipwait ↗</Link>
          <Link href="/agentic-work">Every agentic and AI-native project ↗</Link>
        </div>
      </section>
    </main>
  );
}
