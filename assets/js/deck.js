/* Interactive 52-card deck: 4 suit stacks, shuffle/unshuffle, combinable filters, pick a card up. */
(function () {
  var SUITS = [
    { k: 'S', name: 'Spades', sym: '♠', red: false },
    { k: 'C', name: 'Clubs', sym: '♣', red: false },
    { k: 'H', name: 'Hearts', sym: '♥', red: true },
    { k: 'D', name: 'Diamonds', sym: '♦', red: true }
  ];
  var RANKS = ['A', 'K', 'Q', 'J', '10', '9', '8', '7', '6', '5', '4', '3', '2'];
  var RANK_NAME = { A: 'Ace', K: 'King', Q: 'Queen', J: 'Jack' };
  var FILTERS = [
    { key: 'colour', label: 'Colour', opts: [['all', 'All'], ['red', 'Red'], ['black', 'Black']] },
    { key: 'suit', label: 'Suit', opts: [['all', 'All'], ['S', '♠ Spades'], ['C', '♣ Clubs'], ['H', '♥ Hearts'], ['D', '♦ Diamonds']] },
    { key: 'kind', label: 'Card', opts: [['all', 'All'], ['face', 'Face (K Q J)'], ['ace', 'Aces'], ['king', 'Kings'], ['number', 'Numbers 2–10']] }
  ];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  document.querySelectorAll('[data-deck]').forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = '1';
    root.hidden = false;

    var cards = [];
    SUITS.forEach(function (s, si) {
      RANKS.forEach(function (r, ri) {
        cards.push({ id: s.k + r, suit: s, si: si, rank: r, ri: ri,
          name: (RANK_NAME[r] || r) + ' of ' + s.name,
          face: r === 'K' || r === 'Q' || r === 'J' });
      });
    });
    var state = { colour: 'all', suit: 'all', kind: 'all', not: false, sorted: true, order: cards.map(function (c) { return c.id; }) };

    /* ---------- build UI ---------- */
    var head = el('div', 'deck__head');
    head.appendChild(el('p', 'deck__title', 'The deck: 52 cards'));
    var actions = el('div', 'deck__actions');
    var bShuffle = el('button', 'deck__btn deck__btn--dark', 'Shuffle');
    var bSort = el('button', 'deck__btn', 'Unshuffle');
    [bShuffle, bSort].forEach(function (b) { b.type = 'button'; actions.appendChild(b); });
    head.appendChild(actions);

    var filters = el('div', 'deck__filters');
    var groupBtns = {};
    FILTERS.forEach(function (f) {
      var g = el('div', 'deck__group'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', f.label);
      g.appendChild(el('span', 'deck__glabel', f.label));
      var wrap = el('div', 'deck__chips');
      groupBtns[f.key] = f.opts.map(function (o) {
        var b = el('button', 'deck__chip', o[1]); b.type = 'button'; b.dataset.v = o[0];
        b.addEventListener('click', function () { state[f.key] = o[0]; if (!anyFilter()) state.not = false; update(true); });
        wrap.appendChild(b); return b;
      });
      g.appendChild(wrap); filters.appendChild(g);
    });
    var gNot = el('div', 'deck__group');
    gNot.appendChild(el('span', 'deck__glabel', 'Flip it'));
    var bNot = el('button', 'deck__chip deck__chip--not', 'NOT (the rest)'); bNot.type = 'button';
    bNot.addEventListener('click', function () { state.not = !state.not; update(true); });
    var bClear = el('button', 'deck__chip deck__chip--clear', 'Clear all'); bClear.type = 'button';
    bClear.addEventListener('click', function () { state.colour = state.suit = state.kind = 'all'; state.not = false; update(true); });
    var notWrap = el('div', 'deck__chips'); notWrap.appendChild(bNot); notWrap.appendChild(bClear);
    gNot.appendChild(notWrap); filters.appendChild(gNot);

    var result = el('div', 'deck__result');
    var rNum = el('p', 'deck__num');
    var rText = el('div', 'deck__rtext');
    var rWhat = el('p', 'deck__what'), rSum = el('p', 'deck__sum'), rP = el('p', 'deck__p');
    rText.appendChild(rWhat); rText.appendChild(rSum); rText.appendChild(rP);
    result.appendChild(rNum); result.appendChild(rText);

    var hint = el('p', 'deck__hint', 'Tap any card to pick it up.');
    var table = el('div', 'deck__table');
    var shufNote = el('p', 'deck__shufnote', 'Shuffled: every card is equally likely to be anywhere. The suits are mixed, but the counts do not change.');
    table.appendChild(shufNote);
    var rows = SUITS.map(function (s) {
      var row = el('div', 'deck__row');
      var rh = el('p', 'deck__rowhead');
      var sym = el('span', 'deck__rowsym' + (s.red ? ' is-red' : ''), s.sym);
      var nm = el('span', 'deck__rowname', s.name);
      var meta = el('span', 'deck__rowmeta', (s.red ? 'Red' : 'Black'));
      var cnt = el('span', 'deck__rowcount');
      rh.appendChild(sym); rh.appendChild(nm); rh.appendChild(meta); rh.appendChild(cnt);
      var fan = el('div', 'deck__fan');
      row.appendChild(rh); row.appendChild(fan); table.appendChild(row);
      return { row: row, head: rh, fan: fan, count: cnt };
    });

    var live = el('p', 'deck__live'); live.setAttribute('aria-live', 'polite');

    root.appendChild(head); root.appendChild(filters); root.appendChild(result);
    root.appendChild(hint); root.appendChild(table); root.appendChild(live);

    /* card elements */
    function cardFace(c, big) {
      var b = el(big ? 'div' : 'button', 'deck__card' + (c.suit.red ? ' is-red' : '') + (c.face ? ' is-face' : '') + (big ? ' deck__card--big' : ''));
      var corner = el('span', 'deck__corner');
      corner.appendChild(el('span', 'deck__crank', c.rank));
      corner.appendChild(el('span', 'deck__csuit', c.suit.sym));
      b.appendChild(corner);
      var mid = el('span', 'deck__mid');
      if (c.face) { mid.appendChild(el('span', 'deck__letter', c.rank)); mid.appendChild(el('span', 'deck__msuit', c.suit.sym)); }
      else mid.appendChild(el('span', 'deck__pip', c.suit.sym));
      b.appendChild(mid);
      if (big) {
        var corner2 = corner.cloneNode(true); corner2.className = 'deck__corner deck__corner--end'; b.appendChild(corner2);
      }
      b.setAttribute(big ? 'role' : 'aria-label', big ? 'img' : c.name);
      if (big) b.setAttribute('aria-label', c.name);
      return b;
    }
    var els = {};
    cards.forEach(function (c) {
      var b = cardFace(c, false); b.type = 'button'; b.dataset.id = c.id;
      b.addEventListener('click', function () { pick(c, b); });
      els[c.id] = b;
    });

    /* pick-up dialog */
    var dlg = el('dialog', 'deck__dlg');
    var dInner = el('div', 'deck__dlgin');
    var dCardWrap = el('div', 'deck__dlgcard');
    var dInfo = el('div', 'deck__dlginfo');
    var dName = el('p', 'deck__dlgname'), dTags = el('div', 'deck__tags'), dLine = el('p', 'deck__dlgline'), dLine2 = el('p', 'deck__dlgline');
    var dClose = el('button', 'deck__btn deck__btn--dark', 'Put it back'); dClose.type = 'button';
    dInfo.appendChild(dName); dInfo.appendChild(dTags); dInfo.appendChild(dLine); dInfo.appendChild(dLine2); dInfo.appendChild(dClose);
    dInner.appendChild(dCardWrap); dInner.appendChild(dInfo); dlg.appendChild(dInner);
    root.appendChild(dlg);
    var pickedEl = null;
    dClose.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { if (pickedEl) { pickedEl.classList.remove('is-out'); pickedEl.focus(); pickedEl = null; } });

    function pick(c, srcEl) {
      var from = srcEl.getBoundingClientRect();
      dCardWrap.textContent = '';
      var big = cardFace(c, true); dCardWrap.appendChild(big);
      dName.textContent = c.name;
      dTags.textContent = '';
      [c.suit.red ? 'Red' : 'Black', c.suit.sym + ' ' + c.suit.name, c.face ? 'Face card' : (c.rank === 'A' ? 'Ace (not a face card)' : 'Number card')].forEach(function (t, i) {
        dTags.appendChild(el('span', 'deck__tag' + (i === 0 && c.suit.red ? ' is-red' : ''), t));
      });
      dLine.textContent = 'Exactly 1 of the 52 cards is the ' + c.name + ', so P(' + c.name.toLowerCase() + ') = 1/52.';
      var m = matching();
      dLine2.textContent = anyFilter() && match(c) ? 'It is 1 of the ' + m.length + ' ' + phrase() + ' you filtered.' : 'There are 4 ' + (RANK_NAME[c.rank] ? (c.rank === 'K' ? 'kings' : c.rank === 'Q' ? 'queens' : c.rank === 'J' ? 'jacks' : 'aces') : c.rank + 's') + ' in the deck, one in each suit.';
      dlg.showModal();
      pickedEl = srcEl; srcEl.classList.add('is-out');
      if (!reduce) {
        var to = big.getBoundingClientRect();
        var sx = from.width / to.width, sy = from.height / to.height;
        big.style.transformOrigin = '0 0';
        big.style.transition = 'none';
        big.style.transform = 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px) scale(' + sx + ',' + sy + ')';
        big.getBoundingClientRect();
        big.style.transition = 'transform 380ms cubic-bezier(.2,.8,.2,1)';
        big.style.transform = '';
      }
      dClose.focus();
    }

    /* ---------- logic ---------- */
    function anyFilter() { return state.colour !== 'all' || state.suit !== 'all' || state.kind !== 'all'; }
    function base(c) {
      if (state.colour === 'red' && !c.suit.red) return false;
      if (state.colour === 'black' && c.suit.red) return false;
      if (state.suit !== 'all' && c.suit.k !== state.suit) return false;
      if (state.kind === 'face' && !c.face) return false;
      if (state.kind === 'ace' && c.rank !== 'A') return false;
      if (state.kind === 'king' && c.rank !== 'K') return false;
      if (state.kind === 'number' && (c.face || c.rank === 'A')) return false;
      return true;
    }
    function match(c) { var b = base(c); return state.not && anyFilter() ? !b : b; }
    function matching() { return cards.filter(match); }
    function phrase() {
      var col = state.colour === 'all' ? '' : state.colour + ' ';
      var kind = { all: '', face: 'face cards', ace: 'aces', king: 'kings', number: 'number cards (2–10)' }[state.kind];
      var suit = state.suit === 'all' ? '' : SUITS.filter(function (s) { return s.k === state.suit; })[0].name.toLowerCase();
      var p;
      if (kind && suit) p = col + kind + ' of ' + suit;
      else if (kind) p = col + kind;
      else if (suit) p = col + suit;
      else p = col + 'cards';
      return p.trim();
    }

    function positions() {
      /* returns { id: [rowIndex, order] } */
      var pos = {};
      if (state.sorted) cards.forEach(function (c) { pos[c.id] = [c.si, c.ri]; });
      else state.order.forEach(function (id, i) { pos[id] = [Math.floor(i / 13), i % 13]; });
      return pos;
    }

    function layout() {
      var pos = positions();
      var buckets = [[], [], [], []];
      cards.forEach(function (c) { if (match(c)) buckets[pos[c.id][0]].push([pos[c.id][1], c]); });
      var cw = els[cards[0].id].offsetWidth || 60;
      rows.forEach(function (r, ri) {
        var list = buckets[ri].sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
        var n = list.length, W = r.fan.clientWidth;
        var maxStep = n <= 5 ? cw + 10 : Math.max(22, Math.round(cw * 0.55));
        var step = n > 1 ? Math.min(maxStep, (W - cw) / (n - 1)) : 0;
        list.forEach(function (c, i) {
          var e = els[c.id];
          if (e.parentNode !== r.fan) r.fan.appendChild(e);
          e.hidden = false;
          e.style.left = Math.round(i * step) + 'px';
          e.style.zIndex = i + 1;
        });
        r.row.classList.toggle('is-empty', n === 0);
        r.list = list;
      });
      cards.forEach(function (c) { if (!match(c)) els[c.id].hidden = true; });
    }

    function flip(fn) {
      if (reduce) { fn(); return; }
      var before = {};
      cards.forEach(function (c) { var e = els[c.id]; if (!e.hidden) before[c.id] = e.getBoundingClientRect(); });
      fn();
      var moved = [];
      cards.forEach(function (c) {
        var e = els[c.id]; if (e.hidden) return;
        var a = e.getBoundingClientRect(), b = before[c.id];
        e.style.transition = 'none';
        if (b) e.style.transform = 'translate(' + (b.left - a.left) + 'px,' + (b.top - a.top) + 'px)';
        else { e.style.transform = 'scale(.6)'; e.style.opacity = '0'; }
        moved.push(e);
      });
      root.offsetWidth; /* reflow */
      moved.forEach(function (e, i) {
        e.style.transition = 'transform 420ms cubic-bezier(.2,.8,.2,1) ' + Math.min(i * 6, 240) + 'ms, opacity 300ms ease ' + Math.min(i * 6, 240) + 'ms';
        e.style.transform = ''; e.style.opacity = '';
      });
    }

    function update(animate) {
      FILTERS.forEach(function (f) { groupBtns[f.key].forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === state[f.key]); }); });
      bNot.setAttribute('aria-pressed', state.not); bNot.disabled = !anyFilter(); bClear.disabled = !anyFilter();
      bSort.disabled = state.sorted;
      root.classList.toggle('is-shuffled', !state.sorted);

      if (animate) flip(layout); else layout();

      var m = matching(), n = m.length;
      var bySuit = SUITS.map(function (s) { return m.filter(function (c) { return c.suit === s; }).length; });
      rows.forEach(function (r, i) { r.count.textContent = state.sorted ? bySuit[i] + ' of 13' : ''; });

      rNum.textContent = n;
      var what = anyFilter() ? (state.not ? 'cards that are NOT ' + phrase() : phrase()) : 'cards in the deck';
      rWhat.textContent = what.charAt(0).toUpperCase() + what.slice(1);
      rSum.textContent = '';
      SUITS.forEach(function (s, i) {
        if (i) rSum.appendChild(document.createTextNode(' + '));
        var sp = el('span', s.red ? 'is-red' : '', s.sym + ' ' + bySuit[i]); rSum.appendChild(sp);
      });
      rSum.appendChild(document.createTextNode(' = ' + n));
      var g = gcd(n, 52), simp = n === 0 ? '0 (impossible)' : n === 52 ? '1 (certain)' : (g > 1 ? (n / g) + '/' + (52 / g) : '');
      rP.textContent = anyFilter() ? 'P(' + (state.not ? 'not ' : '') + phrase() + ') = ' + n + '/52' + (simp ? ' = ' + simp : '') : 'Total = 52. Pick a filter to count favourable cards.';
      live.textContent = n + ' ' + what + '.';
    }

    bShuffle.addEventListener('click', function () {
      state.order = shuffle(cards.map(function (c) { return c.id; }));
      state.sorted = false;
      update(true);
    });
    bSort.addEventListener('click', function () { state.sorted = true; update(true); bShuffle.focus(); });

    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(layout, 120); });
    update(false);
  });
})();
