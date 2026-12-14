/* RubUP Mines — demo transport (restored): serves /api/mn/* from the local engine. */
(function () {
  "use strict";
  var D = window.RubupDemo, orig = window.fetch;
  if (!D || typeof orig !== "function") return;
  function reply(status, data) { return new Response(JSON.stringify(data), { status: status, headers: { "Content-Type": "application/json" } }); }
  window.fetch = function (input, init) {
    var url;
    try { url = new URL(typeof input === "string" ? input : (input && input.url) || String(input), location.href); } catch (e) { return orig.apply(this, arguments); }
    if (url.origin !== location.origin || url.pathname.indexOf("/api/mn/") !== 0) return orig.apply(this, arguments);
    var path = url.pathname.slice(7) + url.search, body = null;
    try { body = init && init.body ? JSON.parse(init.body) : null; } catch (e) {}
    return D.moneyCommit(function () { return D.route(path, body); }).then(
      function (data) { return reply(200, data); },
      function (err) { return reply(err.status || 500, { detail: err.message || "Ошибка" }); }
    );
  };
})();
