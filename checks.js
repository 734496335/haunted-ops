// Haunted Ops — Séance Engine
// Runs health checks from the browser and classifies each Spirit as
// Resting (ok, fast), Stirring (ok but slow, or degraded), or Haunting (failed).
(function () {
  var TIMEOUT_MS = 8000;
  var LATENCY_BUDGET_MS = 1500;
  var HISTORY_LIMIT = 20;

  // history: { spiritId: [ {state, latencyMs, at, detail}, ... ] } oldest → newest
  var history = {};

  function getPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc == null ? acc : acc[key];
    }, obj);
  }

  function classify(spirit, outcome) {
    // outcome: { ok, degraded, latencyMs, detail }
    if (!outcome.ok) return 'haunting';
    if (outcome.degraded) return 'stirring';
    return outcome.latencyMs <= LATENCY_BUDGET_MS ? 'resting' : 'stirring';
  }

  async function fetchWithTimeout(url, options) {
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, TIMEOUT_MS);
    try {
      return await fetch(url, Object.assign({}, options, { signal: controller.signal, cache: 'no-store' }));
    } finally {
      clearTimeout(timer);
    }
  }

  async function checkSpirit(spirit) {
    var started = performance.now();
    var outcome = { ok: false, degraded: false, latencyMs: null, detail: '' };
    try {
      if (spirit.mode === 'nocors') {
        await fetchWithTimeout(spirit.url, { mode: 'no-cors' });
        outcome.ok = true;
        outcome.detail = 'reachable (reachability-only, no CORS)';
      } else if (spirit.mode === 'json-status') {
        var res = await fetchWithTimeout(spirit.url, {});
        outcome.latencyMs = Math.round(performance.now() - started);
        if (!res.ok) {
          outcome.detail = 'HTTP ' + res.status;
        } else {
          var payload = await res.json();
          var value = getPath(payload, spirit.statusPath);
          outcome.detail = spirit.statusPath + ' = ' + JSON.stringify(value);
          if ((spirit.okValues || []).indexOf(value) !== -1) {
            outcome.ok = true;
          } else if ((spirit.degradedValues || []).indexOf(value) !== -1) {
            outcome.ok = true;
            outcome.degraded = true;
          } else if (value != null) {
            outcome.ok = true;
            outcome.degraded = true;
            outcome.detail += ' (treated as degraded)';
          }
        }
        outcome.latencyMs = Math.round(performance.now() - started);
        return finish(spirit, outcome);
      } else { // http
        var r = await fetchWithTimeout(spirit.url, {});
        outcome.ok = r.ok;
        outcome.detail = 'HTTP ' + r.status;
        // Drain the body so the timing includes the full response.
        try { await r.text(); } catch (e) { /* body errors do not change status */ }
      }
    } catch (err) {
      outcome.ok = false;
      outcome.detail = err && err.name === 'AbortError' ? 'timeout after ' + TIMEOUT_MS + ' ms' : 'network error';
    }
    outcome.latencyMs = Math.round(performance.now() - started);
    return finish(spirit, outcome);
  }

  function finish(spirit, outcome) {
    var result = {
      state: classify(spirit, outcome),
      latencyMs: outcome.latencyMs,
      at: new Date(),
      detail: outcome.detail
    };
    if (!history[spirit.id]) history[spirit.id] = [];
    history[spirit.id].push(result);
    if (history[spirit.id].length > HISTORY_LIMIT) history[spirit.id].shift();
    return result;
  }

  async function runSeance(spirits) {
    var settled = await Promise.allSettled(spirits.map(checkSpirit));
    var results = {};
    settled.forEach(function (entry, i) {
      if (entry.status === 'fulfilled') results[spirits[i].id] = entry.value;
    });
    return results;
  }

  function getHistory(id) { return history[id] || []; }

  function ectoplasm(id) {
    var h = getHistory(id).filter(function (r) { return typeof r.latencyMs === 'number'; });
    if (!h.length) return null;
    return Math.round(h.reduce(function (sum, r) { return sum + r.latencyMs; }, 0) / h.length);
  }

  window.Seance = {
    run: runSeance,
    getHistory: getHistory,
    ectoplasm: ectoplasm,
    LATENCY_BUDGET_MS: LATENCY_BUDGET_MS
  };
})();
