// 목차: 지금 읽는 조항을 표시하고, 휴대폰에서는 고르면 닫는다.
(function () {
  var box = document.querySelector('.toc'); if (!box) return;
  var wide = matchMedia('(min-width:1080px)'), now = box.querySelector('.now'), bar = box.querySelector('.bar'), ride = box.querySelector('.ride');
  var list = box.querySelector('ol'), links = [].slice.call(box.querySelectorAll('ol a')), arts = links.map(function (a) { return document.getElementById(a.hash.slice(1)); }), cur = -1, wait = 0;
  function mode() { box.open = wide.matches; cur = -1; paint(); }
  function paint() {
    wait = 0; var line = wide.matches ? 190 : 130, k = 0;
    arts.forEach(function (x, i) { if (x.getBoundingClientRect().top <= line) k = i; });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) k = arts.length - 1;
    var top = arts[0].getBoundingClientRect().top, end = arts[arts.length - 1].getBoundingClientRect().bottom;
    bar.style.setProperty('--p', Math.max(0, Math.min(1, (line - top) / (end - top - innerHeight + line + 1))).toFixed(3));
    if (k === cur) return; cur = k;
    links.forEach(function (a, i) { if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    now.innerHTML = links[k].innerHTML;
    var li = links[k].parentNode; ride.style.setProperty('--y', li.offsetTop - 16 + 'px'); ride.style.setProperty('--o', 1);
    if (box.open) { var y = li.offsetTop, h = list.clientHeight; if (y < list.scrollTop + 40 || y > list.scrollTop + h - 80) list.scrollTop = y - h / 2; }
  }
  function ask() { if (!wait) wait = requestAnimationFrame(paint); }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  if (wide.addEventListener) wide.addEventListener('change', mode); else wide.addListener(mode);
  box.addEventListener('click', function (e) { if (!wide.matches && e.target.closest('ol a')) box.open = false; });
  document.addEventListener('click', function (e) { if (!wide.matches && box.open && !box.contains(e.target)) box.open = false; });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !wide.matches) box.open = false; });
  mode();
})();
