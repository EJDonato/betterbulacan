// Numbers are stored as written in the source. Bulacan landlines without an area code get 044.
export function telHref(number: string) {
  const digits = number.replace(/\D/g, '');
  if (digits === '911') return 'tel:911';
  if (digits.length === 7) return `tel:+6344${digits}`;
  return `tel:+${digits.replace(/^0/, '63')}`;
}
