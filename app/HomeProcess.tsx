'use client';
import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';

const moves: [string, string, string][] = [
  ['01', 'Discover', '21 real papers, metadata checked against OpenAlex'],
  ['02', 'Frame', 'One composer in place of a menu of tools'],
  ['03', 'Explore', 'Citations that quote their passage; agents where the model picker was'],
  ['04', 'Prototype', 'Running code, not drawings'],
  ['05', 'Validate', 'The limits and open questions, stated inside the artifact'],
];

/* The prototype autofocuses its composer, which drags the host page down to the
   frame on load. Mount it only when the reader is near it, and put the page back
   where they left it unless they have scrolled themselves. */
export default function HomeProcess() {
  const box = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [phone, setPhone] = useState(false);

  /* On a phone the app's own layout does not fit a narrow column without
     clipping, so phones get a full-width render of the artifact that opens it
     properly instead of a squeezed frame. */
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 700px)');
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el || live) return;
    if (!('IntersectionObserver' in window)) {
      setLive(true);
      return;
    }
    /* Wait until the section is properly on screen and any scroll to it has
       settled, so loading the frame cannot interrupt the jump. */
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          timer = window.setTimeout(() => setLive(true), 450);
        }
      },
      {threshold: 0.35}
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [live]);

  useEffect(() => {
    if (!live) return;
    let moved = false;
    const mark = () => {
      moved = true;
    };
    /* A click on the section's own nav chip scrolls the page here on purpose, so
       pointer and mouse presses count as the reader moving too. */
    const events: [string, AddEventListenerOptions][] = [
      ['wheel', {passive: true}],
      ['touchstart', {passive: true}],
      ['pointerdown', {passive: true}],
      ['mousedown', {passive: true}],
      ['keydown', {}],
    ];
    events.forEach(([name, opts]) => window.addEventListener(name, mark, opts));
    const y = window.scrollY;
    const timers = [180, 650, 1300, 2200].map((ms) =>
      window.setTimeout(() => {
        if (!moved && Math.abs(window.scrollY - y) > 24) window.scrollTo(0, y);
      }, ms)
    );
    return () => {
      timers.forEach(clearTimeout);
      events.forEach(([name, opts]) => window.removeEventListener(name, mark, opts));
    };
  }, [live]);

  return (
    <section className="home-process" id="ai-native-process" data-rv>
      <p className="hp-eyebrow">THE AI-NATIVE DESIGN PROCESS · LIVE PROTOTYPE, NOT A DIAGRAM</p>
      <h2>Five moves, in a product you can click.</h2>
      <p className="hp-lede">
        Discover, frame, explore, prototype, validate. This is how I design AI products, shown on one artifact instead of described in a diagram: a working AI research workspace with real papers, real citations and answers written in advance, built by an AI coding agent under my direction. Click a demo inside the frame, then open a citation and read the passage it rests on.
      </p>
      <p style={{display:"flex",gap:16,flexWrap:"wrap",alignItems:"center",margin:"0 0 16px"}}>
        <a href="/prototype/" target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:8,background:"#111",color:"#fff",padding:"13px 22px",borderRadius:999,fontWeight:600,fontSize:15,textDecoration:"none",border:"1px solid #111"}}>Open the prototype full screen ↗</a>
        <Link href="/process/ai-native">What each move produced ↗</Link>
      </p>
      <div className="hp-frame" ref={box}>
        <div className="hp-bar">
          <p>LIVE PROTOTYPE · CLICK A DEMO<span className="hp-hint"> · THEN OPEN A CITATION</span></p>
          <a href="/prototype/" target="_blank" rel="noopener noreferrer">Full screen ↗</a>
        </div>
        {phone ? (
          <div className="hp-phone">
            <a href="/prototype/" target="_blank" rel="noopener noreferrer">
              <img
                src="/process/ai-native/phone-answer.jpg"
                alt="The prototype at phone width: a literature review answer with its citation pill and the run's counts."
              />
            </a>
            <p>The prototype on a phone, mid-run: a cited answer with the counts behind it. <a href="/prototype/" target="_blank" rel="noopener noreferrer">Open full screen ↗</a></p>
          </div>
        ) : live ? (
          <iframe src="/prototype/" title="Interactive AI research workspace prototype by Ayodhya Mohanthy" />
        ) : (
          <a className="hp-poster" href="/process/ai-native">
            <img src="/process/ai-native/02-frame.jpg" alt="The prototype's composer: one input with the research tools as chips beneath it." />
            <span>Loading the live prototype</span>
          </a>
        )}
      </div>
      <ol className="hp-moves">
        {moves.map(([n, name, what]) => (
          <li key={n}>
            <span>{n}</span>
            <b>{name}</b>
            <p>{what}</p>
          </li>
        ))}
      </ol>
      <Link className="hp-cta" href="/process/ai-native">
        The whole process, move by move: the screen each move produced, what I fed the agent, what I rejected, and the evidence I checked <i>↗</i>
      </Link>
    </section>
  );
}
