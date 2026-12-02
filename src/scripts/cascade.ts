// Cascade effect for lists of cards (Services and Case Studies pages).
//
// Markup: a container with [data-cascade] holding cards with class "cascade" and style="--i:<index>".
// 1. Each card slides up and fades in the first time it reaches the screen.
// 2. On larger screens the cards are position: sticky (CSS), so each new card stacks over the last.
//    Cards taller than the screen stick once their bottom is in view, so they are read in full first.
//    The card underneath eases back (--cover 0..1) and its demo pauses when buried.
// With "reduce motion" on, nothing moves.

export function initCascade(selector = '[data-cascade]') {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll<HTMLElement>(selector).forEach((list) => {
    const all = [...list.querySelectorAll<HTMLElement>('.cascade')];
    const shown = () => all.filter((c) => !c.hidden);
    const line = () => window.innerHeight * 0.88;

    // 1. Slide in
    let waiting = all.filter((c) => c.getBoundingClientRect().top > line());
    waiting.forEach((c) => c.classList.add('pending'));
    const enter = () => {
      if (!waiting.length) return;
      waiting = waiting.filter((el) => {
        if (el.hidden) return true;
        if (el.getBoundingClientRect().top - 48 > line()) return true; // still below (sits 48px low while waiting)
        el.classList.add('entered');
        void el.offsetWidth; // start the transition from the waiting position
        el.classList.remove('pending');
        el.addEventListener('transitionend', () => el.classList.add('settled'), { once: true });
        return false;
      });
    };

    // 2. Sticky positions for tall cards
    const header = () => {
      const h = document.querySelector<HTMLElement>('.site-header');
      return h && getComputedStyle(h).position === 'sticky' ? h.getBoundingClientRect().height : 0;
    };
    const place = () => {
      const phone = window.matchMedia('(max-width: 640px)').matches; // phones: tighter stack offsets
      const top = header() + (phone ? 10 : 22);
      shown().forEach((c, i) => {
        const ideal = top + i * (phone ? 10 : 16);
        const fit = window.innerHeight - c.offsetHeight - 24; // so a tall card's bottom is visible when it sticks
        c.style.setProperty('--stick', `${Math.min(ideal, fit)}px`);
      });
    };

    // 3. Ease back the card underneath
    let ticking = false;
    const cover = () => {
      ticking = false;
      const cards = shown();
      all.forEach((c) => { if (c.hidden) { c.style.setProperty('--cover', '0'); c.classList.remove('buried'); } });
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next || getComputedStyle(c).position !== 'sticky') {
          c.style.setProperty('--cover', '0');
          c.classList.remove('buried');
          return;
        }
        const a = c.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const overlap = Math.min(1, Math.max(0, (a.bottom - b.top) / Math.min(a.height, window.innerHeight)));
        c.style.setProperty('--cover', overlap.toFixed(3));
        c.classList.toggle('buried', overlap > 0.85);
      });
    };
    const onScroll = () => {
      enter();
      if (!ticking) { ticking = true; requestAnimationFrame(cover); }
    };
    const onResize = () => { place(); onScroll(); };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    list.addEventListener('cascade:refresh', onResize); // fire after showing or hiding cards (e.g. a filter)
    place();
    cover();
  });
}
