/* ══════════════════════════════════════════════════════════════
   ORBIT — interactions
   Vanilla JS · no dependencies · respects prefers-reduced-motion

   Design notes
   · One passive scroll listener, batched through requestAnimationFrame.
   · Section offsets are measured once and cached, so scrolling never
     forces a synchronous layout read.
   · DOM writes happen only when the active section actually changes;
     the progress rail and star parallax are the only per-frame writes,
     and both are compositor-only custom properties.
   · The starfield is painted once per size into three canvases and then
     moved by CSS. There is no animation loop.
   · No pointer tracking: the spotlight/tilt system was removed because
     it cost a document-level listener and produced no lasting value.
   ══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var root = document.documentElement;
  var motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduceMotion = motionPreference.matches;

  motionPreference.addEventListener('change', function (event) {
    reduceMotion = event.matches;
    if (reduceMotion) root.style.setProperty('--scroll', '0');
  });

  /* ── Mobile menu ───────────────────────────────────────────── */
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('nav-menu');

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && menu.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (!menu || !menu.classList.contains('is-open')) return;
    if (!menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  navLinks.forEach(function (link) {
    /* Close the mobile menu after choosing a destination */
    link.addEventListener('click', function () { setMenu(false); });
  });

  /* ── Reveal on scroll ──────────────────────────────────────── */
  var revealables = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -32px 0px' });

    revealables.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ── Starfield ─────────────────────────────────────────────────
     Three depth layers, each painted once at device resolution.
     Density is per CSS pixel so the sky stays balanced at every size. */
  var STAR_LAYERS = {
    far:  { density: 0.00021, min: 0.35, max: 0.85, alpha: [0.16, 0.44], glow: false },
    mid:  { density: 0.00011, min: 0.65, max: 1.25, alpha: [0.28, 0.62], glow: false },
    near: { density: 0.000019, min: 1.05, max: 2.05, alpha: [0.5, 0.95], glow: true }
  };

  var starCanvases = Array.prototype.slice.call(document.querySelectorAll('[data-stars]'));

  function paintLayer(canvas) {
    var config = STAR_LAYERS[canvas.getAttribute('data-stars')];
    if (!config) return;

    var rect = canvas.getBoundingClientRect();
    var width = Math.round(rect.width);
    var height = Math.round(rect.height);
    if (!width || !height) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    var count = Math.min(560, Math.max(36, Math.round(width * height * config.density)));

    for (var i = 0; i < count; i++) {
      var x = Math.random() * width;
      var y = Math.random() * height;
      var radius = config.min + Math.random() * (config.max - config.min);
      var alpha = config.alpha[0] + Math.random() * (config.alpha[1] - config.alpha[0]);

      /* Mostly ice-white, with a few blue and violet stars for depth. */
      var tint = Math.random();
      var rgb = tint > 0.94 ? '190,170,255' : tint > 0.86 ? '150,188,255' : '236,244,255';

      if (config.glow && radius > 1.35) {
        var halo = ctx.createRadialGradient(x, y, 0, x, y, radius * 6);
        halo.addColorStop(0, 'rgba(' + rgb + ',' + (alpha * 0.28).toFixed(3) + ')');
        halo.addColorStop(0.45, 'rgba(' + rgb + ',' + (alpha * 0.09).toFixed(3) + ')');
        halo.addColorStop(1, 'rgba(' + rgb + ',0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(x, y, radius * 6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + rgb + ',' + alpha.toFixed(3) + ')';
      ctx.fill();
    }
  }

  function paintStars() {
    starCanvases.forEach(paintLayer);
  }

  paintStars();

  /* ── Foreground sparks: individually timed twinkles ─────────── */
  var sparkHost = document.querySelector('[data-sparks]');

  if (sparkHost && !reduceMotion) {
    var fragment = document.createDocumentFragment();

    for (var s = 0; s < 16; s++) {
      var spark = document.createElement('i');
      spark.style.left = (Math.random() * 100).toFixed(2) + '%';
      spark.style.top = (Math.random() * 100).toFixed(2) + '%';
      spark.style.setProperty('--size', (1 + Math.random() * 1.5).toFixed(2) + 'px');
      spark.style.setProperty('--dur', (6 + Math.random() * 9).toFixed(1) + 's');
      spark.style.setProperty('--delay', (-Math.random() * 12).toFixed(1) + 's');
      fragment.appendChild(spark);
    }

    sparkHost.appendChild(fragment);
  }

  /* ── Active section → nav state + 01/09 counter ────────────── */
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-cnt]'));
  var counterEl = document.getElementById('counter-current');
  var counterBox = counterEl ? counterEl.closest('.counter') : null;
  var indicator = document.getElementById('nav-indicator');
  var narrowNav = window.matchMedia('(max-width: 700px)');

  /* The section readout belongs to the journey, not the destination:
     fade it out while the footer is on screen and restore it on the way back. */
  var footerEl = document.getElementById('site-footer');
  if (counterBox && footerEl && 'IntersectionObserver' in window) {
    var footerObserver = new IntersectionObserver(function (entries) {
      var entry = entries[entries.length - 1];
      counterBox.classList.toggle('is-hidden', entry.isIntersecting);
    }, { threshold: 0 });
    footerObserver.observe(footerEl);
  }

  /* Which nav item should light up for each tracked section */
  var NAV_FOR = {
    home: '#home',
    about: '#about',
    skills: '#skills',
    stack: '#skills',
    practices: '#skills',
    professional: '#skills',
    projects: '#projects',
    contact: '#contact',
    'site-footer': '#contact'
  };

  var offsets = [];
  var activeSectionId = null;

  /* Measure once; the cached offsets are reused on every scroll frame. */
  function measure() {
    var y = window.scrollY || 0;
    offsets = sections.map(function (section) {
      return section.getBoundingClientRect().top + y;
    });
  }

  function updateIndicator(link) {
    if (!indicator) return;
    /* The pill is a desktop affordance — the mobile menu keeps its dot. */
    if (narrowNav.matches || !link) {
      indicator.classList.remove('is-ready');
      return;
    }
    indicator.style.width = link.offsetWidth + 'px';
    indicator.style.height = link.offsetHeight + 'px';
    indicator.style.transform =
      'translate3d(' + link.offsetLeft + 'px,' + link.offsetTop + 'px,0)';
    indicator.classList.add('is-ready');
  }

  function updateActive() {
    if (!sections.length) return;

    var probe = (window.scrollY || 0) + window.innerHeight * 0.38;
    var current = sections[0];

    for (var i = 0; i < offsets.length; i++) {
      if (offsets[i] <= probe) current = sections[i];
    }

    /* Pin the last entry once the page bottom is reached */
    var atBottom = (window.innerHeight + window.scrollY) >=
      (document.documentElement.scrollHeight - 4);
    if (atBottom) current = sections[sections.length - 1];

    /* Nothing changed — skip every DOM write. */
    if (current.id === activeSectionId) return;
    activeSectionId = current.id;

    if (counterEl) {
      var n = String(current.getAttribute('data-cnt') || '1');
      var label = n.length < 2 ? '0' + n : n;
      if (counterEl.textContent !== label) counterEl.textContent = label;
    }

    var href = NAV_FOR[current.id];
    if (!href) return;

    var activeLink = null;
    navLinks.forEach(function (link) {
      var on = link.getAttribute('href') === href;
      link.classList.toggle('is-active', on);
      if (on) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
      if (on) activeLink = link;
    });
    updateIndicator(activeLink);
  }

  /* ── Scroll handling ───────────────────────────────────────── */
  var header = document.getElementById('site-header');
  var ticking = false;

  /* Reading progress and hero parallax are custom properties consumed by
     CSS transforms, so this frame never invalidates layout. */
  function updateMeters(y) {
    var max = root.scrollHeight - window.innerHeight;
    var progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    root.style.setProperty('--progress', progress.toFixed(4));

    if (reduceMotion) {
      root.style.setProperty('--scroll', '0');
      return;
    }
    /* Parallax is a hero-depth effect; clamp it to one viewport. */
    var shift = Math.min(y, window.innerHeight);
    root.style.setProperty('--scroll', shift.toFixed(1));
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      updateMeters(y);
      updateActive();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Resize: re-measure, repaint the sky, re-evaluate the section ── */
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if (!narrowNav.matches) setMenu(false);
      paintStars();
      measure();
      activeSectionId = null;
      updateActive();
      updateMeters(window.scrollY || 0);
    }, 180);
  });

  /* Re-measure once fonts and lazy images have settled.
     The read is deliberately deferred two frames. Inside the load handler the
     webfont swap has already invalidated the layout, so reading rects there
     forces a synchronous full-page reflow on the critical path (~140ms).
     Waiting until the browser has laid out again makes the read free. */
  window.addEventListener('load', function () {
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        measure();
        activeSectionId = null;
        updateActive();
        updateMeters(window.scrollY || 0);
      });
    });
  });

  measure();
  updateActive();
  updateMeters(window.scrollY || 0);

  /* Lazy images and font swaps can move section boundaries after load. */
  if ('ResizeObserver' in window) {
    var layoutObserver = new ResizeObserver(function () {
      window.requestAnimationFrame(function () {
        measure();
        activeSectionId = null;
        updateActive();
      });
    });
    sections.forEach(function (section) { layoutObserver.observe(section); });
  }

  /* ── Copy email ────────────────────────────────────────────── */
  var copyBtn = document.querySelector('[data-copy]');
  if (copyBtn) {
    var copyLabel = copyBtn.querySelector('[data-copy-label]');
    var original = copyLabel ? copyLabel.textContent : 'Copy email';

    copyBtn.addEventListener('click', function () {
      var value = copyBtn.getAttribute('data-copy') || '';
      var resetTimer = null;

      var say = function (text) {
        if (!copyLabel) return;
        if (resetTimer) window.clearTimeout(resetTimer);
        copyLabel.textContent = text;
        resetTimer = window.setTimeout(function () {
          copyLabel.textContent = original;
          copyBtn.classList.remove('is-copied');
          resetTimer = null;
        }, 2600);
      };

      var done = function () {
        copyBtn.classList.add('is-copied');
        say('Copied ✓');
      };
      var fallback = function () {
        var temp = document.createElement('textarea');
        temp.value = value;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        try {
          if (document.execCommand('copy')) done();
          else say('Select the email above');
        } catch (err) {
          say('Select the email above');
        }
        document.body.removeChild(temp);
        copyBtn.focus({ preventScroll: true });
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
  }

  /* ── Footer year ───────────────────────────────────────────── */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ── Graceful fallback if a remote image fails ─────────────── */
  document.querySelectorAll('.tech-tile img, .chip img, .stack-branch__icon img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.classList.add('is-broken');
      var item = img.closest('.tech-tile, .chip, .stack-branch__icon');
      if (item) item.classList.add('is-icon-fallback');
    });
  });

  /* ── Rotating specialisation line ──────────────────────────── */
  var ROTATIONS = [
    'ASP.NET Core API engineering',
    'Full-stack web development',
    'MERN stack development',
    'MEAN stack development',
    'REST API & database design',
    'Software architecture & clean code'
  ];

  var rotator = document.getElementById('rotator-text');
  if (rotator) {
    var index = 0;
    var rotatorBusy = false;
    var rotatorTimer = null;

    function showNextRotation() {
      /* Swap only after the outgoing string is clipped away, then reveal the
         new string at full contrast. One span, one visible string, no ghost. */
      rotator.textContent = ROTATIONS[index];
      rotator.classList.remove('is-exiting');
      if (reduceMotion) {
        rotator.classList.remove('is-entering');
        rotatorBusy = false;
        return;
      }
      rotator.classList.add('is-entering');
      void rotator.offsetWidth;
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          rotator.classList.remove('is-entering');
          rotatorBusy = false;
        });
      });
    }

    window.setInterval(function () {
      if (reduceMotion || document.hidden || rotatorBusy) return;
      index = (index + 1) % ROTATIONS.length;
      rotatorBusy = true;
      rotator.classList.add('is-exiting');

      var settled = false;
      var finish = function (event) {
        if (event && event.target !== rotator) return;
        if (settled) return;
        settled = true;
        rotator.removeEventListener('transitionend', finish);
        window.clearTimeout(rotatorTimer);
        showNextRotation();
      };

      /* Wait for the clip transition itself instead of racing a fixed timer. */
      rotator.addEventListener('transitionend', finish);
      rotatorTimer = window.setTimeout(function () { finish(); }, 400);
    }, 3200);
  }
})();
