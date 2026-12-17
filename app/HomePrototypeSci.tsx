'use client';
import {useEffect, useRef, useState} from 'react';

/* Second screen of the landing: the SciSpace case, with its own prototype
   running in place and a control that opens it on its own tab. The frame is
   mounted only when the block comes near the viewport, because this prototype
   is a whole application and should not delay the first screen. */
export default function HomePrototypeSci() {
  const box = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || live) return;
    if (!('IntersectionObserver' in window)) {
      setLive(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          setLive(true);
        }
      },
      {threshold: 0.25}
    );
    io.observe(el);
    return () => io.disconnect();
  }, [live]);

  return (
    <section className="sci-block" id="scispace" aria-label="SciSpace concept prototype">
      <div className="sci-cap">
        <div>
          <p className="sci-eyebrow">CASE · SCISPACE · CONCEPT, NOT AFFILIATED</p>
          <h2>SciSpace: the whole case, research and decisions included.</h2>
          <p className="sci-line">
            Every screen, the competitor and review research behind it, the six fixes and the
            working prototype it ends on. Built from public material and labelled where it is a
            concept.
          </p>
        </div>
        <div className="sci-actions">
          <a className="hp2-quiet" href="/work/scispace/visual">
            Read the case ↗
          </a>
          <a className="proto-cta" href="/prototype/" target="_blank" rel="noopener noreferrer">
            Click for interactive prototype ↗
          </a>
        </div>
      </div>
      <div className="hp2-frame sci-frame" ref={box}>
        {live ? (
          <iframe
            src="/prototype/"
            title="SciSpace research workspace concept prototype by Ayodhya Mohanthy"
          />
        ) : (
          <p className="hp2-placeholder">The SciSpace prototype loads here as you reach it.</p>
        )}
        <a
          className="frame-hit"
          href="/prototype/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the SciSpace prototype in a new tab"
        />
        <span className="hp2-fade" aria-hidden="true" />
        <a className="frame-pill" href="/prototype/" target="_blank" rel="noopener noreferrer">
          Click to open full interactive prototype
        </a>
      </div>
      <a className="scroll-cue" href="#cases" aria-label="Next: the case covers">
        <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
          <path d="M7 1.5v10M2.4 7.2 7 11.9l4.6-4.7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
