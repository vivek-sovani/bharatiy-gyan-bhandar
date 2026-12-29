import type { Subhashit } from './subhashit-data';

const MR: Record<string, string> = { 'Nītiśataka': 'नीतिशतक', 'Śṛṅgāraśataka': 'शृंगारशतक', 'Vairāgyaśataka': 'वैराग्यशतक' };

export function subhashitSource(s: Subhashit, lang: string) {
  if (lang !== 'mr') return s.source;
  const no = s.source.split('verse ')[1].replace(/\d/g, (d) => '०१२३४५६७८९'[+d]).replace('a', 'अ');
  return `${MR[s.shataka]}, श्लोक ${no}`;
}

export const aboutShatakas = (lang: string) => ({
  label: lang === 'mr' ? 'भर्तृहरीच्या तीन शतकांविषयी वाचा' : 'Read about Bhartṛhari’s three collections',
  path: '/subhashita/bhartrihari/',
});
