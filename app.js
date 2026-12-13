// Reveal on scroll, sticky-nav shadow, floating WhatsApp, favicon. No external requests.
(function () {
  // Favicon SVG (data URI) — head stays byte-identical for SEO.
  var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'>"
    + "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>"
    + "<stop offset='0' stop-color='#c4b5fd'/><stop offset='.55' stop-color='#f0abfc'/>"
    + "<stop offset='1' stop-color='#d8b4fe'/></linearGradient></defs>"
    + "<rect width='64' height='64' rx='16' fill='url(#g)'/>"
    + "<text x='32' y='45' font-family='Arial,sans-serif' font-size='36' font-weight='900' "
    + "text-anchor='middle' fill='#1b0a2b'>J</text></svg>";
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
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(showAll, 3000); // safety: never leave content hidden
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
