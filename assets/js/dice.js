/* Two-dice board: pick or roll each die, see the outcome among 36, tap a sum to light its diagonal. */
(function () {
  var PIPS = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  function btn(p, c, label, fn) { var e = el('button', c); e.type = 'button'; if (label) e.setAttribute('aria-label', label); e.addEventListener('click', fn); p.appendChild(e); return e; }
  function die(n, colour) {
    var s = '<svg class="dice__die dice__die--' + colour + '" viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="4"/>';
    PIPS[n].forEach(function (i) { s += '<circle cx="' + (5 + (i % 3) * 5) + '" cy="' + (5 + Math.floor(i / 3) * 5) + '" r="1.9"/>'; });
    return s + '</svg>';
  }

  document.querySelectorAll('[data-dice]').forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = '1';
    root.hidden = false;
    var A = 0, B = 0, S = 0, timer = null, picks = { blue: [], grey: [] }, cells = [], bars = [];

    function stop() { clearInterval(timer); timer = null; }
    function set(a, b, s) { stop(); A = a; B = b; S = s; draw(); }

    ['blue', 'grey'].forEach(function (colour) {
      var row = el('div', 'dice__pick');
      row.appendChild(el('span', 'dice__label', colour === 'blue' ? 'Blue' : 'Grey'));
      [1, 2, 3, 4, 5, 6].forEach(function (n) {
        var b = btn(row, 'dice__btn', colour + ' die ' + n, function () {
          if (colour === 'blue') set(n, B, 0); else set(A, n, 0);
        });
        b.innerHTML = die(n, colour);
        picks[colour].push(b);
      });
      root.appendChild(row);
    });

    var actions = el('div', 'dice__actions');
    btn(actions, 'dice__action dice__action--dark', null, function () {
      stop(); S = 0;
      var k = 0;
      function throwOnce() { A = 1 + Math.floor(Math.random() * 6); B = 1 + Math.floor(Math.random() * 6); draw(); }
      if (reduce) { throwOnce(); return; }
      timer = setInterval(function () { throwOnce(); if (++k > 8) stop(); }, 80);
    }).textContent = 'Roll';
    btn(actions, 'dice__action', null, function () { set(B, A, 0); }).textContent = 'Swap';
    btn(actions, 'dice__action', null, function () { set(0, 0, 0); }).textContent = 'Clear';
    root.appendChild(actions);

    var result = el('p', 'dice__result');
    result.setAttribute('aria-live', 'polite');
    root.appendChild(result);

    var grid = el('div', 'dice__grid');
    grid.appendChild(el('span'));
    [1, 2, 3, 4, 5, 6].forEach(function (b) { var h = el('span', 'dice__head'); h.innerHTML = die(b, 'grey'); grid.appendChild(h); });
    [1, 2, 3, 4, 5, 6].forEach(function (a) {
      var h = el('span', 'dice__head'); h.innerHTML = die(a, 'blue'); grid.appendChild(h);
      [1, 2, 3, 4, 5, 6].forEach(function (b) {
        var c = btn(grid, 'dice__cell', 'blue ' + a + ', grey ' + b, function () { set(a, b, 0); });
        c.textContent = a + ',' + b;
        cells.push({ e: c, a: a, b: b });
      });
    });
    root.appendChild(grid);

    root.appendChild(el('p', 'dice__caption', 'Tap a bar: ways to get each sum'));
    var chart = el('div', 'dice__bars');
    [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].forEach(function (t) {
      var ways = 6 - Math.abs(t - 7);
      var b = btn(chart, 'dice__bar', 'sum ' + t + ', ' + ways + ' ways', function () { set(0, 0, t); });
      b.appendChild(el('span', null, ways));
      b.appendChild(el('span', 'dice__fill')).style.height = ways * 9 + 'px';
      b.appendChild(el('span', null, t));
      bars.push(b);
    });
    root.appendChild(chart);

    function press(e, on) { e.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    function draw() {
      picks.blue.forEach(function (e, i) { press(e, A === i + 1); });
      picks.grey.forEach(function (e, i) { press(e, B === i + 1); });
      bars.forEach(function (e, i) { press(e, S === i + 2); });
      var any = S || A || B;
      cells.forEach(function (c) {
        var hit = S ? c.a + c.b === S : !!(A || B) && (!A || c.a === A) && (!B || c.b === B);
        press(c.e, hit);
        c.e.classList.toggle('is-dim', !!any && !hit);
      });
      if (S) {
        var list = cells.filter(function (c) { return c.a + c.b === S; });
        result.textContent = 'Sum ' + S + ': ' + list.map(function (c) { return '(' + c.a + ',' + c.b + ')'; }).join(' ') + ' → P = ' + list.length + '/36';
      } else if (A && B) {
        result.textContent = '(' + A + ', ' + B + '), sum ' + (A + B) + '. One outcome out of 36: P = 1/36.' + (A !== B ? ' (' + B + ', ' + A + ') is a different one.' : '');
      } else if (A || B) {
        result.textContent = (A ? 'Blue shows ' + A : 'Grey shows ' + B) + ': 6 outcomes are still possible. Now pick the other die.';
      } else {
        result.textContent = 'Each blue face pairs with 6 grey faces: 6 × 6 = 36 outcomes. Pick a die or roll.';
      }
    }
    draw();
  });
})();
