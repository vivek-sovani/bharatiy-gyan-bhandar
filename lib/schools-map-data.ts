// Relationships between the darśanas for the Jñāna Map "Schools" view.
// Node content (titles, founders, concepts) comes from darshanas-data / nastika-data;
// this file only holds the arrangement and how the schools relate to each other.

export type SchoolGroup = 'astika' | 'nastika';

export const SCHOOL_PAIRS: { id: string; members: [string, string]; en: string; mr: string }[] = [
  { id: 'logic', members: ['nyaya', 'vaisheshika'], en: 'Logic + Physics', mr: 'तर्क + पदार्थविज्ञान' },
  { id: 'theory', members: ['sankhya', 'yoga'], en: 'Theory + Practice', mr: 'सिद्धांत + साधना' },
  { id: 'veda', members: ['mimamsa', 'vedanta'], en: 'Ritual + Knowledge', mr: 'कर्म + ज्ञान' },
];

export const NASTIKA_SCHOOLS = ['carvaka', 'bauddha', 'jaina'] as const;

export const SCHOOL_GROUP: Record<string, SchoolGroup> = {
  nyaya: 'astika',
  vaisheshika: 'astika',
  sankhya: 'astika',
  yoga: 'astika',
  mimamsa: 'astika',
  vedanta: 'astika',
  carvaka: 'nastika',
  bauddha: 'nastika',
  jaina: 'nastika',
};

export type EdgeKind = 'pair' | 'debate' | 'influence';

export type SchoolEdge = {
  a: string;
  b: string;
  kind: EdgeKind;
  en: string;
  mr: string;
};

export const SCHOOL_EDGES: SchoolEdge[] = [
  {
    a: 'nyaya', b: 'vaisheshika', kind: 'pair',
    en: 'Sister schools: Nyāya supplies the logic and debate, Vaiśeṣika the atomist physics; later fused as Navya-Nyāya.',
    mr: 'ही दोन्ही जोडीची दर्शने आहेत. न्याय तर्क आणि वाद कसा करायचा ते सांगते, तर जग परमाणूंचे बनलेले आहे, असे वैशेषिक मांडते. पुढे ती नव्य-न्यायात एकत्र आली.',
  },
  {
    a: 'sankhya', b: 'yoga', kind: 'pair',
    en: 'Same map of reality (puruṣa and prakṛti, the guṇas); Sāṅkhya gives the theory, Yoga the discipline and a place for Īśvara.',
    mr: 'पुरुष, प्रकृती आणि तीन गुण ही मांडणी दोघांची एकच आहे. सांख्य विचार मांडते, तर योग साधना सांगतो आणि ईश्वरालाही स्थान देतो.',
  },
  {
    a: 'mimamsa', b: 'vedanta', kind: 'pair',
    en: 'Pūrva (earlier) and Uttara (later) Mīmāṃsā: the Veda read as ritual duty, and the same Veda read as knowledge of Brahman.',
    mr: 'मीमांसा वेदात कर्तव्य कोणते सांगितले आहे ते पाहते. वेदांत त्याच वेदात ब्रह्माचे ज्ञान शोधतो, म्हणून त्याला उत्तर मीमांसा म्हणतात.',
  },
  {
    a: 'nyaya', b: 'bauddha', kind: 'debate',
    en: 'Centuries of debate over perception, inference and universals — Dignāga and Dharmakīrti against Uddyotakara and later Naiyāyikas.',
    mr: 'ज्ञान कसे होते, यावर हा वाद अनेक शतके चालला. एका बाजूला दिङ्नाग आणि धर्मकीर्ती होते, दुसऱ्या बाजूला उद्योतकर आणि त्यांच्यानंतरचे नैयायिक.',
  },
  {
    a: 'nyaya', b: 'carvaka', kind: 'debate',
    en: 'Cārvāka accepts only perception and rejects inference; Nyāya builds its whole method on defending inference.',
    mr: 'चार्वाक फक्त प्रत्यक्ष दिसणारे मानतो आणि अनुमान नाकारतो. न्यायाची सगळी पद्धत मात्र अनुमानावरच आधारलेली आहे.',
  },
  {
    a: 'mimamsa', b: 'bauddha', kind: 'debate',
    en: 'Kumārila and Prabhākara defend the Veda\'s authority and ritual against the Buddhist rejection of both.',
    mr: 'बौद्धांना वेदांचे प्रमाण आणि यज्ञ दोन्ही मान्य नाहीत. कुमारिल आणि प्रभाकर यांनी दोन्हींची बाजू मांडली.',
  },
  {
    a: 'mimamsa', b: 'jaina', kind: 'debate',
    en: 'Jaina ahiṃsā challenges Vedic animal sacrifice; Mīmāṃsā answers by defending the ritual tradition.',
    mr: 'यज्ञातल्या पशुबळीला जैनांनी अहिंसेच्या आधारे विरोध केला. मीमांसकांनी यज्ञपरंपरेची बाजू मांडली.',
  },
  {
    a: 'vedanta', b: 'bauddha', kind: 'debate',
    en: 'Ātman against anātman, and Brahman against emptiness (śūnyatā) — a long and mutually shaping dialogue.',
    mr: 'वेदांत आत्मा आणि ब्रह्म मानतो, बौद्ध अनात्म आणि शून्यता सांगतात. या लांबलेल्या वादातून दोघांचेही विचार घडत गेले.',
  },
  {
    a: 'sankhya', b: 'vedanta', kind: 'influence',
    en: 'Vedānta inherits Sāṅkhya\'s vocabulary (guṇas, puruṣa, prakṛti) while rejecting its dualism — Śaṅkara argues against the pradhāna directly.',
    mr: 'गुण, पुरुष आणि प्रकृती हे शब्द वेदांताने सांख्याकडून घेतले, पण त्यांचे द्वैत नाकारले. शंकराचार्यांनी सांख्यांच्या प्रधानवादाचे थेट खंडन केले आहे.',
  },
  {
    a: 'yoga', b: 'bauddha', kind: 'influence',
    en: 'Shared meditative technique (dhyāna, samādhi) and ethical restraints; the traditions drew on a common contemplative culture.',
    mr: 'ध्यान, समाधी आणि संयम या गोष्टी दोन्हींत सारख्या आहेत. साधनेची एक समान परंपरा दोघांच्या मागे दिसते.',
  },
  {
    a: 'yoga', b: 'jaina', kind: 'influence',
    en: 'Yama and niyama echo Jaina vows — ahiṃsā and aparigraha appear in both.',
    mr: 'योगातले यम आणि जैनांची व्रते यांत साम्य आहे. अहिंसा आणि अपरिग्रह दोन्हींकडे आहेत.',
  },
];
