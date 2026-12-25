import { BHUMI, PRANA } from './suktas/atharva';
import { BRAHMACHARI, KALA } from './suktas/atharva-2';
import { ASYA_VAMIYA, HIRANYAGARBHA, NASADIYA } from './suktas/creation';
import { GANAPATI, PUSHPANJALI } from './suktas/daily';
import { GANANAM, SVASTI } from './suktas/daily-2';
import { AGHAMARSHANA, APAH, PAVAMANA } from './suktas/daily-3';
import { AGNI, GAYATRI, SURYA, USHA } from './suktas/deities';
import { INDRA, PARJANYA, SOMA, VARUNA, VISHNU } from './suktas/deities-2';
import { DEVI, DURGA, MEDHA, RATRI, SARASWATI } from './suktas/goddesses';
import { AKSHA, DANA, MANDUKA } from './suktas/life';
import { VIVAHA, YAMA } from './suktas/life-2';
import { NADI, OSHADHI } from './suktas/life-3';
import { MRITYUNJAYA, SANJNANA } from './suktas/prayers';
import { SHANTI, SHIVASANKALPA } from './suktas/prayers-2';
import { PURUSHA } from './suktas/purusha';
import { RUDRA } from './suktas/rudra';
import { SHRI } from './suktas/shri';
import { KARPURA } from './suktas/stotra';
import type { Sukta } from './suktas/types';

export type { Sukta };

export const SUKTAS: Sukta[] = [
  PURUSHA, NASADIYA, HIRANYAGARBHA, ASYA_VAMIYA,
  AGNI, GAYATRI, SURYA, USHA, INDRA, VISHNU, VARUNA, SOMA, PARJANYA,
  SHRI, DEVI, RATRI, SARASWATI, DURGA, MEDHA,
  AKSHA, MANDUKA, VIVAHA, YAMA, OSHADHI, DANA, NADI,
  GANAPATI, PUSHPANJALI, GANANAM, SVASTI, APAH, PAVAMANA, AGHAMARSHANA,
  SANJNANA, MRITYUNJAYA, RUDRA, SHIVASANKALPA, SHANTI,
  BHUMI, PRANA, KALA, BRAHMACHARI,
  KARPURA,
];
