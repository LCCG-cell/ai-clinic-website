// Behaviour for the blog post "Claude AI: make it or break it":
//  - types business questions into the "Assistant" window (recreates the intro video)
//  - fades sections in as they scroll into view
//  - plays each demo video only while it's on screen
// With "reduce motion" switched on, everything is shown still instead.
(function () {
  var root = document.querySelector('.cc-ai');
  if (!root) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canObserve = 'IntersectionObserver' in window;

  // 1. Typing assistant
  var typed = root.querySelector('.assist-q .typed');
  var phrases = [
    'polish this proposal?',
    'reply to this complaint?',
    'chase an unpaid invoice?',
    'summarise this contract?',
    'build a cash flow formula?',
    'write a job ad?',
    'answer this customer FAQ?',
  ];
  if (typed && !reduce) {
    var p = 0, i = 0, deleting = false;
    var step = function () {
      var word = phrases[p];
      if (!deleting) {
        i++;
        typed.textContent = word.slice(0, i);
        if (i === word.length) { deleting = true; return setTimeout(step, 1800); }
        return setTimeout(step, 55 + Math.random() * 60);
      }
      i--;
      typed.textContent = word.slice(0, i);
      if (i === 0) { deleting = false; p = (p + 1) % phrases.length; return setTimeout(step, 350); }
      setTimeout(step, 28);
    };
    typed.textContent = '';
    setTimeout(step, 600);
  }

  // 2. Fade in on scroll
  if (!reduce && canObserve) {
    document.documentElement.classList.add('cc-anim');
    var fader = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); fader.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    root.querySelectorAll('.fade').forEach(function (el) { fader.observe(el); });
  }

  // 3. Demo videos: play while visible, pause when scrolled away
  var vids = root.querySelectorAll('video');
  if (reduce) {
    vids.forEach(function (v) { v.controls = true; });
  } else if (canObserve) {
    var player = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () { v.controls = true; }); }
        else v.pause();
      });
    }, { threshold: 0.25 });
    vids.forEach(function (v) { player.observe(v); });
  } else {
    vids.forEach(function (v) { v.autoplay = true; v.play && v.play(); });
  }
})();
