const DEVA_DIGITS = '०१२३४५६७८९';

export const num = (n: number, mr: boolean) => (mr ? String(n).replace(/\d/g, (d) => DEVA_DIGITS[+d]) : String(n));

export function duration(total: number, mr: boolean): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (!h) return mr ? `${num(m, true)} मिनिटे` : `${m} min`;
  return mr ? `${num(h, true)} तास ${num(m, true)} मिनिटे` : `${h} h ${m} min`;
}
