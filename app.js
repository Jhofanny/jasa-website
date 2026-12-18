// Reveal on scroll, sticky-nav shadow, floating WhatsApp, favicon. No external requests.
(function () {
  document.documentElement.classList.add('js');
  // Favicon SVG (data URI) — head stays byte-identical for SEO.
  var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>"
    + "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>"
    + "<stop offset='0' stop-color='#2563EB'/><stop offset='.55' stop-color='#2563EB'/>"
    + "<stop offset='1' stop-color='#7C6CF0'/></linearGradient></defs>"
    + "<rect width='64' height='64' rx='16' fill='url(#g)'/>"
    + "<text x='32' y='45' font-family='Arial,sans-serif' font-size='36' font-weight='900' "
    + "text-anchor='middle' fill='#FFFFFF'>S</text></svg>";
  var icon = document.querySelector('link[rel="icon"]') || document.createElement('link');
  icon.rel = 'icon'; icon.type = 'image/svg+xml';
  icon.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  document.head.appendChild(icon);

  var els = document.querySelectorAll('.reveal');
  function showAll() { els.forEach(function (e) { e.classList.add('in'); }); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px 14% 0px' });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(showAll, 1600); // safety: never leave content hidden
  } else { showAll(); }

  var wa = document.getElementById('waFloat');
  var nav = document.querySelector('.nav');
  var nearEnd = false;
  function onScroll() {
    wa.classList.toggle('show', window.scrollY > 520 && !nearEnd);
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Hide floating WA when big CTA / footer is on screen (don't cover them).
  if ('IntersectionObserver' in window) {
    var endIo = new IntersectionObserver(function (entries) {
      nearEnd = entries.some(function (en) { return en.isIntersecting; });
      onScroll();
    }, { threshold: 0.18 });
    document.querySelectorAll('.bigcta, footer').forEach(function (e) { endIo.observe(e); });
  }
  onScroll();
})();

// Animasi Srawungin: count-up statistik, FAQ halus, jeda float di luar layar.
// CSS + IntersectionObserver + WAAPI murni, tanpa library (0 KB dependensi).
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Count-up angka statistik saat terlihat; teks akhir persis seperti semula.
  var dts = document.querySelectorAll('.stats dt');
  function countUp(dt) {
    var final = dt.textContent;
    var m = final.match(/^(\d+)(.*)$/);
    if (!m || reduced) { dt.textContent = final; return; }
    var target = parseInt(m[1], 10), suffix = m[2], t0 = null, dur = 1500;
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      dt.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame); else dt.textContent = final;
    }
    requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window && dts.length) {
    var done = false;
    var sio = new IntersectionObserver(function (entries) {
      if (!done && entries.some(function (e) { return e.isIntersecting; })) {
        done = true; dts.forEach(countUp); sio.disconnect();
      }
    }, { threshold: 0.35 });
    sio.observe(document.querySelector('.stats'));
  }

  // Mockup melayang hanya saat terlihat (hemat baterai HP).
  var showcase = document.querySelector('.showcase');
  if (showcase && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { showcase.classList.toggle('anim-on', e.isIntersecting); });
    }, { threshold: 0.05 }).observe(showcase);
  } else if (showcase) { showcase.classList.add('anim-on'); }

  // Jeda ambient mesh/gradien hero saat hero di luar layar.
  var hero = document.querySelector('.hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { document.body.classList.toggle('hero-off', !e.isIntersecting); });
    }, { threshold: 0 }).observe(hero);
  }

  // FAQ buka/tutup halus pakai WAAPI; tanpa JS tetap <details> biasa.
  document.querySelectorAll('.faq details').forEach(function (d) {
    var summary = d.querySelector('summary');
    var body = d.querySelector('p');
    if (!summary || !body || reduced || !body.animate) return;
    summary.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (d.open) {
        var h = body.offsetHeight;
        body.style.overflow = 'hidden';
        body.animate(
          [{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
          { duration: 240, easing: 'cubic-bezier(.22,1,.36,1)' }
        ).onfinish = function () { d.open = false; body.style.overflow = ''; };
      } else {
        d.open = true;
        var h2 = body.offsetHeight;
        body.style.overflow = 'hidden';
        body.animate(
          [{ height: '0px', opacity: 0 }, { height: h2 + 'px', opacity: 1 }],
          { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)' }
        ).onfinish = function () { body.style.overflow = ''; };
      }
    });
  });
})();

// Poles lanjutan: garis progres scroll + nav aktif per section.
(function () {
  var bar = document.getElementById('progress');
  function prog() {
    if (!bar) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? Math.min(window.scrollY / max, 1) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', prog, { passive: true });
  window.addEventListener('resize', prog);
  prog();

  var links = {};
  document.querySelectorAll('.nav nav a').forEach(function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.values(links).forEach(function (a) { a.classList.remove('active'); });
          links[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-38% 0px -55% 0px' });
    ['karya', 'paket', 'cara', 'faq'].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }
})();
