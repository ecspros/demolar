// Alt çubuk: hero'daki butonlar ekrandayken gizlenir, kaydırınca gelir.
(function () {
  var cubuk = document.querySelector('.alt-cubuk');
  var eylemler = document.querySelector('.tabela .eylemler');
  if (!cubuk || !eylemler || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (girdiler) {
    var gorunur = girdiler[0].isIntersecting;
    cubuk.classList.toggle('gizli', gorunur);
    cubuk.inert = gorunur;
  }).observe(eylemler);
})();
