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
    <section className="home-proto2" id="home-surveying" aria-label="Home surveying concept prototype">
      <div className="hp2-cap">
        <p>
          <b>Live prototype</b>
          <span className="hp2-full">
            {' '}
            — a RICS home survey guide concept I designed and built. Concept, sample data,
            independent of any provider.
          </span>
          <span className="hp2-short"> — Home surveying</span>
        </p>
        <div className="hp2-actions">
          <a className="hp2-quiet" href="/home-surveying">
            What it is ↗
          </a>
          <a className="hp2-open" href="/prototype/home-surveying/" target="_blank" rel="noopener noreferrer">
            Open full screen ↗
          </a>
        </div>
      </div>
      <div className="hp2-frame">
        <iframe
          src="/prototype/home-surveying/"
          title="Home surveying concept prototype by Ayodhya Mohanthy"
          loading="eager"
        />
        <a
          className="frame-hit"
          href="/prototype/home-surveying/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the home surveying prototype in a new tab"
        />
      </div>
    </section>
  );
}
