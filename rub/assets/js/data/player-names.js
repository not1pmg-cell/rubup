 
const KNOWN = {};
const NAMES = ['Александр','Борис','Виктор','Григорий','Денис','Елена','Женя','Злата',
  'Иван','Кирилл','Лиза','Марат','Ника','Олег','Павел','Роман','Саша','Тимур','Юлия','Яна'];
export function demoPlayerName(value) {
  const s = String(value ?? '').trim();
  if (!s.includes('***')) return s || 'Игрок';
  if (KNOWN[s]) return KNOWN[s];
  let h = 2166136261;
  for (const ch of s) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  return `${NAMES[h % NAMES.length]}_${h % 10000}`;
}
