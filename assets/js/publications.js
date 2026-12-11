/* Publications filter: one row of year pills, one row of area pills (AND between rows).
 * Markup comes from _includes/publication.html and _pages/publications.html.
 * Without JavaScript the filter rows stay hidden and every paper is shown.
 * State lives in the URL (?year=2025&area=sparsity) so a filtered view can be shared. */
(function () {
  'use strict';

  var list = document.querySelector('[data-pubs]');
  var panel = document.querySelector('.pub-filters');
  if (!list || !panel) return;

  var pubs = [].slice.call(list.querySelectorAll('.pub'));
  var groups = [].slice.call(list.querySelectorAll('.pub-year'));
  var buttons = [].slice.call(panel.querySelectorAll('[data-filter]'));
  var chips = [].slice.call(list.querySelectorAll('.pub-tag'));
  var count = panel.querySelector('.pub-count');
  var empty = document.querySelector('.pub-empty');
  var reset = panel.querySelector('[data-filter-reset]');
  var state = { year: 'all', area: 'all' };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function has(el, key, value) {
    return (' ' + el.getAttribute('data-' + key) + ' ').indexOf(' ' + value + ' ') !== -1;
  }

  function valid(key, value) {
    return value === 'all' || buttons.some(function (b) {
      return b.getAttribute('data-filter') === key && b.getAttribute('data-value') === value;
    });
  }

  // keeps any other query parameters (e.g. utm_ tags) as they are
  function writeUrl() {
    if (!window.history || !history.replaceState || !window.URLSearchParams) return;
    var p = new URLSearchParams(location.search);
    ['year', 'area'].forEach(function (k) {
      if (state[k] === 'all') p.delete(k); else p.set(k, state[k]);
    });
    var q = p.toString();
    history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
  }

  function readUrl() {
    if (!window.URLSearchParams) return;
    var params = new URLSearchParams(location.search);
    var year = params.get('year');
    var area = params.get('area');
    if (year && valid('year', year)) state.year = year;
    if (area && valid('area', area)) state.area = area;
  }

  function render() {
    var shown = 0;
    pubs.forEach(function (pub) {
      var ok = (state.year === 'all' || pub.getAttribute('data-year') === state.year) &&
               (state.area === 'all' || has(pub, 'tags', state.area));
      pub.hidden = !ok;
      if (ok) shown++;
    });
    groups.forEach(function (g) {
      g.hidden = !g.querySelector('.pub:not([hidden])');
    });
    buttons.forEach(function (b) {
      var on = state[b.getAttribute('data-filter')] === b.getAttribute('data-value');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    chips.forEach(function (c) {
      var on = c.getAttribute('data-value') === state.area;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (count) {
      count.textContent = shown === pubs.length
        ? pubs.length + ' publications'
        : shown + ' of ' + pubs.length + ' publications';
    }
    if (empty) empty.hidden = shown !== 0;
    if (reset) reset.hidden = state.year === 'all' && state.area === 'all';
  }

  function set(key, value) {
    state[key] = value;
    render();
    writeUrl();
  }

  // pressing a selected year or area again clears it, like the tags under papers
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-filter');
      var v = b.getAttribute('data-value');
      set(k, state[k] === v ? 'all' : v);
    });
  });

  // A tag under a paper selects that area (or clears it when it is already selected)
  // and brings the filter rows back into view. Focus moves with the view, so a
  // keyboard user is not left on a chip far below the screen.
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var v = c.getAttribute('data-value');
      set('area', state.area === v ? 'all' : v);
      if (panel.getBoundingClientRect().top < 0) {
        panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        var on = panel.querySelector('[data-filter="area"][aria-pressed="true"]');
        if (on) on.focus({ preventScroll: true });
      }
    });
  });

  if (reset) {
    reset.addEventListener('click', function () {
      state.year = 'all';
      state.area = 'all';
      render();
      writeUrl();
      // the reset link hides itself, so hand focus to the first filter
      if (buttons[0]) buttons[0].focus();
    });
  }

  readUrl();
  panel.hidden = false;
  chips.forEach(function (c) { c.disabled = false; });
  render();

  // a link to one paper (#id) wins over filters that would hide it
  var target = location.hash && document.getElementById(location.hash.slice(1));
  if (target && target.hidden) {
    state.year = 'all';
    state.area = 'all';
    render();
    writeUrl();
    target.scrollIntoView();
  }
})();
