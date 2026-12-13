// Tombol WhatsApp lengket: muncul setelah hero terlewati
const wa = document.getElementById('waLengket');
const hero = document.querySelector('.hero');
if (wa && hero && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => {
    wa.classList.toggle('tampil', !e.isIntersecting && e.boundingClientRect.top < 0);
  }).observe(hero);
} else if (wa) {
  wa.classList.add('tampil');
}

// Animasi muncul halus saat scroll
const targets = document.querySelectorAll('.karya, .langkah li, .tambahan > div');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('muncul'); io.unobserve(e.target); } });
  }, { threshold: 0.05 });
  targets.forEach((t) => { t.classList.add('reveal'); io.observe(t); });
  // Pengaman: konten tidak boleh tersembunyi selamanya
  setTimeout(() => targets.forEach((t) => t.classList.add('muncul')), 3000);
}

// Pita berjalan: duplikasi teks agar loop mulus
const pita = document.querySelector('.pita span');
if (pita) pita.textContent = pita.textContent.repeat(4);
