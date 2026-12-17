'use client';

/* The landing opens on this: the artifact itself, running, filling the first
   screen under the line that says whose it is. The frame mounts on load
   because an interviewer must see it live without a click; the control beside
   the caption opens the same prototype on its own, in a new tab.

   The frame fades in through CSS alone (see .hp2-frame iframe). It used to
   wait on a JS timer, which left the prototype invisible in a background tab
   where timers are throttled; a screener must never meet a blank frame. */
export default function HomePrototypeTwo() {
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
          <span className="hp2-short"> — Houzecheck</span>
        </p>
        <div className="hp2-actions">
          <a className="hp2-quiet" href="/houzecheck">
            What it is ↗
          </a>
        </div>
      </div>
      <div className="hp2-frame">
        <iframe
          src="/prototype/houzecheck/"
          title="Houzecheck survey concept prototype by Ayodhya Mohanthy"
          loading="eager"
        />
        <a
          className="frame-hit"
          href="/prototype/houzecheck/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the Houzecheck prototype in a new tab"
        />
        <span className="hp2-fade" aria-hidden="true" />
        <a
          className="frame-pill"
          href="/prototype/houzecheck/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Click to open full interactive prototype
        </a>
      </div>
      <a
        className="scroll-cue"
        href="#cases"
        aria-label="Next: the case covers"
        onClick={(e) => {
          const target = document.getElementById('cases');
          if (!target) return;
          e.preventDefault();
          const top = Math.round(target.getBoundingClientRect().top + window.scrollY);
          window.scrollTo({top, behavior: 'instant' as ScrollBehavior});
        }}
      >
        <svg viewBox="0 0 14 14" aria-hidden="true" focusable="false">
          <path d="M7 1.5v10M2.4 7.2 7 11.9l4.6-4.7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
