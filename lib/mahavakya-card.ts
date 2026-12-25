import type { Mahavakya } from './mahavakya-data';
import type { Card } from './verse-cards';

export function mahavakyaCard(v: Mahavakya): Card | undefined {
  if (!v.page) return undefined;
  return {
    id: v.page,
    deva: v.deva.split('\n'),
    mr: { title: 'महावाक्य', meaning: v.meaningMr, source: v.source },
    en: { title: 'Great saying', meaning: v.meaningEn, source: v.source },
  };
}
