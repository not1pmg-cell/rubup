
export const walletText = value => String(value ?? '')
  .replace(/\u0451/g, 'е').replace(/\u0401/g, 'Е')
  .replace(/([,;:])?\s*\u2014\s*/g, (_, punctuation) => (punctuation || ',') + ' ');
