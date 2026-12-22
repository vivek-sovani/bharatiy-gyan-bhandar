// "The world behind it" — the depth layers and historical forces behind a topic.
// Keyed by topic id. A topic without an entry keeps the plain layout.
// `weight` is an editorial judgement of how strongly a force shaped the topic;
// `evidence` says how well the claim itself is supported.

export type Evidence = 'documented' | 'inferred' | 'debated';
export type ForceId = 'political' | 'economic' | 'social' | 'scientific' | 'ritual' | 'land';

export type Force = {
  id: ForceId;
  label: string;
  weight: 1 | 2 | 3;
  headline: string;
  points: { text: string; evidence: Evidence }[];
};

export type StoryFigureId = 
  | 'eclipse' | 'lineage' | 'polygon' | 'rediscovery'
  | 'charm' | 'strata' | 'balance' | 'routes';

export type TopicContext = {
  hook: string;
  story: { figure: StoryFigureId; label: string; title: string; body: string }[];
  forces: Force[];
  chain: { pressures: string[]; idea: string; changed: string[] };
  timeline: {
    title: string;
    note: string;
    range: [number, number];
    lives: { name: string; from: number; to: number; dates: string; note: string }[];
    meanwhile: { year: number; when: string; text: string }[];
  };
  claims: { claim: string; answer: string; evidence: Evidence }[];
  texts: { name: string; by: string; note: string }[];
  sources: { text: string; href?: string }[];
};

