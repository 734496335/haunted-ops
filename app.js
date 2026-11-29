// Haunted Ops — Renderer
(function () {
  var SEANCE_INTERVAL_MS = 30000;
  var spirits = window.SPIRITS || [];
  var latest = {}; // id -> result
  var grid = document.getElementById('graveyard');
  var verdictEl = document.getElementById('verdict');
  var hauntingsEl = document.getElementById('hauntings');
  var lastSeanceEl = document.getElementById('last-seance');
  var nextSeanceEl = document.getElementById('next-seance');
  var drawer = document.getElementById('drawer');
  var drawerTitle = document.getElementById('drawer-title');
  var drawerBody = document.getElementById('drawer-body');
  var cards = {};
  var nextAt = null;

  var STATE_META = {
    resting: { icon: '🪦', label: 'Resting' },
    stirring: { icon: '🌫️', label: 'Stirring' },
    haunting: { icon: '👻', label: 'Haunting' },
    unknown: { icon: '🕯️', label: 'Awaiting first séance' }
  };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function buildCards() {
    spirits.forEach(function (spirit) {
      var card = el('article', 'tombstone state-unknown');
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', spirit.name + ' details');

      var grave = el('div', 'grave', spirit.grave);
      var name = el('h2', 'spirit-name', spirit.name);
      var epitaph = el('p', 'epitaph', spirit.epitaph);
      var badge = el('div', 'badge', STATE_META.unknown.icon + ' ' + STATE_META.unknown.label);
      var ecto = el('div', 'ectoplasm', 'Ectoplasm Level: —');
      var spark = el('div', 'sparkline');
      for (var i = 0; i < 20; i++) spark.appendChild(el('span', 'spark empty'));
      var url = el('div', 'spirit-url', spirit.url);

      card.append(grave, name, epitaph, badge, ecto, spark, url);
      card.addEventListener('click', function () { openDrawer(spirit); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDrawer(spirit); }
      });
      grid.appendChild(card);
      cards[spirit.id] = { card: card, badge: badge, ecto: ecto, spark: spark };
    });
  }

  function renderSpirit(spirit) {
    var view = cards[spirit.id];
    var result = latest[spirit.id];
    if (!view || !result) return;
    var meta = STATE_META[result.state];
    view.card.className = 'tombstone state-' + result.state;
    view.badge.textContent = meta.icon + ' ' + meta.label;
    var avg = window.Seance.ectoplasm(spirit.id);
    view.ecto.textContent = 'Ectoplasm Level: ' + (avg == null ? '—' : avg + ' ms');
    var hist = window.Seance.getHistory(spirit.id);
    var cells = view.spark.children;
    for (var i = 0; i < cells.length; i++) {
      var r = hist[hist.length - cells.length + i];
      cells[i].className = 'spark ' + (r ? r.state : 'empty');
      cells[i].title = r ? (STATE_META[r.state].label + ' · ' + r.latencyMs + ' ms · ' + r.at.toLocaleTimeString()) : '';
    }
  }

  function renderHeader() {
    var hauntings = spirits.filter(function (s) { return latest[s.id] && latest[s.id].state === 'haunting'; }).length;
    var stirring = spirits.filter(function (s) { return latest[s.id] && latest[s.id].state === 'stirring'; }).length;
    hauntingsEl.textContent = hauntings;
    if (Object.keys(latest).length === 0) {
      verdictEl.textContent = 'The séance has begun…';
    } else if (hauntings === 0 && stirring === 0) {
      verdictEl.textContent = 'All quiet in the graveyard.';
    } else if (hauntings === 0) {
      verdictEl.textContent = 'Mostly quiet… but something stirs.';
    } else {
      verdictEl.textContent = 'The graveyard is HAUNTED tonight.';
    }
  }

  function openDrawer(spirit) {
    var hist = window.Seance.getHistory(spirit.id).slice(-5).reverse();
    drawerTitle.textContent = spirit.grave + ' ' + spirit.name;
    drawerBody.innerHTML = '';
    var meta = el('p', 'drawer-meta',
      spirit.url + ' · mode: ' + spirit.mode + ' · Ectoplasm Level: ' +
      (window.Seance.ectoplasm(spirit.id) == null ? '—' : window.Seance.ectoplasm(spirit.id) + ' ms'));
    drawerBody.appendChild(meta);
    if (!hist.length) {
      drawerBody.appendChild(el('p', null, 'No séances yet for this spirit.'));
    } else {
      var list = el('ul', 'drawer-list');
      hist.forEach(function (r) {
        var m = STATE_META[r.state];
        list.appendChild(el('li', null,
          m.icon + ' ' + m.label + ' — ' + r.at.toLocaleTimeString() +
          ' · ' + r.latencyMs + ' ms · ' + r.detail));
      });
      drawerBody.appendChild(list);
    }
    drawer.hidden = false;
  }

  document.getElementById('drawer-close').addEventListener('click', function () { drawer.hidden = true; });
  drawer.addEventListener('click', function (e) { if (e.target === drawer) drawer.hidden = true; });

  async function seance() {
    document.body.classList.add('seance-running');
    var results = await window.Seance.run(spirits);
    latest = Object.assign({}, latest, results);
    spirits.forEach(renderSpirit);
    renderHeader();
    lastSeanceEl.textContent = new Date().toLocaleTimeString();
    nextAt = Date.now() + SEANCE_INTERVAL_MS;
    document.body.classList.remove('seance-running');
  }

  setInterval(function () {
    if (!nextAt) { nextSeanceEl.textContent = '—'; return; }
    var s = Math.max(0, Math.round((nextAt - Date.now()) / 1000));
    nextSeanceEl.textContent = s + 's';
  }, 500);

  buildCards();
  renderHeader();
  seance();
  setInterval(seance, SEANCE_INTERVAL_MS);
})();
