(function () {
  document.querySelectorAll('[data-flashcards]').forEach(function (root) {
    if (root.dataset.ready) return; root.dataset.ready = '1';
    var deck = JSON.parse(root.querySelector('script').textContent);
    var cards = deck.cards, total = cards.length;
    var mode = 'ab', queue = [], done = 0, flipped = false;
    function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt) e.textContent = txt; return e; }
    function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    root.hidden = false; root.textContent = '';
    var head = el('div', 'fc__head');
    var title = el('p', 'fc__title', 'Flashcards: ' + deck.title.toLowerCase());
    var modes = el('div', 'fc__modes'); modes.setAttribute('role', 'group'); modes.setAttribute('aria-label', 'Card direction');
    var bAB = el('button', 'fc__mode', deck.front + ' → ' + deck.back), bBA = el('button', 'fc__mode', deck.back + ' → ' + deck.front);
    [bAB, bBA].forEach(function (b) { b.type = 'button'; modes.appendChild(b); });
    head.appendChild(title); if (!deck.oneway) head.appendChild(modes);
    var status = el('p', 'fc__status');
    var card = el('button', 'fc__card'); card.type = 'button';
    var side = el('span', 'fc__side'), main = el('span', 'fc__main'), note = el('span', 'fc__note'), hint = el('span', 'fc__hint');
    card.appendChild(side); card.appendChild(main); card.appendChild(note); card.appendChild(hint);
    var rate = el('div', 'fc__rate');
    var again = el('button', 'fc__btn fc__btn--again', 'Again'), got = el('button', 'fc__btn fc__btn--got', 'Got it');
    [again, got].forEach(function (b) { b.type = 'button'; rate.appendChild(b); });
    var live = el('p', 'fc__live'); live.setAttribute('aria-live', 'polite');
    var end = el('div', 'fc__end'); end.hidden = true;
    var endMsg = el('p', 'fc__endmsg'), restart = el('button', 'fc__btn fc__btn--got', 'Start again'); restart.type = 'button';
    end.appendChild(endMsg); end.appendChild(restart);
    var stage = el('div', 'fc__stage'); stage.appendChild(card); stage.appendChild(rate);
    root.appendChild(head); root.appendChild(status); root.appendChild(stage); root.appendChild(end); root.appendChild(live);

    function face(c, front) {
      var q = mode === 'ab' ? c.a : c.b, a = mode === 'ab' ? c.b : c.a;
      return front ? q : a;
    }
    function render() {
      if (!queue.length) {
        stage.hidden = true; end.hidden = false; status.textContent = '';
        endMsg.textContent = 'All ' + total + ' cards done. Run through them again a day later to make them stick.';
        restart.focus(); return;
      }
      stage.hidden = false; end.hidden = true;
      var c = queue[0];
      card.classList.toggle('is-back', flipped);
      card.classList.toggle('fc__card--sym', !deck.text && (deck.oneway || (flipped ? mode === 'ba' : mode === 'ab')));
      card.classList.toggle('fc__card--text', !!deck.text);
      side.textContent = flipped ? (mode === 'ab' ? deck.back : deck.front) : (mode === 'ab' ? deck.front : deck.back);
      main.textContent = face(c, !flipped);
      note.textContent = flipped ? (c.note || '') : (c.sub || '');
      hint.textContent = flipped ? '' : 'Tap to see the answer';
      rate.hidden = !flipped;
      card.setAttribute('aria-label', flipped ? 'Answer: ' + face(c, false) + (c.note ? '. ' + c.note : '') : 'Question: ' + face(c, true) + '. Press to reveal the answer.');
      status.textContent = 'Left: ' + queue.length + ' · Got it: ' + done + ' of ' + total;
    }
    function reset() { queue = shuffle(cards.slice()); done = 0; flipped = false; render(); }
    function setMode(m) { mode = m; bAB.setAttribute('aria-pressed', m === 'ab'); bBA.setAttribute('aria-pressed', m === 'ba'); reset(); }
    card.addEventListener('click', function () {
      flipped = !flipped; render();
      live.textContent = flipped ? 'Answer: ' + face(queue[0], false) : '';
      if (flipped) got.focus();
    });
    got.addEventListener('click', function () { queue.shift(); done++; flipped = false; render(); card.focus(); });
    again.addEventListener('click', function () {
      var c = queue.shift(); queue.splice(Math.min(3, queue.length), 0, c); flipped = false; render(); card.focus();
    });
    restart.addEventListener('click', reset);
    bAB.addEventListener('click', function () { setMode('ab'); });
    bBA.addEventListener('click', function () { setMode('ba'); });
    setMode('ab');
  });
})();
