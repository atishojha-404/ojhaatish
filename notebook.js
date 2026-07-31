/* ============================================================
   Field Notebook — behaviour
   Three independent concerns, no shared mutable state but the DOM:
   theme, motion (reveal + trail), terminal overlay.
   ============================================================ */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- theme ---------------------------------------- */

  function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById('theme-toggle');
    var stored = null;

    try { stored = localStorage.getItem('theme'); } catch (e) { stored = null; }

    var prefersDark = window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (stored === 'day' || stored === 'night')
      ? stored
      : (prefersDark ? 'night' : 'day');

    apply(theme);

    if (!btn) { return; }
    btn.addEventListener('click', function () {
      theme = (theme === 'night') ? 'day' : 'night';
      apply(theme);
      try { localStorage.setItem('theme', theme); } catch (e) { /* in-memory only */ }
    });

    function apply(next) {
      root.setAttribute('data-theme', next);
      if (!btn) { return; }
      var isNight = next === 'night';
      btn.setAttribute('aria-pressed', String(isNight));
      btn.setAttribute('aria-label', isNight ? 'Switch to day theme' : 'Switch to night theme');
      btn.querySelector('.icon-btn__glyph').textContent = isNight ? '☀' : '☾';
    }
  }

  /* ---------- reveal, trail draw, nav shadow ---------------- */

  function initMotion() {
    var reduced = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var nav = document.querySelector('.nav');
    var walked = document.getElementById('trail-walked');
    var contours = document.querySelector('.texture-contours');

    var targets = document.querySelectorAll('[data-reveal]');
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-revealed'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
      targets.forEach(function (el) { io.observe(el); });
    }

    var ticking = false;
    function onScroll() {
      if (ticking) { return; }
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY;
        var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        var progress = Math.min(1, Math.max(0, y / max));

        if (nav) { nav.classList.toggle('is-stuck', y > 12); }
        if (walked && !reduced) { walked.style.strokeDashoffset = String(1 - progress); }
        if (contours && !reduced) {
          contours.style.transform = 'translate3d(0,' + (-progress * 42).toFixed(2) + 'px,0)';
        }
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- terminal overlay ------------------------------ */

  function initTerminal() {
    var overlay = document.getElementById('terminal-overlay');
    var slot = document.getElementById('terminal-slot');
    if (!overlay || !slot) { return; }

    var frame = null;
    var lastOpener = null;

    function build() {
      frame = document.createElement('iframe');
      frame.className = 'term__frame';
      frame.title = 'Terminal';
      frame.src = 'terminal.html';
      slot.appendChild(frame);

      var loaded = false;
      frame.addEventListener('load', function () {
        loaded = true;
        // Key events inside the iframe never reach this document, so Esc would
        // be dead the moment the terminal takes focus. Same origin, so listen
        // in there too. Backtick is deliberately left alone — inside the
        // terminal it is a character you may want to type.
        try {
          frame.contentDocument.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { close(); }
          }, true);
        } catch (err) { /* cross-origin: close button and `gui` still work */ }
      });
      window.setTimeout(function () {
        if (loaded) { return; }
        slot.innerHTML =
          '<p class="term__fallback">The terminal could not load here. ' +
          '<a href="terminal.html">Open it in its own tab</a>.</p>';
      }, 4000);
    }

    function open(opener) {
      if (!overlay.hidden) { return; }
      lastOpener = opener || null;
      if (!frame) { build(); }
      overlay.hidden = false;
      document.body.classList.add('is-locked');
      window.requestAnimationFrame(function () {
        overlay.classList.add('is-open');
        if (frame) { frame.focus(); }
      });
    }

    function close() {
      if (overlay.hidden) { return; }
      overlay.classList.remove('is-open');
      overlay.hidden = true;
      document.body.classList.remove('is-locked');
      if (lastOpener) { lastOpener.focus(); }
    }

    document.querySelectorAll('[data-terminal-open]').forEach(function (btn) {
      btn.addEventListener('click', function () { open(btn); });
    });
    overlay.querySelectorAll('[data-terminal-close]').forEach(function (el) {
      el.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !overlay.hidden) { close(); return; }
      if (e.key !== '`') { return; }
      var t = e.target;
      var tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (t && t.isContentEditable)) { return; }
      e.preventDefault();
      if (overlay.hidden) { open(t && t.focus ? t : null); } else { close(); }
    });

    // Trust the message by identity — it must come from our own iframe. Checking
    // e.origin instead would reject the frame over file://, where the origin is
    // "null" rather than the page's own.
    window.addEventListener('message', function (e) {
      if (!frame || e.source !== frame.contentWindow) { return; }
      if (e.data && e.data.type === 'close-terminal') { close(); }
    });
  }

  initTheme();
  initMotion();
  initTerminal();
})();
