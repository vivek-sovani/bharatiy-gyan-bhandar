export type SubDivision = {
  name: string;
  desc: string;
};

export type KeyConcept = {
  name: string;
  deva: string;
  desc: string;
};

export type VedangaVerse = {
  deva: string;
  translit: string;
  trans: string;
  cite: string;
};

export interface VedangaDetails {
  id: string;
  title: string;
  deva: string;
  limb: string;
  metaphor: string;
  authorityText: string;
  keyAuthor: string;
  scope: string;
  explanation: string[];
  subdivisions: SubDivision[];
  keyConcepts: KeyConcept[];
  verse: VedangaVerse;
}

export const VEDANGAS_DETAILS: Record<string, VedangaDetails> = {
  shiksha: {
    id: 'shiksha',
    title: 'Śikṣā',
    deva: 'शिक्षा',
    limb: 'The nose (घ्राणम्)',
    metaphor: 'Sound and breath',
    authorityText: 'Pāṇinīya Śikṣā, Yājñavalkya Śikṣā and others',
    keyAuthor: 'Teachers of the Vedic schools',
    scope: 'Which part of the mouth makes a “k”? How long is a long “a”? Śikṣā asks such questions, because in the Veda every sound was meant to stay as it was.',
    explanation: [
      'Śikṣā is the science of pronunciation: sound, pitch, length and flow.',
      'To protect the text, the schools invented patterns in which words are recited forwards and backwards. A mistake shows itself.',
    ],
    subdivisions: [
      { name: 'Sound (varṇa)', desc: 'Which sound is it? k and kh are not the same.' },
      { name: 'Pitch (svara)', desc: 'High, low or falling: the voice moves up and down.' },
      { name: 'Length (mātrā)', desc: 'Short, long or drawn out: one, two or three beats.' },
      { name: 'Force (bala)', desc: 'How firmly does the tongue touch?' },
      { name: 'Evenness (sāma)', desc: 'Neither too fast nor too slow, and not in a sing-song.' },
      { name: 'Flow (santāna)', desc: 'How do words join when they are spoken together?' },
    ],
    keyConcepts: [
      { name: 'Place', deva: 'स्थान', desc: 'Where does the sound arise? In the throat, at the palate, at the teeth, at the lips. Say ka, ca, ṭa, ta, pa slowly, and feel it travel forward.' },
      { name: 'Effort', deva: 'प्रयत्न', desc: 'Does the tongue touch, or only come close? Does breath come with it?' },
      { name: 'Bad reciters', deva: 'पाठकाधम', desc: 'The Pāṇinīya Śikṣā lists six of them: the one who sings it, the one who hurries, the one who nods his head, the one who reads from a page, the one who does not know the meaning, and the one with a weak voice.' },
    ],
    verse: { deva: 'व्याघ्री यथा हरेत्पुत्रान्दंष्ट्राभ्यां न च पीडयेत् ।\nभीता पतनभेदाभ्यां तद्वद्वर्णान्प्रयोजयेत् ॥', translit: 'vyāghrī yathā haret putrān daṃṣṭrābhyāṃ na ca pīḍayet |\nbhītā patana-bhedābhyāṃ tadvad varṇān prayojayet ||', trans: 'As a tigress carries her cubs between her teeth without hurting them, afraid both of dropping and of biting them, so should one handle the sounds.', cite: 'Pāṇinīya Śikṣā 25' },
  },
  kalpa: {
    id: 'kalpa',
    title: 'Kalpa',
    deva: 'कल्प',
    limb: 'The hands (हस्तौ)',
    metaphor: 'They do what has been said',
    authorityText: 'The Kalpa-sūtras of the different schools',
    keyAuthor: 'Baudhāyana, Āpastamba, Āśvalāyana and others',
    scope: 'The hymns say what is to be sung. Kalpa says who stands where, what is offered when, and how a wedding or a name-giving is done at home.',
    explanation: [
      'Kalpa consists of handbooks in short rules. They begin with the great fire rites and end with everyday life.',
      'Among them are also the oldest Indian books on geometry, because an altar has to be measured.',
    ],
    subdivisions: [
      { name: 'Śrauta-sūtra', desc: 'The great public rites with three fires and many priests.' },
      { name: 'Gṛhya-sūtra', desc: 'The rites at home: birth, naming, first food, schooling, wedding, death.' },
      { name: 'Dharma-sūtra', desc: 'How to live with others: duties, livelihood, inheritance, the king.' },
      { name: 'Śulba-sūtra', desc: 'Rope and pegs: how to lay out an altar exactly.' },
    ],
    keyConcepts: [
      { name: 'Rite of passage', deva: 'संस्कार', desc: 'A rite that marks a new stage in life. The word also means to polish or refine.' },
      { name: 'Offering', deva: 'यज्ञ', desc: 'Something is given into the fire, and with it goes the wish that the world may stay in order.' },
      { name: 'Seven steps', deva: 'सप्तपदी', desc: 'The heart of the wedding rite: seven steps together, and at the end there is friendship.' },
    ],
    verse: { deva: 'इष एकपद्यूर्जे द्विपदी रायस्पोषाय त्रिपदी मायोभव्याय चतुष्पदी\nप्रजाभ्यः पञ्चपद्यृतुभ्यः षट्पदी सखा सप्तपदी भव ॥', translit: 'iṣa ekapady ūrje dvipadī rāyaspoṣāya tripadī māyobhavyāya catuṣpadī\nprajābhyaḥ pañcapady ṛtubhyaḥ ṣaṭpadī sakhā saptapadī bhava ||', trans: '“For food take one step, for strength two, for prosperity three, for well-being four, for children five, for the seasons six. With the seventh step be my friend.”', cite: 'Āśvalāyana Gṛhya-sūtra 1.7.19' },
  },
  vyakarana: {
    id: 'vyakarana',
    title: 'Vyākaraṇa',
    deva: 'व्याकरण',
    limb: 'The mouth (मुखम्)',
    metaphor: 'Without it the Veda cannot speak',
    authorityText: 'Aṣṭādhyāyī and Mahābhāṣya',
    keyAuthor: 'Pāṇini, Kātyāyana, Patañjali',
    scope: 'Vyākaraṇa literally means “taking apart”. Take a word apart, and you see how it was built.',
    explanation: [
      'Tradition calls grammar the mouth, and also the most important, of the six limbs.',
      'Its great discovery: words are not a heap but grow from about two thousand roots by rules.',
    ],
    subdivisions: [
      { name: 'Sūtra-pāṭha', desc: 'The rules themselves, about four thousand of them.' },
      { name: 'Dhātu-pāṭha', desc: 'The list of roots, close to two thousand.' },
      { name: 'Gaṇa-pāṭha', desc: 'Lists of words that behave alike.' },
      { name: 'Śiva-sūtras', desc: 'The sounds in fourteen groups, so that rules can name them briefly.' },
    ],
    keyConcepts: [
      { name: 'Base and ending', deva: 'प्रकृति-प्रत्यय', desc: 'What is the core of the word, and what has been added? This question opens nearly every Sanskrit word.' },
      { name: 'Joining sounds', deva: 'सन्धि', desc: 'Where two sounds meet, they change: sūrya + udaya becomes sūryodaya.' },
      { name: 'Who does what', deva: 'कारक', desc: 'Doer, thing done, instrument, receiver, source, place. Six roles in every action.' },
    ],
    verse: { deva: 'यथा घटेन कार्यं करिष्यन् कुम्भकारकुलं गत्वाह कुरु घटं कार्यमनेन करिष्यामीति ।\nन तावच्छब्दान् प्रयोक्ष्यमाणो वैयाकरणकुलं गत्वाह कुरु शब्दान् प्रयोक्ष्य इति ॥', translit: 'yathā ghaṭena kāryaṃ kariṣyan kumbhakārakulaṃ gatvāha kuru ghaṭaṃ kāryam anena kariṣyāmīti |\nna tāvac chabdān prayokṣyamāṇo vaiyākaraṇakulaṃ gatvāha kuru śabdān prayokṣya iti ||', trans: 'Whoever needs a pot goes to the potter and says: “Make me a pot, I need one.” But nobody who wants to speak goes to the grammarian and says: “Make me some words, I want to use them!”', cite: 'Patañjali, Mahābhāṣya, Paspaśāhnika' },
  },
  nirukta: {
    id: 'nirukta',
    title: 'Nirukta',
    deva: 'निरुक्त',
    limb: 'The ear (श्रोत्रम्)',
    metaphor: 'Hearing is not yet understanding',
    authorityText: 'Nirukta, a commentary on the Nighaṇṭu',
    keyAuthor: 'Yāska',
    scope: 'What does this old word mean, and why is the thing called that? Nirukta means “explained”, literally “spoken out”.',
    explanation: [
      'Grammar asks how a word is built. Nirukta asks what it says.',
      'Yāska works like a detective: he collects places where a word occurs, hears what others think of it, and then decides. Sometimes he leaves several answers standing.',
    ],
    subdivisions: [
      { name: 'Naighaṇṭuka', desc: 'Lists of synonyms: twenty-one words for earth, fifteen for gold.' },
      { name: 'Naigama', desc: 'Difficult words and words with several meanings.' },
      { name: 'Daivata', desc: 'The names of the gods, arranged by earth, air and sky.' },
    ],
    keyConcepts: [
      { name: 'Kinds of words', deva: 'पदजात', desc: 'Nouns, verbs, prefixes and particles: every word belongs to one of these four.' },
      { name: 'Explanation', deva: 'निर्वचन', desc: 'Finding the action in a word. If the sound does not fit, start from the meaning.' },
      { name: 'Knowing the meaning', deva: 'अर्थज्ञान', desc: 'Whoever recites without understanding is like a post with a load on it.' },
    ],
    verse: { deva: 'स्थाणुरयं भारहारः किलाभूदधीत्य वेदं न विजानाति योऽर्थम् ।\nयोऽर्थज्ञ इत्सकलं भद्रमश्नुते नाकमेति ज्ञानविधूतपाप्मा ॥', translit: 'sthāṇur ayaṃ bhārahāraḥ kilābhūd adhītya vedaṃ na vijānāti yo ’rtham |\nyo ’rthajña it sakalaṃ bhadram aśnute nākam eti jñānavidhūtapāpmā ||', trans: 'A post that carries a load is the one who has learnt the Veda and does not know its meaning. Whoever knows the meaning attains all that is good and, cleansed by knowledge, reaches heaven.', cite: 'Quoted in Nirukta 1.18' },
  },
  chandas: {
    id: 'chandas',
    title: 'Chandas',
    deva: 'छन्दस्',
    limb: 'The feet (पादौ)',
    metaphor: 'On them the verse walks',
    authorityText: 'Chandaḥ-sūtra',
    keyAuthor: 'Piṅgala',
    scope: 'In Sanskrit the line of a verse is called pāda, a foot. Chandas tells how many syllables a foot has, and what gait results from this.',
    explanation: [
      'Vedic metres are recognised above all by the number of their syllables. Later metres also lay down which are short and which are long.',
      'Piṅgala asked how many patterns are possible at all. The mathematics behind this has a page of its own.',
    ],
    subdivisions: [
      { name: 'Vedic metres', desc: 'The syllables are counted. Seven are the most important.' },
      { name: 'Syllable metres (vṛtta)', desc: 'Every short and long has its fixed place, as in Kālidāsa’s Mandākrāntā.' },
      { name: 'Beat metres (jāti)', desc: 'Here the beats are counted: a short syllable is one, a long one two. Āryā is of this kind.' },
    ],
    keyConcepts: [
      { name: 'Short and long', deva: 'लघु-गुरु', desc: 'A short syllable takes one beat, a long one two. Everything else is built from these.' },
      { name: 'Groups of three', deva: 'गण', desc: 'Three syllables make a gaṇa. There are eight kinds: ya, ma, ta, ra, ja, bha, na and sa.' },
      { name: 'Breathing place', deva: 'यति', desc: 'The small pause within a long line. If it falls in the middle of a word, the ear is offended.' },
    ],
    verse: { deva: 'सानुस्वारश्च दीर्घश्च विसर्गी च गुरुर्भवेत् ।\nवर्णः संयोगपूर्वश्च तथा पादान्तगोऽपि वा ॥', translit: 'sānusvāraś ca dīrghaś ca visargī ca gurur bhavet |\nvarṇaḥ saṃyogapūrvaś ca tathā pādāntago ’pi vā ||', trans: 'A syllable is heavy when it has an anusvāra, a long vowel or a visarga, or when two consonants follow it. The last one in a foot may be counted as heavy too.', cite: 'Rule of thumb in the later handbooks of metre' },
  },
  jyotisha: {
    id: 'jyotisha',
    title: 'Jyotiṣa',
    deva: 'ज्योतिष',
    limb: 'The eye (चक्षुः)',
    metaphor: 'It sees when the time has come',
    authorityText: 'Vedāṅga-jyotiṣa, in two versions',
    keyAuthor: 'Lagadha, by tradition',
    scope: 'Moon and sun do not keep the same time. Whoever wants to hold a feast or a rite on the right day has to bring the two together. That is how astronomy began in India.',
    explanation: [
      'The Vedāṅga-jyotiṣa is a slim book about days, months and stars. It counts five years as one round and adds two months in the course of it.',
      'Out of this came the later astronomy of Āryabhaṭa and Varāhamihira, and in the end the almanac we still use.',
    ],
    subdivisions: [
      { name: 'Siddhānta', desc: 'The calculating part: where do sun, moon and planets stand?' },
      { name: 'Saṃhitā', desc: 'Signs for the whole country: weather, comets, earthquakes, harvest.' },
      { name: 'Horā', desc: 'Horoscopes for a single person. This part came later, and its name goes back to the Greek hōra, “hour”.' },
    ],
    keyConcepts: [
      { name: 'Lunar mansion', deva: 'नक्षत्र', desc: 'Twenty-seven groups of stars along the moon’s path. The moon spends about a night in each.' },
      { name: 'Lunar day', deva: 'तिथि', desc: 'A thirtieth part of a moon month. A little shorter than a day, which is why the almanac sometimes drops one.' },
      { name: 'Turning of the sun', deva: 'अयन', desc: 'For half the year the sunrise moves north, and for half the year south.' },
      { name: 'Extra month', deva: 'अधिक मास', desc: 'The month put in so that moon and sun walk in step again.' },
    ],
    verse: { deva: 'यथा शिखा मयूराणां नागानां मणयो यथा ।\nतद्वद्वेदाङ्गशास्त्राणां गणितं मूर्धनि स्थितम् ॥', translit: 'yathā śikhā mayūrāṇāṃ nāgānāṃ maṇayo yathā |\ntadvad vedāṅgaśāstrāṇāṃ gaṇitaṃ mūrdhani sthitam ||', trans: 'As the crest of the peacock, as the jewel of the serpent, so calculation stands at the head of all the Vedāṅga sciences.', cite: 'Vedāṅga-jyotiṣa' },
  }
};
