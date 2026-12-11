'use client';
import { useEffect } from 'react';

/* The embedded prototype autofocuses its composer, which drags the host page
   down to the frame on load. Put the reader back at the top unless they have
   already scrolled themselves. */
export default function ScrollReset() {
  useEffect(() => {
    let moved = false;
    const mark = () => { moved = true; };
    window.addEventListener('wheel', mark, { passive: true });
    window.addEventListener('touchstart', mark, { passive: true });
    window.addEventListener('keydown', mark);
    const reset = () => { if (!moved) window.scrollTo(0, 0); };
    const timers = [200, 700, 1400, 2400].map((ms) => window.setTimeout(reset, ms));
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('wheel', mark);
      window.removeEventListener('touchstart', mark);
      window.removeEventListener('keydown', mark);
    };
  }, []);
  return null;
}
