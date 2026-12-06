// Screenshot carousel: arrows, dots, keyboard, and native swipe (scroll-snap).
document.querySelectorAll('[data-carousel]').forEach(function (c) {
  var track = c.querySelector('.carousel-track');
  var slides = c.querySelectorAll('.carousel-slide');
  var dots = c.querySelectorAll('.carousel-dots button');
  var prev = c.querySelector('.prev'), next = c.querySelector('.next');
  if (slides.length < 2) return;
  function idx() { return Math.round(track.scrollLeft / track.clientWidth); }
  function go(i) { i = (i + slides.length) % slides.length; track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); }
  function sync() { var i = idx(); dots.forEach(function (d, k) { d.classList.toggle('on', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); }); }
  prev.addEventListener('click', function () { go(idx() - 1); });
  next.addEventListener('click', function () { go(idx() + 1); });
  dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); }); });
  track.addEventListener('scroll', function () { window.requestAnimationFrame(sync); }, { passive: true });
  c.tabIndex = 0;
  c.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(idx() - 1); if (e.key === 'ArrowRight') go(idx() + 1); });
  sync();
});
