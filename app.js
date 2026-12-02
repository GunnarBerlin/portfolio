(function () {
  'use strict';

  /* ---- Hell-/Dunkelmodus (Standard: hell) ---- */
  /* Das gespeicherte Design wird bereits früh in theme-init.js angewendet.
     Hier nur: Schalter-Zustand synchronisieren, umschalten und speichern. */
  var THEME_KEY = 'portfolio-theme'; /* muss mit KEY in theme-init.js übereinstimmen */
  var root = document.documentElement;
  var themeToggle = document.querySelector('.theme-toggle');

  function storeTheme(theme) {
    try { window.localStorage.setItem(THEME_KEY, theme); } catch (e) { /* Speichern nicht möglich */ }
  }

  function syncThemeToggle() {
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'dark'));
  }

  syncThemeToggle();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if (next === 'dark') root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
      syncThemeToggle();
      storeTheme(next);
    });
  }

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a'));

  /* ---- Mobiles Menü ---- */
  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) setMenu(false);
    });
  }

  /* ---- Aktiven Menüpunkt hervorheben ---- */
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function updateActive() {
    var offset = 120;
    var current = null;
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top - offset <= 0) current = s.id;
    });
    // Am Seitenende immer den letzten Punkt markieren
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4 && sections.length) {
      current = sections[sections.length - 1].id;
    }
    navLinks.forEach(function (a) {
      var active = a.getAttribute('href') === '#' + current;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();

  /* ---- Einblenden beim Scrollen ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---- Jahr im Footer ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
