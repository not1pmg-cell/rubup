

export const isHiddenNumber = it => !!it && (it.номер === true || it.kind === 'number'
  || /^num[-+]888\d{8}$/.test(String(it.key || it.ключ || ''))
  || /^\+888\d{8}$/.test(String(it.name || '').replace(/[\s()-]/g, '')));
