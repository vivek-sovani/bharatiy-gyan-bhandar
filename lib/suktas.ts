import { ASYA_VAMIYA, HIRANYAGARBHA, NASADIYA } from './suktas/creation';
import { AGNI, GAYATRI, SURYA, USHA } from './suktas/deities';
import { INDRA, PARJANYA, SOMA, VARUNA, VISHNU } from './suktas/deities-2';
import { DEVI, DURGA, MEDHA, RATRI, SARASWATI } from './suktas/goddesses';
import { PURUSHA } from './suktas/purusha';
import { SHRI } from './suktas/shri';
import { KARPURA } from './suktas/stotra';
import type { Sukta } from './suktas/types';

export type { Sukta };

const ALL: Sukta[] = [
  PURUSHA, NASADIYA, HIRANYAGARBHA, ASYA_VAMIYA,
  AGNI, GAYATRI, SURYA, USHA, INDRA, VISHNU, VARUNA, SOMA, PARJANYA,
  SHRI, DEVI, RATRI, SARASWATI, DURGA, MEDHA,
  KARPURA,
];

// A link to a hymn page that is not written yet stays hidden until it is.
const ready = new Set(ALL.map((s) => `/vedas/suktas/${s.id}/`));
const open = <T extends Sukta['mr']>(x: T): T => ({ ...x, more: x.more.filter((m) => !m.path.startsWith('/vedas/suktas/') || ready.has(m.path)) });

export const SUKTAS = ALL.map((s) => ({ ...s, mr: open(s.mr), en: open(s.en) }));
