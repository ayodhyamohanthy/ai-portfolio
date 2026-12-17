'use client';
import {useEffect} from 'react';

/* The landing is a sequence: Houzecheck, SciSpace, then one published case per
   screenful. Each block starts at a screen boundary, so a step of the scroll
   brings the next one whole. This only finishes a stop the reader was already
   close to (within about a quarter of a screen) and never inside the process
   record or the footer, so nothing below becomes hard to reach. */
export default function ScrollSteps() {
  useEffect(() => {
    if (!('onscrollend' in window)) return;
    const sel = '.landing-first,.sci-block,.home-process,.selected-studies,.selected-card';
    let timer = 0;
    const finish = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const cards = [...document.querySelectorAll<HTMLElement>('.selected-card')];
        const last = cards[cards.length - 1];
        if (!last) return;
        const lastBox = last.getBoundingClientRect();
        const regionEnd = lastBox.bottom + window.scrollY;
        const y = window.scrollY;
        if (y >= regionEnd) return;
        const tops = [...document.querySelectorAll<HTMLElement>(sel)]
          .map((el) => Math.round(el.getBoundingClientRect().top + y))
          .filter((v) => v >= 0)
          .sort((a, b) => a - b);
        if (!tops.length) return;
        const near = tops.reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a), tops[0]);
        const delta = near - y;
        if (Math.abs(delta) > 10 && Math.abs(delta) < window.innerHeight * 0.35) {
          window.scrollTo({top: near, behavior: 'smooth'});
        }
      }, 140);
    };
    window.addEventListener('scrollend', finish);
    return () => {
      window.removeEventListener('scrollend', finish);
      window.clearTimeout(timer);
    };
  }, []);
  return null;
}
