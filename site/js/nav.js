/* Mobile menu toggle. The site works without JavaScript: the menu simply stays visible. */
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!button || !nav) return;
  root.classList.add('js');
  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setOpen(false); button.focus(); }
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setOpen(false);
  });
})();

/* Code blocks that scroll horizontally get tabindex="0", so keyboard users can focus them and scroll with the arrow keys. */
(function () {
  var blocks = document.querySelectorAll('.prose pre');
  function update() {
    blocks.forEach(function (pre) {
      if (pre.scrollWidth > pre.clientWidth) pre.setAttribute('tabindex', '0');
      else pre.removeAttribute('tabindex');
    });
  }
  update();
  window.addEventListener('resize', update);
})();
