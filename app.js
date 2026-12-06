// Terapkan deklarasi dari data-style (CSP ketat melarang style="..." inline;
// penulisan lewat CSSOM seperti ini tidak diblokir CSP).
document.querySelectorAll('[data-style]').forEach(function (el) {
  el.style.cssText = el.getAttribute('data-style');
});

(function(){
  var WA = "6281339432717";
  var BASE = {
    landing: { label:"Landing Page", low:300, high:600, incl:1 },
    company: { label:"Company Profile", low:500, high:1200, incl:5 },
    webapp:  { label:"Web App Kasir / Stok", low:2000, high:3500, incl:5 }
  };
  var FITUR = {
    katalog:  { label:"Katalog produk", low:200, high:400 },
    booking:  { label:"Booking / antrian", low:500, high:1000 },
    admin:    { label:"Login & dashboard admin", low:750, high:1500 },
    bilingual:{ label:"Dua bahasa (ID–EN)", low:250, high:500 }
  };
  var jenis = "company";
  var fiturAktif = {};

  var segJenis = document.getElementById("segJenis");
  var segFitur = document.getElementById("segFitur");
  var rng = document.getElementById("rngHalaman");
  var valHalaman = document.getElementById("valHalaman");
  var estNum = document.getElementById("estNum");
  var estDetail = document.getElementById("estDetail");
  var estWa = document.getElementById("estWa");

  function fmt(rb){
    if (rb >= 1000){
      var jt = rb/1000;
      var s = (Math.round(jt*10)/10).toString().replace(".", ",");
      return "Rp" + s + "jt";
    }
    return "Rp" + rb + "rb";
  }
  function hitung(){
    var b = BASE[jenis];
    var halaman = parseInt(rng.value, 10);
    var low = b.low, high = b.high;
    var ekstra = Math.max(0, halaman - b.incl);
    low += ekstra * 50; high += ekstra * 100;
    var namaFitur = [];
    Object.keys(fiturAktif).forEach(function(k){
      if (fiturAktif[k]){ low += FITUR[k].low; high += FITUR[k].high; namaFitur.push(FITUR[k].label); }
    });
    var satuan = (jenis === "webapp") ? "layar" : "halaman";
    valHalaman.textContent = halaman + " " + satuan;
    estNum.textContent = fmt(low) + " – " + fmt(high);
    var detail = b.label + " · " + halaman + " " + satuan + " · " +
      (namaFitur.length ? namaFitur.join(", ") : "tanpa fitur tambahan");
    estDetail.textContent = detail;
    var pesan = "Halo Jhofanny, saya sudah hitung estimasi di website paket Anda. Rencana saya: " +
      detail + ". Perkiraan budget " + fmt(low) + " – " + fmt(high) + ". Boleh konsultasi lebih lanjut?";
    estWa.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(pesan);
  }
  segJenis.addEventListener("click", function(e){
    var btn = e.target.closest("button"); if(!btn) return;
    jenis = btn.getAttribute("data-jenis");
    segJenis.querySelectorAll("button").forEach(function(x){ x.setAttribute("aria-pressed", x===btn ? "true" : "false"); });
    hitung();
  });
  segFitur.addEventListener("click", function(e){
    var btn = e.target.closest("button"); if(!btn) return;
    var k = btn.getAttribute("data-fitur");
    var on = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    fiturAktif[k] = on;
    hitung();
  });
  rng.addEventListener("input", hitung);
  hitung();
})();

// Polish v2 (2026-12-06): marquee (duplikasi chip untuk loop mulus)
(function(){
  var strip = document.querySelector('.strip-in');
  if (strip) {
    var kids = Array.prototype.slice.call(strip.children);
    kids.forEach(function (c) {
      var d = c.cloneNode(true);
      d.setAttribute('aria-hidden', 'true');
      strip.appendChild(d);
    });
  }
})();
