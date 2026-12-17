'use client';
import {useEffect, useRef, useState} from 'react';

/* Prototype 02 sits on the landing under the first prototype, the same way:
   the artifact itself filling the screen, with the full-screen route still
   there. The frame only mounts as the reader approaches it, so the landing
   keeps a light first paint and the section never shows a dead frame: until
   it mounts the placeholder carries the same label and the same link. */
export default function HomePrototypeTwo() {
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
      {rootMargin: '600px'}
    );
    io.observe(el);
    return () => io.disconnect();
  }, [live]);

  return (
    <section className="home-proto2" id="houzecheck" aria-label="Houzecheck survey concept prototype">
      <div className="hp2-bar">
        <p>PROTOTYPE 02 · CONCEPT · SAMPLE DATA · NOT AFFILIATED WITH HOUZECHECK</p>
        <div>
          <a href="/houzecheck">What it is ↗</a>
          <a href="/prototype/houzecheck/" target="_blank" rel="noopener noreferrer">
            Open full screen ↗
          </a>
        </div>
      </div>
      <div className="hp2-frame" ref={box}>
        {live ? (
          <iframe
            src="/prototype/houzecheck/"
            title="Houzecheck survey concept prototype by Ayodhya Mohanthy"
          />
        ) : (
          <div className="hp2-placeholder">
            <span>Houzecheck: choosing a home survey, from the buyer&apos;s side.</span>
            <a href="/prototype/houzecheck/">Open it full screen ↗</a>
          </div>
        )}
      </div>
    </section>
  );
}
