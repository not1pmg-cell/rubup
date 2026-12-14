/* RubUP Mines — demo wallet (restored). Shares the site demo balance in localStorage. */
(function () {
  "use strict";
  var KEY = "rubup-demo-wallet", START = 1e7, FIELDS = ["rub", "balance", "rubles", "amount"];
  var mem = null, subs = [];
  var inFrame = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return mem; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) { mem = v; } }
  function r2(n) { return Math.round(n * 100) / 100; }
  function parse(raw) {
    if (raw == null || raw === "") return null;
    var v = raw; try { v = JSON.parse(raw); } catch (e) {}
    if (typeof v === "number" || (typeof v === "string" && v.trim() !== "")) { var n = Number(v); return isFinite(n) ? { rub: n, obj: null } : null; }
    if (v && typeof v === "object") for (var i = 0; i < FIELDS.length; i++) { var x = Number(v[FIELDS[i]]); if (v[FIELDS[i]] != null && isFinite(x)) return { rub: x, obj: v }; }
    return null;
  }
  function notify(v) {
    subs.forEach(function (f) { try { f(v); } catch (e) { console.error(e); } });
    if (inFrame) try { parent.postMessage({ type: "rubup:balance", rub: v, game: "mines", demo: true }, location.origin); } catch (e) {}
  }
  var W = {
    KEY: KEY, START: START,
    exact: function () { var p = parse(read()); if (!p || p.rub < 0) return W.set(START, true); return r2(p.rub); },
    get: function () { return Math.max(0, Math.floor(W.exact())); },
    set: function (n, quiet) {
      var v = r2(Math.max(0, Number(n) || 0)), p = parse(read()), obj = (p && p.obj) || { currency: "RUB", v: 1 };
      write(JSON.stringify(Object.assign({}, obj, { rub: v, balance: v, updated: Date.now() })));
      if (!quiet) notify(Math.floor(v));
      return v;
    },
    debit: function (n) { n = Number(n) || 0; if (!(n > 0)) return true; var b = W.exact(); if (b + 1e-9 < n) return false; W.set(b - n); return true; },
    credit: function (n) { n = Number(n) || 0; return n > 0 ? W.set(W.exact() + n) : W.exact(); },
    refill: function () { W.set(START); return W.get(); },
    onChange: function (f) { if (typeof f === "function") subs.push(f); return function () { subs = subs.filter(function (g) { return g !== f; }); }; }
  };
  window.addEventListener("storage", function (e) { if (e.key === KEY) notify(W.get()); });
  window.RubupDemoWallet = W;
})();
