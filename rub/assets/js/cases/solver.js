const PRICE_SRC = ['floor', 'floor1', 'floor1cap'];
const MODEL_CAP = 1_000_000;
export const TICKETS = 1_000_000;
export const modelTradable = (m, minListed = 3) => !!m && !m.crafted && PRICE_SRC.includes(m.priceSrc) && m.listed >= minListed && m.priceRub > 0 && m.priceRub <= MODEL_CAP;
export const canonicalTable = (id, price, rows) => JSON.stringify({ case: id, price, tickets: TICKETS, rows: rows.map((r) => [r.key, r.rub, r.from, r.to]) });
export const tableIdOf = (hash) => 100000 + (parseInt(hash.slice(0, 8), 16) % 900000);
export function solveTable() { throw new Error('Таблицы кейсов считает сервер'); }
