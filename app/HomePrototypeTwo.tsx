'use client';

/* The landing opens on this: the artifact itself, running, filling the first
   screen under the line that says whose it is. The frame mounts on load
   because an interviewer must see it live without a click; the caption says
   whose work it is and where the full-screen route lives.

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
          <span className="hp2-short"> — Houzecheck survey guide</span>
        </p>
        <div>
          <a href="/houzecheck">What it is ↗</a>
          <a href="/prototype/houzecheck/" target="_blank" rel="noopener noreferrer">
            Open full screen ↗
          </a>
        </div>
      </div>
      <div className="hp2-frame">
        <iframe
          src="/prototype/houzecheck/"
          title="Houzecheck survey concept prototype by Ayodhya Mohanthy"
          loading="eager"
        />
      </div>
    </section>
  );
}
