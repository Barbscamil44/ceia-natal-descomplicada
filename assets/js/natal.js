// Efeitos natalinos: luzes, neve e contagem regressiva até o dia 24/12
(function () {
  // luzes
  var box = document.getElementById('lights');
  if (box) {
    var cores = ['#ffd36a', '#ff4b5c', '#5fd68a', '#fff4d6', '#6ab8ff'];
    var n = Math.ceil(window.innerWidth / 56) + 1;
    for (var i = 0; i < n; i++) {
      var b = document.createElement('i');
      var c = cores[i % cores.length];
      b.style.left = (i * 56 + 10) + 'px';
      b.style.top = (Math.sin(i * 1.9) * 2 + 12) + 'px';
      b.style.background = c;
      b.style.color = c;
      b.style.animationDelay = (i % 5) * 0.45 + 's';
      box.appendChild(b);
    }
  }

  // neve
  var cv = document.getElementById('snow');
  if (cv && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var ctx = cv.getContext('2d'), W, H, flakes = [];
    function size() {
      W = cv.width = cv.offsetWidth;
      H = cv.height = cv.offsetHeight;
    }
    size();
    window.addEventListener('resize', size);
    var qtd = W < 700 ? 40 : 80;
    for (var j = 0; j < qtd; j++) {
      flakes.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.6 + .8, v: Math.random() * .8 + .35, d: Math.random() * Math.PI * 2 });
    }
    (function draw() {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      flakes.forEach(function (f) {
        f.y += f.v; f.d += .01; f.x += Math.sin(f.d) * .4;
        if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      });
      requestAnimationFrame(draw);
    })();
  }

  // contagem até 24/12 às 20h
  function alvo() {
    var agora = new Date();
    var a = new Date(agora.getFullYear(), 11, 24, 20, 0, 0);
    if (agora > a) a = new Date(agora.getFullYear() + 1, 11, 24, 20, 0, 0);
    return a;
  }
  function p(n) { return n < 10 ? '0' + n : '' + n; }
  function tick() {
    var ms = alvo() - new Date();
    var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4), s = Math.floor(ms % 6e4 / 1e3);
    var set = function (id, v) { var e = document.getElementById(id); if (e) e.textContent = v; };
    set('dias', d); set('cd', d); set('ch', p(h)); set('cm', p(m)); set('cs', p(s));
  }
  tick(); setInterval(tick, 1000);
})();
