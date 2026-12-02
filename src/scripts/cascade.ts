// Cascade effect for lists of cards (Services and Case Studies pages).
//
// Markup: a container with [data-cascade] holding cards with class "cascade" and style="--i:<index>".
//
// Desktop / tablet (wider than 640px):
//   1. Each card slides up and fades in the first time it reaches the screen.
//   2. On larger screens the cards are position: sticky (CSS), so each new card stacks over the last.
//      Cards taller than the screen stick once their bottom is in view, so they are read in full first.
//      The card underneath eases back (--cover 0..1) and its demo pauses when buried.
//
// Phones (640px and narrower): the list becomes a swipeable deck. Only one card's height is on the
//   page; the rest are swiped through sideways. The next cards peek out from behind the current
//   one like a fanned stack, with a counter, arrows and dots underneath.
//
// With "reduce motion" on, nothing animates (the phone deck still swipes, just without the fanning).

const PHONE = '(max-width: 640px)';

export function initCascade(selector = '[data-cascade]') {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = window.matchMedia(PHONE);
  document.querySelectorAll<HTMLElement>(selector).forEach((list) => {
    initDeck(list, phone, reduce);
    if (!reduce) initStack(list, phone);
  });
}

/* ── Desktop: slide in + sticky stack ─────────────────────────── */
function initStack(list: HTMLElement, phone: MediaQueryList) {
  const all = [...list.querySelectorAll<HTMLElement>('.cascade')];
  const shown = () => all.filter((c) => !c.hidden);
  const line = () => window.innerHeight * 0.88;

  // 1. Slide in (not on phones, where the deck handles it)
  let waiting = phone.matches ? [] : all.filter((c) => c.getBoundingClientRect().top > line());
  waiting.forEach((c) => c.classList.add('pending'));
  const enter = () => {
    if (!waiting.length) return;
    if (phone.matches) { waiting.forEach((c) => c.classList.remove('pending')); waiting = []; return; }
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
    const top = header() + 22;
    shown().forEach((c, i) => {
      const ideal = top + i * 16;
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
      if (phone.matches || !next || getComputedStyle(c).position !== 'sticky') {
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
}

/* ── Phones: swipeable fanned deck ────────────────────────────── */
function initDeck(list: HTMLElement, phone: MediaQueryList, reduce: boolean) {
  const all = [...list.querySelectorAll<HTMLElement>('.cascade')];
  const shown = () => all.filter((c) => !c.hidden);
  const label = list.dataset.deckLabel || 'item';

  // Controls under the deck (hidden on larger screens by CSS)
  const nav = document.createElement('div');
  nav.className = 'deck-nav';
  nav.innerHTML = `
    <button type="button" class="deck-prev" aria-label="Previous ${label}">‹</button>
    <div class="deck-mid">
      <span class="deck-count" aria-live="polite"></span>
      <span class="deck-dots" aria-hidden="true"></span>
    </div>
    <button type="button" class="deck-next" aria-label="Next ${label}">›</button>
    <span class="deck-hint" aria-hidden="true">Swipe for more</span>`;
  list.after(nav);
  const count = nav.querySelector<HTMLElement>('.deck-count')!;
  const dots = nav.querySelector<HTMLElement>('.deck-dots')!;
  const prev = nav.querySelector<HTMLButtonElement>('.deck-prev')!;
  const next = nav.querySelector<HTMLButtonElement>('.deck-next')!;

  let current = -1;
  // Swipe state: the card a swipe started from (or a move is heading to) and its scroll position
  let startIndex = 0;
  let startLeft = 0;
  const buildDots = () => {
    dots.innerHTML = shown().map(() => '<i></i>').join('');
    current = -1;
  };

  const centreOf = (c: HTMLElement) => c.offsetLeft + c.offsetWidth / 2;
  let movingUntil = 0; // while an arrow/snap move animates, don't let the swipe-settle logic interrupt it
  const goTo = (i: number, smooth = true) => {
    const cards = shown();
    const c = cards[Math.max(0, Math.min(cards.length - 1, i))];
    if (!c) return;
    const animate = smooth && !reduce;
    startIndex = cards.indexOf(c);
    startLeft = centreOf(c) - list.clientWidth / 2;
    movingUntil = animate ? performance.now() + 2500 : 0; // generous: slow phones can take a while
    list.scrollTo({ left: startLeft, behavior: animate ? 'smooth' : 'auto' });
  };

  let ticking = false;
  const update = () => {
    ticking = false;
    const cards = shown();
    if (!phone.matches) {
      all.forEach((c) => { c.style.removeProperty('transform'); c.style.removeProperty('opacity'); c.style.removeProperty('z-index'); });
      return;
    }
    const mid = list.scrollLeft + list.clientWidth / 2;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 12;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((c, i) => {
      const d = (centreOf(c) - mid) / c.offsetWidth; // 0 = centred, 1 = one card to the right
      if (Math.abs(d) < bestDist) { bestDist = Math.abs(d); best = i; }
      if (reduce) return;
      // Fan: cards to the right tuck in behind the current one; cards already passed shrink and fade
      const ad = Math.min(Math.abs(d), 3);
      // (each card behind sits 30px further right, so a strip of it shows past the one in front)
      const tx = d > 0 ? -d * (c.offsetWidth + gap) + Math.min(d, 3) * 30 : 0;
      const scale = d > 0 ? 1 - ad * 0.06 : 1 - ad * 0.1;
      const op = d > 0 ? (d > 2.6 ? 0 : 1) : Math.max(0, 1 - ad * 0.9);
      c.style.transform = `translateX(${tx.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      c.style.opacity = op.toFixed(3);
      c.style.zIndex = String(100 - Math.round(ad * 10) - (d < 0 ? 50 : 0));
    });
    if (best !== current) {
      current = best;
      count.textContent = `${best + 1} / ${cards.length}`;
      [...dots.children].forEach((dot, i) => dot.classList.toggle('on', i === best));
      prev.disabled = best === 0;
      next.disabled = best === cards.length - 1;
    }
  };
  // Snapping: when a swipe ends, settle on the nearest card, moving at most one card per swipe
  let touching = false;
  let settle: number | undefined;
  const snap = () => {
    if (touching || !phone.matches) return;
    if (performance.now() < movingUntil && Math.abs(list.scrollLeft - startLeft) > 2) {
      settle = window.setTimeout(snap, 150); // still on its way: check again shortly
      return;
    }
    const nearest = (() => {
      const mid = list.scrollLeft + list.clientWidth / 2;
      let best = 0, dist = Infinity;
      shown().forEach((c, i) => { const d = Math.abs(centreOf(c) - mid); if (d < dist) { dist = d; best = i; } });
      return best;
    })();
    const dir = Math.sign(list.scrollLeft - startLeft);
    const target = dir === 0 ? nearest : Math.max(startIndex - 1, Math.min(startIndex + 1, nearest === startIndex && Math.abs(list.scrollLeft - startLeft) > 40 ? startIndex + dir : nearest));
    const c = shown()[target];
    if (c && Math.abs(centreOf(c) - list.clientWidth / 2 - list.scrollLeft) > 2) goTo(target);
    startIndex = target;
    startLeft = c ? centreOf(c) - list.clientWidth / 2 : list.scrollLeft;
  };
  list.addEventListener('touchstart', () => { touching = true; movingUntil = 0; clearTimeout(settle); startIndex = current; startLeft = list.scrollLeft; }, { passive: true });
  list.addEventListener('touchend', () => { touching = false; clearTimeout(settle); settle = window.setTimeout(snap, 120); }, { passive: true });

  const onScroll = () => {
    if (list.scrollLeft > 8) nav.classList.add('swiped');
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
    clearTimeout(settle);
    settle = window.setTimeout(snap, 140);
  };

  // Arrows count from where the deck is heading, so quick double taps move two cards
  const step = (by: number) => goTo((performance.now() < movingUntil ? startIndex : current) + by);
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  list.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  phone.addEventListener?.('change', () => { buildDots(); update(); });
  list.addEventListener('cascade:refresh', () => { buildDots(); list.scrollLeft = 0; update(); });

  // Links like /services/#dashboards open the deck on that card
  const openHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? all.find((c) => c.id === id) : undefined;
    if (target && phone.matches) {
      goTo(shown().indexOf(target), false);
      list.scrollIntoView({ block: 'start' });
    }
  };
  window.addEventListener('hashchange', openHash);

  buildDots();
  update();
  requestAnimationFrame(() => { openHash(); update(); });
  // The browser's own jump to #card can run after this script on a slow load; re-apply once loaded
  const reapply = () => { openHash(); setTimeout(openHash, 400); };
  if (document.readyState === 'complete') setTimeout(openHash, 400);
  else window.addEventListener('load', reapply, { once: true });
}
