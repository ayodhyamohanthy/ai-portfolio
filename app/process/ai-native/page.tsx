import Link from 'next/link';
import ScrollReset from './ScrollReset';

export const metadata = {
  title: 'The AI-native design process, in a working prototype | Ayodhya Mohanthy',
  description: 'My AI-native design process shown as a live prototype you can click: one composer, agents that show their work, citations that open the evidence they quote.',
};

const stages: [string, string, string, string][] = [
  ['Discover', 'AI clusters research and retrieves patterns.', 'I verify sources, separate signal from repetition, and decide what is trustworthy.', 'The library, the paper table and the source chip on every answer.'],
  ['Frame', 'AI generates competing problem frames.', 'I choose the frame that connects user behaviour to the business constraint.', 'One composer instead of a tool menu, because the frame was one input, many tools.'],
  ['Explore', 'AI widens the option space.', 'I set principles, reject weak patterns and select a direction deliberately.', 'Three agent modes and the plan card, kept from dozens of variants.'],
  ['Prototype', 'AI accelerates variants and working prototypes.', 'I decide what the prototype must prove and preserve interaction quality.', 'This artifact. It runs, it is not a mockup, and it works on a phone.'],
  ['Validate', 'AI helps synthesize evidence.', 'I inspect contradictions, resist false certainty and own the final recommendation.', 'The limits panel and the labelled estimates, wherever the evidence ran out.'],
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
        <p className="eyebrow">AI-NATIVE DESIGN PROCESS · LIVE PROTOTYPE</p>
        <h1>The process, in a prototype you can use.</h1>
        <p className="lede">Most process pages are diagrams. This one is a product. Below is an AI research workspace I designed and built end to end with the five moves on this page, so you can judge the process by using the artifact instead of reading about it.</p>
        <div className="chips"><span>Concept prototype</span><span>Sample data</span><span>Not affiliated with any company</span><span>Built with agents · decided by me</span></div>
      </header>

      <section className="anp-live" id="prototype">
        <div className="anp-bar">
          <p>LIVE PROTOTYPE · CLICK ANYTHING<span className="anp-hint"> · IT SCROLLS INSIDE</span></p>
          <a href="/prototype/" target="_blank" rel="noopener noreferrer">Open full screen ↗</a>
        </div>
        <div className="anp-frame">
          <iframe src="/prototype/" title="Interactive AI research workspace prototype by Ayodhya Mohanthy" loading="lazy" />
        </div>
        <p className="anp-note">Concept prototype, built from public information, with sample data. Not a client engagement. The demos run end to end; a question you type yourself returns a placeholder, because nothing here calls a live model.</p>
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
          <h2>What the agent does. What I decide.</h2>
        </header>
        {stages.map(([name, ai, mine, where], i) => (
          <article key={name}>
            <span>0{i + 1}</span>
            <h3>{name}</h3>
            <div><p className="eyebrow">AI CONTRIBUTION</p><p>{ai}</p></div>
            <div><p className="eyebrow">MY RESPONSIBILITY</p><p>{mine}</p></div>
            <div className="anp-where"><p className="eyebrow">IN THE PROTOTYPE</p><p>{where}</p></div>
          </article>
        ))}
      </section>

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
