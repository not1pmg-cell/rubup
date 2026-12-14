/* RubUP Mines — local demo engine (restored). Same response shapes as /api/mn. */
(function () {
  "use strict";
  var CELLS = 25, EDGE_BPS = 300, KEY = "rubup-mines-demo-v1", HIST_MAX = 50;
  var W = window.RubupDemoWallet;

  function C(n, k) { if (k < 0 || k > n) return 0n; var r = 1n; for (var i = 0; i < k; i++) r = r * BigInt(n - i) / BigInt(i + 1); return r; }
  function multBps(mines, k) { return k <= 0 ? 10000 : Number(BigInt(10000 - EDGE_BPS) * C(CELLS, k) / C(CELLS - mines, k)); }
  function payoutOf(stake, mines, k) {
    if (k <= 0) return stake;
    var num = BigInt(Math.round(stake * 100)) * BigInt(10000 - EDGE_BPS) * C(CELLS, k), den = 10000n * C(CELLS - mines, k);
    return Number(num / den) / 100;
  }
  var CONFIG = (function () {
    var modes = [];
    for (var m = 1; m < CELLS; m++) { var ladder = []; for (var k = 1; k <= CELLS - m; k++) ladder.push(multBps(m, k)); modes.push({ mines: m, ladder: ladder }); }
    return { cells: CELLS, modes: modes, min_bet: 1, max_bet: 1000000, max_win: 100000000, edge_bps: EDGE_BPS, payout_math: 3, demo: true };
  })();

  function rnd(n) { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
  function uid() { var a = new Uint8Array(8); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return b.toString(16).padStart(2, "0"); }).join(""); }
  function placeBombs(m) { var cells = []; for (var i = 0; i < CELLS; i++) cells.push(i); for (var j = CELLS - 1; j > 0; j--) { var k = rnd(j + 1), t = cells[j]; cells[j] = cells[k]; cells[k] = t; } return cells.slice(0, m).sort(function (a, b) { return a - b; }); }

  function load(ns) { try { var s = JSON.parse(localStorage.getItem(KEY + ns) || "null"); if (s && typeof s === "object") return { round: s.round || null, history: Array.isArray(s.history) ? s.history : [] }; } catch (e) {} return { round: null, history: [] }; }
  function save(ns, s) { try { localStorage.setItem(KEY + ns, JSON.stringify(s)); } catch (e) {} }
  function fail(status, msg) { return Object.assign(new Error(msg), { status: status, detail: msg }); }

  function pub(r) {
    var k = r.opened.length;
    return { id: r.id, key: r.key || "", stake: r.stake, mines: r.mines, opened: r.opened.slice(), mult_bps: multBps(r.mines, k),
      next_mult_bps: k < CELLS - r.mines ? multBps(r.mines, k + 1) : null, payout: k ? payoutOf(r.stake, r.mines, k) : 0, payout_max: k ? payoutOf(r.stake, r.mines, k) : 0 };
  }
  function close(ns, s, r, status, payout) {
    var k = r.opened.length;
    s.history.unshift({ id: r.id, key: r.key || "", status: status, stake: r.stake, mines: r.mines, opened: k, mult_bps: status === "won" ? multBps(r.mines, k) : 0, payout: payout, at: new Date().toISOString() });
    s.history.length > HIST_MAX && (s.history.length = HIST_MAX);
    s.round = null; save(ns, s);
  }

  /* gift: stake is paid by a gift, so the demo wallet is not touched */
  function make(ns, gift) {
    var bal = function () { return gift ? undefined : W.get(); };
    var withBal = function (o) { if (!gift) o.balance = W.get(); return o; };
    return {
      config: function () { return CONFIG; },
      state: function () { var s = load(ns); return withBal({ config: CONFIG, round: s.round ? pub(s.round) : null, closed: null }); },
      history: function (n) { var s = load(ns); return { history: s.history.slice(0, Math.max(1, Number(n) || 12)) }; },
      start: function (b) {
        var s = load(ns); b = b || {};
        if (s.round) throw fail(409, "Сначала доиграйте раунд");
        var stake = Math.floor(Number(b.stake) || 0), mines = Math.floor(Number(b.mines) || 0);
        if (mines < 1 || mines >= CELLS) throw fail(400, "Неверное число мин");
        if (stake < CONFIG.min_bet) throw fail(400, "Минимальная ставка " + CONFIG.min_bet);
        if (stake > CONFIG.max_bet) throw fail(400, "Максимальная ставка " + CONFIG.max_bet);
        if (!gift && !W.debit(stake)) throw fail(402, "Не хватает демо-баланса");
        s.round = { id: uid(), key: b.key || "", stake: stake, mines: mines, bombs: placeBombs(mines), opened: [], at: Date.now() };
        save(ns, s); bal();
        return withBal({ round: pub(s.round) });
      },
      open: function (b) {
        var s = load(ns), r = s.round; b = b || {};
        if (!r || (b.round_id && b.round_id !== r.id)) throw fail(409, "Раунд не найден");
        var cell = Math.floor(Number(b.cell));
        if (!(cell >= 0 && cell < CELLS)) throw fail(400, "Неверная клетка");
        if (r.opened.indexOf(cell) >= 0) return withBal(Object.assign({ hit: false }, pub(r)));
        if (r.bombs.indexOf(cell) >= 0) { var bombs = r.bombs.slice(); close(ns, s, r, "lost", 0); return withBal({ hit: true, cell: cell, bombs: bombs, stake: r.stake, mines: r.mines }); }
        r.opened.push(cell);
        if (r.opened.length >= CELLS - r.mines) {
          var p = payoutOf(r.stake, r.mines, r.opened.length), out = Object.assign({ hit: false, done: true, bombs: r.bombs.slice() }, pub(r));
          gift || W.credit(p); close(ns, s, r, "won", p); return withBal(out);
        }
        save(ns, s);
        return withBal(Object.assign({ hit: false, done: false }, pub(r)));
      },
      cashout: function (b) {
        var s = load(ns), r = s.round; b = b || {};
        if (!r || (b.round_id && b.round_id !== r.id)) throw fail(409, "Раунд не найден");
        if (!r.opened.length) throw fail(400, "Откройте хотя бы одну клетку");
        var p = payoutOf(r.stake, r.mines, r.opened.length), out = Object.assign({ bombs: r.bombs.slice() }, pub(r), { payout: p });
        gift || W.credit(p); close(ns, s, r, "won", p);
        return withBal(out);
      }
    };
  }

  var engine = make("", false), giftEngine = make(":gift", true);
  function route(eng, path, body) {
    var p = String(path || "").split("?")[0], q = String(path || "").split("?")[1] || "";
    var lim = (q.match(/(?:^|&)limit=(\d+)/) || [])[1];
    if (p === "/state") return eng.state();
    if (p === "/history") return eng.history(lim);
    if (p === "/config") return { config: CONFIG };
    if (p === "/start") return eng.start(body);
    if (p === "/open") return eng.open(body);
    if (p === "/cashout") return eng.cashout(body);
    throw fail(404, "Не найдено");
  }
  function lock(fn) {
    var run = function () { return Promise.resolve().then(fn); };
    try { if (navigator.locks && navigator.locks.request) return navigator.locks.request("rubup-demo-money", run); } catch (e) {}
    return run();
  }

  window.RubupDemo = { engine: engine, config: CONFIG, route: function (p, b) { return route(engine, p, b); }, moneyCommit: lock };
  window.RubupGiftMines = {
    owner: "demo",
    call: function (path, body, key) {
      try { var d = route(giftEngine, path, body); if (d && d.round && key) d.round.key = key; return { status: 200, data: d }; }
      catch (e) { return { status: e.status || 500, data: { detail: e.message } }; }
    }
  };
})();
