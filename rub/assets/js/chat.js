// Демо-замена чата (оригинальный модуль отсутствует, сервера чата нет).
export function mountChat(host) {
  const box = document.createElement("div");
  box.style.cssText = "padding:24px 16px;text-align:center;opacity:.75";
  box.textContent = "Чат недоступен в демо-режиме.";
  host?.replaceChildren?.(box);
  return { destroy() { box.remove(); }, off: true };
}
