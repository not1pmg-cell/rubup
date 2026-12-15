// Демо-замена гайда по кейсам/батлам (оригинальный модуль отсутствует).
const TEXT = {
  case: "Выберите кейс, нажмите «Открыть» и получите случайный предмет. Предмет попадёт в инвентарь.",
  battle: "Игроки открывают одинаковые кейсы. Побеждает тот, у кого суммарная стоимость предметов выше.",
};
export function openGuide(kind, trigger) {
  const el = document.createElement("div");
  el.setAttribute("role", "dialog");
  el.style.cssText = "position:fixed;inset:0;z-index:1000;background:rgba(6,8,14,.72);display:flex;align-items:center;justify-content:center;padding:16px";
  el.innerHTML = `<div style="max-width:420px;background:var(--s1,#1a1d2b);border-radius:18px;padding:20px">
    <h2 style="margin:0 0 10px;font-size:18px">Как это работает</h2>
    <p style="margin:0 0 16px;opacity:.8;line-height:1.45"></p>
    <button type="button" style="width:100%;padding:12px;border:0;border-radius:12px;background:var(--accent,#6d5cff);color:#fff;font:inherit;cursor:pointer">Понятно</button>
  </div>`;
  el.querySelector("p").textContent = TEXT[kind] || TEXT.case;
  const close = () => { el.remove(); trigger?.focus?.(); };
  el.addEventListener("click", (e) => { if (e.target === el || e.target.closest("button")) close(); });
  document.body.append(el);
  el.querySelector("button").focus();
  return { close };
}
