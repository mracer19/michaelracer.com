// Home page: name starts big and centered over the photo, then rides up into
// the top bar as the off-white panel wipes over the photo.
(function () {
  var name = document.getElementById('homeName');
  var bar = document.getElementById('homeBar');
  var panel = document.getElementById('content');
  var cue = document.getElementById('scrollCue');
  var sub = document.getElementById('homeSub');
  if (!name || !bar || !panel) return;
  var NAME_ROW = 58, END_SIZE = 24; // px
  var white = [255, 255, 255], ink = [26, 26, 26];
  function mix(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(',') + ')'; }
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  var ticking = false;
  function update() {
    ticking = false;
    var H = window.innerHeight;
    var barH = bar.offsetHeight;
    var travel = Math.max(1, panel.offsetTop - barH);
    var p = clamp(window.scrollY / travel);
    var e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease in-out
    var fs = parseFloat(getComputedStyle(name).fontSize);
    var nh = name.offsetHeight;
    var sEnd = END_SIZE / fs;
    var s = 1 + (sEnd - 1) * e;
    var y0 = H * 0.46 - nh / 2;
    var y1 = (NAME_ROW - nh * sEnd) / 2;
    var y = y0 + (y1 - y0) * e;
    name.style.transform = 'translate(-50%,' + y + 'px) scale(' + s + ')';
    var c = clamp((p - .55) / .4);
    name.style.color = mix(white, ink, c);
    name.style.textShadow = '0 2px 24px rgba(0,0,0,' + (0.45 * (1 - c)) + ')';
    var b = clamp((p - .85) / .15);
    bar.style.background = 'rgba(239,233,225,' + b + ')';
    bar.style.borderBottomColor = 'rgba(26,26,26,' + b + ')';
    bar.classList.toggle('solid', c > .5);
    if (sub) { sub.style.opacity = String(1 - clamp(p * 3)); sub.style.transform = 'translate(-50%,' + (-window.scrollY * 0.6) + 'px)'; }
    if (cue) cue.style.opacity = String(1 - clamp(p * 4));
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  name.classList.add('js');
  update();
})();