export const TOPIC_CONTEXT: Record<string, TopicContext> = {
  kerala: {
    hook: 'Add up twenty terms of Mādhava’s series and only the 3 of π comes out right. Add one small correction, also from his school, and the same twenty terms give eight correct decimal places.',
    story: [
      {
        figure: 'eclipse',
        label: 'The problem',
        title: 'The sky had moved away from the tables',
        body: 'Astronomers in Kerala computed the heavens with the Parahita system, set out by Haridatta around 683 CE on the foundation of Āryabhaṭa. Small errors grow over centuries. From 1393 Parameśvara watched eclipse after eclipse and compared them with the predictions. In 1431 he published the Dṛggaṇita, a system with revised planetary values. Its name joins seeing (dṛk) and computing (gaṇita).',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'A chain of teachers',
        body: '“Kerala school” is a modern name. There was no single campus; there was a line of teachers and pupils, many of them living in villages near one another. Mādhava stands at its head. Parameśvara, his son Dāmodara, then Nīlakaṇṭha, Jyeṣṭhadeva and Śaṅkara Vāriyar carried the work on for about two centuries.',
      },
      {
        figure: 'polygon',
        label: 'The breakthrough',
        title: 'A sum that never ends, and how to finish it',
        body: 'Better astronomy needs better sines, and better sines need the circle. The school wrote the circumference as an endless sum, then asked a more modern question: if we stop here, how much is left over? Their answer was a correction for the missing tail, which turns a very slow series into a practical one.',
      },
      {
        figure: 'rediscovery',
        label: 'The impact',
        title: 'Written down, then overlooked',
        body: 'Jyeṣṭhadeva’s Yuktibhāṣā explained the reasoning step by step in Malayalam prose. Charles Whish, an East India Company official, described the series to a European audience in a paper read in 1832 and printed in 1834. Historians of mathematics paid it little attention until the 1940s.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Politics',
        weight: 1,
        headline: 'Several small kingdoms, no single court',
        points: [
          { text: 'After the Chera kingdom broke up, power in Kerala was shared among several polities, among them Kozhikode, Kolathunadu and Venad.', evidence: 'documented' },
          { text: 'The patron named for Nīlakaṇṭha’s great commentary on Āryabhaṭa is Netranārāyaṇa, head of the Nambūdiri community, rather than an emperor.', evidence: 'documented' },
          { text: 'Learning that rested on households and teachers may have been less exposed to the fall of any one dynasty.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade & economy',
        weight: 1,
        headline: 'A coast at the centre of the pepper trade',
        points: [
          { text: 'Calicut exported pepper and other spices, and its ruler, the Zamorin, drew much of his revenue from taxing that trade. Arab merchants and Chinese fleets called there.', evidence: 'documented' },
          { text: 'A wealthy region can support scholars, but we have found no record of merchants paying for this mathematics.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Landed households and lines of teachers',
        points: [
          { text: 'Many of the school’s scholars were Nambūdiri Brahmins, a community that held much of the land and controlled many temples.', evidence: 'documented' },
          { text: 'The circle was not limited to them. Śaṅkara Vāriyar came from a family of temple assistants and became one of its main commentators.', evidence: 'documented' },
          { text: 'Estates passed undivided to the eldest son, while younger sons were supported from the income. This may have given some of them time for study.', evidence: 'inferred' },
        ],
      },
      {
        id: 'scientific',
        label: 'Science',
        weight: 3,
        headline: 'Āryabhaṭa’s tradition, tested against the sky',
        points: [
          { text: 'The school worked inside a living tradition: Āryabhaṭa’s astronomy, the Parahita system built on it, and commentaries on both.', evidence: 'documented' },
          { text: 'Parameśvara’s dated eclipse observations led to revised planetary values in the Dṛggaṇita of 1431.', evidence: 'documented' },
          { text: 'Nīlakaṇṭha improved the treatment of Mercury and Venus and described the planets as moving around the Sun, which itself circles the Earth.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Ritual & calendar',
        weight: 2,
        headline: 'Rites need the right moment',
        points: [
          { text: 'Auspicious times for rituals were set by astronomical calculation. The older Parahita system stayed in use for this even after Dṛggaṇita was adopted for other computation.', evidence: 'documented' },
          { text: 'Steady demand for reliable timings probably helped keep astronomy a respected and continuous profession.', evidence: 'inferred' },
        ],
      },
      {
        id: 'land',
        label: 'Land & monsoon',
        weight: 1,
        headline: 'A farming year ruled by rain',
        points: [
          { text: 'Kerala’s farming follows two monsoons, so a dependable calendar had everyday value.', evidence: 'inferred' },
          { text: 'We have not found a text from the school that gives farming as its reason for doing this mathematics. Treat this link as background.', evidence: 'inferred' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Predictions that no longer matched the eclipses',
        'Rituals that depended on exact timing',
        'Teaching lines with land, time and patrons',
      ],
      idea: 'Treat the circle as an endless sum, and measure what is left when you stop',
      changed: [
        'Far more accurate values of π, sine and cosine',
        'Revised planetary tables and a new planetary model',
        'Mathematical reasoning set out in Malayalam',
      ],
    },
    timeline: {
      title: 'The school, and the world meanwhile',
      note: 'Most birth and death years are approximate.',
      range: [1330, 1700],
      lives: [
        { name: 'Mādhava', from: 1340, to: 1425, dates: 'c. 1340–1425', note: 'Series for π, sine and cosine' },
        { name: 'Parameśvara', from: 1380, to: 1460, dates: 'c. 1380–1460', note: 'Eclipse records; Dṛggaṇita, 1431' },
        { name: 'Nīlakaṇṭha', from: 1444, to: 1545, dates: '1444–c. 1545', note: 'Tantrasaṅgraha, 1500–01' },
        { name: 'Jyeṣṭhadeva', from: 1500, to: 1575, dates: 'c. 1500–1575', note: 'Yuktibhāṣā, c. 1530' },
        { name: 'Acyuta Piṣāraṭi', from: 1550, to: 1621, dates: 'c. 1550–1621', note: 'Pupil of Jyeṣṭhadeva' },
      ],
      meanwhile: [
        { year: 1342, when: 'c. 1342', text: 'Ibn Battuta visits Calicut' },
        { year: 1421, when: '1421', text: 'Ma Huan reaches Calicut with the Chinese fleet' },
        { year: 1498, when: '1498', text: 'Vasco da Gama lands near Calicut' },
        { year: 1543, when: '1543', text: 'Copernicus publishes his Sun-centred system' },
        { year: 1674, when: 'c. 1674', text: 'Leibniz finds the same series for π in Europe' },
      ],
    },
    claims: [
      {
        claim: 'Did Kerala invent calculus?',
        answer: 'It found several of its central results, including infinite series, limits in practice and estimates of the remainder, long before Europe. It did not develop a general theory of differentiation and integration. Whether to call this “calculus” depends on the definition.',
        evidence: 'debated',
      },
      {
        claim: 'Did Europe learn it from Kerala?',
        answer: 'Some scholars propose that Jesuit missionaries carried it. The dates and trade routes make this possible, but no manuscript showing the transfer has been found. Independent discovery remains the usual view.',
        evidence: 'debated',
      },
      {
        claim: 'Do we have Mādhava’s own book on the series?',
        answer: 'No. Most of his writing is lost. His surviving works, such as the Veṇvāroha, are on astronomy. We know the series because later members of the school quote it and credit him.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Veṇvāroha', by: 'Mādhava', note: 'A short work on the positions of the Moon.' },
      { name: 'Dṛggaṇita', by: 'Parameśvara, 1431', note: 'Revised planetary values based on observation.' },
      { name: 'Tantrasaṅgraha', by: 'Nīlakaṇṭha, 1500–01', note: 'The school’s major astronomical treatise.' },
      { name: 'Yuktibhāṣā', by: 'Jyeṣṭhadeva, c. 1530', note: 'The reasoning behind the results, in Malayalam prose.' },
      { name: 'Kriyākramakarī', by: 'Śaṅkara Vāriyar and Nārāyaṇa, c. 1560', note: 'A commentary on the Līlāvatī that preserves Mādhava’s results.' },
    ],
    sources: [
      { text: 'Sarma, Ramasubramanian, Srinivas & Sriram, Gaṇita-Yukti-Bhāṣā of Jyeṣṭhadeva (Springer / Hindustan Book Agency, 2008)', href: 'https://link.springer.com/book/9781848820722' },
      { text: 'Ramasubramanian & Sriram, Tantrasaṅgraha of Nīlakaṇṭha Somayājī (Springer, 2011)', href: 'https://www.springer.com/book/9780857290359' },
      { text: 'C. M. Whish, “On the Hindú Quadrature of the Circle”, Transactions of the Royal Asiatic Society 3 (1834)', href: 'https://zenodo.org/record/2223599' },
      { text: 'K. Ramasubramanian, “The History and Historiography of the Discovery of Calculus in India” (ICM 2022 slides)', href: 'https://www.mathunion.org/fileadmin/IMU/ICM2022/Presentation-slides/218-Krishnamurthi%20Ramasubramanian.pdf' },
      { text: 'MacTutor History of Mathematics: Mādhava', href: 'https://mathshistory.st-andrews.ac.uk/Biographies/Madhava/' },
      { text: 'Dictionary of Scientific Biography: Parameśvara', href: 'https://mathshistory.st-andrews.ac.uk/DSB/Paramesvara.pdf' },
      { text: 'Wikipedia: Kerala school of astronomy and mathematics', href: 'https://en.wikipedia.org/wiki/Kerala_school_of_astronomy_and_mathematics' },
      { text: 'Wikipedia: Drigganita', href: 'https://en.wikipedia.org/wiki/Drigganita' },
      { text: 'Wikipedia: Nambudiri', href: 'https://en.wikipedia.org/wiki/Nambudiri' },
      { text: 'Wikipedia: Zamorin', href: 'https://en.wikipedia.org/wiki/Zamorin' },
    ],
  },
  ayurveda: {
    hook: 'Āyurveda’s classical texts give the body a calendar. Each of the three doṣas gathers in one season, rises in the next and settles in the one after. Turn the wheel to see the year as a physician saw it.',
    story: [
      {
        figure: 'charm',
        label: 'The problem',
        title: 'From “who sent this illness?” to “what caused it?”',
        body: 'The Atharvaveda meets disease with plants and with mantras, and often speaks to the illness as a hostile power. The later medical books still make room for rites, but they mostly ask other questions: what did the patient eat, what season is it, how do they live? How this change came about is one of the great debates in the history of Indian medicine.',
      },
      {
        figure: 'strata',
        label: 'The people',
        title: 'Books written by many hands',
        body: 'The Caraka-saṃhitā names its own layers. Agniveśa wrote down the teaching of Ātreya, Caraka revised it, and centuries later Dṛḍhabala completed the missing part. The Suśruta-saṃhitā also grew over time. Behind the books stood working healers, such as Jīvaka, the physician remembered in Buddhist texts for his cures.',
      },
      {
        figure: 'balance',
        label: 'The breakthrough',
        title: 'Health as a balance that can be managed',
        body: 'The texts explain health through three doṣas: vāta, pitta and kapha. Food, season, conduct and constitution shift them, so all of these become part of treatment. Good care rests on four supports: physician, medicine, attendant and patient. Suśruta adds the surgeon’s side, with 101 blunt and 20 sharp instruments, and the study of the body by dissection.',
      },
      {
        figure: 'routes',
        label: 'The impact',
        title: 'A medicine that travelled',
        body: 'Medical texts in Sanskrit turned up on birch bark near Kucha, on the Silk Road. Indian works were translated in Baghdad around the 8th century, and Vāgbhaṭa’s Aṣṭāṅga-hṛdaya was translated into Tibetan. In 1794 a London magazine described a nose rebuilt by an Indian craftsman, and British surgeons began to copy the method.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Politics',
        weight: 1,
        headline: 'Rulers who made care a public matter',
        points: [
          { text: 'Aśoka’s second Rock Edict, in the 3rd century BCE, announces medical treatment for people and for animals, and the planting of healing herbs where they were lacking.', evidence: 'documented' },
          { text: 'A tradition makes Caraka the court physician of the Kuṣāṇa king Kaniṣka. We found no firm evidence that he was.', evidence: 'debated' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade & economy',
        weight: 2,
        headline: 'Donors in the cities, plants on the move',
        points: [
          { text: 'The Chinese pilgrim Faxian, travelling around 400 CE, describes houses in the cities of Magadha, set up by heads of merchant (Vaiśya) families, where the poor and sick received food and medicine.', evidence: 'documented' },
          { text: 'Indian pepper and spikenard were shipped to the Roman world in bulk.', evidence: 'documented' },
          { text: 'The same trade routes probably widened the range of drugs a physician could obtain.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Healers looked down on, and their reply',
        points: [
          { text: 'The Taittirīya-saṃhitā calls physicians impure because they move among all kinds of people, and says a Brahmin should not practise medicine.', evidence: 'documented' },
          { text: 'The Caraka-saṃhitā answers with pride in training: completing medical education is a second birth, and that is what earns the title vaidya.', evidence: 'documented' },
          { text: 'Kenneth Zysk argues that wandering ascetics and Buddhist monasteries, freer from such rules, shaped the new medicine. Others see more continuity with Brahminical learning.', evidence: 'debated' },
        ],
      },
      {
        id: 'scientific',
        label: 'Science & debate',
        weight: 3,
        headline: 'Knowledge tested by argument and by hand',
        points: [
          { text: 'The Caraka-saṃhitā treats discussion with other experts as a way of gaining knowledge, and gives rules for debating well.', evidence: 'documented' },
          { text: 'The Suśruta-saṃhitā tells students to study a body softened in flowing water, layer by layer, before they practise surgery.', evidence: 'documented' },
          { text: 'Its ideas about proof and elements are close to those of the philosophical schools of the period, which suggests a shared world of argument.', evidence: 'inferred' },
        ],
      },
      {
        id: 'ritual',
        label: 'Faith & ritual',
        weight: 2,
        headline: 'Close to the Veda, but not the same thing',
        points: [
          { text: 'Tradition attaches Āyurveda to the Atharvaveda, whose hymns include healing plants and charms.', evidence: 'documented' },
          { text: 'Rites did not disappear. Bhūtavidyā, which deals with affliction by spirits, is one of the eight branches.', evidence: 'documented' },
          { text: 'Claiming a Vedic ancestor may also have helped physicians answer those who held them in low regard.', evidence: 'inferred' },
        ],
      },
      {
        id: 'land',
        label: 'Land & seasons',
        weight: 2,
        headline: 'Six seasons and the plants of each region',
        points: [
          { text: 'The Caraka-saṃhitā gives a whole chapter to living by the six seasons, with food and habits for each.', evidence: 'documented' },
          { text: 'Some drugs carry the name of their region. Long pepper is called māgadhī, “from Magadha”.', evidence: 'documented' },
          { text: 'Sharp shifts between heat, rain and cold may have made season an obvious way to think about disease.', evidence: 'inferred' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Healers with skill but low ritual standing',
        'Cities and donors who wanted care for the sick',
        'A climate of six sharply different seasons',
      ],
      idea: 'Health is a balance. Food, season and conduct disturb it, and a trained person can restore it',
      changed: [
        'A medical profession defined by training',
        'Surgery and diet written down as teachable systems',
        'Medical knowledge carried to Central Asia, Baghdad and Tibet',
      ],
    },
    timeline: {
      title: 'The books, and the world meanwhile',
      note: 'Dates are scholarly estimates, and several are disputed. A bar shows the period in which a work probably took shape.',
      range: [-350, 1900],
      lives: [
        { name: 'Caraka-saṃhitā', from: -100, to: 200, dates: 'c. 100 BCE–200 CE', note: 'Caraka’s revision of an older work' },
        { name: 'Suśruta-saṃhitā', from: -250, to: 500, dates: 'c. 250 BCE–500 CE', note: 'Surgery; built up in layers' },
        { name: 'Dṛḍhabala', from: 300, to: 500, dates: 'c. 300–500 CE', note: 'Completes the Caraka-saṃhitā' },
        { name: 'Vāgbhaṭa', from: 550, to: 650, dates: 'c. 600 CE', note: 'Aṣṭāṅga-hṛdaya, the great digest' },
        { name: 'Bhāvamiśra', from: 1500, to: 1600, dates: '16th century', note: 'Bhāvaprakāśa, a later compendium' },
      ],
      meanwhile: [
        { year: -250, when: 'c. 250 BCE', text: 'Aśoka’s edict on medical care' },
        { year: 400, when: 'c. 400', text: 'Faxian describes charitable medicine in Magadha' },
        { year: 800, when: 'c. 800', text: 'Indian medical works are translated in Baghdad' },
        { year: 1025, when: 'c. 1025', text: 'Ibn Sīnā completes his Canon of Medicine' },
        { year: 1794, when: '1794', text: 'A London magazine reports the Indian nose operation' },
      ],
    },
    claims: [
      {
        claim: 'Is Āyurveda as old as the Vedas?',
        answer: 'Healing is as old as the Atharvaveda, and tradition links the two. The system we call Āyurveda, with its doṣas and eight branches, is known from books that took shape many centuries later. How much passed directly from one to the other is still argued.',
        evidence: 'debated',
      },
      {
        claim: 'Did plastic surgery begin with Suśruta?',
        answer: 'The Suśruta-saṃhitā describes rebuilding a nose with skin from the cheek. The operation reported in 1794 used skin from the forehead, and was done by a craftsman whose link to the book is unknown. That living Indian practice did reach Europe: Joseph Carpue operated by this method in 1814 and published it in 1816.',
        evidence: 'debated',
      },
      {
        claim: 'Does it work, and is it safe today?',
        answer: 'This page tells the history; it is not medical advice. The evidence differs from one treatment to another and is limited for many. Quality matters too: a 2008 study found lead, mercury or arsenic in about one in five Āyurvedic products bought online. Speak to a qualified doctor before using them.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Caraka-saṃhitā', by: 'Agniveśa, Caraka, Dṛḍhabala', note: 'General medicine, diet, ethics and method.' },
      { name: 'Suśruta-saṃhitā', by: 'Suśruta and later editors', note: 'Surgery and anatomy. A palm-leaf copy in Kathmandu is dated 878 CE.' },
      { name: 'Aṣṭāṅga-hṛdaya', by: 'Vāgbhaṭa, c. 600 CE', note: 'All eight branches condensed into verse.' },
      { name: 'Bower Manuscript', by: 'Found near Kucha, bought in 1890', note: 'Birch-bark leaves that include early medical recipes.' },
      { name: 'Bhāvaprakāśa', by: 'Bhāvamiśra, 16th century', note: 'A later compendium of medicine and drugs.' },
    ],
    sources: [
      { text: 'Caraka-saṃhitā, Sūtrasthāna 6: the seasonal regimen (Charak Samhita New Edition)', href: 'https://www.carakasamhitaonline.com/index.php/Tasyashiteeya_Adhyaya' },
      { text: 'Caraka-saṃhitā, Vimānasthāna 8: debate and diagnosis (Charak Samhita New Edition)', href: 'https://www.carakasamhitaonline.com/index.php/Rogabhishagjitiya_Vimana' },
      { text: 'Kenneth G. Zysk, Asceticism and Healing in Ancient India (1991)', href: 'https://books.google.com/books/about/Asceticism_and_Healing_in_Ancient_India.html?id=BAFndFpP4oUC' },
      { text: 'The Suśruta Project: the Nepalese manuscripts', href: 'https://sushrutaproject.org' },
      { text: 'Suśrutasaṃhitā, Kaiser Library manuscript 699, dated 878 CE (NGMCP catalogue)', href: 'https://ngmcp.fdm.uni-hamburg.de/mediawiki/index.php/C_80-7_Su%C5%9Brutasa%E1%B9%83hit%C4%81' },
      { text: 'Aśoka’s Rock Edicts (Livius)', href: 'https://www.livius.org/sources/content/ashoka-s-rock-edicts/' },
      { text: 'Faxian’s journey, English translation (University of Washington)', href: 'https://depts.washington.edu/silkroad/texts/faxian.html' },
      { text: 'Royal College of Physicians: the history of an Indian rhinoplastic technique', href: 'https://history.rcp.ac.uk/blog/singular-operation-history-indian-rhinoplastic-surgical-technique' },
      { text: 'Saper and others, metals in Āyurvedic medicines sold online, JAMA (2008)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2755247' },
      { text: 'Wikipedia: Bower Manuscript', href: 'https://en.wikipedia.org/wiki/Bower_Manuscript' },
      { text: 'Wikipedia: Charaka Samhita', href: 'https://en.wikipedia.org/wiki/Charaka_Samhita' },
    ],
  },
};
