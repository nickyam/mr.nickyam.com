/* Site-wide search modal for mr.nickyam.com (2026-11-30).
   Zero dependencies: reads the existing /index.json (Hugo's own search index),
   scores title / summary / body matches, and renders a centred dialog.
   The dialog markup is created here so no theme base template has to be
   overridden; the trigger lives in layouts/_partials/header.html.
   Loaded with `defer`, so document.body is available. */
(function () {
  'use strict';

  var INDEX_URL = '/index.json';
  var MAX_RESULTS = 8;
  var items = null;
  var pending = false;
  var failed = false;
  var overlay, input, results;

  function isOpen() {
    return overlay && overlay.classList.contains('is-open');
  }

  function build() {
    overlay = document.createElement('div');
    overlay.className = 'search-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Search Mr.Yam');
    overlay.innerHTML =
      '<div class="search-dialog">' +
        '<div class="search-field">' +
          '<svg class="search-field-icon" xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg>' +
          '<input id="search-input" type="search" placeholder="Search posts..." autocomplete="off" spellcheck="false" aria-label="Search posts">' +
          '<button class="search-close" type="button" aria-label="Close search">ESC</button>' +
        '</div>' +
        '<div class="search-results" id="search-results"></div>' +
        '<div class="search-hint">Search titles and article text &middot; <kbd>&crarr;</kbd> open first result &middot; <kbd>esc</kbd> close</div>' +
      '</div>';
    document.body.appendChild(overlay);

    input = overlay.querySelector('#search-input');
    results = overlay.querySelector('#search-results');

    overlay.addEventListener('mousedown', function (e) {
      if (e.target === overlay) close();
    });
    overlay.querySelector('.search-close').addEventListener('click', close);
    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var first = results.querySelector('.search-result');
      if (first) {
        e.preventDefault();
        window.location.href = first.getAttribute('href');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { close(); return; }
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !isOpen())) {
        e.preventDefault();
        open();
      }
    });
  }

  function open() {
    if (!overlay) return;
    overlay.classList.add('is-open');
    document.body.classList.add('search-open');
    input.value = '';
    render('');
    setTimeout(function () { input.focus(); }, 0);
    loadIndex();
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.classList.remove('search-open');
  }

  function loadIndex() {
    if (items || pending) return;
    pending = true;
    fetch(INDEX_URL)
      .then(function (r) {
        if (!r.ok) throw new Error('index unavailable');
        return r.json();
      })
      .then(function (data) {
        items = data;
        pending = false;
        if (isOpen()) render(input.value);
      })
      .catch(function () {
        failed = true;
        pending = false;
        if (isOpen()) render(input.value);
      });
  }

  function search(query) {
    var needle = query.toLowerCase();
    var terms = needle.split(/\s+/).filter(Boolean);
    var scored = [];
    items.forEach(function (post) {
      var title = (post.title || '').toLowerCase();
      var summary = (post.summary || '').toLowerCase();
      var content = (post.content || '').toLowerCase();
      var score = 0;
      terms.forEach(function (term) {
        if (title.indexOf(term) !== -1) score += 6;
        if (summary.indexOf(term) !== -1) score += 2;
        if (content.indexOf(term) !== -1) score += 1;
      });
      if (title.indexOf(needle) !== -1) score += 4;
      if (score) scored.push({ post: post, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, MAX_RESULTS);
  }

  function notice(text) {
    var p = document.createElement('p');
    p.className = 'search-empty';
    p.textContent = text;
    results.appendChild(p);
  }

  function render(raw) {
    if (!results) return;
    var query = (raw || '').trim();
    results.textContent = '';

    if (failed) { notice('Search index unavailable. Please try again later.'); return; }
    if (!query) {
      notice(items ? 'Type to search ' + items.length + ' posts.' : 'Loading index...');
      return;
    }
    if (!items) { notice('Loading index...'); return; }

    var hits = search(query);
    if (!hits.length) { notice('No posts found for "' + query + '".'); return; }

    hits.forEach(function (hit) {
      var link = document.createElement('a');
      link.className = 'search-result';
      var href = hit.post.permalink || '#';
      try { href = new URL(href, window.location.href).pathname; } catch (err) { /* keep as-is */ }
      link.setAttribute('href', href);

      var title = document.createElement('span');
      title.className = 'search-result-title';
      title.textContent = hit.post.title || '';

      var summary = document.createElement('span');
      summary.className = 'search-result-summary';
      summary.textContent = (hit.post.summary || '').replace(/\s+/g, ' ').slice(0, 120);

      link.appendChild(title);
      link.appendChild(summary);
      results.appendChild(link);
    });
  }

  function init() {
    if (!document.getElementById('search-toggle')) return;
    build();
    document.getElementById('search-toggle').addEventListener('click', open);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
