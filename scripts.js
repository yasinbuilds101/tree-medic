/* Tree Medic Ltd — scripts.js
   Mobile menu sheet, service-index hover preview, scroll reveals, masthead shutter.
   Everything degrades to a working static page without JS. */
(function () {
  'use strict';

  var doc = document;

  /* ---------- mobile menu sheet ---------- */
  var sheet = doc.getElementById('sheet');
  function openSheet() { if (!sheet) return; sheet.hidden = false; doc.body.style.overflow = 'hidden'; }
  function closeSheet() { if (!sheet) return; sheet.hidden = true; doc.body.style.overflow = ''; }
  if (sheet) {
    var openBtn = doc.querySelector('[data-menu-open]');
    var closeBtn = doc.getElementById('sheetClose');
    if (openBtn) openBtn.addEventListener('click', openSheet);
    if (closeBtn) closeBtn.addEventListener('click', closeSheet);
    sheet.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeSheet();
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !sheet.hidden) closeSheet();
    });
  }

  /* ---------- service index: hover preview (desktop pointer only) ---------- */
  var frame = doc.querySelector('.svc-frame');
  if (frame && !matchMedia('(hover: none)').matches) {
    var imgs = {};
    frame.querySelectorAll('img').forEach(function (im) { imgs[im.getAttribute('data-svc')] = im; });
    doc.querySelectorAll('[data-svc-row]').forEach(function (row) {
      var key = row.getAttribute('data-svc-row');
      row.addEventListener('mouseenter', function () {
        Object.values(imgs).forEach(function (im) { im.classList.remove('is-on'); });
        if (imgs[key]) imgs[key].classList.add('is-on');
      });
    });
    var idx = doc.querySelector('.svc-index');
    if (idx) idx.addEventListener('mouseleave', function () {
      Object.values(imgs).forEach(function (im) { im.classList.remove('is-on'); });
    });
  }

  /* ---------- reveals: masthead shutter + section entrances ---------- */
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!calm.matches && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var e = entries[i];
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.1 });
    doc.querySelectorAll('[data-reveal], .shutter').forEach(function (el) { io.observe(el); });
  } else {
    doc.querySelectorAll('[data-reveal], .shutter').forEach(function (el) { el.classList.add('is-in'); });
  }
})();
