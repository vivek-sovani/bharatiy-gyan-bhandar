// Contributors — ṛṣis, ācāryas, scientists, poets, saints, reformers.
// All copy is original synthesis intended for an educational platform.

// Full contribution detail shown in the click-through modal.
// Added in batches of five; cards without a `detail` fall back to the blurb.
export type ContributorDetail = {
  intro: string;            // expanded opening paragraph
  contributions: string[];  // the principal contributions, one per line
  legacy: string;           // closing paragraph on influence / legacy
};

export type Contributor = {
  id: string;
  name: string;        // Roman / IAST transliteration
  deva: string;        // Devanāgarī
  seal: string;        // 1–2 Devanāgarī characters shown in the seal medallion
  epithet?: string;    // honourific or descriptor (Roman)
  epithetDeva?: string;
  dates: string;       // Roman dates / range
  datesDeva: string;
  era: 'vedic' | 'classical' | 'medieval' | 'modern';
  tradition: string;   // discipline / school (Roman)
  traditionDeva: string;
  blurb: string;
  works: string[];     // 2–4 short tags
  href?: string;       // optional link to a related section page
  detail?: ContributorDetail; // full contribution write-up for the modal
};

export const CONTRIBUTORS: Contributor[] = [
  // ─────────────────────────────── Vedic Era ──────────────────────────────────
  {
    id: 'vyasa',
    name: 'Vyāsa',
    deva: 'व्यासः',
    seal: 'व्या',
    epithet: 'Veda-Vyāsa',
    epithetDeva: 'वेदव्यासः',
    dates: 'Vedic period',
    datesDeva: 'वैदिक काल',
    era: 'vedic',
    tradition: 'Śruti redaction · Itihāsa',
    traditionDeva: 'श्रुति-संपादन · इतिहास',
    blurb: 'Tradition says he divided the one Veda into four, and credits him with the Mahābhārata, the Brahma-Sūtra and the eighteen Purāṇas.',
    works: ['Veda redaction', 'Mahābhārata', 'Brahma-Sūtra', '18 Purāṇas'],
    href: '/vedas/',
    detail: {
      intro:
        'The name Vyāsa means “one who divides or arranges”. The Mahābhārata gives his own name as Kṛṣṇa Dvaipāyana. Modern scholars think these works grew over many generations and through many hands; tradition gathers them all under his name.',
      contributions: [
        'Divided the single primordial Veda into the four Saṃhitās — Ṛk, Yajus, Sāman and Atharvan — and assigned each to a disciple, founding the four lines of Vedic transmission.',
        'Arranged the Brāhmaṇa prose and the ritual apparatus that frames the hymns, fixing the relationship between mantra and rite.',
        'Tradition names him as the author of the Mahābhārata, the “fifth Veda” of about a hundred thousand verses, in which the Bhagavad-Gītā is set.',
        'The Brahma-Sūtra sets out the teaching of the Upaniṣads in about 555 short aphorisms. It is the work of Bādarāyaṇa, whom tradition identifies with Vyāsa.',
        'Traditionally credited with the eighteen Mahāpurāṇas, the encyclopaedic narrative vehicle of popular dharma.',
      ],
      legacy:
        'The Vedas, the Mahābhārata, the Purāṇas and Vedānta all name Vyāsa when they tell of their beginnings. Guru Pūrṇimā is also called Vyāsa Pūrṇimā, and on that day people remember him along with their own teachers.',
    },
  },
  {
    id: 'valmiki',
    name: 'Vālmīki',
    deva: 'वाल्मीकिः',
    seal: 'वा',
    epithet: 'Ādi-kavi',
    epithetDeva: 'आदिकविः',
    dates: 'Date uncertain',
    datesDeva: 'उत्तर वैदिक काळ',
    era: 'vedic',
    tradition: 'Itihāsa · Sanskrit kāvya',
    traditionDeva: 'इतिहास · संस्कृत काव्य',
    blurb: 'The “first poet,” to whom grief gave the first śloka. His Rāmāyaṇa fixes the shape of every later Indic narrative.',
    works: ['Rāmāyaṇa', 'Anuṣṭubh metre'],
    href: '/itihasa/',
    detail: {
      intro:
        'Vālmīki is honoured as the ādi-kavi, the first poet — the figure in whom deliberate, metrical literature is said to begin. Tradition tells that the sight of a hunter killing one of a pair of mating cranes wrung from him the first śloka, grief crystallising into measured speech.',
      contributions: [
        'Composed the Rāmāyaṇa, the twenty-four-thousand-verse epic that became the template for narrative poetry across the subcontinent and beyond.',
        'Gave the anuṣṭubh śloka its classical shape — the thirty-two-syllable couplet that remains the default metre of Sanskrit storytelling.',
        'Established the conventions of mahākāvya: the heroic protagonist, the structured cantos, and the set descriptions of cities, seasons and battles.',
      ],
      legacy:
        'Every later retelling — Tamil, Awadhi, Bengali, Telugu, Southeast Asian — measures itself against his text. In the Indic imagination the shape of the ideal man, the ideal kingdom and the ideal poem all descend from Vālmīki.',
    },
  },
  {
    id: 'vasishtha',
    name: 'Vasiṣṭha',
    deva: 'वसिष्ठः',
    seal: 'व',
    epithet: 'Saptarṣi',
    epithetDeva: 'सप्तर्षिः',
    dates: 'Ṛgvedic period',
    datesDeva: 'ऋग्वेदकाल',
    era: 'vedic',
    tradition: 'Ṛgveda · Maṇḍala VII',
    traditionDeva: 'ऋग्वेद · सप्तम मण्डल',
    blurb: 'Seer of the seventh maṇḍala and preceptor of the Ikṣvāku line. The Yoga-Vāsiṣṭha carries his name into later Advaita.',
    works: ['Ṛgveda Maṇḍala VII', 'Yoga-Vāsiṣṭha (attrib.)'],
    detail: {
      intro:
        'Vasiṣṭha is counted among the saptarṣis, the seven seers. In the Ṛgveda he is the priest of King Sudās; in the Rāmāyaṇa and the Purāṇas he is the family priest of the Ikṣvāku kings, the dynasty into which Rāma is born.',
      contributions: [
        'The seventh maṇḍala of the Ṛgveda is ascribed to Vasiṣṭha and his family. In its hymns to Varuṇa the seer admits his faults and asks for forgiveness.',
        'Embodies the office of the brahman purohita — the priest who binds the kingdom’s prosperity to right ritual conduct.',
        'Lends his name to the Vasiṣṭha Dharmasūtra and, in later tradition, to the Yoga-Vāsiṣṭha, a vast Advaitic dialogue addressed to Rāma.',
      ],
      legacy:
        'As the archetypal preceptor of kings, Vasiṣṭha stands for the ideal of priestly counsel to royal power — the steady brahminical pole set against the restless kṣatriya energy of his rival Viśvāmitra.',
    },
  },
  {
    id: 'vishvamitra',
    name: 'Viśvāmitra',
    deva: 'विश्वामित्रः',
    seal: 'वि',
    epithet: 'Saptarṣi',
    epithetDeva: 'सप्तर्षिः',
    dates: 'Ṛgvedic period',
    datesDeva: 'ऋग्वेदकाल',
    era: 'vedic',
    tradition: 'Ṛgveda · Maṇḍala III',
    traditionDeva: 'ऋग्वेद · तृतीय मण्डल',
    blurb: 'The kṣatriya who became a brahmarṣi. Seer of the third maṇḍala and of the Gāyatrī — the mantra recited every dawn for three thousand years.',
    works: ['Ṛgveda Maṇḍala III', 'Gāyatrī Mantra'],
    detail: {
      intro:
        'Viśvāmitra is the great exception among the seers — a king by birth who, by sheer ascetic resolve, won the rank of brahmarṣi that no warrior was thought able to reach. His rivalry with Vasiṣṭha is one of the oldest narrative threads in the tradition.',
      contributions: [
        'The third maṇḍala of the Ṛgveda is ascribed to Viśvāmitra and his family.',
        'Revealed the Gāyatrī mantra (Ṛgveda 3.62.10) — the verse to Savitṛ recited at dawn for three millennia and the heart of Vedic initiation.',
        'In the Rāmāyaṇa, the sage who takes the young Rāma and Lakṣmaṇa as his charges and arms them for their task.',
      ],
      legacy:
        'Viśvāmitra is the standing proof, inside the tradition’s own myth, that spiritual attainment is open to effort rather than fixed by birth — a theme later reformers return to again and again.',
    },
  },
  {
    id: 'bharadvaja',
    name: 'Bharadvāja',
    deva: 'भरद्वाजः',
    seal: 'भ',
    epithet: 'Saptarṣi',
    epithetDeva: 'सप्तर्षिः',
    dates: 'Ṛgvedic period',
    datesDeva: 'ऋग्वेदकाल',
    era: 'vedic',
    tradition: 'Ṛgveda · Maṇḍala VI',
    traditionDeva: 'ऋग्वेद · षष्ठ मण्डल',
    blurb: 'Seer of the sixth maṇḍala. His gotra continues into both Āyurveda and Dhanurveda — a single line carries medicine and arms.',
    works: ['Ṛgveda Maṇḍala VI', 'Bharadvāja Saṃhitā (attrib.)'],
    detail: {
      intro:
        'Bharadvāja is the seer of the sixth maṇḍala of the Ṛgveda and the founder of one of the most populous of brahmin gotras. His name marks a lineage that carries, unusually, both the healing arts and the science of arms.',
      contributions: [
        'The sixth maṇḍala of the Ṛgveda is ascribed to Bharadvāja and his family.',
        'Founding figure of the Bharadvāja gotra, one of the principal pravara lineages.',
        'Named as an early authority in the Āyurvedic tradition — the Caraka-Saṃhitā opens by tracing medical knowledge through Bharadvāja.',
        'Associated in later texts with the Dhanurveda, the science of archery and warfare.',
      ],
      legacy:
        'Through the gotra system and the twin inheritances of medicine and arms, Bharadvāja’s name threads through both the Āyurvedic and the martial traditions — a single ṛṣi at the root of two very different sciences.',
    },
  },
  {
    id: 'yajnavalkya',
    name: 'Yājñavalkya',
    deva: 'याज्ञवल्क्यः',
    seal: 'या',
    dates: 'c. 8th–7th c. BCE',
    datesDeva: 'इ.स.पूर्व ८ वे–७ वे शतक',
    era: 'vedic',
    tradition: 'Upaniṣad · Dharma · Yajurveda',
    traditionDeva: 'उपनिषद् · धर्म · यजुर्वेद',
    blurb: 'Central voice of the Bṛhadāraṇyaka Upaniṣad. Tradition also links him with the Śukla Yajurveda, and the much later Yājñavalkya-Smṛti carries his name.',
    works: ['Bṛhadāraṇyaka dialogues', 'Śukla Yajurveda', 'Yājñavalkya-Smṛti (attrib.)'],
    href: '/upanishads/',
    detail: {
      intro:
        'Yājñavalkya is the towering intellect of the early Upaniṣadic age — the sage of the Bṛhadāraṇyaka, equally at home in the technicalities of ritual and in the most radical metaphysics of the Self. At the court of King Janaka of Videha he outargues every rival brought against him.',
      contributions: [
        'Dominates the Bṛhadāraṇyaka Upaniṣad, where his dialogues — with Gārgī, Maitreyī and Janaka — set out the doctrine of the imperishable Self (ātman) and the method of negation, neti neti (“not this, not this”).',
        'Compiled and transmitted the Śukla (White) Yajurveda, the Vājasaneyī Saṃhitā, which tradition says he received afresh from the Sun.',
        'Lends his name to the Yājñavalkya-Smṛti, a systematic dharmaśāstra composed many centuries after the Upaniṣad and a major source for later Hindu law.',
        'Frames the teaching that the knower can never be made an object of knowledge — “you cannot see the seer of seeing.”',
      ],
      legacy:
        'Yājñavalkya fixes the characteristic move of Upaniṣadic thought: the turn inward to the witnessing Self that all later Vedānta — Advaita above all — takes as its starting point.',
    },
  },
  {
    id: 'gargi',
    name: 'Gārgī Vāchaknavī',
    deva: 'गार्गी वाचक्नवी',
    seal: 'गा',
    epithet: 'Brahmavādinī',
    epithetDeva: 'ब्रह्मवादिनी',
    dates: 'c. 8th c. BCE',
    datesDeva: 'इ.स.पूर्व ८ वे शतक',
    era: 'vedic',
    tradition: 'Upaniṣad · philosophy',
    traditionDeva: 'उपनिषद् · तत्त्वज्ञान',
    blurb: 'At Janaka’s court she questioned Yājñavalkya about what the world rests on. He warned her once to stop, and she still rose to question him again.',
    works: ['Bṛhadāraṇyaka 3.6, 3.8'],
    href: '/upanishads/',
    detail: {
      intro:
        'Gārgī Vāchaknavī is among the brahmavādinīs, the women who debated openly in the Vedic assemblies. At Janaka’s great sacrificial gathering she alone returns to challenge Yājñavalkya a second time, with the deepest question of all — what is the ground on which everything, warp and woof, is woven?',
      contributions: [
        'Interlocutor of Yājñavalkya in two celebrated passages of the Bṛhadāraṇyaka Upaniṣad (3.6 and 3.8).',
        'Presses the regress of causes — “on what is the world woven?” — until the inquiry reaches the akṣara, the imperishable, beyond space, time and ether.',
        'Stands in the tradition as a woman acknowledged as a master of brahmavidyā, the knowledge of the Absolute.',
      ],
      legacy:
        'Gārgī’s questions mark the outer edge of metaphysical inquiry in the Upaniṣads — the point where the chain of explanation stops and the imperishable is named. She remains a touchstone for the place of women in the Vedic intellectual tradition.',
    },
  },
  {
    id: 'maitreyi',
    name: 'Maitreyī',
    deva: 'मैत्रेयी',
    seal: 'मै',
    epithet: 'Brahmavādinī',
    epithetDeva: 'ब्रह्मवादिनी',
    dates: 'c. 8th c. BCE',
    datesDeva: 'इ.स.पूर्व ८ वे शतक',
    era: 'vedic',
    tradition: 'Upaniṣad · philosophy',
    traditionDeva: 'उपनिषद् · तत्त्वज्ञान',
    blurb: 'When her husband Yājñavalkya was dividing his wealth, she refused her share and asked him instead for the way to immortality.',
    works: ['Bṛhadāraṇyaka 2.4, 4.5'],
    href: '/upanishads/',
    detail: {
      intro:
        'Maitreyī is the wife of Yājñavalkya who, when he prepares to renounce the world and divide his property, refuses the wealth and asks instead for what is truly worth having. Her dialogue is one of the most quoted passages in all of Vedānta.',
      contributions: [
        'Central voice of the Maitreyī dialogue in the Bṛhadāraṇyaka Upaniṣad (2.4, repeated at 4.5).',
        'Asks whether wealth can make one immortal — and on being told it cannot, sets it aside: “what should I do with that by which I do not become immortal?”',
        'Receives the teaching that all things are dear not for their own sake but for the sake of the Self (ātman) — “it is the Self that should be seen, heard, reflected on and meditated upon.”',
      ],
      legacy:
        'The Maitreyī dialogue compresses the whole Upaniṣadic ethic into a single exchange: the move from possession to knowledge, from the dear object to the Self for whose sake all is dear. She is remembered as a brahmavādinī and a model seeker.',
    },
  },
  {
    id: 'agastya',
    name: 'Agastya',
    deva: 'अगस्त्यः',
    seal: 'अ',
    dates: 'Vedic period',
    datesDeva: 'वैदिक काल',
    era: 'vedic',
    tradition: 'Ṛgveda · southern transmission',
    traditionDeva: 'ऋग्वेद · दक्षिणेत प्रसार',
    blurb: 'The seer said to have crossed the Vindhyas into the south. One of his hymns is a dialogue with Lopāmudrā; Tamil grammar and Siddha medicine both claim him as their first teacher.',
    works: ['Ṛgveda hymns (one with Lopāmudrā)', 'Agastya-Saṃhitā'],
    detail: {
      intro:
        'Tradition credits Agastya with carrying Vedic culture south across the Vindhya range, and he is honoured in both north and south. The bright southern star Canopus is also called Agastya. His wife Lopāmudrā is herself named among the seers of the Ṛgveda.',
      contributions: [
        'Many hymns in the first maṇḍala of the Ṛgveda are ascribed to him. One of them, 1.179, is a dialogue with his wife Lopāmudrā, among the few hymns that give a woman’s words.',
        'Remembered as the sage who first took Vedic dharma south of the Vindhyas, in legend bidding the mountain bow until his return.',
        'Claimed as ādi-guru by the Tamil grammatical tradition (the Agattiyam) and as a founder-figure by the Siddha medical lineages of the south.',
        'Lends his name to the Agastya-Saṃhitā and to a wide body of later tantric and astronomical literature.',
      ],
      legacy:
        'Agastya is the bridge-figure of the tradition — the point at which the northern Vedic and the southern Dravidian streams are imagined to meet. Few ṛṣis are invoked across so many fields: hymn, grammar, medicine and the very geography of the subcontinent.',
    },
  },

  // ───────────────────────────── Classical Era ────────────────────────────────
  {
    id: 'mahavira',
    name: 'Mahāvīra',
    deva: 'महावीरः',
    seal: 'म',
    epithet: '24th Tīrthaṅkara',
    epithetDeva: '२४वे तीर्थंकर',
    dates: '599–527 BCE (traditional)',
    datesDeva: 'इ.स.पूर्व ५९९–५२७',
    era: 'classical',
    tradition: 'Jaina darśana',
    traditionDeva: 'जैन दर्शन',
    blurb: 'Recensed and systematised the Jaina path of ahiṃsā, anekāntavāda and aparigraha — the ethics of multi-sided truth and radical non-harm.',
    works: ['Five mahāvratas', 'Syādvāda', 'Āgama tradition'],
    href: '/nastika-darshanas/',
    detail: {
      intro:
        'Vardhamāna Mahāvīra, the twenty-fourth and last Tīrthaṅkara of this cosmic age, is the figure who gave Jainism its enduring shape. A contemporary of the Buddha, he renounced a princely life for twelve years of extreme asceticism before teaching the path of liberation he had won.',
      contributions: [
        'Systematised the five great vows (mahāvratas): non-violence (ahiṃsā), truth, non-stealing, celibacy and non-possession (aparigraha).',
        'The doctrine that reality has many sides (anekāntavāda), and that every assertion holds only “in some respect” (syādvāda), is traced to his teaching. Later Jaina teachers worked it out in detail.',
        'Carried ahiṃsā to its furthest reach, extending non-harm to every living being down to the most minute.',
        'Organised the fourfold community (saṅgha) of monks, nuns, laymen and laywomen, and stands behind the Āgama scriptures that preserve his teaching.',
      ],
      legacy:
        'Mahāvīra’s anekāntavāda gave Indian thought its most rigorous philosophy of intellectual humility, and his radical ahiṃsā shaped the ethics of the whole subcontinent — reaching, much later, the non-violence of Gandhi.',
    },
  },
  {
    id: 'buddha',
    name: 'Gautama Buddha',
    deva: 'गौतम बुद्धः',
    seal: 'बु',
    epithet: 'Śākyamuni',
    epithetDeva: 'शाक्यमुनिः',
    dates: 'c. 563–483 BCE; debated',
    datesDeva: 'इ.स.पूर्व ५६३–४८३',
    era: 'classical',
    tradition: 'Bauddha darśana',
    traditionDeva: 'बौद्ध दर्शन',
    blurb: 'Set the Four Noble Truths and the Eightfold Path. The middle way reframed dharma without God, soul, or sacrifice — and travelled further than any Indian school.',
    works: ['Dhammacakkappavattana', 'Vinaya', 'Sutta Piṭaka'],
    href: '/nastika-darshanas/',
    detail: {
      intro:
        'Siddhārtha Gautama, the Śākyamuni Buddha, abandoned a sheltered princely life in search of an end to suffering, and after long ascetic experiment found awakening under the bodhi tree at Bodh Gayā. His teaching reframed the whole question of dharma.',
      contributions: [
        'Set out the Four Noble Truths — suffering, its origin in craving, its cessation, and the path to that cessation.',
        'Taught the Noble Eightfold Path and the Middle Way between indulgence and self-mortification.',
        'Reframed dharma without reliance on a creator God, an eternal soul (anattā) or Vedic sacrifice, grounding it instead in dependent origination (pratītya-samutpāda).',
        'Founded the saṅgha, the monastic order whose Vinaya discipline and Sutta discourses preserved and carried the teaching.',
      ],
      legacy:
        'From a teacher in the Gangetic plain the Buddha became the source of a tradition that spread across the whole of Asia — Theravāda, Mahāyāna and Vajrayāna — the most widely travelled of all the schools born in India.',
    },
  },
  {
    id: 'panini',
    name: 'Pāṇini',
    deva: 'पाणिनिः',
    seal: 'पा',
    dates: 'c. 5th–4th c. BCE',
    datesDeva: 'इ.स.पूर्व ५ वे–४ थे शतक',
    era: 'classical',
    tradition: 'Vyākaraṇa · Vedāṅga',
    traditionDeva: 'व्याकरण · वेदाङ्ग',
    blurb: 'The Aṣṭādhyāyī sets out the grammar of Sanskrit in nearly four thousand short rules, which show step by step how words are formed.',
    works: ['Aṣṭādhyāyī', 'Dhātupāṭha', 'Gaṇapāṭha'],
    href: '/vedangas/',
    detail: {
      intro:
        'Pāṇini, working in the north-west around the fifth or fourth century BCE, produced in the Aṣṭādhyāyī a description of Sanskrit so complete and so economical that it has no rival in the ancient world. It is less a grammar book than a formal system for generating a language.',
      contributions: [
        'Composed the Aṣṭādhyāyī, nearly four thousand sūtras that derive every well-formed Sanskrit word and sentence from roots and affixes.',
        'Built a system of technical markers, abbreviations and ordering rules to keep the sūtras short. Modern linguists often compare it with the rules of formal grammar.',
        'Compiled the supporting Dhātupāṭha (list of verbal roots) and Gaṇapāṭha (lists of word-classes) on which the rules operate.',
        'Fixed the standard of classical Sanskrit, the language in which almost all later śāstra is written.',
      ],
      legacy:
        'Pāṇini’s system became the model of rigour for every Indian science, and in the modern era drew the admiration of linguists from Bloomfield to the founders of generative grammar — a two-and-a-half-thousand-year-old grammar still studied as a working theory.',
    },
  },
  {
    id: 'kautilya',
    name: 'Cāṇakya / Kauṭilya',
    deva: 'कौटिल्यः',
    seal: 'कौ',
    epithet: 'Viṣṇugupta',
    epithetDeva: 'विष्णुगुप्तः',
    dates: 'Traditionally 4th c. BCE; debated',
    datesDeva: 'परंपरेनुसार इ.स.पूर्व ४ थे शतक; मतभेद',
    era: 'classical',
    tradition: 'Arthaśāstra · statecraft',
    traditionDeva: 'अर्थशास्त्र · राजनीती',
    blurb: 'Remembered as the architect of the Mauryan order. The Arthaśāstra reads economics, intelligence, foreign policy and law as a single integrated science of rule.',
    works: ['Arthaśāstra', 'Cāṇakya-nīti'],
    detail: {
      intro:
        'Cāṇakya, whom tradition also calls Kauṭilya and Viṣṇugupta, is remembered as the brahmin strategist who toppled the Nanda dynasty and raised Candragupta Maurya to the throne, founding the first great pan-Indian empire. Tradition also makes him the author of the Arthaśāstra. Many modern scholars disagree: they treat Kauṭilya as a separate, later author and date the text to around the 1st century CE, with later revisions.',
      contributions: [
        'Credited with the Arthaśāstra, a comprehensive science of statecraft covering administration, law, taxation, agriculture, diplomacy, espionage and war.',
        'Treated economics (artha) as a discipline in its own right — the material basis of a stable polity.',
        'Set out a realist theory of inter-state relations, the maṇḍala of allies and enemies.',
        'Associated with the Cāṇakya-nīti, a popular collection of aphorisms on conduct and prudence.',
      ],
      legacy:
        'The Arthaśāstra, lost for centuries and rediscovered in 1905, reshaped the modern understanding of ancient Indian political thought. Cāṇakya endures as the subcontinent’s archetype of the shrewd counsellor, and the Arthaśāstra is often compared with Machiavelli’s The Prince, which is many centuries younger.',
    },
  },
  {
    id: 'patanjali',
    name: 'Patañjali',
    deva: 'पतञ्जलिः',
    seal: 'प',
    dates: 'Mahābhāṣya c. 2nd c. BCE; date of the Yoga-Sūtra debated',
    datesDeva: 'इ.स.पूर्व २ रे शतक',
    era: 'classical',
    tradition: 'Yoga · Vyākaraṇa',
    traditionDeva: 'योग · व्याकरण',
    blurb: 'The Yoga-Sūtra distils meditative practice into 196 aphorisms. The same tradition assigns him the Mahābhāṣya — the great commentary on Pāṇini.',
    works: ['Yoga-Sūtra', 'Mahābhāṣya'],
    href: '/darshanas/',
    detail: {
      intro:
        'Two major works carry the name Patañjali: the Yoga-Sūtra, on meditation, and the Mahābhāṣya, on grammar. Tradition treats them as the work of one author; many scholars think they were two different people.',
      contributions: [
        'Compiled the Yoga-Sūtra, 196 aphorisms that organise meditative practice into the eight limbs (aṣṭāṅga) of yoga.',
        'Defined yoga as the stilling of the modifications of the mind (citta-vṛtti-nirodha) — the classic formulation of the whole tradition.',
        'Systematised the relationship between Sāṅkhya metaphysics and contemplative practice, giving Yoga its place among the six darśanas.',
        'By tradition also the author of the Mahābhāṣya, the authoritative commentary on Pāṇini’s grammar.',
      ],
      legacy:
        'Many people still begin their study of yoga’s ideas with the Yoga-Sūtra. It says very little about postures, however. Most of the postures taught in classes today come from later haṭha yoga and from modern teachers.',
    },
  },
  {
    id: 'kapila',
    name: 'Kapila',
    deva: 'कपिलः',
    seal: 'क',
    dates: 'Date uncertain',
    datesDeva: 'पूर्व-अभिजात काल',
    era: 'classical',
    tradition: 'Sāṅkhya darśana',
    traditionDeva: 'सांख्य दर्शन',
    blurb: 'Founding ācārya of Sāṅkhya. The dualism of puruṣa and prakṛti enters the Gītā, Yoga, Āyurveda and every later school as a default working vocabulary.',
    works: ['Sāṅkhya-Sūtra (attrib.)', 'Sāṅkhya-Kārikā (line)'],
    href: '/darshanas/',
    detail: {
      intro:
        'Kapila is honoured as the founding ācārya of Sāṅkhya, the oldest of the six orthodox darśanas. Though almost nothing of his own work survives, the dualist vocabulary he is credited with became the common property of nearly every later Indian system.',
      contributions: [
        'Honoured as the founder of the Sāṅkhya school. The Sāṅkhya-Sūtra is ascribed to him, but scholars consider the surviving text to be much later, from the medieval period.',
        'Set out the dualism of puruṣa (pure consciousness) and prakṛti (primal matter), and the unfolding of the world through the three guṇas.',
        'Provided the analytical scheme of the twenty-five tattvas, the categories by which existence is enumerated — the very word sāṅkhya means “enumeration.”',
        'Supplied the working vocabulary later taken up by the Gītā, Yoga, Āyurveda and Vedānta.',
      ],
      legacy:
        'Sāṅkhya’s analysis of consciousness and matter is the substructure beneath much of Indian thought; even schools that reject its dualism argue in its terms. Kapila stands as the tradition’s first systematic philosopher.',
    },
  },
  {
    id: 'gautama-nyaya',
    name: 'Gautama (Akṣapāda)',
    deva: 'अक्षपाद गौतमः',
    seal: 'गौ',
    dates: 'c. 2nd c. BCE – 2nd c. CE (debated)',
    datesDeva: 'इ.स.पूर्व २ रे शतक',
    era: 'classical',
    tradition: 'Nyāya darśana',
    traditionDeva: 'न्याय दर्शन',
    blurb: 'The Nyāya-Sūtra: the formal theory of pramāṇa (means of knowledge) and the five-membered syllogism that powered Indic debate for two millennia.',
    works: ['Nyāya-Sūtra'],
    href: '/darshanas/',
    detail: {
      intro:
        'Akṣapāda Gautama is traditionally regarded as the founder of Nyāya, the school of logic and theory of knowledge. His date is uncertain, and many scholars think the Nyāya-Sūtra grew over time. Its tools of reasoning and debate were widely used, and challenged, by other schools.',
      contributions: [
        'Composed the Nyāya-Sūtra, the foundational text of Indian logic and theory of knowledge.',
        'Set out the four valid means of knowledge (pramāṇas): perception, inference, comparison and testimony.',
        'Formalised the five-membered syllogism (avayava) — proposition, reason, example, application and conclusion — the standard form of Indian demonstration.',
        'Built a theory of debate, fallacy and refutation that disciplined philosophical argument across all traditions.',
      ],
      legacy:
        'Nyāya’s method and vocabulary of debate were widely shared by other Indian schools, while Buddhist and Jaina thinkers challenged many of its positions. Some centuries later it gave rise to Navya-Nyāya, the “new logic”, known for its very precise technical language.',
    },
  },
  {
    id: 'kanada',
    name: 'Kaṇāda',
    deva: 'कणादः',
    seal: 'क',
    epithet: 'Ulūka',
    epithetDeva: 'उलूकः',
    dates: 'Date uncertain, c. 2nd c. BCE',
    datesDeva: 'इ.स.पूर्व २ रे शतक',
    era: 'classical',
    tradition: 'Vaiśeṣika darśana',
    traditionDeva: 'वैशेषिक दर्शन',
    blurb: 'The Vaiśeṣika-Sūtra sets out what the world is made of: substance, quality and motion, with matter built from indivisible atoms. The school later merged with Nyāya.',
    works: ['Vaiśeṣika-Sūtra'],
    href: '/darshanas/',
    detail: {
      intro:
        'Kaṇāda, also called Ulūka, is the founder of Vaiśeṣika, the school of natural philosophy. His Vaiśeṣika-Sūtra proposes that the physical world is built from indivisible atoms (paramāṇu) — an analysis that pairs naturally with the logic of Nyāya.',
      contributions: [
        'Composed the Vaiśeṣika-Sūtra, the foundational text of Indian atomism and ontology.',
        'Held that earth, water, fire and air are made of eternal, indivisible atoms. How atoms combine into dyads and triads was worked out in detail by later commentators.',
        'Classified reality into categories (padārthas) — substance, quality, action, generality, particularity and inherence.',
        'Grounded an account of the physical world that the allied Nyāya school adopted as its natural philosophy.',
      ],
      legacy:
        'Vaiśeṣika and Nyāya later grew so close that they were studied together. Kaṇāda’s atom was reached by reasoning, not experiment, so it should not be equated with the atom of modern science.',
    },
  },
  {
    id: 'jaimini',
    name: 'Jaimini',
    deva: 'जैमिनिः',
    seal: 'जै',
    dates: 'c. 4th–2nd c. BCE',
    datesDeva: 'इ.स.पूर्व ३ रे शतक',
    era: 'classical',
    tradition: 'Pūrva Mīmāṃsā',
    traditionDeva: 'पूर्व मीमांसा',
    blurb: 'The Pūrva-Mīmāṃsā-Sūtra gives rules for interpreting Vedic ritual texts and the theory of injunction (vidhi). Later Dharmaśāstra drew on them heavily.',
    works: ['Pūrva-Mīmāṃsā-Sūtra'],
    href: '/darshanas/',
    detail: {
      intro:
        'Jaimini is regarded as the founder of Pūrva Mīmāṃsā, the school devoted to interpreting the ritual portion of the Veda. His Mīmāṃsā-Sūtra is the earliest surviving text of the school, and it cites teachers before him. Tradition makes him a pupil of Vyāsa.',
      contributions: [
        'Composed the Pūrva-Mīmāṃsā-Sūtra, the foundational text of Vedic hermeneutics.',
        'Developed the theory of injunction (vidhi) — how a command is identified, qualified and applied — the heart of Mīmāṃsā.',
        'Defended the eternality and self-validity of the Veda and the inherent power of the ritual word.',
        'Developed rules of textual interpretation that later writers on Dharmaśāstra and Hindu law used extensively.',
      ],
      legacy:
        'Mīmāṃsā’s interpretive principles became the shared method for reading any normative text in India, from ritual manuals to law. Jaimini’s hermeneutics underlie the entire later tradition of dharma and its application.',
    },
  },
  {
    id: 'badarayana',
    name: 'Bādarāyaṇa',
    deva: 'बादरायणः',
    seal: 'बा',
    dates: 'Date uncertain, after c. 2nd c. BCE',
    datesDeva: 'इ.स.पूर्व २ रे शतक',
    era: 'classical',
    tradition: 'Vedānta · Uttara Mīmāṃsā',
    traditionDeva: 'वेदान्त · उत्तर मीमांसा',
    blurb: 'The Brahma-Sūtra summarises the Upaniṣads in 555 aphorisms. Every later Vedāntin — Śaṅkara, Rāmānuja, Madhva — writes a bhāṣya on it.',
    works: ['Brahma-Sūtra'],
    href: '/darshanas/',
    detail: {
      intro:
        'Bādarāyaṇa is the author of the Brahma-Sūtra, the foundational text of Vedānta. In a few hundred terse aphorisms he organised the scattered teaching of the Upaniṣads into a single coherent system — and set the agenda for two thousand years of Indian metaphysics.',
      contributions: [
        'Composed the Brahma-Sūtra (also called the Vedānta-Sūtra), which summarises the Upaniṣads. It has 555 aphorisms in Śaṅkara’s reading; other commentators count slightly differently.',
        'Reconciled apparently conflicting Upaniṣadic statements into a unified doctrine of Brahman, the ground of all being.',
        'The Brahma-Sūtra later came to be counted, beside the Upaniṣads and the Gītā, as one of the three canonical bases (prasthāna-trayī) of Vedānta.',
        'Framed the questions — the nature of Brahman, the self, and their relation — that every later school would answer differently.',
      ],
      legacy:
        'Every major Vedāntin — Śaṅkara, Rāmānuja, Madhva and the rest — had to write a commentary on the Brahma-Sūtra to establish his school. Bādarāyaṇa is thus the common ancestor of the whole Vedānta tradition, however much its branches disagree.',
    },
  },
  {
    id: 'bharata-muni',
    name: 'Bharata Muni',
    deva: 'भरतमुनिः',
    seal: 'भ',
    dates: 'c. 200 BCE – 200 CE',
    datesDeva: 'इ.स.पूर्व २०० – इ.स. २००',
    era: 'classical',
    tradition: 'Nāṭyaśāstra · aesthetics',
    traditionDeva: 'नाट्यशास्त्र · रससिद्धान्त',
    blurb: 'The Nāṭyaśāstra codified drama, music, dance and the eight rasas. Every classical Indian art still references it as a first source.',
    works: ['Nāṭyaśāstra', 'Rasa-sūtra (an aphorism within the Nāṭyaśāstra)'],
    href: '/upavedas/',
    detail: {
      intro:
        'Bharata Muni is the sage to whom tradition ascribes the Nāṭyaśāstra. Many scholars think the text grew over time. It treats drama, music, dance and stagecraft together.',
      contributions: [
        'Compiled the Nāṭyaśāstra, the foundational treatise on theatre, dance, music and dramaturgy.',
        'Set out the theory of rasa — the aesthetic “flavours” a performance evokes — beginning with eight basic emotional states.',
        'Described in detail the elements of performance: gesture, costume, stagecraft, vocal and instrumental music, and the structure of dramatic plot.',
        'Gave the rasa-sūtra, the formula relating dramatic situation, emotion and aesthetic experience that later aestheticians endlessly debated.',
      ],
      legacy:
        'Dance forms such as Bharatanāṭyam and Kathak still trace their principles to the Nāṭyaśāstra, though they took their present shape much later. The idea of rasa spread from drama to the discussion of poetry, music and painting.',
    },
  },
  {
    id: 'charaka',
    name: 'Caraka',
    deva: 'चरकः',
    seal: 'च',
    dates: 'c. 1st–2nd c. CE',
    datesDeva: 'इ.स. १–२ शतक',
    era: 'classical',
    tradition: 'Āyurveda · internal medicine',
    traditionDeva: 'आयुर्वेद · कायचिकित्सा',
    blurb: 'The Caraka-Saṃhitā is the foundational text of internal medicine — pathology, pharmacology and the ethics of the physician — still cited in BAMS curricula today.',
    works: ['Caraka-Saṃhitā'],
    href: '/upavedas/',
    detail: {
      intro:
        'Caraka is the redactor whose name attaches to the Caraka-Saṃhitā, the foundational treatise of Āyurvedic internal medicine (kāya-cikitsā). The text presents itself as a recension of an earlier teaching of Ātreya, organised into a systematic science of health and disease.',
      contributions: [
        'Redacted an older work by Agniveśa, now known as the Caraka-Saṃhitā. Its missing portion was later completed by Dṛḍhabala.',
        'Set out a theory of health as the balance of the three doṣas (vāta, pitta, kapha) and disease as their disturbance.',
        'Developed systematic pathology, diagnosis, dietetics and pharmacology drawn from a vast materia medica of plants and minerals.',
        'Articulated the ethics of the physician — the duties, training and conduct expected of the vaidya.',
      ],
      legacy:
        'The Caraka-Saṃhitā remains a living text, still studied in BAMS curricula today. Caraka’s framework of doṣa, diet and constitution is the backbone of Āyurveda as it is practised across India and increasingly abroad.',
    },
  },
  {
    id: 'sushruta',
    name: 'Suśruta',
    deva: 'सुश्रुतः',
    seal: 'सु',
    epithet: 'Father of surgery',
    epithetDeva: 'शल्यतंत्रजनकः',
    dates: 'c. 600 BCE – 2nd c. CE',
    datesDeva: 'इ.स.पूर्व ६०० – इ.स. २००',
    era: 'classical',
    tradition: 'Āyurveda · śalya-tantra',
    traditionDeva: 'आयुर्वेद · शल्यतंत्र',
    blurb: 'The Suśruta-Saṃhitā describes many surgical procedures, including rebuilding the nose and couching cataracts. It is among the oldest detailed works on surgery in the world.',
    works: ['Suśruta-Saṃhitā', 'About 120 surgical instruments'],
    href: '/upavedas/',
    detail: {
      intro:
        'Suśruta is the figure to whom the Suśruta-Saṃhitā, the main classical treatise of surgery (śalya-tantra), is ascribed. The Caraka-Saṃhitā concentrates on medical treatment, while the Suśruta-Saṃhitā gives surgery much fuller attention.',
      contributions: [
        'The Suśruta-Saṃhitā describes many surgical methods and over a hundred instruments. The often-quoted figure of three hundred procedures depends on how they are counted.',
        'Detailed operations including rhinoplasty (reconstruction of the nose), cataract couching, the removal of stones and the suturing of wounds.',
        'Laid out a programme of surgical training, including practice on models, gourds and animal tissue.',
        'Integrated surgery with anatomy, requiring direct study of the body — unusual in the ancient world.',
      ],
      legacy:
        'Suśruta is often called the father of surgery, and of plastic surgery in particular; the Suśruta-Saṃhitā describes rebuilding a nose with skin from the cheek. The Indian operation that reached Europe, reported in London in 1794, used skin from the forehead, and its link to the text is unproven. The Suśruta-Saṃhitā is counted among the oldest detailed and systematic works on surgery in the world.',
    },
  },
  {
    id: 'nagarjuna',
    name: 'Nāgārjuna',
    deva: 'नागार्जुनः',
    seal: 'ना',
    dates: 'c. 150–250 CE',
    datesDeva: 'इ.स. १५०–२५०',
    era: 'classical',
    tradition: 'Madhyamaka Buddhism',
    traditionDeva: 'माध्यमिक बौद्ध दर्शन',
    blurb: 'The Mūlamadhyamaka-Kārikā: the dialectic of śūnyatā (emptiness) that empties every position — including its own — and reorganised Mahāyāna philosophy.',
    works: ['Mūlamadhyamaka-Kārikā', 'Vigrahavyāvartanī'],
    href: '/nastika-darshanas/',
    detail: {
      intro:
        'Nāgārjuna is the founder of the Madhyamaka (“Middle Way”) school of Mahāyāna Buddhism and one of the most influential philosophers India produced. His dialectic of emptiness (śūnyatā) reorganised Buddhist thought and pressed every philosophical position to its breaking point.',
      contributions: [
        'Composed the Mūlamadhyamaka-Kārikā, the foundational verse text of Madhyamaka philosophy.',
        'Developed the doctrine of śūnyatā — that all things are empty of inherent existence (svabhāva), arising only in dependence.',
        'Wielded a reductio dialectic (prasaṅga) that exposes the contradictions in every fixed standpoint, including, reflexively, its own.',
        'Articulated the two-truths distinction between conventional and ultimate reality.',
      ],
      legacy:
        'Nāgārjuna’s idea of emptiness deeply influenced the Buddhist traditions of Tibet, China and Japan, where many commentaries were written on his works. They are still studied in universities and monasteries around the world.',
    },
  },
  {
    id: 'kalidasa',
    name: 'Kālidāsa',
    deva: 'कालिदासः',
    seal: 'का',
    dates: 'c. 4th–5th c. CE',
    datesDeva: 'इ.स. ४–५ शतक',
    era: 'classical',
    tradition: 'Sanskrit kāvya · nāṭya',
    traditionDeva: 'संस्कृत काव्य · नाट्य',
    blurb: 'Abhijñāna-Śākuntalam, Raghuvaṃśa, Meghadūta, Kumārasambhava — the height of classical Sanskrit poetry, and the standard by which all later kāvya is judged.',
    works: ['Śākuntalam', 'Meghadūta', 'Raghuvaṃśa'],
    detail: {
      intro:
        'Kālidāsa is, by near-universal consent, the greatest poet and dramatist of classical Sanskrit. Little is known of his life, but his works set the standard of kāvya — the ideal of elegance, suggestion and emotional depth against which all later Sanskrit literature measures itself.',
      contributions: [
        'Wrote the play Abhijñāna-Śākuntalam, the most celebrated drama in Sanskrit. William Jones translated it into English in 1789, and versions in other European languages followed.',
        'Composed the great court epics (mahākāvya) Raghuvaṃśa and Kumārasambhava.',
        'Created the lyric Meghadūta (“The Cloud Messenger”), a perfect miniature of longing and landscape.',
        'Joined the description of nature with human emotion. Later critics who developed the theory of suggestion (dhvani) drew examples from his poetry.',
      ],
      legacy:
        'Sanskrit tradition calls Kālidāsa kavikulaguru, the teacher of the family of poets. Śākuntalam reached Europe in translation at the end of the eighteenth century, and Goethe wrote a poem in its praise. European interest in Indian literature grew after that.',
    },
  },
  {
    id: 'aryabhata',
    name: 'Āryabhaṭa',
    deva: 'आर्यभटः',
    seal: 'आ',
    dates: '476 – c. 550 CE',
    datesDeva: 'इ.स. ४७६–५५०',
    era: 'classical',
    tradition: 'Gaṇita · Jyotiṣa',
    traditionDeva: 'गणित · ज्योतिष',
    blurb: 'The Āryabhaṭīya, written around 499 CE, contains a sine table, a close value of π and the idea that the Earth rotates on its axis.',
    works: ['Āryabhaṭīya', 'Ārya-siddhānta (lost)'],
    href: '/vedangas/',
    detail: {
      intro:
        'Āryabhaṭa was a mathematician and astronomer who says in the Āryabhaṭīya that he was twenty-three in 499 CE. In about 120 verses the work covers mathematics, the reckoning of time and the motion of the planets.',
      contributions: [
        'Devised his own alphabetic notation for very large numbers. His methods of calculation suggest that he knew the place-value system.',
        'Gave π as 3.1416, noting that the value is approximate, and one of the earliest surviving sine tables.',
        'Proposed that the Earth rotates on its axis, explaining the apparent daily motion of the stars. Many later Indian astronomers rejected the idea.',
        'Gave a nearly exact length for the sidereal day. He explained lunar eclipses by the Earth’s shadow and solar eclipses by the Moon covering the Sun.',
      ],
      legacy:
        'Many commentaries were written on Āryabhaṭa’s work in India, and the mathematicians of Kerala built on it. His ideas also reached Arabic scholars. India’s first satellite, launched in 1975, was named after him.',
    },
  },
  {
    id: 'varahamihira',
    name: 'Varāhamihira',
    deva: 'वराहमिहिरः',
    seal: 'व',
    dates: 'c. 505–587 CE',
    datesDeva: 'इ.स. ५०५–५८७',
    era: 'classical',
    tradition: 'Jyotiṣa · samhitā',
    traditionDeva: 'ज्योतिष · संहिता',
    blurb: 'The Bṛhat-Saṃhitā — an encyclopaedia of jyotiṣa, omens, meteorology, gemmology and architecture — and the Pañca-siddhāntikā that compares five astronomical systems.',
    works: ['Bṛhat-Saṃhitā', 'Pañca-siddhāntikā', 'Bṛhat-Jātaka'],
    href: '/vedangas/',
    detail: {
      intro:
        'Varāhamihira was the great sixth-century polymath of Ujjain, a master of all three branches of jyotiṣa — mathematical astronomy, astrology and the lore of omens. His works are encyclopaedic in their range and unusually clear in their exposition.',
      contributions: [
        'Wrote the Pañca-siddhāntikā, a critical comparison of the five astronomical systems known in his day, preserving knowledge that would otherwise be lost.',
        'Composed the Bṛhat-Saṃhitā, an encyclopaedia covering astronomy, meteorology, agriculture, architecture, gemmology, omens and much else.',
        'Authored the Bṛhat-Jātaka, a foundational treatise of Indian astrology.',
        'Preserved Greek astronomical influence (the Romaka and Pauliśa systems) within the Indian tradition.',
      ],
      legacy:
        'Varāhamihira’s Bṛhat-Saṃhitā is a window onto the whole of sixth-century Indian science and society, and his astronomical works carried earlier Siddhānta knowledge forward. He remains one of the most cited authorities of the classical jyotiṣa tradition.',
    },
  },
  {
    id: 'adi-shankara',
    name: 'Ādi Śaṅkarācārya',
    deva: 'आदि शङ्कराचार्यः',
    seal: 'श',
    dates: 'Traditionally 788–820 CE',
    datesDeva: 'इ.स. ७८८–८२०',
    era: 'classical',
    tradition: 'Advaita Vedānta',
    traditionDeva: 'अद्वैत वेदान्त',
    blurb: 'In commentaries on the Upaniṣads, the Brahma-Sūtra and the Gītā, Śaṅkara set out the Advaita teaching that the self and Brahman are not different.',
    works: ['Brahma-Sūtra Bhāṣya', 'Vivekacūḍāmaṇi (attributed)', 'Four maṭhas (by tradition)'],
    href: '/vedanta-schools/',
    detail: {
      intro:
        'Ādi Śaṅkara gave Advaita Vedānta its detailed philosophical form. Tradition says he lived only thirty-two years and dates him to 788–820, but many scholars now place him in the first half of the eighth century.',
      contributions: [
        'Wrote bhāṣyas (commentaries) on the prasthāna-trayī — the principal Upaniṣads, the Brahma-Sūtra and the Bhagavad-Gītā.',
        'Systematised the doctrine of Advaita (non-dualism): Brahman alone is real, the world is appearance (māyā), and the self (ātman) is identical with Brahman.',
        'According to tradition, established four maṭhas at Śṛṅgerī, Dvārakā, Purī and Jyotirmaṭh, which still function today.',
        'The Vivekacūḍāmaṇi and many devotional hymns are attributed to him, though scholars disagree about how many he actually wrote.',
      ],
      legacy:
        'Later Vedānta teachers either followed Śaṅkara or answered him. He is also traditionally credited with founding the Daśanāmī order of monks. His commentaries are still studied in maṭhas and universities.',
    },
  },

  // ────────────────────────────── Medieval Era ────────────────────────────────
  {
    id: 'abhinavagupta',
    name: 'Abhinavagupta',
    deva: 'अभिनवगुप्तः',
    seal: 'अ',
    dates: 'c. 950–1016 CE',
    datesDeva: 'इ.स. ९५०–१०१६',
    era: 'medieval',
    tradition: 'Kashmir Śaivism · aesthetics',
    traditionDeva: 'काश्मीर शैव · रससिद्धान्त',
    blurb: 'The Tantrāloka synthesises Kashmir Śaivism; the Abhinava-Bhāratī (commentary on the Nāṭyaśāstra) gives rasa-theory its final philosophical form.',
    works: ['Tantrāloka', 'Abhinava-Bhāratī', 'Locana'],
    detail: {
      intro:
        'Abhinavagupta is the towering genius of Kashmir — a philosopher, mystic, aesthetician and tantric master who synthesised the traditions of his region into a single grand system. He worked with equal mastery in metaphysics and in the theory of art.',
      contributions: [
        'Composed the Tantrāloka, the monumental synthesis of the monistic Trika (Kashmir) Śaivism.',
        'Explained in his commentaries the philosophy of recognition (pratyabhijñā), first set out by Somānanda and Utpaladeva: liberation is recognising that one is Śiva.',
        'Wrote the Abhinava-Bhāratī, the great commentary on the Nāṭyaśāstra, giving rasa theory its definitive philosophical formulation.',
        'Wrote the Locana, a commentary on the Dhvanyāloka of Ānandavardhana, who had declared dhvani (poetic suggestion) to be the soul of poetry.',
      ],
      legacy:
        'Abhinavagupta explained that a spectator briefly forgets personal joys and sorrows and tastes a pure delight. Most later thinkers built on this account of rasa. Since the twentieth century the study of Kashmir Śaivism has grown again in India and abroad.',
    },
  },
  {
    id: 'ramanuja',
    name: 'Rāmānujācārya',
    deva: 'रामानुजाचार्यः',
    seal: 'रा',
    dates: 'Traditionally 1017–1137 CE',
    datesDeva: 'इ.स. १०१७–११३७',
    era: 'medieval',
    tradition: 'Viśiṣṭādvaita Vedānta',
    traditionDeva: 'विशिष्टाद्वैत वेदान्त',
    blurb: 'The Śrī-Bhāṣya argues that the soul is real and distinct from God, yet cannot exist apart from God.',
    works: ['Śrī-Bhāṣya', 'Vedārtha-Saṅgraha', 'Gītā-Bhāṣya'],
    href: '/vedanta-schools/',
    detail: {
      intro:
        'Rāmānuja is the chief teacher of Viśiṣṭādvaita (“qualified non-dualism”), which holds that Brahman is one, while souls and the world are real parts of it. He gave a firm philosophical form to the Śrī Vaiṣṇava tradition he received from Nāthamuni and Yāmunācārya.',
      contributions: [
        'Wrote the Śrī-Bhāṣya, the authoritative Viśiṣṭādvaita commentary on the Brahma-Sūtra.',
        'Argued that the individual self and the world are real attributes (viśeṣaṇa) of Brahman — neither identical with God nor separate from him.',
        'Gave bhakti and prapatti (loving surrender) a rigorous philosophical foundation alongside knowledge.',
        'According to tradition, reorganised worship at the Śrīraṅgam temple. A well-known story says he shared a secret mantra with everyone regardless of caste.',
      ],
      legacy:
        'Rāmānuja gave devotional Hinduism its intellectual backbone; the great Vaiṣṇava bhakti movements that followed drew on his synthesis of philosophy and devotion. His Śrī Vaiṣṇava tradition remains a living force in south India and beyond.',
    },
  },
  {
    id: 'madhva',
    name: 'Madhvācārya',
    deva: 'मध्वाचार्यः',
    seal: 'म',
    epithet: 'Ānandatīrtha',
    epithetDeva: 'आनन्दतीर्थः',
    dates: 'c. 1238–1317 CE',
    datesDeva: 'इ.स. १२३८–१३१७',
    era: 'medieval',
    tradition: 'Dvaita Vedānta',
    traditionDeva: 'द्वैत वेदान्त',
    blurb: 'Pure dualism: God, soul and world are each fully real and irreducibly distinct. Thirty-seven works including bhāṣyas on every text of the prasthāna-trayī.',
    works: ['Brahma-Sūtra Bhāṣya', 'Anuvyākhyāna'],
    href: '/vedanta-schools/',
    detail: {
      intro:
        'Madhva, also called Ānandatīrtha, is the founder of Dvaita (“dualist”) Vedānta — the most uncompromising of the three great Vedānta schools. Against both Śaṅkara and Rāmānuja he held that God, souls and the world are each fully and eternally real and irreducibly distinct.',
      contributions: [
        'Thirty-seven works are attributed to him, including commentaries on ten principal Upaniṣads, the Bhagavad-Gītā and the Brahma-Sūtra.',
        'Argued for an absolute distinction (bheda) between God (Viṣṇu), the individual souls, and matter — five eternal differences in all.',
        'Defended a robust realism and the dependence of all beings on a wholly independent, supreme God.',
        'Founded the Dvaita tradition centred at Uḍupi, with its enduring system of monastic worship.',
      ],
      legacy:
        'Madhva’s uncompromising realism gave Vedānta its sharpest theistic alternative to Advaita, and his school shaped the Haridāsa devotional movement of Karnataka. The Uḍupi maṭhas he established continue his tradition unbroken to the present day.',
    },
  },
  {
    id: 'bhaskara-ii',
    name: 'Bhāskara II',
    deva: 'भास्कराचार्यः',
    seal: 'भा',
    dates: 'c. 1114–1185 CE',
    datesDeva: 'इ.स. १११४–११८५',
    era: 'medieval',
    tradition: 'Gaṇita · Jyotiṣa',
    traditionDeva: 'गणित · ज्योतिष',
    blurb: 'The Siddhānta-Śiromaṇi treats arithmetic, algebra and planetary theory; its Līlāvatī teaches arithmetic in verse.',
    works: ['Līlāvatī', 'Bījagaṇita', 'Siddhānta-Śiromaṇi'],
    detail: {
      intro:
        'Bhāskara II, known as Bhāskarācārya, was a twelfth-century mathematician and astronomer. He places his home town near the Sahyādri hills, and says he wrote the Siddhānta-Śiromaṇi at the age of thirty-six, around 1150 CE.',
      contributions: [
        'Composed the four-part Siddhānta-Śiromaṇi, covering arithmetic (Līlāvatī), algebra (Bījagaṇita), the sphere (Golādhyāya) and planetary mathematics (Grahagaṇita).',
        'Gave a method for finding a planet’s speed at a given instant. It resembles some ideas later developed in calculus, though he did not set out a full calculus.',
        'Explained the cakravāla (cyclic) method for indeterminate (Pell-type) equations, already known to the earlier mathematician Jayadeva, and solved difficult examples with it.',
        'Wrote the Līlāvatī, a treatise on arithmetic in verse. A story of much later date says it was written for his daughter.',
      ],
      legacy:
        'The Līlāvatī was used as a textbook in India for centuries, and Faizī of Akbar’s court translated it into Persian in the sixteenth century. An inscription at Pāṭaṇ in Khandesh records that his grandson founded a school there for the study of his works.',
    },
  },
  {
    id: 'jnaneshwar',
    name: 'Jñāneśvar',
    deva: 'ज्ञानेश्वरः',
    seal: 'ज्ञा',
    epithet: 'Māuli',
    epithetDeva: 'माउली',
    dates: '1275–1296 CE',
    datesDeva: 'इ.स. १२७५–१२९६',
    era: 'medieval',
    tradition: 'Marathi bhakti · Nāth · Vārkarī',
    traditionDeva: 'मराठी भक्ती · नाथ · वारकरी',
    blurb: 'He unfolded the meaning of the Gītā in Marathi ovī verse. Vārkarīs still read his Jñāneśvarī every day.',
    works: ['Jñāneśvarī', 'Amṛtānubhava', 'Haripāṭh'],
    detail: {
      intro:
        'Jñāneśvar, affectionately called Māuli (“Mother”), is among the founding saints of the Vārkarī tradition. In a life of barely twenty-one years he gave Marathi the Jñāneśvarī and the Amṛtānubhava.',
      contributions: [
        'Composed the Jñāneśvarī (Bhāvārtha-Dīpikā), a commentary on the Bhagavad-Gītā in Marathi ovī verse, around 1290 CE. By the usual dates he was then about fifteen or sixteen.',
        'Composed the Amṛtānubhava, an original work of Advaitic philosophy independent of any Sanskrit base.',
        'Drew together the Nāth yogic lineage and Vārkarī devotion to Viṭṭhal of Pandharpur.',
        'Made the deepest teaching of the Gītā accessible to ordinary Marathi speakers for the first time.',
      ],
      legacy:
        'The Jñāneśvarī is the foundational scripture of the Vārkarī movement and a monument of Marathi literature. Jñāneśvar opened the path of vernacular bhakti in the Deccan that Nāmdev, Eknāth and Tukārām would walk after him.',
    },
  },
  {
    id: 'namdev',
    name: 'Nāmdev',
    deva: 'नामदेवः',
    seal: 'ना',
    dates: 'c. 1270–1350 CE',
    datesDeva: 'इ.स. १२७०–१३५०',
    era: 'medieval',
    tradition: 'Marathi bhakti · Vārkarī',
    traditionDeva: 'मराठी भक्ती · वारकरी',
    blurb: 'A tailor of Pandharpur who sang abhangas to Viṭṭhal in Marathi. Sixty-one of his Hindi hymns are in the Guru Granth Sāhib.',
    works: ['Marathi abhangas', 'Hindi pads in Granth Sāhib'],
    detail: {
      intro:
        'Nāmdev, a tailor of Pandharpur, is one of the earliest and best-loved of the Vārkarī sant-poets — and the rare saint whose voice became canon in two religious traditions and two languages.',
      contributions: [
        'A large body of Marathi abhangas to Viṭṭhal bears his name, still sung on the Vārkarī pilgrimage. Scholars think some are by later poets also called Nāmdev.',
        'Composed hymns in early Hindi as well. Sixty-one under his name are included, in Gurmukhi script, in the Sikh Guru Granth Sāhib.',
        'Carried the message of nirguṇa and saguṇa bhakti across north India during long travels in the Punjab.',
        'Helped shape the communal, egalitarian style of Vārkarī devotion alongside Jñāneśvar.',
      ],
      legacy:
        'Nāmdev is a living bridge between the Marathi Vārkarī and the Sikh traditions, revered in both. His abhangas remain central to the Pandharpur pilgrimage, and his presence in the Guru Granth Sāhib makes him a saint of two faiths.',
    },
  },
  {
    id: 'vidyaranya',
    name: 'Vidyāraṇya',
    deva: 'विद्यारण्यः',
    seal: 'वि',
    dates: '14th century (d. 1386 CE, by tradition)',
    datesDeva: 'इ.स. १२६८–१३८६',
    era: 'medieval',
    tradition: 'Advaita · institution-building',
    traditionDeva: 'अद्वैत · संस्था-स्थापना',
    blurb: 'His Pañcadaśī explains Advaita Vedānta in plain steps. Tradition also links him with the founding of Vijayanagara.',
    works: ['Pañcadaśī', 'Jīvanmukti-Viveka', 'Sarva-darśana-Saṅgraha (attributed)'],
    detail: {
      intro:
        'Vidyāraṇya was a fourteenth-century teacher of Advaita Vedānta and head of the Śṛṅgeri maṭha. Tradition says he was called Mādhava before renunciation and was the brother of Sāyaṇa, the commentator on the Vedas.',
      contributions: [
        'Wrote the Pañcadaśī, one of the clearest systematic manuals of Advaita Vedānta for the seeker.',
        'Composed the Jīvanmukti-Viveka on liberation while still living.',
        'The Sarva-darśana-Saṅgraha, a survey of sixteen Indian schools of thought, is attributed to him; some scholars assign it to another Mādhava of the same family.',
        'Tradition says he guided Harihara and Bukka in founding the Vijayanagara kingdom. The story appears in later records, and historians disagree about it.',
      ],
      legacy:
        'Students of Advaita still begin with the Pañcadaśī, and Vidyāraṇya is held in high honour in the Śṛṅgeri tradition. Inscriptions record land grants to the maṭha by the first Vijayanagara kings.',
    },
  },
  {
    id: 'madhava-sangamagrama',
    name: 'Mādhava of Saṅgamagrāma',
    deva: 'माधवः',
    seal: 'मा',
    dates: 'c. 1340–1425 CE',
    datesDeva: 'इ.स. १३४०–१४२५',
    era: 'medieval',
    tradition: 'Kerala school · gaṇita',
    traditionDeva: 'केरळ गणित संप्रदाय',
    blurb: 'Founder of the Kerala school. Infinite series for π, sine and cosine, about two and a half centuries before they were found in Europe.',
    works: ['Mādhava–Leibniz series', 'Sine & cosine series'],
    detail: {
      intro:
        'Mādhava of Saṅgamagrāma was a mathematician and astronomer of Kerala. His own mathematical writings are lost; his results are known because Nīlakaṇṭha, Jyeṣṭhadeva and Śaṅkara Vāriyar recorded them.',
      contributions: [
        'Credited by his successors with infinite series for π, the sine and the cosine, found in Europe by Gregory, Newton and Leibniz about two and a half centuries later.',
        'Gave the series now called the Mādhava–Leibniz series for π, with methods to accelerate its convergence.',
        'Founded the Kerala school, whose lineage (Nīlakaṇṭha, Jyeṣṭhadeva) carried his analysis forward for generations.',
        'His school studied sums of ever smaller parts, an idea also found in calculus, though it did not develop a full calculus.',
      ],
      legacy:
        'Jyeṣṭhadeva’s Yuktibhāṣā, written in Malayalam, explains how these series are proved. Charles Whish described the work in English in the nineteenth century. There is no firm evidence that it had reached Europe earlier.',
    },
  },
  {
    id: 'kabir',
    name: 'Kabīr',
    deva: 'कबीरः',
    seal: 'क',
    dates: '15th century (exact years debated)',
    datesDeva: 'इ.स. १४४०–१५१८',
    era: 'medieval',
    tradition: 'Nirguṇa bhakti · sant',
    traditionDeva: 'निर्गुण भक्ती · संत',
    blurb: 'A weaver of Banāras whose dohās scold Hindus and Muslims with equal sharpness. Read across three canons — Bījak, Granth Sāhib and Pañc-vāṇī.',
    works: ['Bījak', 'Pads in Granth Sāhib'],
    detail: {
      intro:
        'Kabīr, a weaver of Banāras, is the most arresting voice of the nirguṇa sant tradition — a poet who belonged fully to neither Hindu nor Muslim and rebuked the externals of both with unmatched force.',
      contributions: [
        'Composed dohās and pads in a plain, pointed vernacular that fused Hindu and Sufi devotional idiom.',
        'Preached a formless (nirguṇa) divine reality beyond temple and mosque, ritual and scripture.',
        'His verses are preserved across three canons — the Bījak of the Kabīr-panth, the Sikh Guru Granth Sāhib, and the Dādū-panthī Pañc-vāṇī.',
        'Attacked caste, idolatry and religious hypocrisy in language ordinary people could carry by heart.',
      ],
      legacy:
        'Kabīr is claimed by Hindus, Muslims and Sikhs alike and remains one of the most quoted poets of the subcontinent. His fearless, anti-sectarian voice continues to speak to every later movement for religious reform and social equality.',
    },
  },
  {
    id: 'guru-nanak',
    name: 'Guru Nānak',
    deva: 'गुरु नानकः',
    seal: 'ना',
    dates: '1469–1539 CE',
    datesDeva: 'इ.स. १४६९–१५३९',
    era: 'medieval',
    tradition: 'Sikh dharma',
    traditionDeva: 'सिख धर्म',
    blurb: 'First of the ten Sikh gurus. The Japjī Sāhib opens the Guru Granth Sāhib; the message of one nirguṇa Reality crossed every regional boundary.',
    works: ['Japjī Sāhib', 'Āsā dī Vār'],
    detail: {
      intro:
        'Guru Nānak is the founder of the Sikh tradition and the first of its ten Gurus. Born in the Punjab, he travelled widely and taught a path of devotion to one formless God, beyond the divisions of Hindu and Muslim.',
      contributions: [
        'Founded Sikhism, teaching devotion to one nirguṇa God (Ik Oṅkār) expressed through honest work, sharing and remembrance of the Name.',
        'Composed the Japjī Sāhib, the morning prayer that opens the Guru Granth Sāhib, and hymns such as the Āsā dī Vār.',
        'Rejected caste, ritualism and empty asceticism, establishing the communal meal (langar) as a practice of equality.',
        'Set the foundations of the institutions and lineage of Gurus that his successors would build into a full tradition.',
      ],
      legacy:
        'From Guru Nānak’s teaching grew one of the world’s major religions, with the Guru Granth Sāhib at its heart. His vision of one God, equality and service shaped the Punjab and the wider world of the Sikh diaspora.',
    },
  },
  {
    id: 'sūrdas',
    name: 'Sūrdās',
    deva: 'सूरदासः',
    seal: 'सू',
    dates: 'c. 16th century (traditionally 1478–1583 CE)',
    datesDeva: 'इ.स. १४७८–१५८३',
    era: 'medieval',
    tradition: 'Braj bhakti · Puṣṭimārga',
    traditionDeva: 'ब्रज भक्ती · पुष्टिमार्ग',
    blurb: 'The poet, blind by tradition, who sang of the childhood of Kṛṣṇa and Yaśodā’s love in Braj-bhāṣā.',
    works: ['Sūrsāgar', 'Sāhitya-Laharī (attributed)'],
    detail: {
      intro:
        'Sūrdās is the great poet of Braj-bhāṣā Kṛṣṇa devotion — traditionally remembered as blind, and as the most tender singer of the child Kṛṣṇa’s play in all of Hindi literature.',
      contributions: [
        'The Sūrsāgar collects his pads on Kṛṣṇa. The printed edition has about five thousand, but early manuscripts hold far fewer, and later poets added to it.',
        'The Puṣṭimārga tradition remembers him as a pupil of Vallabha; some scholars doubt the link.',
        'Perfected the vātsalya (parental tenderness) and śṛṅgāra (love) moods of Kṛṣṇa-bhakti.',
        'Shaped the literary register of Braj-bhāṣā as a language of devotional poetry.',
      ],
      legacy:
        'Sūrdās’s pads are sung in temples and homes across north India to this day; his portrait of the child Kṛṣṇa defined the devotional imagination of the Braj region and the Hindi-speaking world.',
    },
  },
  {
    id: 'vallabha',
    name: 'Vallabhācārya',
    deva: 'वल्लभाचार्यः',
    seal: 'व',
    dates: '1479–1531 CE',
    datesDeva: 'इ.स. १४७९–१५३१',
    era: 'medieval',
    tradition: 'Śuddhādvaita · Puṣṭimārga',
    traditionDeva: 'शुद्धाद्वैत · पुष्टिमार्ग',
    blurb: 'Founded the Puṣṭimārga path of divine grace. The Aṇu-Bhāṣya on the Brahma-Sūtra and the Subodhinī on the Bhāgavata anchor Śuddhādvaita.',
    works: ['Aṇu-Bhāṣya', 'Subodhinī', 'Ṣoḍaśa-Granthāḥ'],
    detail: {
      intro:
        'Vallabhācārya is the founder of the Puṣṭimārga (“path of grace”) and of Śuddhādvaita (“pure non-dualism”) Vedānta — a teacher who set devotion to Kṛṣṇa on a rigorous philosophical foundation.',
      contributions: [
        'Founded the Puṣṭimārga, the path of divine grace centred on loving service (sevā) to Kṛṣṇa as Śrī Nāthajī.',
        'Taught Śuddhādvaita, in which the world is a real, unillusory manifestation of Brahman (Kṛṣṇa).',
        'Wrote the Aṇu-Bhāṣya on the Brahma-Sūtra, believed to have been completed by his son Viṭṭhalnāth, and the Subodhinī, which survives for only some books of the Bhāgavata-Purāṇa.',
        'Composed the Ṣoḍaśa-Granthāḥ, sixteen short works guiding the devotee’s life.',
      ],
      legacy:
        'The Puṣṭimārga remains a major Vaiṣṇava tradition, especially among the merchant communities of western India, and shaped the great flowering of Braj devotional poetry and the temple culture of Nathdwara.',
    },
  },
  {
    id: 'caitanya',
    name: 'Caitanya Mahāprabhu',
    deva: 'चैतन्य महाप्रभुः',
    seal: 'चै',
    dates: '1486–1534 CE',
    datesDeva: 'इ.स. १४८६–१५३४',
    era: 'medieval',
    tradition: 'Gauḍīya Vaiṣṇavism · bhakti',
    traditionDeva: 'गौडीय वैष्णव · भक्ती',
    blurb: 'Founder of Gauḍīya Vaiṣṇavism. Saṅkīrtana — public chanting of the Name — turned bhakti into a mass devotional practice across Bengal and Odisha.',
    works: ['Śikṣāṣṭakam', 'Saṅkīrtana practice'],
    detail: {
      intro:
        'Caitanya Mahāprabhu is the founder of Gauḍīya Vaiṣṇavism and the saint who turned devotion to Kṛṣṇa into an ecstatic, public, congregational practice across Bengal and Odisha.',
      contributions: [
        'Founded the Gauḍīya (Bengali) Vaiṣṇava tradition centred on loving devotion to Rādhā-Kṛṣṇa.',
        'Popularised saṅkīrtana — communal singing and dancing in the Name of God — as the supreme practice of the age.',
        'Left the Śikṣāṣṭakam, eight verses that distil the whole of his teaching on devotion.',
        'Inspired the systematic theology of the Six Gosvāmīs of Vṛndāvana.',
      ],
      legacy:
        'Caitanya transformed bhakti into a mass movement that reshaped the religious life of eastern India. Through his lineage, his saṅkīrtana and the theology he inspired reached the modern world — including the global Hare Kṛṣṇa movement.',
    },
  },
  {
    id: 'mira',
    name: 'Mīrā Bāī',
    deva: 'मीराबाई',
    seal: 'मी',
    dates: 'c. 1498–1547 CE',
    datesDeva: 'इ.स. १४९८–१५४७',
    era: 'medieval',
    tradition: 'Rajasthani bhakti · Kṛṣṇa',
    traditionDeva: 'राजस्थानी भक्ती · कृष्ण',
    blurb: 'A Rajput princess who took Kṛṣṇa as her only husband. Her padas — in Rajasthani, Braj and Gujarati — refuse every other allegiance.',
    works: ['Padāvalī', 'Bhajans'],
    detail: {
      intro:
        'Mīrā Bāī is said to have been born in the Rajput house of Merta and married into the royal house of Mewar. She is remembered for a devotion to Kṛṣṇa as her only Lord. Much of her life story comes from legend.',
      contributions: [
        'Hundreds of padas to Kṛṣṇa bear her name, sung in Rajasthani, Braj and Gujarati. They were long passed on by mouth, so it is not certain how many are hers.',
        'Defied the conventions of caste, gender and royal duty in the name of her chosen devotion.',
        'Gave bhakti one of its most personal and emotionally direct voices.',
        'Became, in her own life, a symbol of devotion that overrides every social bond.',
      ],
      legacy:
        'Mīrā’s bhajans are among the best-loved devotional songs of India, sung from village to concert hall. She endures as a symbol of fearless love and of a woman’s spiritual autonomy against the weight of social expectation.',
    },
  },
  {
    id: 'eknath',
    name: 'Eknāth',
    deva: 'एकनाथः',
    seal: 'ए',
    dates: '1533–1599 CE',
    datesDeva: 'इ.स. १५३३–१५९९',
    era: 'medieval',
    tradition: 'Marathi bhakti · Vārkarī',
    traditionDeva: 'मराठी भक्ती · वारकरी',
    blurb: 'The Eknāthī Bhāgavata, the Bhāvārtha-Rāmāyaṇa and bhārūds in vernacular Marathi. The editor who restored Jñāneśvar’s text from corrupted copies.',
    works: ['Eknāthī Bhāgavata', 'Bhāvārtha-Rāmāyaṇa', 'Bhārūds'],
    detail: {
      intro:
        'Eknāth is the great sixteenth-century saint of the Marathi Vārkarī tradition — a householder-sage who was at once a devotional poet, a social reformer and the careful editor who rescued the tradition’s foundational text.',
      contributions: [
        'Wrote the Eknāthī Bhāgavata, a Marathi commentary on the eleventh book of the Bhāgavata-Purāṇa, and began the Bhāvārtha-Rāmāyaṇa, which a disciple is said to have completed.',
        'Compared copies of the Jñāneśvarī and prepared a corrected text around 1584 CE.',
        'Composed bhārūds — dramatic, colloquial devotional songs that carried teaching to ordinary people.',
        'Challenged caste prejudice in his own conduct, insisting on the dignity of the marginalised.',
      ],
      legacy:
        'Eknāth links the founding age of Jñāneśvar and Nāmdev to the later flowering under Tukārām. His restored Jñāneśvarī, his Bhāgavata and his reforming example remain central to Marathi devotional and cultural life.',
    },
  },
  {
    id: 'tulsidas',
    name: 'Tulsīdās',
    deva: 'तुलसीदासः',
    seal: 'तु',
    dates: 'c. 1532–1623 CE',
    datesDeva: 'इ.स. १५३२–१६२३',
    era: 'medieval',
    tradition: 'Awadhi bhakti · Rāma',
    traditionDeva: 'अवधी भक्ती · राम',
    blurb: 'Tulsīdās told the story of Rāma in Awadhi, the speech of ordinary people. His Rāmcaritmānas is read in homes across north India.',
    works: ['Rāmcaritmānas', 'Hanumān Cālīsā', 'Vinaya-Patrikā'],
    detail: {
      intro:
        'Tulsīdās is the supreme poet of north Indian Rāma devotion — the author of the Rāmcaritmānas, which placed the story of Rāma in the hearts and homes of the Hindi-speaking world.',
      contributions: [
        'Composed the Rāmcaritmānas, retelling the Rāma story in Awadhi for ordinary people, not only the Sanskrit-learned.',
        'Traditionally credited with the Hanumān Cālīsā, one of the most widely recited hymns in north India.',
        'Composed the Vinaya-Patrikā and other works of Rāma-bhakti.',
        'Fused the highest devotion with a vision of dharma and the ideal social order (Rāma-rājya).',
      ],
      legacy:
        'The Rāmcaritmānas is the most influential text in the religious life of the Hindi belt — read, sung and enacted in the Rāmlīlā every year. Tulsīdās shaped the popular image of Rāma and Hanumān for hundreds of millions.',
    },
  },
  {
    id: 'tukaram',
    name: 'Tukārām',
    deva: 'तुकारामः',
    seal: 'तु',
    dates: 'c. 1608–1650 CE',
    datesDeva: 'इ.स. १६०८–१६५०',
    era: 'medieval',
    tradition: 'Marathi bhakti · Vārkarī',
    traditionDeva: 'मराठी भक्ती · वारकरी',
    blurb: 'About four and a half thousand abhangas. He sang of doubt and the absent God as honestly as of presence.',
    works: ['Tukārām-gāthā', 'Abhanga corpus'],
    detail: {
      intro:
        'Tukārām is the culminating saint of the Marathi Vārkarī tradition — a grocer of Dehu whose abhangas give Marathi bhakti its most honest and unsparing inner voice.',
      contributions: [
        'Composed the abhangas of the Tukārām-gāthā, about four and a half thousand depending on the edition, ranging from praise to doubt and self-reproach.',
        'Sang of the absent God and the struggle of faith with the same honesty as of divine presence.',
        'Voiced the devotion of the common householder against priestly privilege and empty ritual.',
        'Brought the Vārkarī tradition begun by Jñāneśvar to its emotional and literary height.',
      ],
      legacy:
        'Tukārām’s abhangas are sung on the Pandharpur pilgrimage and woven into everyday Marathi speech. He stands as the most beloved of the Vārkarī sants and one of the great devotional poets in any Indian language.',
    },
  },
  {
    id: 'ramdas',
    name: 'Samartha Rāmdās',
    deva: 'समर्थ रामदासः',
    seal: 'रा',
    dates: '1608–1681 CE',
    datesDeva: 'इ.स. १६०८–१६८१',
    era: 'medieval',
    tradition: 'Activist Vedānta · Rāma bhakti',
    traditionDeva: 'रामभक्ती · समर्थ संप्रदाय',
    blurb: 'Dāsbodh and Manāche Ślok — the gurū of activist Vedānta in the age of Śivājī. Renunciation joined to public reconstruction.',
    works: ['Dāsbodh', 'Manāche Ślok', 'Karuṇāṣṭakas'],
    detail: {
      intro:
        'Samartha Rāmdās is the saint of activist Vedānta in the age of Śivājī — a teacher who joined inner spiritual discipline to outward worldly action and the rebuilding of society.',
      contributions: [
        'Composed the Dāsbodh, a comprehensive manual of spiritual life and practical conduct in dialogue form.',
        'Wrote the Manāche Ślok, verses of moral counsel addressed to the mind, widely memorised in Maharashtra.',
        'Preached devotion to Rāma and Hanumān joined to strength, self-discipline and public service.',
        'Founded maṭhas and established Hanumān temples as centres of physical and spiritual vigour.',
      ],
      legacy:
        'The Dāsbodh and Manāche Ślok are still widely read, and the āratī “Sukhakartā Duḥkhahartā” is attributed to him. His samādhi is at Sajjangad near Satara. Tradition calls him Śivājī’s guru, but historians disagree about when they met and what their relationship was.',
    },
  },

  // ─────────────────────────────── Modern Era ─────────────────────────────────
  {
    id: 'rammohan',
    name: 'Rām Mohan Roy',
    deva: 'राम मोहन रॉय',
    seal: 'रा',
    dates: '1772–1833 CE',
    datesDeva: 'इ.स. १७७२–१८३३',
    era: 'modern',
    tradition: 'Reform · Brāhmo Samāj',
    traditionDeva: 'समाजसुधारणा · ब्राह्मो समाज',
    blurb: 'Founder of the Brāhmo Samāj. Translated the Upaniṣads into Bengali and English, and lobbied the colonial state into banning satī.',
    works: ['Translations of Upaniṣads', 'Tuhfat-ul-Muwahhidin'],
    detail: {
      intro:
        'Rām Mohan Roy is often called the father of the Indian Renaissance — a Bengali polymath who, at the dawn of the colonial encounter, set out to reform Hinduism from within and to reconcile its deepest insights with reason and modernity.',
      contributions: [
        'Founded the Brāhmo Samāj in 1828, a reformist movement teaching the worship of one formless God and rejecting idolatry and ritualism.',
        'Translated several Upaniṣads into Bengali and English, arguing that monotheism was the true core of the Vedānta.',
        'Campaigned against satī (widow-burning), which the colonial government banned in the Bengal Presidency in 1829.',
        'Championed women’s rights, modern education and a free press, and wrote the Tuhfat-ul-Muwahhidin against religious dogmatism.',
      ],
      legacy:
        'Rām Mohan Roy opened the age of modern Hindu reform; the Brāhmo Samāj shaped generations of Bengali thinkers, and his fusion of rational inquiry with the Upaniṣadic vision set the pattern for every later reformer.',
    },
  },
  {
    id: 'dayananda',
    name: 'Dayānanda Sarasvatī',
    deva: 'दयानन्द सरस्वती',
    seal: 'द',
    dates: '1824–1883 CE',
    datesDeva: 'इ.स. १८२४–१८८३',
    era: 'modern',
    tradition: 'Reform · Ārya Samāj',
    traditionDeva: 'समाजसुधारणा · आर्य समाज',
    blurb: 'Founder of the Ārya Samāj. Satyārtha Prakāś called for a return to the Vedas and against idol-worship, caste-by-birth and child marriage.',
    works: ['Satyārtha Prakāś', 'Ṛgveda Bhāṣya'],
    detail: {
      intro:
        'Dayānanda Sarasvatī was the fiery reformer who called Hindu India “back to the Vedas” — rejecting the accretions of later centuries in favour of what he held to be the pure, rational religion of the Vedic seers.',
      contributions: [
        'Founded the Ārya Samāj in 1875, a reform movement based on the sole authority of the Vedas.',
        'Wrote the Satyārtha Prakāś (“Light of Truth”), the manifesto of his reform.',
        'Attacked idol-worship, caste-by-birth, untouchability and child marriage, and championed women’s education. He accepted widow remarriage only within limits; the Ārya Samāj later promoted it openly.',
        'Began a Vedic commentary (Ṛgveda Bhāṣya) and revived the study of the Saṃhitās.',
      ],
      legacy:
        'The Ārya Samāj became a powerful force for social reform and education across north India and the diaspora, and Dayānanda’s assertion of Vedic authority and Hindu self-confidence fed directly into the national awakening.',
    },
  },
  {
    id: 'tilak',
    name: 'Bāḷ Gaṅgādhar Tilak',
    deva: 'बाळ गंगाधर टिळक',
    seal: 'ती',
    epithet: 'Lokmānya',
    epithetDeva: 'लोकमान्य',
    dates: '1856–1920 CE',
    datesDeva: 'इ.स. १८५६–१९२०',
    era: 'modern',
    tradition: 'Karma-yoga · nationalism',
    traditionDeva: 'कर्मयोग · राष्ट्रवाद',
    blurb: 'Wrote the Gītā-Rahasya in a Mandalay prison. Read the Gītā as a manual of karma-yoga — a charter for action, not withdrawal.',
    works: ['Gītā-Rahasya', 'Orion', 'Arctic Home in the Vedas'],
    detail: {
      intro:
        'Bāḷ Gaṅgādhar Tilak, hailed as Lokmānya (“accepted by the people”), was the foremost radical leader of the early national movement — and a scholar who reread the Bhagavad-Gītā as a summons to action.',
      contributions: [
        'Wrote the Gītā-Rahasya in a Mandalay prison, interpreting the Gītā as a manual of karma-yoga — selfless action, not withdrawal.',
        'Declared that “Swaraj is my birthright and I shall have it,” galvanising the demand for self-rule.',
        'Revived public Gaṇeśa and Śivājī festivals as vehicles of national feeling.',
        'Wrote Orion and The Arctic Home in the Vedas on the age of the Vedas. Scholars today do not accept his theory of an Arctic homeland.',
      ],
      legacy:
        'Tilak transformed the freedom struggle from elite petitioning into a mass movement, and his karma-yoga reading of the Gītā gave Indian nationalism a spiritual charter. His call for Swaraj echoed through the entire independence movement.',
    },
  },
  {
    id: 'ramakrishna',
    name: 'Rāmakṛṣṇa Paramahaṃsa',
    deva: 'रामकृष्ण परमहंसः',
    seal: 'रा',
    dates: '1836–1886 CE',
    datesDeva: 'इ.स. १८३६–१८८६',
    era: 'modern',
    tradition: 'Bhakti · jñāna · universal religion',
    traditionDeva: 'भक्ती · ज्ञान · सर्वधर्मसमभाव',
    blurb: 'The Bengali mystic of Dakṣiṇeśvar who practiced — to verify — Vaiṣṇava, Śākta, Advaita, Christian and Islamic paths in turn, and reported the same goal.',
    works: ['Gospel of Śrī Rāmakṛṣṇa', 'Kathāmṛta'],
    detail: {
      intro:
        'Rāmakṛṣṇa Paramahaṃsa was the Bengali mystic of the Dakṣiṇeśvar Kālī temple whose direct, experimental spirituality became the seed of a worldwide movement. He sought not to argue religions but to verify them in his own experience.',
      contributions: [
        'Practised in turn the paths of Vaiṣṇava devotion, Śākta worship, Advaita, Christianity and Islam — and reported that all led to the same Reality.',
        'Taught a religion of direct experience (anubhava) over doctrine, in vivid parables drawn from everyday Bengali life.',
        'His conversations were recorded in the Kathāmṛta (Gospel of Śrī Rāmakṛṣṇa), one of the great spiritual documents of modern India.',
        'Formed the circle of disciples, led by Vivekānanda, who would carry his message to the world.',
      ],
      legacy:
        'Rāmakṛṣṇa’s testimony that all religions reach the same goal became one of the most influential spiritual ideas of the modern age. Through his disciples and the Mission they founded, his life reshaped how Hinduism understood and presented itself abroad.',
    },
  },
  {
    id: 'vivekananda',
    name: 'Swāmī Vivekānanda',
    deva: 'स्वामी विवेकानन्द',
    seal: 'वि',
    dates: '1863–1902 CE',
    datesDeva: 'इ.स. १८६३–१९०२',
    era: 'modern',
    tradition: 'Practical Vedānta · seva',
    traditionDeva: 'व्यवहारातला वेदान्त · सेवा',
    blurb: 'The 1893 Chicago address. Founded the Rāmakṛṣṇa Mission. Recast Vedānta as a rational, this-worldly creed and made service of the human the worship of God.',
    works: ['Rāja-Yoga', 'Karma-Yoga', 'Chicago Addresses'],
    detail: {
      intro:
        'Swāmī Vivekānanda is the monk who carried Vedānta to the world and recast it for the modern age — the foremost disciple of Rāmakṛṣṇa and one of the most electrifying figures of the Indian awakening.',
      contributions: [
        'Electrified the 1893 Parliament of Religions in Chicago with his address on tolerance and universal religion.',
        'Founded the Rāmakṛṣṇa Mission, uniting spiritual practice with organised social service (sevā).',
        'Recast Vedānta as a rational, life-affirming, this-worldly creed — “practical Vedānta” — and taught the divinity of every human being.',
        'Explained Rāja-Yoga, Karma-Yoga, Bhakti-Yoga and Jñāna-Yoga in plain language; most of his books on them were prepared from his lectures.',
      ],
      legacy:
        'Vivekānanda gave modern India its spiritual self-confidence and the West its first compelling presentation of Vedānta and yoga. His vision of service as worship and his summons to national strength inspired generations of reformers and freedom-fighters.',
    },
  },
  {
    id: 'aurobindo',
    name: 'Aurobindo Ghose',
    deva: 'अरविन्द घोषः',
    seal: 'अ',
    epithet: 'Mahāyogī',
    epithetDeva: 'महायोगी',
    dates: '1872–1950 CE',
    datesDeva: 'इ.स. १८७२–१९५०',
    era: 'modern',
    tradition: 'Integral yoga · Pondicherry',
    traditionDeva: 'पूर्ण योग · पुदुच्चेरी',
    blurb: 'The Life Divine, the Essays on the Gītā and Savitrī — an integral yoga that reads the spiritual life as evolutionary and the body as the field of transformation.',
    works: ['The Life Divine', 'Essays on the Gītā', 'Savitrī'],
    detail: {
      intro:
        'Aurobindo Ghose was a revolutionary nationalist who became one of the most original spiritual philosophers of modern India — abandoning politics for a yoga aimed at nothing less than the transformation of human nature itself.',
      contributions: [
        'Wrote The Life Divine, a vast synthesis of Vedānta and an evolutionary vision of consciousness.',
        'Developed integral yoga (pūrṇa yoga), which seeks to bring the divine down into mind, life and body rather than escape the world.',
        'Composed Savitrī, an epic poem of some 24,000 lines, the fullest expression of his vision.',
        'Wrote the Essays on the Gītā, reading it as a gospel of divine action.',
      ],
      legacy:
        'Aurobindo’s evolutionary spirituality — the idea that humanity is a transitional being moving toward a higher consciousness — gave modern Indian thought one of its boldest visions. The Pondicherry āśrama and Auroville continue his work.',
    },
  },
  {
    id: 'ramana',
    name: 'Ramaṇa Maharṣi',
    deva: 'रमण महर्षिः',
    seal: 'र',
    dates: '1879–1950 CE',
    datesDeva: 'इ.स. १८७९–१९५०',
    era: 'modern',
    tradition: 'Advaita · ātma-vicāra',
    traditionDeva: 'अद्वैत · आत्म-विचार',
    blurb: 'On the hill of Aruṇācala, the silent revival of the one question — “Who am I?” The simplest possible method of self-inquiry, made universal.',
    works: ['Upadeśa Sāram', 'Forty Verses on Reality'],
    detail: {
      intro:
        'Ramaṇa Maharṣi was the silent sage of Aruṇācala — a teacher who, after a spontaneous awakening at sixteen, lived for over fifty years on the slopes of the holy hill, teaching mostly through his presence.',
      contributions: [
        'Revived the practice of self-inquiry (ātma-vicāra), centred on the single question “Who am I?”',
        'Taught the direct path to the Self in the simplest possible terms, beyond ritual, doctrine and sect.',
        'Composed the Upadeśa Sāram and the Forty Verses on Reality (Uḷḷadu Nāṟpadu).',
        'Drew seekers from every land to Tiruvaṇṇāmalai through the power of his silent abiding.',
      ],
      legacy:
        'Ramaṇa’s method of self-inquiry has become one of the most widely practised forms of Advaita in the modern world, East and West. He stands as living proof that the highest realisation can be expressed in a single, universal question.',
    },
  },
  {
    id: 'sivananda',
    name: 'Svāmī Śivānanda',
    deva: 'स्वामी शिवानन्दः',
    seal: 'शि',
    dates: '1887–1963 CE',
    datesDeva: 'इ.स. १८८७–१९६३',
    era: 'modern',
    tradition: 'Yoga · Vedānta · seva',
    traditionDeva: 'योग · वेदान्त · सेवा',
    blurb: 'Founded the Divine Life Society at Ṛṣikeśa. Three hundred books that taught yoga, Vedānta and a householder discipline accessible to the modern reader.',
    works: ['Divine Life Society', 'About 300 books'],
    detail: {
      intro:
        'Svāmī Śivānanda was a physician who became one of the great teaching saints of modern India — a tireless populariser of yoga and Vedānta who made the tradition accessible to the ordinary householder.',
      contributions: [
        'Founded the Divine Life Society at Ṛṣikeśa in 1936 and the Sivananda Ashram on the Ganges.',
        'Wrote about three hundred books on yoga, Vedānta, ethics and daily spiritual practice in plain, practical language.',
        'Taught an integral “Yoga of Synthesis” combining karma, bhakti, rāja and jñāna yoga.',
        'Trained a worldwide network of disciples (including Vishnudevananda and Chinmayananda) who carried yoga across the globe.',
      ],
      legacy:
        'Through his vast output and his disciples, Śivānanda did more than almost anyone to bring yoga and Vedānta to a modern, global audience. The Divine Life Society and its offshoots remain active worldwide.',
    },
  },
  {
    id: 'radhakrishnan',
    name: 'Sarvepalli Rādhākrishnan',
    deva: 'सर्वपल्ली राधाकृष्णन्',
    seal: 'रा',
    dates: '1888–1975 CE',
    datesDeva: 'इ.स. १८८८–१९७५',
    era: 'modern',
    tradition: 'Philosophy · statecraft',
    traditionDeva: 'तत्त्वज्ञान · राजनीती',
    blurb: 'Philosopher-statesman. Indian Philosophy and translations of the Upaniṣads, Gītā and Brahma-Sūtra carried Vedānta into the academies of the world.',
    works: ['Indian Philosophy', 'Translations of prasthāna-trayī'],
    detail: {
      intro:
        'Sarvepalli Rādhākrishnan was the philosopher-statesman who interpreted Indian thought to the modern academic world and rose to become the second President of India. He bridged the worlds of Eastern wisdom and Western scholarship as few have done.',
      contributions: [
        'Wrote Indian Philosophy, the comprehensive survey that introduced the subject to the global academy.',
        'Produced scholarly translations and commentaries on the principal Upaniṣads, the Bhagavad-Gītā and the Brahma-Sūtra.',
        'Held chairs at Calcutta and Oxford and argued for the rational and experiential basis of religion.',
        'Served as India’s first Vice-President and second President; his birthday is observed as Teachers’ Day.',
      ],
      legacy:
        'Rādhākrishnan carried Vedānta into the universities of the world and won it intellectual respect on the global stage. His writings remain standard introductions, and he stands as a model of the scholar in public life.',
    },
  },
  {
    id: 'gandhi',
    name: 'Mahātmā Gāndhī',
    deva: 'महात्मा गांधी',
    seal: 'गा',
    dates: '1869–1948 CE',
    datesDeva: 'इ.स. १८६९–१९४८',
    era: 'modern',
    tradition: 'Satyāgraha · Gītā ethics',
    traditionDeva: 'सत्याग्रह · गीतेतली नीती',
    blurb: 'Hind Svarāj and the Anāsakti-Yoga commentary on the Gītā. Through satyāgraha he made ahiṃsā a method of political struggle.',
    works: ['Hind Svarāj', 'Anāsakti-Yoga', 'My Experiments with Truth'],
    detail: {
      intro:
        'Mohandas Karamchand Gāndhī, the Mahātmā, is the figure who turned a spiritual ethic into a method of mass political action — leading India to independence through truth and non-violence and reshaping the moral imagination of the twentieth century.',
      contributions: [
        'Developed satyāgraha (“holding firmly to truth”), a method of non-violent resistance tested in South Africa and India.',
        'Read the Bhagavad-Gītā as a guide to selfless, desireless action, expressed in his Anāsakti-Yoga commentary.',
        'Wrote Hind Svarāj, a critique of modern industrial civilisation, and the autobiography My Experiments with Truth.',
        'Led the Non-Cooperation, Salt and Quit India movements in the struggle for independence, alongside constructive social work.',
      ],
      legacy:
        'India became independent in 1947 through many causes and the efforts of many people, and Gāndhī’s non-violent movements played a large part. His method also inspired Martin Luther King and Nelson Mandela.',
    },
  },
  {
    id: 'ambedkar',
    name: 'B. R. Ambedkar',
    deva: 'बाबासाहेब आंबेडकर',
    seal: 'आं',
    epithet: 'Bābāsāheb',
    epithetDeva: 'बाबासाहेब',
    dates: '1891–1956 CE',
    datesDeva: 'इ.स. १८९१–१९५६',
    era: 'modern',
    tradition: 'Jurisprudence · Navayāna Buddhism',
    traditionDeva: 'कायदा · नवयान बौद्ध धम्म',
    blurb: 'Chief architect of the Indian Constitution. The Buddha and His Dhamma reframes Buddhism as a modern social ethic for the republic.',
    works: ['Indian Constitution (as chair of the drafting committee)', 'The Buddha and His Dhamma', 'Annihilation of Caste'],
    detail: {
      intro:
        'Bhimrao Ramji Ambedkar, known as Bābāsāheb, was the jurist, economist and social reformer who became the chief architect of independent India’s Constitution and the foremost champion of the country’s oppressed.',
      contributions: [
        'Chaired the drafting committee of the Indian Constitution, embedding equality, liberty and social justice in its foundations.',
        'Led the struggle against untouchability and caste, demanding the annihilation of caste itself.',
        'Wrote Annihilation of Caste and The Buddha and His Dhamma, reframing Buddhism as a rational social ethic.',
        'In 1956 led the mass conversion of his followers to Buddhism (Navayāna), offering a path of dignity outside the caste order.',
      ],
      legacy:
        'Ambedkar gave the Indian republic its constitutional framework and gave its most marginalised a voice, a method and a faith. His thought remains central to every debate on caste, equality and social justice in India today.',
    },
  },
  {
    id: 'yogananda',
    name: 'Paramahaṃsa Yogānanda',
    deva: 'परमहंस योगानन्दः',
    seal: 'यो',
    dates: '1893–1952 CE',
    datesDeva: 'इ.स. १८९३–१९५२',
    era: 'modern',
    tradition: 'Kriyā-yoga · global outreach',
    traditionDeva: 'क्रियायोग · परदेशात योगप्रसार',
    blurb: 'Autobiography of a Yogi opened kriyā-yoga to the West with a reach no earlier teacher matched. Founded the Self-Realization Fellowship.',
    works: ['Autobiography of a Yogi', 'God Talks with Arjuna'],
    detail: {
      intro:
        'Paramahaṃsa Yogānanda was the yogi who introduced kriyā-yoga and the science of meditation to the West on a scale no earlier teacher had reached — a bridge between the spiritual traditions of India and the modern world.',
      contributions: [
        'Wrote Autobiography of a Yogi, one of the most widely read spiritual books of the twentieth century.',
        'Founded the Self-Realization Fellowship to disseminate the techniques of kriyā-yoga.',
        'Taught meditation as a practical, verifiable science of inner experience accessible to all.',
        'Wrote God Talks with Arjuna, a commentary on the Bhagavad-Gītā for the modern seeker.',
      ],
      legacy:
        'Yogānanda’s Autobiography of a Yogi has drawn millions to meditation and the spiritual traditions of India, and the Self-Realization Fellowship continues his work worldwide. He is among the most influential of those who carried yoga to the global stage.',
    },
  },
];

export const CONTRIB_ERAS = ['vedic', 'classical', 'medieval', 'modern'] as const;
