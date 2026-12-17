'use client';
import {useEffect, useState} from 'react';

/* The landing opens on this: the artifact itself, running, filling the first
   screen under the line that says whose it is. The frame mounts on load
   because an interviewer must see it live without a click; the caption says
   whose work it is and where the full-screen route lives. */
export default function HomePrototypeTwo() {
  const [ready, setReady] = useState(false);

  /* Fade the frame in once it has painted, and never leave it invisible if
     the load event is missed (it can fire before hydration attaches). */
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 400);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <section className="home-proto2" id="houzecheck" aria-label="Houzecheck survey concept prototype">
      <div className="hp2-cap">
        <p>
          <b>Live prototype</b>
          <span className="hp2-full">
            {' '}
            — a RICS home survey guide I designed and built for Houzecheck. Concept, sample data,
            not affiliated.
          </span>
          <span className="hp2-short"> — Houzecheck survey guide</span>
        </p>
        <div>
          <a href="/houzecheck">What it is ↗</a>
          <a href="/prototype/houzecheck/" target="_blank" rel="noopener noreferrer">
            Open full screen ↗
          </a>
        </div>
      </div>
      <div className={ready ? 'hp2-frame is-ready' : 'hp2-frame'}>
        <iframe
          src="/prototype/houzecheck/"
          title="Houzecheck survey concept prototype by Ayodhya Mohanthy"
          loading="eager"
          onLoad={() => window.setTimeout(() => setReady(true), 120)}
        />
      </div>
    </section>
  );
}
