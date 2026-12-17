'use client';
import {useRef} from 'react';

/* The landing opens on this: the artifact itself, running, filling the first
   screen under the one line that says whose it is. The frame mounts on load
   because it is the first thing an interviewer sees, so it has to be live
   without a click; the full-screen route stays for the deep look. */
export default function HomePrototypeTwo() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <section className="home-proto2" id="houzecheck" aria-label="Houzecheck survey concept prototype">
      <div className="hp2-bar">
        <p>LIVE PROTOTYPE · HOUZECHECK · CONCEPT, SAMPLE DATA, NOT AFFILIATED</p>
        <div>
          <a href="/houzecheck">What it is ↗</a>
          <a href="/prototype/houzecheck/" target="_blank" rel="noopener noreferrer">
            Open full screen ↗
          </a>
        </div>
      </div>
      <div className="hp2-frame" ref={box}>
        <iframe
          src="/prototype/houzecheck/"
          title="Houzecheck survey concept prototype by Ayodhya Mohanthy"
          loading="eager"
        />
      </div>
    </section>
  );
}
