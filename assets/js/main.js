// >>> LINK DE CHECKOUT DO HOTMART (oferta Ceia de Natal Descomplicada, R$ 19,90) <<<
var CHECKOUT_URL = 'https://pay.hotmart.com/Q108676392P?off=6sqwq7ph';

var y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

document.querySelectorAll('[data-cta]').forEach(function (a) {
  a.href = CHECKOUT_URL ? CHECKOUT_URL : '#oferta';
  a.addEventListener('click', function () {
    if (window.fbq) { fbq('track', 'InitiateCheckout'); }
  });
});

var sticky = document.querySelector('.sticky-cta');
var offer = document.getElementById('oferta');
function toggleSticky() {
  if (!sticky) return;
  var past = window.scrollY > 500;
  var rect = offer ? offer.getBoundingClientRect() : null;
  var onOffer = rect && rect.top < window.innerHeight && rect.bottom > 0;
  sticky.classList.toggle('show', past && !onOffer);
}
window.addEventListener('scroll', toggleSticky, { passive: true });
toggleSticky();
