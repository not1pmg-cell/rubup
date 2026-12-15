// Демо-замена модуля поиска игр (оригинал отсутствует в исходниках).
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function openGameSearch({ games = [], trigger = null, onClose } = {}) {
  const el = document.createElement("div");
  el.className = "rs-search";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", "Поиск игр");
  el.style.cssText = "position:fixed;inset:0;z-index:1000;background:rgba(6,8,14,.72);display:flex;align-items:flex-start;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 12px 12px";
  el.innerHTML = `<div style="width:100%;max-width:520px;background:var(--s1,#1a1d2b);border-radius:18px;padding:12px;box-shadow:0 20px 60px rgba(0,0,0,.5)">
    <div style="display:flex;gap:8px">
      <input type="search" placeholder="Найти игру" autocomplete="off" style="flex:1;min-width:0;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:inherit;font:inherit;font-size:16px">
      <button type="button" data-close style="padding:0 14px;border-radius:12px;border:0;background:rgba(255,255,255,.08);color:inherit;font:inherit;cursor:pointer">Закрыть</button>
    </div>
    <div data-list style="margin-top:10px;max-height:60vh;overflow:auto;display:flex;flex-direction:column;gap:4px"></div>
  </div>`;
  const input = el.querySelector("input");
  const list = el.querySelector("[data-list]");
  const draw = () => {
    const q = input.value.trim().toLowerCase();
    const found = (games || []).filter((g) => !q || `${g.name || ""} ${g.tag || ""} ${g.id || ""}`.toLowerCase().includes(q));
    list.innerHTML = found.length
      ? found.map((g) => `<a href="#/game/${encodeURIComponent(g.id)}" style="display:block;padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.04);color:inherit;text-decoration:none"><b>${esc(g.name || g.id)}</b>${g.tag ? `<span style="opacity:.6;margin-left:8px">${esc(g.tag)}</span>` : ""}</a>`).join("")
      : `<div style="padding:16px;opacity:.7;text-align:center">Ничего не найдено</div>`;
  };
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    removeEventListener("keydown", onKey);
    el.remove();
    onClose?.();
    trigger?.focus?.();
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  el.addEventListener("click", (e) => {
    if (e.target === el || e.target.closest("[data-close]") || e.target.closest("a[href]")) close();
  });
  input.addEventListener("input", draw);
  addEventListener("keydown", onKey);
  document.body.append(el);
  draw();
  setTimeout(() => input.focus(), 0);
  return { el, close };
}
