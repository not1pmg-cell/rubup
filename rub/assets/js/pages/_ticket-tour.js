// Демо-замена раздела турниров (оригинальный модуль отсутствует).
function view(root) {
  root.innerHTML = `<section style="padding:32px 16px;text-align:center">
    <h1 style="margin:0 0 8px;font-size:22px">Турниры</h1>
    <p style="margin:0;opacity:.7">Турниры скоро появятся.</p>
  </section>`;
}
export async function render(root) { view(root); }
export function mount() { return () => {}; }
export function onCurrency(root) { view(root); }
