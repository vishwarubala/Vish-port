(function () {
  var nav = document.getElementById('nav');
  var btn = document.querySelector('.menu-btn');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Highlight the nav link for the section in view
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) io.observe(s);
    });
  }

  // Click-to-enlarge gallery
  var box = document.getElementById('lightbox');
  var boxImg = box.querySelector('img');
  var boxCap = box.querySelector('p');
  Array.prototype.forEach.call(document.querySelectorAll('.shot'), function (s) {
    s.addEventListener('click', function () {
      boxImg.src = s.dataset.full;
      boxImg.alt = s.querySelector('img').alt;
      boxCap.textContent = s.dataset.cap;
      if (box.showModal) box.showModal(); else box.setAttribute('open', '');
    });
  });
  box.querySelector('.close').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });

  // Resume: show the download buttons only when the PDF is actually in assets/
  var resume = document.querySelectorAll('.resume-link');
  if (location.protocol !== 'file:' && window.fetch) {
    fetch('assets/Vishwarubala_Resume.pdf', { method: 'HEAD' }).then(function (r) {
      var type = r.headers.get('content-type') || '';
      if (!r.ok || type.indexOf('pdf') === -1) throw new Error('missing');
    }).catch(function () {
      Array.prototype.forEach.call(resume, function (el) { el.hidden = true; });
    });
  }
})();
