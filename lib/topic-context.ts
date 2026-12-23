// "The world behind it" — the story and historical forces behind a topic.
// Keyed by topic id, or by `section/item` for items shown by ItemDetailView, whose ids
// can repeat across sections. A topic without an entry keeps the plain layout.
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
  | 'charm' | 'strata' | 'balance' | 'routes'
  | 'surrounded' | 'limbs'
  | 'roads' | 'sealed'
  | 'fish' | 'scales'
  | 'aims' | 'city' | 'names'
  | 'lute' | 'senses' | 'margin' | 'pen' | 'stage'
  | 'seed' | 'climb' | 'masks' | 'cloud' | 'drop' | 'fable' | 'court' | 'garland' | 'mirror';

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
  'arthashastra/kautilya': {
    hook: 'Your neighbour is your rival, and your neighbour’s neighbour is your friend. From that one idea the Arthaśāstra builds a circle of twelve kings. Choose one to see whose side they are likely to be on.',
    story: [
      {
        figure: 'surrounded',
        label: 'The problem',
        title: 'How does a kingdom survive among rivals?',
        body: 'The Arthaśāstra speaks to a king who has neighbours on every side, officials who may steal, and a treasury that must be filled every year. It wants him to win, but it starts at home: train the prince, choose and test the ministers, get the fields and mines working. Only then does it turn to war.',
      },
      {
        figure: 'strata',
        label: 'The people',
        title: 'One name, many teachers',
        body: 'The book opens by saying that it gathers the treatises of earlier teachers into one. It quotes them, disagrees with them, and then gives the view of “Kauṭilya”. Tradition knows him as Cāṇakya, the minister who helped Candragupta Maurya to the throne. Many modern scholars see a later author, and editors after him.',
      },
      {
        figure: 'limbs',
        label: 'The breakthrough',
        title: 'The state as a system of seven parts',
        body: 'King, ministers, land and people, fort, treasury, army and ally: the book treats these seven as parts of one whole, where weakness in one harms the rest. Foreign policy becomes a choice among six courses: make peace, wage war, wait, march, seek shelter, or make peace with one king while fighting another. The weaker king should make peace, the stronger may fight, and one who is neither should wait.',
      },
      {
        figure: 'rediscovery',
        label: 'The impact',
        title: 'Quoted for centuries, lost, then found',
        body: 'Kāmandaka turned its teaching into verse, and storytellers made Cāṇakya a legend. The full text dropped out of sight. Then a pandit from Tanjore district handed a palm-leaf copy to the Mysore Oriental Library, where the librarian R. Shamasastry recognised it in 1905. He printed the Sanskrit in 1909 and a full English translation in 1915.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Politics',
        weight: 3,
        headline: 'Many kings, none of them safe',
        points: [
          { text: 'The circle of twelve kings and the six policies assume a world of competing kingdoms, where today’s ally may be tomorrow’s rival.', evidence: 'documented' },
          { text: 'The book does not mention the Mauryas or their capital Pāṭaliputra. That suggests its model was a regional kingdom rather than an empire.', evidence: 'inferred' },
          { text: 'It plans for spies inside the state as well as abroad, working as students, recluses, householders and merchants.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade & economy',
        weight: 3,
        headline: 'A treasury fed by mines, fields and roads',
        points: [
          { text: 'Costly mines are to be leased out for a share or a rent, while those that are cheap to work are run by the state itself.', evidence: 'documented' },
          { text: 'It prefers land routes to sea routes as safer to defend, and the southern road for its shells, diamonds, gems, pearls and gold.', evidence: 'documented' },
          { text: 'Coral appears among the treasury’s luxury goods. Trade with the Mediterranean is one of the reasons Patrick Olivelle and others give for a date around the 1st century CE.', evidence: 'debated' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 2,
        headline: 'A society ranked by law',
        points: [
          { text: 'The laws accept slavery and bondage and set rules for them. They protect Āryas from being made slaves, but not everyone equally.', evidence: 'documented' },
          { text: 'The king’s day is measured against his people: “In the happiness of his subjects lies his happiness.”', evidence: 'documented' },
          { text: 'The detailed rules for wages, contracts and disputes suggest towns with busy crafts and markets.', evidence: 'inferred' },
        ],
      },
      {
        id: 'scientific',
        label: 'Science & debate',
        weight: 2,
        headline: 'Politics argued as a subject of its own',
        points: [
          { text: 'It reports a debate over what counts as knowledge. The followers of Bṛhaspati accept two sciences and those of Uśanas only one. Kauṭilya accepts four.', evidence: 'documented' },
          { text: 'One of the four is critical inquiry (ānvīkṣikī), under which it places Sāṃkhya, Yoga and Lokāyata. It calls this the lamp of all the sciences.', evidence: 'documented' },
          { text: 'Its habit of stating a rival view and answering it is shared with the philosophical and grammatical works of the time.', evidence: 'inferred' },
        ],
      },
      {
        id: 'ritual',
        label: 'Faith & ritual',
        weight: 1,
        headline: 'Dharma present, but perhaps added later',
        points: [
          { text: 'The text begins by saluting Śukra and Bṛhaspati, the teachers of the demons and of the gods.', evidence: 'documented' },
          { text: 'Mark McClish argues that the original work was practical and left dharma aside, and that the passages placing the king under sacred law came with a later revision.', evidence: 'debated' },
          { text: 'It uses religion as cover without embarrassment: some of its spies pose as holy men.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Land & seasons',
        weight: 2,
        headline: 'Rain, water and the king’s share',
        points: [
          { text: 'The chapter on farming lists quantities for different regions: 16 droṇas for dry country, 13½ for Aśmaka, 23 for Avanti. This is usually read as rainfall, though one critic took it as a share of the crop.', evidence: 'debated' },
          { text: 'Water was charged by how it was raised: a fifth of the crop if lifted by hand, a quarter if carried on the shoulders, a third if raised by a water-lift.', evidence: 'documented' },
          { text: 'A state that lived on crops had good reason to watch the monsoon closely.', evidence: 'inferred' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Rival kingdoms on every border',
        'Armies and officials that cost money every year',
        'Growing trade, mines and farmland to tax',
      ],
      idea: 'A state is a system of parts. A trained ruler can study it, strengthen it and predict how others will act',
      changed: [
        'Statecraft became a subject to be taught',
        'Later works on policy borrowed its seven parts and six policies',
        'Its discovery in 1905 changed how India’s political past was understood',
      ],
    },
    timeline: {
      title: 'The book, and the world meanwhile',
      note: 'The date of the Arthaśāstra is disputed. The bars show the tradition and one leading modern view, that of Patrick Olivelle, side by side.',
      range: [-350, 1950],
      lives: [
        { name: 'Cāṇakya', from: -325, to: -290, dates: 'late 4th c. BCE', note: 'The author, according to tradition' },
        { name: 'Kauṭilya’s text', from: 0, to: 100, dates: 'c. 50 CE', note: 'Olivelle’s date, using older sources' },
        { name: 'Later revision', from: 175, to: 300, dates: 'c. 175–300 CE', note: 'The text roughly as we have it' },
        { name: 'Kāmandaka', from: 600, to: 750, dates: 'c. 600–750 CE', note: 'Nītisāra, the teaching in verse; date disputed' },
        { name: 'R. Shamasastry', from: 1905, to: 1915, dates: '1905–1915', note: 'Identifies, prints and translates it' },
      ],
      meanwhile: [
        { year: -300, when: 'c. 300 BCE', text: 'Megasthenes, a Greek envoy, describes Mauryan India' },
        { year: 50, when: 'c. 50 CE', text: 'Roman ships trade with India’s west coast' },
        { year: 320, when: 'c. 320', text: 'The Gupta empire begins' },
        { year: 1532, when: '1532', text: 'Machiavelli’s The Prince is printed' },
      ],
    },
    claims: [
      {
        claim: 'Did Cāṇakya, Candragupta’s minister, write it?',
        answer: 'Tradition says so, and the editor R. P. Kangle agreed. A closing verse says the author rescued the land from the Nanda kings. Others, among them Thomas Trautmann and Patrick Olivelle, argue that Kauṭilya and Cāṇakya were first treated as one person in later centuries. Trautmann’s study of word use also points to more than one author.',
        evidence: 'debated',
      },
      {
        claim: 'Is this how the Mauryan empire was run?',
        answer: 'It cannot simply be read that way. The book says what a king should do, not what one king did. It also differs from Megasthenes, who saw Mauryan India: he reports that Indians kept no slaves, while the Arthaśāstra has rules for many kinds. If the text is later than the Mauryas, the gap is easier to explain.',
        evidence: 'debated',
      },
      {
        claim: 'Was Kauṭilya the Indian Machiavelli?',
        answer: 'Max Weber wrote that beside the Arthaśāstra, Machiavelli’s Prince is harmless. It does discuss assassination, deceit and spying in cool detail. But it is also a manual of administration, with courts, irrigation, weights and wages, and it ties the king’s good to that of his people. The comparison catches only one side of it.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Kauṭilīya Arthaśāstra', by: 'Kauṭilya and later editors', note: 'Fifteen books on government, law, foreign policy and war.' },
      { name: 'Nītisāra', by: 'Kāmandaka', note: 'Statecraft in verse. The Hitopadeśa quotes it often.' },
      { name: 'Mudrārākṣasa', by: 'Viśākhadatta', note: 'A Sanskrit play that turns Cāṇakya’s plotting into drama.' },
      { name: 'Indica', by: 'Megasthenes, c. 300 BCE', note: 'A Greek account of Mauryan India, known only from quotations.' },
    ],
    sources: [
      { text: 'Arthaśāstra, Book 2: departments, mines, farming (Shamasastry’s translation)', href: 'https://franpritchett.com/00litlinks/kautilya/book02.htm' },
      { text: 'Arthaśāstra, Book 7: the six policies (Shamasastry’s translation)', href: 'https://franpritchett.com/00litlinks/kautilya/book07.htm' },
      { text: 'Patrick Olivelle, Long-distance trade in ancient India: evidence from the Arthaśāstra (2020)', href: 'https://ideas.repec.org/a/sae/indeco/v57y2020i1p31-47.html' },
      { text: 'Scroll: Patrick Olivelle on what the Arthaśāstra is', href: 'https://scroll.in/article/829605/the-arthasastra-is-a-manual-of-statecraft-it-is-neither-a-hindu-nor-a-moral-treatise' },
      { text: 'Mark McClish, The History of the Arthaśāstra (Cambridge, 2019)', href: 'https://www.cambridge.org/core/product/identifier/9781108641586/type/book' },
      { text: 'Thomas Trautmann, The structure and composition of the Kauṭilīya Arthaśāstra (SOAS thesis, 1968)', href: 'https://eprints.soas.ac.uk/29462' },
      { text: 'Roger Boesche, Moderate Machiavelli? Contrasting The Prince with the Arthashastra', href: 'https://api.philpapers.org/rec/BOEMMC' },
      { text: 'Julius Jolly’s edition (1923): slavery in Megasthenes and the Arthaśāstra', href: 'https://digi.ub.uni-heidelberg.de/diglit/jolly1923bd1/0046' },
      { text: 'Indian Antiquary, vol. 60: a critique of the rainfall reading', href: 'https://jainqq.org/explore/032552/133' },
      { text: 'Wikipedia: R. Shamasastry', href: 'https://en.wikipedia.org/wiki/R._Shamasastry' },
      { text: 'Wikipedia: Arthashastra', href: 'https://en.wikipedia.org/wiki/Arthashastra' },
    ],
  },
  'arthashastra/shukra': {
    hook: 'Divide a kingdom’s yearly income into twenty-four coins. The Śukranīti gives the king just one of them for himself. Tap a coin to see where the rest go.',
    story: [
      {
        figure: 'roads',
        label: 'The problem',
        title: 'After the conquest comes the work',
        body: 'Books on kingship love wars and alliances. The Śukranīti asks what happens on an ordinary day. How wide should the king’s road be? Thirty cubits for the best, twenty for the middling, fifteen for the poorest. Where will travellers sleep? In strong rest-houses with water beside them. Who gets paid, how much, and what happens when a servant falls ill?',
      },
      {
        figure: 'strata',
        label: 'The people',
        title: 'An old name on a later book',
        body: 'Tradition knows Śukra, also called Uśanas, as the teacher of the asuras and a master of statecraft. His school is old: Kauṭilya quotes its views and argues with them. The book we have says it is a shortened version of that ancient teaching. But the original is lost, and many scholars think the text in our hands was put together far later. We do not know who wrote it.',
      },
      {
        figure: 'sealed',
        label: 'The new idea',
        title: 'Get it in writing',
        body: 'People forget and make mistakes, so nothing should rest on spoken orders. An officer must not act without the king’s written order, and the king must not give an order without writing it. The book calls both of them thieves if they do. The best document is the one that carries the king’s own hand and seal. The king too has a job here: Brahmā made him the people’s servant, and taxes are his wages.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Famous as ancient, then questioned',
        body: 'Gustav Oppert printed the Sanskrit text at Madras in 1882, convinced that it was very old. Benoy Kumar Sarkar translated it in 1914, and the art historian Ananda Coomaraswamy quoted its rules for making images of the gods. Then in 1962 Lallanji Gopal argued that it was a nineteenth-century work. A 2020 study also places it around 1800.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Politics',
        weight: 3,
        headline: 'A court that runs on paper',
        points: [
          { text: 'The text describes a chain of approval: ministers add their remarks to a document, the king writes that he has seen and accepted it, and seals are placed at the end.', evidence: 'documented' },
          { text: 'Rules as detailed as these suggest an author who knew the inside of a working government office.', evidence: 'inferred' },
          { text: 'If the text belongs to about 1800, it was written as Indian kingdoms were weakening and the East India Company was taking over. Satish Deodhar reads it as a book of exactly that moment.', evidence: 'debated' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and economy',
        weight: 3,
        headline: 'Save half, and count everything',
        points: [
          { text: 'Half of the year’s income goes to the treasury. The other half covers the army, village heads, officers, charity, public enjoyment and the king.', evidence: 'documented' },
          { text: 'It ranks reserves by how long they would last. Enough for twelve years is a low level; enough for thirty is a good one.', evidence: 'documented' },
          { text: 'Saving on this scale makes sense where war or a failed harvest could wipe out a year’s income.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Rules for those who serve',
        points: [
          { text: 'After forty years of service, a person receives half pay for life without working. If they die, it passes to the family.', evidence: 'documented' },
          { text: 'A sick servant is still paid three quarters of the wage. Regular workers get fifteen days’ leave a year.', evidence: 'documented' },
          { text: 'No one becomes a Brāhmaṇa, Kṣatriya, Vaiśya or Śūdra by birth alone, it says; qualities and deeds decide.', evidence: 'documented' },
          { text: 'Gopal found the service rules so close to those of the Company and the British civil service that he used them to argue for a late date.', evidence: 'debated' },
        ],
      },
      {
        id: 'scientific',
        label: 'Technology',
        weight: 2,
        headline: 'A recipe for gunpowder',
        points: [
          { text: 'It gives a formula: four, five or six parts of saltpetre to one of sulphur and one of charcoal.', evidence: 'documented' },
          { text: 'It describes two kinds of gun. Small ones are carried by soldiers, and large ones move on wheels.', evidence: 'documented' },
          { text: 'At least these passages must come from a time when guns were familiar in India.', evidence: 'inferred' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and ritual',
        weight: 2,
        headline: 'Gods with exact proportions',
        points: [
          { text: 'Images of the gods are of three kinds: calm and seated in yoga (sāttvika), adorned and riding a mount (rājasika), or fierce and fighting demons (tāmasika).', evidence: 'documented' },
          { text: 'An image is beautiful when its limbs follow the measurements in the śāstra, it says.', evidence: 'documented' },
          { text: 'Putting the name of Śukra, teacher of the asuras, on the book gave it the authority of a very old tradition.', evidence: 'inferred' },
        ],
      },
      {
        id: 'land',
        label: 'Land and roads',
        weight: 1,
        headline: 'Roads that hold a realm together',
        points: [
          { text: 'Royal roads come in three widths: thirty, twenty and fifteen cubits. Every village should have roads ten cubits wide.', evidence: 'documented' },
          { text: 'Rest-houses for travellers should be strongly built and have a tank of water.', evidence: 'documented' },
          { text: 'Traders, soldiers and tax collectors would all have used the same roads, so their care was in the state’s own interest.', evidence: 'inferred' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Many officers, and orders that were easily forgotten or denied',
        'Armies and guns that cost more every year',
        'Servants who had to be kept loyal and honest',
      ],
      idea: 'A kingdom is an office. Write every order down, save half the income, and pay fairly those who serve, the king included',
      changed: [
        'Statecraft came to cover wages, leave, roads and records',
        'From 1882 it became famous as proof of an ancient science of government',
        'The debate over its date taught historians to test such claims',
      ],
    },
    timeline: {
      title: 'When was it written? The scholars disagree',
      note: 'The first three bars show where different scholars have placed the text. Some have gone further back still, to the Gupta age or earlier.',
      range: [1000, 2000],
      lives: [
        { name: 'Early medieval', from: 1000, to: 1200, dates: '11th–12th c.', note: 'How many historians have used the text' },
        { name: 'After guns arrived', from: 1500, to: 1700, dates: '16th c. or later', note: 'Rajendralal Mitra: not older than the 16th century' },
        { name: 'A modern text', from: 1780, to: 1860, dates: 'c. 1800 or later', note: 'Lallanji Gopal, 1962; Satish Deodhar, 2020' },
        { name: 'Printed and translated', from: 1882, to: 1914, dates: '1882–1914', note: 'Oppert’s edition; Sarkar’s English translation' },
      ],
      meanwhile: [
        { year: 1526, when: '1526', text: 'Babur uses cannon at the first battle of Panipat' },
        { year: 1674, when: '1674', text: 'Shivaji is crowned at Raigad' },
        { year: 1757, when: '1757', text: 'The East India Company wins at Plassey' },
        { year: 1818, when: '1818', text: 'Peshwa rule ends; the Company controls most of India' },
        { year: 1909, when: '1909', text: 'The rediscovered Arthaśāstra is printed' },
      ],
    },
    claims: [
      {
        claim: 'Did Śukrācārya write it?',
        answer: 'Tradition gives him the credit, and there really was an old school of statecraft in his name; Kauṭilya argues with it. But the book itself claims only to be a shortened version, and the original has not survived. Estimates for the present text run from the Gupta age to the nineteenth century, and studies since 1962 have made a strong case for a late date.',
        evidence: 'debated',
      },
      {
        claim: 'Does it prove that ancient India had guns?',
        answer: 'Oppert thought so in 1880. The passages on guns and gunpowder are certainly in the text. But a text whose date is unknown cannot prove how old guns are. Most historians reason the other way round: because it describes guns, these parts at least must be late.',
        evidence: 'debated',
      },
      {
        claim: 'Did workers really get sick pay and pensions?',
        answer: 'The rules are there, and they are remarkable: three quarters pay in sickness, yearly leave, half pay after forty years. But the text tells a king what he should do. We have not found records showing that a particular kingdom followed these rules.',
        evidence: 'inferred',
      },
    ],
    texts: [
      { name: 'Śukranīti', by: 'Author unknown; credited to Śukra', note: 'Also called Śukranītisāra. Four chapters, the last in several parts, and a supplement.' },
      { name: 'Arthaśāstra', by: 'Kauṭilya', note: 'Quotes the older school of Uśanas, that is Śukra, and disagrees with it.' },
      { name: 'Śukranītisāra, first printed edition', by: 'Gustav Oppert, Madras, 1882', note: 'The Sanskrit text on which later work is based.' },
      { name: 'The Śukranīti in English', by: 'Benoy Kumar Sarkar, 1914', note: 'Still the standard translation.' },
    ],
    sources: [
      { text: 'Śukranīti, chapter 1: the king, income and roads (English translation)', href: 'https://www.wisdomlib.org/hinduism/book/shukra-niti-by-shukracharya/d/doc1238849.html' },
      { text: 'Śukranīti, chapter 2: officers, documents and wages (English translation)', href: 'https://www.wisdomlib.org/hinduism/book/shukra-niti-by-shukracharya/d/doc1238850.html' },
      { text: 'Śukranīti, chapter 4.7: the army and gunpowder (English translation)', href: 'https://www.wisdomlib.org/hinduism/book/shukra-niti-by-shukracharya/d/doc1238858.html' },
      { text: 'Satish Deodhar, Shukranitisara: a political economy text at the cusp of Indian kingdoms and colonial rule (IIM Ahmedabad, 2020)', href: 'https://www.iima.ac.in/sites/default/files/rnpfiles/18274807782020-08-02.pdf' },
      { text: 'Lallanji Gopal, The Śukranīti: a nineteenth-century text (1962)', href: 'https://www.cambridge.org/core/journals/bulletin-of-the-school-of-oriental-and-african-studies/article/abs/sukraniti-a-nineteenthcentury-text/653C3801D9D1B90F90525AD31519A69C' },
      { text: 'Hiram Woodward, Coomaraswamy, Sarkar and the Śukranīti (2023)', href: 'https://arthistoriography.wordpress.com/wp-content/uploads/2023/10/woodward.pdf' },
      { text: 'Labour relations in the Śukranīti (IGNCA)', href: 'https://ignca.gov.in/PDF_data/Labour_Relation_in_Sukraniti.pdf' },
      { text: 'Ananda Coomaraswamy, The Aims of Indian Art, on the three kinds of image', href: 'https://renaissance.aurosociety.org/the-aims-of-indian-art-part-3/' },
      { text: 'Wikipedia: Shukra-Niti', href: 'https://en.wikipedia.org/wiki/Shukra-Niti' },
    ],
  },
  'arthashastra/manu-raja': {
    hook: 'Two people commit the same crime. Should the powerful one pay more, or less? The Manusmṛti gives both answers. Choose a case and see which way the scale tips.',
    story: [
      {
        figure: 'fish',
        label: 'The problem',
        title: 'Without a king, the big fish eats the small',
        body: 'What happens when no one can punish? Manu’s picture is a grim one: the strong would roast the weak like fish on a spit. When people without a king scattered in fear, he says, the Creator made a king to protect them. Kingship here does not begin with glory. It begins with frightened people who need someone to stand between them and the strong.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Two chapters inside a larger book',
        body: 'The Manusmṛti is a book of dharma for every stage of life. Its seventh and eighth chapters, nearly 650 verses, turn to the king: the seventh to ruling, the eighth to judging. The book credits its teaching to Manu, the first man, recited by the sage Bhṛgu. Its real author is unknown. Patrick Olivelle argues that the author drew on an existing tradition of statecraft as well as on dharma texts.',
      },
      {
        figure: 'scales',
        label: 'The new idea',
        title: 'The rod stands above the king',
        body: 'Daṇḍa means a staff, and so also punishment and the power to punish. Manu says it governs all people, protects them, and stays awake while they sleep. Then he goes a step further: daṇḍa is dharma itself. The king only holds it. If he strays from dharma, it destroys him and his family. And if he commits an offence, his fine is a thousand times that of an ordinary person.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Honoured, turned into law, and burned',
        body: 'Scholars such as Medhātithi and Kullūka wrote long commentaries on it. From 1772 the East India Company’s courts wanted a written “Hindu law”, and in 1794 William Jones translated Manu into English. The text gained a new kind of power. On 25 December 1927 Dr B. R. Ambedkar and his followers burned it at Mahad, in protest at what it says about caste. That argument is still alive.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Politics',
        weight: 3,
        headline: 'Win without fighting, if you can',
        points: [
          { text: 'A king should try conciliation, gifts and division to overcome an enemy, and not battle, because no one can be sure who will win.', evidence: 'documented' },
          { text: 'If he must fight, there are limits. Hidden, barbed, poisoned or burning weapons are forbidden.', evidence: 'documented' },
          { text: 'If the text belongs to the early centuries CE, its author had seen several dynasties rise and fall in north India, some of foreign origin. That may explain the stress on order.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and economy',
        weight: 2,
        headline: 'Take like a bee, not like a robber',
        points: [
          { text: 'The leech, the calf and the bee feed little by little. A king should collect his yearly taxes in the same way.', evidence: 'documented' },
          { text: 'The rates are given: a fiftieth part of the gain in cattle and gold, and an eighth, sixth or twelfth of the grain.', evidence: 'documented' },
          { text: 'A learned Brāhmaṇa is not to be taxed, even if the king is dying of want.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'A scale that does not stay level',
        points: [
          { text: 'For theft, the higher the varṇa, the greater the guilt: eightfold for a Śūdra, sixty-fourfold or more for a Brāhmaṇa.', evidence: 'documented' },
          { text: 'For insult it is the reverse. A Śūdra who abuses a Brāhmaṇa faces bodily punishment; a Brāhmaṇa who abuses a Śūdra pays twelve paṇas.', evidence: 'documented' },
          { text: 'For crimes that bring death to others, a Brāhmaṇa has his head shaved, or is banished with his property untouched.', evidence: 'documented' },
          { text: 'Whether the text describes the society of its day, or the one its author wished for, is still argued over.', evidence: 'debated' },
        ],
      },
      {
        id: 'scientific',
        label: 'Law and proof',
        weight: 3,
        headline: 'Sorting every quarrel into eighteen kinds',
        points: [
          { text: 'Disputes are sorted under eighteen heads, starting with unpaid debts and ending with gambling.', evidence: 'documented' },
          { text: 'It sets out a table of weights for fines, starting from the tiniest speck of dust seen in a sunbeam.', evidence: 'documented' },
          { text: 'So orderly a list suggests that judging had become a skilled job, with cases that kept coming back.', evidence: 'inferred' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and ritual',
        weight: 2,
        headline: 'A king made from eight gods',
        points: [
          { text: 'The king is made of particles of Indra, Wind, Yama, Sun, Fire, Varuṇa, Moon and Kubera.', evidence: 'documented' },
          { text: 'Yet this godlike king is told to rise early, honour learned Brāhmaṇas and learn humility from them.', evidence: 'documented' },
          { text: 'Praise and restraint together suited the text’s Brāhmaṇa authors: a strong king, but one who listens to them.', evidence: 'inferred' },
        ],
      },
      {
        id: 'land',
        label: 'Land and villages',
        weight: 1,
        headline: 'A ladder of villages',
        points: [
          { text: 'Officers are placed over one, ten, twenty, a hundred and a thousand villages.', evidence: 'documented' },
          { text: 'News of trouble climbs the same ladder, from the head of one village up to the lord of a thousand.', evidence: 'documented' },
          { text: 'A scheme like this fits a kingdom of scattered farming villages, which no king could watch from his capital.', evidence: 'inferred' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Fear of a world where the strong prey on the weak',
        'Kings with armies, and no one above them',
        'Brāhmaṇa scholars who wanted power to answer to dharma, and their own rank protected',
      ],
      idea: 'The power to punish is itself dharma. It binds the king too, but it does not treat everyone alike',
      changed: [
        'Statecraft entered the books of dharma, and later codes followed',
        'Its eighteen heads of law became the standard list',
        'It became a source of colonial “Hindu law”, and then a symbol to fight against',
      ],
    },
    timeline: {
      title: 'A long life, and a new one after 1772',
      note: 'The first two bars are two estimates for the same text, not two stages of it.',
      range: [-400, 2000],
      lives: [
        { name: 'The older estimate', from: -200, to: 200, dates: '2nd c. BCE – 2nd c. CE', note: 'The wide range given in many books' },
        { name: 'A later estimate', from: 100, to: 300, dates: '2nd–3rd c. CE', note: 'Patrick Olivelle, partly because it mentions gold coins' },
        { name: 'The commentators', from: 800, to: 1500, dates: 'c. 9th–15th c.', note: 'Medhātithi, Kullūka and others' },
        { name: 'In British courts', from: 1772, to: 1947, dates: '1772–1947', note: 'One of the sources of Anglo-Hindu law' },
      ],
      meanwhile: [
        { year: -260, when: 'c. 260 BCE', text: 'Aśoka has his edicts on dharma carved in stone' },
        { year: 78, when: '78 CE', text: 'The Śaka era begins' },
        { year: 320, when: 'c. 320 CE', text: 'The Gupta empire begins' },
        { year: 1794, when: '1794', text: 'William Jones’s English translation is printed' },
        { year: 1950, when: '1950', text: 'India’s Constitution makes all citizens equal before the law' },
      ],
    },
    claims: [
      {
        claim: 'Was the Manusmṛti the law of India for two thousand years?',
        answer: 'Not in the way a modern law code is. It was respected and widely quoted, but it was one dharma text among many, and custom counted for a great deal in real disputes. Its place as a law book in court owes much to the British, who from 1772 looked for a written “Hindu law”. How far kings followed it before then is hard to know.',
        evidence: 'debated',
      },
      {
        claim: 'Does daṇḍa really protect the weak?',
        answer: 'That is the reason the text gives for it, and a king who breaks the law pays a thousandfold. But the same chapter answers a Śūdra’s insult with bodily punishment, and a Brāhmaṇa’s with a small fine. Both are there. Quoting only one of them gives a false picture.',
        evidence: 'documented',
      },
      {
        claim: 'Did Manu say taxes are like milking a well-fed cow?',
        answer: 'That is not the image in this chapter. Manu’s three examples are the leech, the calf and the bee, which all take a little at a time (7.129). The calf drinks milk, which may be how the two became mixed. Comparing a kingdom to a cow is familiar from the Mahābhārata.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Manusmṛti, chapters 7 and 8', by: 'Author unknown; credited to Manu', note: 'Chapter 7 has 226 verses on ruling; chapter 8 has 420 on law, and is the longest in the book.' },
      { name: 'Manubhāṣya', by: 'Medhātithi, c. 9th century', note: 'A detailed commentary that often weighs different readings.' },
      { name: 'Arthaśāstra', by: 'Kauṭilya', note: 'Covers much of the same ground, with fewer appeals to dharma.' },
      { name: 'Manu’s Code of Law', by: 'Patrick Olivelle, 2005', note: 'A critical edition based on 53 manuscripts, with an English translation.' },
    ],
    sources: [
      { text: 'Manusmṛti 7.18: daṇḍa as dharma, with Medhātithi’s commentary', href: 'https://www.wisdomlib.org/hinduism/book/manusmriti-with-the-commentary-of-medhatithi/d/doc200680.html' },
      { text: 'Manusmṛti 7.121–130: taxes, the leech, the calf and the bee', href: 'https://www.hindubooks.org/scriptures/manusmriti/ch7/ch7_121_130.htm' },
      { text: 'Manusmṛti 7.191–200: avoid war if you can', href: 'https://www.hindubooks.org/scriptures/manusmriti/ch7/ch7_191_200.htm' },
      { text: 'Manusmṛti 8.261–270: fines for insult', href: 'https://hindubooks.org/scriptures/manusmriti/ch8/ch8_261_270.htm' },
      { text: 'Manusmṛti 8.331–340: theft, and the king’s fine', href: 'https://www.hindubooks.org/scriptures/manusmriti/ch8/ch8_331_340.htm' },
      { text: 'Manusmṛti 8.371–380: punishment of a Brāhmaṇa', href: 'https://hindubooks.org/scriptures/manusmriti/ch8/ch8_371_380.htm' },
      { text: 'Hindu Nītiśāstra and the rules of war (ICRC)', href: 'https://blogs.icrc.org/religion-humanitarianprinciples/hindu-nitishastra-and-the-rules-of-war/' },
      { text: 'Wikipedia: Hindu titles of law', href: 'https://en.wikipedia.org/wiki/Hindu_titles_of_law' },
      { text: 'Wikipedia: Anglo-Hindu law', href: 'https://en.wikipedia.org/wiki/Anglo-Hindu_law' },
      { text: 'Wikipedia: Manusmriti', href: 'https://en.wikipedia.org/wiki/Manusmriti' },
    ],
  },
  kamashastra: {
    hook: 'Tradition says the first book on kāma had a thousand chapters. The one that survives has thirty-six. Tap a name to see how the book grew smaller each time it was told again.',
    story: [
      {
        figure: 'aims',
        label: 'The problem',
        title: 'Is pleasure a proper subject for study?',
        body: 'Indian thought names dharma, artha and kāma as aims of worldly life, with mokṣa beyond them. The first two had their teachers and books. But why study desire, some asked, when even animals manage without lessons? And does pleasure not ruin people? Kāma-śāstra begins by taking these objections seriously.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Teachers, courtesans and a man who made it short',
        body: 'The Kāmasūtra names a line of teachers before it. One of them, Dattaka, wrote for the courtesans of Pāṭaliputra, at their own request. Then Vātsyāyana gathered it all into one small book, probably between the second and fourth centuries CE. We know almost nothing else about him.',
      },
      {
        figure: 'city',
        label: 'The new idea',
        title: 'Desire needs learning, and limits',
        body: 'Pleasure is as necessary to the body as food, Vātsyāyana answers, and its dangers call for care, not for giving it up. No one stops sowing because deer may eat the crop. But kāma has its place: when the aims pull in different directions, dharma comes before artha, and artha before kāma. Living well, for him, also means arts, friends, conversation and a well-kept home.',
      },
      {
        figure: 'names',
        label: 'What happened next',
        title: 'A famous book with missing names',
        body: 'Writers went on adding to the subject for more than a thousand years. In 1883 the Kāmasūtra appeared in English and became known as Richard Burton’s translation. Much of the work had been done by the Indian scholar Bhagvanlal Indraji, with Shivaram Parshuram Bhide and F. F. Arbuthnot. The West came to know it as a book about sex alone, and that picture travelled back to India.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Courts and kings',
        weight: 2,
        headline: 'From the city house to the royal court',
        points: [
          { text: 'For the king, the Kāmasūtra changes the usual order: artha comes first, because the life of the people depends on it.', evidence: 'documented' },
          { text: 'Later works were often written for a patron at court. Kokkoka names such a patron in his Ratirahasya, though copies spell the name differently.', evidence: 'documented' },
          { text: 'Courts valued polish, poetry and self-control. Daud Ali links the literature of love to this courtly world.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and cities',
        weight: 3,
        headline: 'A science that needed a city',
        points: [
          { text: 'Its central figure is the nāgaraka, the cultivated man of the city. The word itself comes from nagara, city.', evidence: 'documented' },
          { text: 'Perfumes, garlands, music, painting and evening gatherings need money, craftsmen and markets.', evidence: 'inferred' },
          { text: 'The text is generally placed in north India at a time when towns were growing.', evidence: 'debated' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Women in the book, and its blind spots',
        points: [
          { text: 'Some teachers said women should not study this science. Vātsyāyana disagrees and argues that they should.', evidence: 'documented' },
          { text: 'One of its seven books is about courtesans, their work and their income, and draws on a text written at their request.', evidence: 'documented' },
          { text: 'It also has a book on approaching other men’s wives, and describes marriage by trickery and force. These parts should not be hidden or admired.', evidence: 'documented' },
          { text: 'How many women could really read or use it is not known.', evidence: 'debated' },
        ],
      },
      {
        id: 'scientific',
        label: 'Learning and arts',
        weight: 2,
        headline: 'Sort it, name it, teach it',
        points: [
          { text: 'It uses the method of other śāstras: short sūtras, lists, earlier opinions and then the author’s own view.', evidence: 'documented' },
          { text: 'Sixty-four arts are to be learned with it, from singing and painting to cooking and solving riddles.', evidence: 'documented' },
          { text: 'Its structure is close to that of the Arthaśāstra, so its author probably knew that work or its tradition.', evidence: 'inferred' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and ritual',
        weight: 2,
        headline: 'One of the aims of life',
        points: [
          { text: 'The book opens by bowing to dharma, artha and kāma.', evidence: 'documented' },
          { text: 'Learning belongs to childhood, kāma mainly to youth, and dharma and mokṣa to old age, it says.', evidence: 'documented' },
          { text: 'Tracing the subject back to Prajāpati and Nandin gave it the same respectable start as other branches of learning.', evidence: 'inferred' },
        ],
      },
      {
        id: 'land',
        label: 'Regions',
        weight: 1,
        headline: 'Many regions, many customs',
        points: [
          { text: 'The Kāmasūtra compares the tastes and customs of different regions of India.', evidence: 'documented' },
          { text: 'It advises following local custom, and not carrying one region’s ways into another.', evidence: 'documented' },
          { text: 'Notes like these suggest that travellers and traders moved widely between the regions.', evidence: 'inferred' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Growing cities with money, leisure and skilled arts',
        'Thinkers who said pleasure was dangerous or needed no study',
        'Older books that were too long, or covered only one part',
      ],
      idea: 'Kāma is one of the aims of life. Study it, enjoy it, and keep it within dharma and artha',
      changed: [
        'Desire and relationships became a field with its own teachers and books',
        'Poets, playwrights and artists drew on its types and moods',
        'Since 1883 the world has known the subject mostly by one part of one book',
      ],
    },
    timeline: {
      title: 'More than one book, and more than a thousand years',
      note: 'Most of these dates are estimates. The bars show the range scholars give, not how long an author lived.',
      range: [0, 2000],
      lives: [
        { name: 'Kāmasūtra', from: 200, to: 400, dates: 'c. 2nd–4th c.', note: 'Vātsyāyana' },
        { name: 'Nāgarasarvasva', from: 900, to: 1100, dates: 'c. 10th–11th c.', note: 'Padmaśrī, a Buddhist author' },
        { name: 'Ratirahasya and Jayamaṅgalā', from: 1050, to: 1300, dates: 'c. 11th–13th c.', note: 'Kokkoka’s book, known as the Kokaśāstra; Yaśodhara’s commentary' },
        { name: 'Anaṅgaraṅga', from: 1450, to: 1550, dates: '15th–16th c.', note: 'Kalyāṇamalla' },
      ],
      meanwhile: [
        { year: 320, when: 'c. 320', text: 'The Gupta empire begins' },
        { year: 1000, when: 'c. 1000', text: 'Temples rise at Khajuraho' },
        { year: 1526, when: '1526', text: 'The Mughal empire begins' },
        { year: 1883, when: '1883', text: 'The first English Kāmasūtra is printed privately' },
      ],
    },
    claims: [
      {
        claim: 'Is kāma-śāstra only about sex?',
        answer: 'No, but sex is certainly part of it. Of the Kāmasūtra’s seven books, one is about physical union. The others deal with the good life in the city, courtship and marriage, wives, other men’s wives, courtesans, and charms and remedies. Later works such as the Ratirahasya are more narrowly about sex.',
        evidence: 'documented',
      },
      {
        claim: 'Are the Khajuraho sculptures pictures from the Kāmasūtra?',
        answer: 'It is often said, but the art historian Devangana Desai does not think so. By her estimate, erotic figures cover less than a tenth of the temple walls, and she explains them through religious and tantric ideas, not the Kāmasūtra. The temples are also many centuries younger than the book.',
        evidence: 'debated',
      },
      {
        claim: 'Did Richard Burton translate the Kāmasūtra?',
        answer: 'His name is on it, but he mainly edited, annotated and published it. Bhagvanlal Indraji did much of the translation, with Shivaram Parshuram Bhide and Arbuthnot. The scholar Wendy Doniger has said that all their names should be on the title.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Kāmasūtra', by: 'Vātsyāyana, c. 2nd–4th century', note: 'Seven books in thirty-six chapters. The oldest work on the subject that survives.' },
      { name: 'Jayamaṅgalā', by: 'Yaśodhara, c. 13th century', note: 'The best-known commentary on the Kāmasūtra.' },
      { name: 'Nāgarasarvasva', by: 'Padmaśrī, c. 10th–11th century', note: 'On the life of the city-dweller, with much on dress, scents and gestures.' },
      { name: 'Ratirahasya', by: 'Kokkoka, c. 11th–12th century', note: 'So popular that “Kokaśāstra” became a common name for the whole subject.' },
      { name: 'Anaṅgaraṅga', by: 'Kalyāṇamalla, 15th–16th century', note: 'Addresses married couples and hopes to keep them together.' },
    ],
    sources: [
      { text: 'Kāmasūtra 1.1: the line of teachers (1883 translation)', href: 'https://sacred-texts.com/sex/kama/kama101.htm' },
      { text: 'Kāmasūtra 1.2: dharma, artha and kāma (1883 translation)', href: 'https://sacred-texts.com/sex/kama/kama102.htm' },
      { text: 'Preface and history of the science (Wisdom Library study)', href: 'https://www.wisdomlib.org/hinduism/essay/kamashastra-study/d/doc1474518.html' },
      { text: 'Wendy Doniger, Redeeming the Kamasutra (Literary Hub)', href: 'https://lithub.com/redeeming-the-kamasutra/' },
      { text: 'Wendy Doniger on dharma and the Kāmasūtra (The Wire)', href: 'https://thewire.in/books/wendy-doniger-beyond-dharma-kamasutra' },
      { text: 'Daud Ali, Rethinking the History of the Kāma World in Early India (2011)', href: 'https://link.springer.com/article/10.1007/s10781-010-9115-7' },
      { text: 'Open magazine: the erotic imagery at Khajuraho', href: 'https://openthemagazine.com/essays/arts-letters/why-sex-is-divine' },
      { text: 'Wikipedia: Kamashastra', href: 'https://en.wikipedia.org/wiki/Kamashastra' },
      { text: 'Wikipedia: Ratirahasya', href: 'https://en.wikipedia.org/wiki/Ratirahasya' },
      { text: 'Wikipedia: Kama Sutra', href: 'https://en.wikipedia.org/wiki/Kama_Sutra' },
    ],
  },
  'kamashastra/kamasutra': {
    hook: 'What did a stylish man in an Indian city do all day, some seventeen hundred years ago? The Kāmasūtra tells us, from the morning mirror to the evening lute. Pick a time of day.',
    story: [
      {
        figure: 'lute',
        label: 'The problem',
        title: 'You have learned and you have earned. Now what?',
        body: 'The Kāmasūtra imagines a man who has finished his studies, earned some wealth and set up a home in a town. How should he live well? His house has a garden with a swing, a soft bed, a lute on a peg, something to draw with, books and garlands. The question is not only how to love, but how to have a life worth sharing.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Vātsyāyana, who tells us little about himself',
        body: 'His full name was Vātsyāyana Mallanāga. He says that he wrote the book while living in celibacy and deep concentration, for the good of the world. When did he live? He mentions the Ābhīra and Āndhra rulers but not the Guptas, so many scholars choose the third century CE. Others have put him earlier or later.',
      },
      {
        figure: 'senses',
        label: 'The new idea',
        title: 'Five senses, one mind, and trust first',
        body: 'Kāma, he says, is what ear, skin, eye, tongue and nose each enjoy, with the mind and the self taking part. So music and scent count as well. He asks for patience too. A newly married man should first win his wife’s trust, because women are like flowers and need a gentle approach. Force and haste drive love away.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Poets read it, scholars explained it, the world misread it',
        body: 'Sanskrit poets drew on it; scholars find its traces in Kālidāsa. In the thirteenth century Yaśodhara explained its difficult sūtras in the Jayamaṅgalā. After the English version of 1883 it was sold around the world mostly for its second book. Newer translations, such as the one by Wendy Doniger and Sudhir Kakar in 2002, have brought the rest back into view.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Rulers and power',
        weight: 1,
        headline: 'Kings appear as a warning',
        points: [
          { text: 'It tells of a king of Kuntala, Śātakarṇi, who killed his queen Malayavatī in rough love-play. The story is there to warn the reader.', evidence: 'documented' },
          { text: 'It mentions Ābhīra and Āndhra rulers, which is the main clue to its date.', evidence: 'documented' },
          { text: 'How firmly these names fix the date is argued over, since such names were in use for a long time.', evidence: 'debated' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and wealth',
        weight: 3,
        headline: 'Pleasure has suppliers',
        points: [
          { text: 'Sandal paste, kohl, garlands, betel, lutes, caged birds: the routine is a shopping list from a rich city.', evidence: 'documented' },
          { text: 'The wife runs the household’s money. She plans spending against the year’s income and sows vegetables in season.', evidence: 'documented' },
          { text: 'Behind one man’s leisure stood many craftsmen, traders and servants, whose own days the book hardly describes.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Women and men',
        weight: 3,
        headline: 'Ahead of its time, and of its time',
        points: [
          { text: 'Women should learn this science and the sixty-four arts, it argues. With those arts a woman on her own can earn a living, even in a foreign land.', evidence: 'documented' },
          { text: 'It treats a woman’s pleasure as something real that matters, and discusses it at length.', evidence: 'documented' },
          { text: 'It also expects a wife to serve her husband faithfully, while he may have several wives and visit courtesans.', evidence: 'documented' },
          { text: 'It describes marriage by abduction and force, though it ranks marriage by mutual love highly.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Method and learning',
        weight: 2,
        headline: 'A debate on every page',
        points: [
          { text: 'It quotes earlier teachers by name, gives their views, and then says “but Vātsyāyana thinks”.', evidence: 'documented' },
          { text: 'It is tightly organised: seven books, thirty-six chapters and sixty-four topics.', evidence: 'documented' },
          { text: 'It observes people closely, and sorts them by temperament, region and situation. That suggests a writer who listened as much as he read.', evidence: 'inferred' },
        ],
      },
      {
        id: 'ritual',
        label: 'Dharma and belief',
        weight: 2,
        headline: 'Pleasure with a conscience',
        points: [
          { text: 'It places dharma first and artha second, and tells the reader not to harm either for the sake of kāma.', evidence: 'documented' },
          { text: 'It ends by saying that the book was not written to feed passion; one who understands it masters the senses.', evidence: 'documented' },
          { text: 'Some readers take that ending at its word. Others see a polite defence of a daring subject.', evidence: 'debated' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Where was it written?',
        points: [
          { text: 'It advises living in a city, a market town or wherever good people live.', evidence: 'documented' },
          { text: 'Yaśodhara, writing much later, places Vātsyāyana in Pāṭaliputra, today’s Patna.', evidence: 'debated' },
          { text: 'Its notes on many regions suggest an author in a well-connected city, whichever it was.', evidence: 'inferred' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Townsmen with money and free time',
        'Older works that were long, scattered or half lost',
        'The view that pleasure was either sinful or too simple to teach',
      ],
      idea: 'Pleasure is a skill of the senses and the mind. It needs learning, patience and another person’s trust',
      changed: [
        'The nāgaraka became a model of the cultured townsman in Sanskrit literature',
        'Later works on kāma were measured against this one',
        'Historians gained a rare view inside a city home of early India',
      ],
    },
    timeline: {
      title: 'From one small book to a world-famous name',
      note: 'The first bar is a range of estimates. Some scholars go outside it in both directions.',
      range: [0, 2050],
      lives: [
        { name: 'The Kāmasūtra', from: 200, to: 400, dates: 'c. 3rd c.; estimates vary', note: 'Vātsyāyana Mallanāga' },
        { name: 'Kālidāsa', from: 380, to: 460, dates: 'c. 4th–5th c.', note: 'His poems seem to know the kāma tradition' },
        { name: 'Yaśodhara', from: 1200, to: 1300, dates: 'c. 13th c.', note: 'The Jayamaṅgalā commentary' },
        { name: 'Life in English', from: 1883, to: 2002, dates: '1883–2002', note: 'From the first translation to Doniger and Kakar' },
      ],
      meanwhile: [
        { year: 100, when: 'c. 100', text: 'Ships sail between India and the Roman world' },
        { year: 320, when: 'c. 320', text: 'The Gupta empire begins' },
        { year: 499, when: '499', text: 'Āryabhaṭa writes the Āryabhaṭīya' },
        { year: 1526, when: '1526', text: 'The Mughal empire begins' },
      ],
    },
    claims: [
      {
        claim: 'How much of it is about sex?',
        answer: 'One book of the seven, which is ten chapters of the thirty-six, is about physical union. The other books cover the good life in town, courtship, wives, other men’s wives, courtesans, and charms and remedies. So most of it is about relationships, and not all of those are ones we would admire.',
        evidence: 'documented',
      },
      {
        claim: 'Was it fair to women?',
        answer: 'For its age, it gives women unusual space: their learning, their pleasure and their judgement of men all count. But it is written mainly for men with money, and it accepts rules for wives that do not bind husbands. It includes a book on approaching other men’s wives. Both sides belong in an honest picture.',
        evidence: 'debated',
      },
      {
        claim: 'Did the same Vātsyāyana write on logic?',
        answer: 'Probably not. The commentary on the Nyāya-sūtras is also by a Vātsyāyana, called Pakṣilasvāmin. Vātsyāyana is a family name, many people had it, and the two books differ in subject and style. Most scholars treat them as two people.',
        evidence: 'inferred',
      },
    ],
    texts: [
      { name: 'Kāmasūtra', by: 'Vātsyāyana Mallanāga', note: 'Prose sūtras, with verses at the end of most chapters.' },
      { name: 'Jayamaṅgalā', by: 'Yaśodhara, c. 13th century', note: 'The commentary that most later readers have relied on.' },
      { name: 'The Kama Sutra of Vatsyayana', by: 'Bhagvanlal Indraji, S. P. Bhide, Arbuthnot and Burton, 1883', note: 'The first English version, free to read online.' },
      { name: 'Kamasutra', by: 'Wendy Doniger and Sudhir Kakar, 2002', note: 'A modern English translation, with parts of the commentaries.' },
    ],
    sources: [
      { text: 'Kāmasūtra 1.4: the life of a citizen (1883 translation)', href: 'https://sacred-texts.com/sex/kama/kama104.htm' },
      { text: 'Kāmasūtra 1.3: the arts, and women’s study (1883 translation)', href: 'https://sacred-texts.com/sex/kama/kama103.htm' },
      { text: 'Kāmasūtra 3.2: winning a bride’s trust (1883 translation)', href: 'https://sacred-texts.com/sex/kama/kama302.htm' },
      { text: 'Kāmasūtra 4.1: how a wife runs the home (1883 translation)', href: 'https://sacred-texts.com/sex/kama/kama401.htm' },
      { text: 'The complete 1883 translation (Project Gutenberg)', href: 'https://www.gutenberg.org/files/27827/27827-h/27827-h.htm' },
      { text: 'Wendy Doniger, introduction to the Kamasutra', href: 'https://media.wbur.org/wp/2012/02/Introduction_KamaSutra.pdf' },
      { text: 'Nāgaraka in the Kāmasūtra: masculinity in early India (2021)', href: 'https://hipatiapress.com/hpjournals/index.php/mcs/en/article/download/5933/pdf' },
      { text: 'An outline of the Kama Sutra (Psychology Today)', href: 'https://www.psychologytoday.com/gb/blog/ataraxia/202405/an-outline-of-the-kama-sutra' },
      { text: 'Wikipedia: Kama Sutra', href: 'https://en.wikipedia.org/wiki/Kama_Sutra' },
    ],
  },
  'kamashastra/jayamangala': {
    hook: 'The Kāmasūtra lists “secret writing” among its sixty-four arts and says no more about it. How was it done? Yaśodhara, its commentator, tells us. Try one of his codes.',
    story: [
      {
        figure: 'sealed',
        label: 'The problem',
        title: 'A book too short to understand',
        body: 'A sūtra is made to be memorised, so it says as little as it can. The teacher was expected to explain the rest. But centuries passed, the older books disappeared and words changed their meaning. A reader who opened the Kāmasūtra alone could learn that an art existed, yet not what it was.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Yaśodhara, a lover and a scholar',
        body: 'We know his name, the title Indrapāda that his teacher gave him, and little else. In his closing note he speaks of the pain of being parted from a cultured woman. The American scholar Wendy Doniger points out the contrast: Vātsyāyana says he wrote in celibacy, and his commentator says he wrote out of love.',
      },
      {
        figure: 'margin',
        label: 'The new idea',
        title: 'Open up every word',
        body: 'Yaśodhara takes the text one sūtra at a time and says what each word means, often with an example. Where Vātsyāyana says “painting”, he gives a verse on its six parts. Where the text says “secret writing”, he describes two codes, one named after Kauṭilya and the other after Mūladeva.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'The key that opened the text again',
        body: 'In the 1880s the scholars in Bombay who prepared the first English version had faulty manuscripts. They sent for copies from Benares, Calcutta and Jaipur, and used the Jayamaṅgalā to correct the first five books. Later the commentary was printed with the text, and most readers since have met the two together.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Rulers and power',
        weight: 2,
        headline: 'A copy from a king’s library',
        points: [
          { text: 'A note in some manuscripts says the text was copied from the library of a king called Viśāladeva.', evidence: 'documented' },
          { text: 'He is usually identified with Vīsaladeva, who ruled Gujarat from about 1244 to 1262. That is one reason for the usual date.', evidence: 'debated' },
          { text: 'A royal library that kept such a book tells us that it was respectable reading at court.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and wealth',
        weight: 1,
        headline: 'Every copy was made by hand',
        points: [
          { text: 'The commentary is many times longer than the text. Copying it took time, skill and someone to pay for it.', evidence: 'inferred' },
          { text: 'In the 1880s the known copies were scattered in library collections in several cities.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Readers and society',
        weight: 2,
        headline: 'An older world explained to a new one',
        points: [
          { text: 'Yaśodhara wrote perhaps a thousand years after Vātsyāyana. City life had changed, so old customs needed explaining.', evidence: 'documented' },
          { text: 'That distance is also a danger. He may give us his own age’s view and not Vātsyāyana’s.', evidence: 'debated' },
          { text: 'His book needed readers with good Sanskrit, so it served a small learned circle.', evidence: 'inferred' },
        ],
      },
      {
        id: 'scientific',
        label: 'Arts and learning',
        weight: 3,
        headline: 'Painting, codes and other lost know-how',
        points: [
          { text: 'He gives the six parts of painting: distinct forms, proportion, feeling, grace, likeness and the handling of colour.', evidence: 'documented' },
          { text: 'He describes secret writing by swapping letters. This is among the best-known accounts of codes from early India.', evidence: 'documented' },
          { text: 'He quotes other books, which helps scholars work out his date. One of them, the Kāvyaprakāśa, is from about the eleventh century.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 1,
        headline: 'To explain is also to pass on',
        points: [
          { text: 'Sanskrit learning grew through commentaries. New ideas were often presented as the meaning of an old text.', evidence: 'documented' },
          { text: 'The title has a blessing in it: jaya is victory and maṅgala is good fortune.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 1,
        headline: 'Gujarat in the story, but not for certain',
        points: [
          { text: 'The library note points to Gujarat. It tells us where one copy was kept, not where Yaśodhara lived.', evidence: 'debated' },
          { text: 'Copies travelled far. One manuscript now in Cambridge was bought in Nepal in 1885.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Sūtras too brief to follow without a teacher',
        'Older works lost and customs changed',
        'Scholars who learned by explaining old texts',
      ],
      idea: 'Take the book word by word, and give the meaning, the example and the method',
      changed: [
        'The Kāmasūtra could be read again without a living teacher',
        'Notes on painting and codes survived inside a book about love',
        'Modern editions and translations came to depend on it',
      ],
    },
    timeline: {
      title: 'A thousand years between text and commentary',
      note: 'The first two bars show ranges of scholarly estimates, not exact dates.',
      range: [0, 2050],
      lives: [
        { name: 'The Kāmasūtra', from: 200, to: 400, dates: 'c. 3rd c.; estimates vary', note: 'Vātsyāyana Mallanāga' },
        { name: 'The Jayamaṅgalā', from: 950, to: 1300, dates: '10th–13th c.', note: 'Yaśodhara; usually placed in the 13th' },
        { name: 'Vīsaladeva of Gujarat', from: 1244, to: 1262, dates: 'c. 1244–1262', note: 'His library is thought to have held a copy' },
        { name: 'In print', from: 1883, to: 1929, dates: '1883–1929', note: 'First translation, then editions with the commentary' },
      ],
      meanwhile: [
        { year: 499, when: '499', text: 'Āryabhaṭa writes the Āryabhaṭīya' },
        { year: 1030, when: 'c. 1030', text: 'Al-Bīrūnī writes his book on India' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
        { year: 1526, when: '1526', text: 'The Mughal empire begins' },
      ],
    },
    claims: [
      {
        claim: 'Did Yaśodhara really write it?',
        answer: 'Most scholars say yes. But in 1913 Chandradhar Sharma Guleri argued that the commentary was older, and that Yaśodhara only joined it to the text it explains. His argument rests on the wording of the closing note. The usual view has held, though that note is not easy to read.',
        evidence: 'debated',
      },
      {
        claim: 'Can we trust his explanations?',
        answer: 'Often, but not always. He knew books that we have lost. Yet he lived long after Vātsyāyana, and Doniger warns that he may not have known what was in the older author’s mind. Good translators give his view beside the text and do not mix the two.',
        evidence: 'debated',
      },
      {
        claim: 'Is this the only Jayamaṅgalā?',
        answer: 'No. The name was popular for commentaries. There is a Jayamaṅgalā on Kāmandaka’s Nītisāra, a book on statecraft, and another on the poem Bhaṭṭikāvya. They are the work of other authors, so an old mention of “Jayamaṅgalā” does not always mean this book.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Jayamaṅgalā', by: 'Yaśodhara, c. 13th century', note: 'A Sanskrit prose commentary on the Kāmasūtra.' },
      { name: 'Kāmasūtra with Jayamaṅgalā', by: 'Edited by Dāmodara Śāstrī, Benares', note: 'A printed Sanskrit edition of both, now scanned online.' },
      { name: 'Kamasutra', by: 'Wendy Doniger and Sudhir Kakar, 2002', note: 'Includes passages from Yaśodhara in English.' },
      { name: 'Ṣaḍaṅga, or the Six Limbs of Painting', by: 'Abanindranath Tagore, early 20th century', note: 'An artist’s essay that made Yaśodhara’s verse famous again.' },
    ],
    sources: [
      { text: 'Kāmasūtra with the Jayamaṅgalā, scanned edition (Internet Archive)', href: 'https://archive.org/details/Kamasutra-Jayamangala-Commentary-1900' },
      { text: 'Introduction to the 1883 translation: the manuscripts and the commentary', href: 'https://sacred-texts.com/sex/kama/kamaint.htm' },
      { text: 'Wendy Doniger, On the Kamasutra (Daedalus, 2002)', href: 'https://www.amacad.org/publication/on-the-kamasutra' },
      { text: 'Chandradhar Guleri on the authorship (Indian Antiquary 42, 1913)', href: 'https://jainqq.org/explore/032534/214' },
      { text: 'Wikipedia: Mlecchita vikalpa, the art of secret writing', href: 'https://en.wikipedia.org/wiki/Mlecchita_vikalpa' },
      { text: 'Wikipedia: Six limbs of Indian painting', href: 'https://en.wikipedia.org/wiki/Six_limbs_(Indian_painting)' },
      { text: 'Cambridge University Library: a manuscript of the commentary', href: 'https://cudl.lib.cam.ac.uk/view/MS-ADD-02251-00001' },
    ],
  },
  kavya: {
    hook: 'A fact can be stated, or it can be made to stay with you. Sanskrit poets spent centuries on the difference. Here are three plain facts, and what a poet did with each.',
    story: [
      {
        figure: 'pen',
        label: 'The problem',
        title: 'Everyone sees the cloud. Who will make us feel it?',
        body: 'Sanskrit already had hymns, rules and arguments. They told people what to do and what was true. But a parting, a first glance or the smell of the first rain needs another kind of language. Kāvya is writing that takes care over how a thing is said, because that is how it reaches the heart.',
      },
      {
        figure: 'lute',
        label: 'The people',
        title: 'Monks, courtiers, wanderers and a listener with a heart',
        body: 'One of the first great poets we can read is Aśvaghoṣa, a Buddhist. Then come Kālidāsa, Bāṇa, Bhavabhūti and many more, often supported by kings. But the tradition honours one more person: the sahṛdaya, the reader or listener “with a heart”. Without that person, it says, a poem is not complete.',
      },
      {
        figure: 'stage',
        label: 'The new idea',
        title: 'Rasa, the taste of a feeling',
        body: 'You pay to watch a sad play, you weep, and you come out content. Why? The Nāṭyaśāstra says that on stage a feeling becomes rasa, a flavour that we can enjoy. It names eight, among them love, laughter, grief and wonder. Later thinkers added a ninth, peace. The idea went on to shape poetry, music, dance and painting.',
      },
      {
        figure: 'roads',
        label: 'What happened next',
        title: 'The stories set out to see the world',
        body: 'In the sixth century the Pañcatantra was translated into Middle Persian. From there it went into Arabic, and later into Hebrew, Latin and the languages of Europe. In 1789 William Jones translated Kālidāsa’s Śakuntalā into English. Two years later Goethe wrote a verse in praise of it. At home, the same stories lived on in every Indian language.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and courts',
        weight: 3,
        headline: 'A king needed a poet',
        points: [
          { text: 'Around 150 CE King Rudradāman had his deeds carved on a rock at Junagadh in polished Sanskrit prose. It is among the first royal records of its kind.', evidence: 'documented' },
          { text: 'Later kings had poets compose their praise in high style. A good poem could outlast a fort.', evidence: 'documented' },
          { text: 'Poets who lived on a king’s favour probably weighed their words. Criticism often comes sideways, through a jester or a fable.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and wealth',
        weight: 2,
        headline: 'Rich towns, and roads for stories',
        points: [
          { text: 'Merchants, caravans and sea voyages fill the story-books, and in the play Mṛcchakaṭika the hero is a merchant who has lost his money.', evidence: 'documented' },
          { text: 'Stories moved along the same routes as goods, so the Pañcatantra could pass from India to Persia and beyond.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society and language',
        weight: 3,
        headline: 'One play, many languages',
        points: [
          { text: 'On the Sanskrit stage kings and learned men mostly speak Sanskrit. Most women, servants and the jester speak Prakrit, closer to everyday speech.', evidence: 'documented' },
          { text: 'So a play shows us rank by ear. It also means that the audience was expected to follow more than one language.', evidence: 'inferred' },
          { text: 'High kāvya was for trained listeners. Fables and plays reached many more people.', evidence: 'debated' },
        ],
      },
      {
        id: 'scientific',
        label: 'Theory and craft',
        weight: 3,
        headline: 'A science of beauty',
        points: [
          { text: 'Scholars listed and argued over figures of speech, metres, faults and styles. The study is called alaṅkāraśāstra.', evidence: 'documented' },
          { text: 'In ninth-century Kashmir, Ānandavardhana argued that the soul of poetry is dhvani: what is suggested and not said.', evidence: 'documented' },
          { text: 'Abhinavagupta, around 1000 CE, explained how a personal feeling becomes one that everybody can share.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 2,
        headline: 'Gods at the door, people inside',
        points: [
          { text: 'Many plays and poems open with a prayer. The tradition calls drama a fifth Veda, open to everybody.', evidence: 'documented' },
          { text: 'Hindu, Buddhist and Jain authors all wrote kāvya. They shared its art while telling different sacred stories.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Land and season',
        weight: 2,
        headline: 'The rains as a character',
        points: [
          { text: 'Clouds, mango blossom, geese and the six seasons are part of the poet’s working vocabulary. Each brings a mood with it.', evidence: 'documented' },
          { text: 'In the Meghadūta a cloud carries a message north, and the poem becomes a journey over real hills, rivers and towns.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Courts that wanted fame in fine words',
        'Epics full of stories waiting to be told again',
        'Sanskrit becoming a language shared across regions and faiths',
      ],
      idea: 'How a thing is said is part of what is said. Done well, it turns a feeling into rasa',
      changed: [
        'A theory of beauty that Indian dance, music and painting still use',
        'Tales that travelled across Asia and Europe',
        'Poets in Marathi and other languages who took up its images and made them their own',
      ],
    },
    timeline: {
      title: 'Two thousand years of poetry and plays',
      note: 'The dates of early poets are estimates. Kālidāsa’s in particular are argued over.',
      range: [0, 2050],
      lives: [
        { name: 'Aśvaghoṣa', from: 80, to: 150, dates: 'c. 80–150', note: 'The Buddha’s life as a great poem' },
        { name: 'Kālidāsa', from: 380, to: 460, dates: 'c. 4th–5th c.', note: 'Śakuntalā, Meghadūta, Raghuvaṃśa' },
        { name: 'Bāṇa', from: 600, to: 650, dates: 'c. 600–650', note: 'Prose at the court of King Harṣa' },
        { name: 'Abhinavagupta', from: 950, to: 1016, dates: 'c. 950–1016', note: 'The great thinker on rasa' },
      ],
      meanwhile: [
        { year: 150, when: 'c. 150', text: 'Rudradāman’s Sanskrit prose at Junagadh' },
        { year: 570, when: '6th c.', text: 'The Pañcatantra goes into Middle Persian' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
        { year: 1789, when: '1789', text: 'Śakuntalā appears in English' },
      ],
    },
    claims: [
      {
        claim: 'Is kāvya just decoration?',
        answer: 'Some of it is showy, and Sanskrit critics said so themselves. But the best of them looked for something else. For Ānandavardhana, ornament that does not serve the feeling is wasted. The verse in which Pārvatī counts petals has hardly any ornament, and it is one of his examples.',
        evidence: 'documented',
      },
      {
        claim: 'Were all the poets men of the court?',
        answer: 'Most of the names we know are. But old anthologies also preserve verses by women such as Vijjakā and Śīlābhaṭṭārikā, and by poets of whom nothing else is known. Much was surely lost, so our list of great poets is a list of those whose work was copied.',
        evidence: 'documented',
      },
      {
        claim: 'Did Śakuntalā influence Goethe’s Faust?',
        answer: 'Goethe admired the play, and that is certain from his own verse of 1791. Kālidāsa opens with the director talking to an actress, and Faust also opens with a scene in the theatre. Many scholars think that Goethe took the hint from Kālidāsa. It is likely, but he did not say so plainly.',
        evidence: 'inferred',
      },
    ],
    texts: [
      { name: 'Nāṭyaśāstra', by: 'Bharata', note: 'The old handbook of theatre, and the source of the idea of rasa.' },
      { name: 'Dhvanyāloka', by: 'Ānandavardhana, 9th century', note: 'On suggestion as the soul of poetry.' },
      { name: 'Abhijñānaśākuntala', by: 'Kālidāsa', note: 'A good first Sanskrit play. Translations exist in most languages.' },
      { name: 'Pañcatantra', by: 'Viṣṇuśarman, by tradition', note: 'Animal stories that teach how the world works.' },
    ],
    sources: [
      { text: 'Wikipedia: Kāvya', href: 'https://en.wikipedia.org/wiki/K%C4%81vya' },
      { text: 'Rasa theory (Brill encyclopaedia article)', href: 'https://wuecampus.uni-wuerzburg.de/moodle/pluginfile.php/3134767/mod_resource/content/1/Rasa%20Theory_Brill.pdf' },
      { text: 'Wikipedia: Indian aesthetics', href: 'https://en.wikipedia.org/wiki/Indian_aesthetics' },
      { text: 'Raghuvaṃśa, canto 6 (Sanskrit text)', href: 'https://sanskritdocuments.org/doc_z_misc_major_works/raghuvansha6.html' },
      { text: 'Prekshaa: the story of the dry tree', href: 'https://www.prekshaa.in/node/7911' },
      { text: 'Wikipedia: Junagadh inscription of Rudradāman', href: 'https://en.wikipedia.org/wiki/Junagadh_rock_inscription_of_Rudradaman' },
      { text: 'Encyclopedia.com: Pañcatantra', href: 'https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/pancatantra' },
      { text: 'Wikipedia: Shakuntala and its translations', href: 'https://en.wikipedia.org/wiki/Shakuntala_(play)' },
    ],
  },
  'kavya/mahakavya': {
    hook: 'In the Mahābhārata, Arjuna’s fight with Śiva takes a few short chapters. Bhāravi made eighteen cantos of it. Climb with Arjuna, and notice where the poet stops to look around.',
    story: [
      {
        figure: 'seed',
        label: 'The problem',
        title: 'Everybody already knows the story',
        body: 'Rāma wins, Śiva marries Pārvatī, Arjuna gets his weapon. The listeners at court had heard it all since childhood. So a poet could not depend on surprise. He needed another reason for people to listen, and he found it in the telling. The question changed from “what happens next?” to “how will he say it?”',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Five poems that became the measure',
        body: 'Tradition came to honour five great poems: two by Kālidāsa, and one each by Bhāravi, Māgha and Śrīharṣa. An older one stands behind them, the Buddhacarita of the Buddhist poet Aśvaghoṣa. Later, Mallinātha of the Telugu country wrote commentaries on all five, and students have held his hand ever since.',
      },
      {
        figure: 'climb',
        label: 'The new idea',
        title: 'Stop, and look at the mountain',
        body: 'A mahākāvya is divided into cantos called sargas. The critic Daṇḍin lists what it should hold: cities, seas, mountains, seasons, sunrise and moonrise, love and parting, councils, war and a victory. Many of these do not move the story at all. They give it a world. The pause is not a fault; it is the pleasure.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'From palace to classroom to Marathi song',
        body: 'Poets went on writing mahākāvyas for well over a thousand years. The five became textbooks for anyone learning Sanskrit seriously. Their stories also found new voices. In Marathi, Raghunāth Paṇḍit told the love of Nala and Damayantī in a poem that generations have recited.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and courts',
        weight: 3,
        headline: 'A mirror held up to a king',
        points: [
          { text: 'These poems are full of councils, spies, envoys and good and bad rulers. Bhāravi opens with a spy’s report.', evidence: 'documented' },
          { text: 'In 634 CE the poet Ravikīrti, praising the Chalukya king Pulakeśin II at Aihole, claimed the fame of Kālidāsa and Bhāravi. By then their names meant the highest standard.', evidence: 'documented' },
          { text: 'Śrīharṣa is linked with the court of Jayacandra of Kannauj, and Māgha’s grandfather was a minister in western India.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and wealth',
        weight: 1,
        headline: 'Leisure costs money',
        points: [
          { text: 'It takes years to write twenty cantos, and training to follow them. Both needed patrons with wealth to spare.', evidence: 'inferred' },
          { text: 'The poems show us markets, jewels, ports and pleasure gardens, though in their most beautiful light.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Listeners and society',
        weight: 2,
        headline: 'Strong women, seen by men',
        points: [
          { text: 'Draupadī’s speech in Bhāravi is one of the sharpest political speeches in Sanskrit.', evidence: 'documented' },
          { text: 'Women also appear mainly as beauties to be described, from head to foot. The poets and most of their listeners were men.', evidence: 'documented' },
          { text: 'The language kept most people out. They met the same heroes in temple stories, plays and songs.', evidence: 'inferred' },
        ],
      },
      {
        id: 'scientific',
        label: 'Craft and learning',
        weight: 3,
        headline: 'Engineering with words',
        points: [
          { text: 'Bhāravi and Māgha each give one battle canto to word-puzzles, with verses that can be read in more than one direction.', evidence: 'documented' },
          { text: 'The poets were expected to know grammar, politics, love, music, elephants and philosophy, and they liked to show it.', evidence: 'documented' },
          { text: 'Critics disagreed about such display. For Ānandavardhana, verse that is only a puzzle is a mere picture of poetry.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 2,
        headline: 'Śiva, Viṣṇu and the Buddha',
        points: [
          { text: 'Bhāravi honours Śiva, Māgha honours Kṛṣṇa, and Aśvaghoṣa tells the life of the Buddha.', evidence: 'documented' },
          { text: 'Jain poets wrote many mahākāvyas on their own teachers. The form belonged to no single faith.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Land and season',
        weight: 2,
        headline: 'India as a painted scroll',
        points: [
          { text: 'In the Raghuvaṃśa, King Raghu’s conquests lead us right around India, with the crops and trees of each region.', evidence: 'documented' },
          { text: 'Much of this is poetic custom and not a traveller’s notes, so it needs care as evidence.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Stories that every listener already knew',
        'Courts that wanted grandeur',
        'Poets trained in many branches of learning',
      ],
      idea: 'Take a small episode, slow it down, and let each canto be a world of its own',
      changed: [
        'A standard by which Sanskrit poets were judged for centuries',
        'Commentaries that taught whole generations to read closely',
        'Themes and images that passed into Marathi and other languages',
      ],
    },
    timeline: {
      title: 'The great poems in order',
      note: 'Most of these dates are scholarly estimates.',
      range: [0, 2050],
      lives: [
        { name: 'Aśvaghoṣa', from: 80, to: 150, dates: 'c. 80–150', note: 'Buddhacarita' },
        { name: 'Kālidāsa', from: 380, to: 460, dates: 'c. 4th–5th c.', note: 'Raghuvaṃśa, Kumārasambhava' },
        { name: 'Bhāravi', from: 530, to: 600, dates: 'c. 6th c.', note: 'Kirātārjunīya, 18 cantos' },
        { name: 'Māgha', from: 650, to: 720, dates: 'c. 7th c.', note: 'Śiśupālavadha, 20 cantos' },
        { name: 'Śrīharṣa', from: 1150, to: 1200, dates: 'c. 12th c.', note: 'Naiṣadhīyacarita, 22 cantos' },
        { name: 'Mallinātha', from: 1350, to: 1440, dates: 'c. 14th–15th c.', note: 'Commentaries on all five poems' },
      ],
      meanwhile: [
        { year: 634, when: '634', text: 'Aihole inscription names Kālidāsa and Bhāravi' },
        { year: 1010, when: 'c. 1010', text: 'The great temple of Thanjavur is completed' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
        { year: 1674, when: '1674', text: 'Śivājī is crowned' },
      ],
    },
    claims: [
      {
        claim: 'Are the Rāmāyaṇa and Mahābhārata mahākāvyas too?',
        answer: 'They are the source. In everyday Marathi both are called mahākāvya, and nothing is wrong with that. But Sanskrit critics used the word for a later kind of poem, written by one author in cantos and polished line by line. The Rāmāyaṇa was honoured as the first kāvya, and the Mahābhārata usually as itihāsa.',
        evidence: 'documented',
      },
      {
        claim: 'Why were later poems so difficult?',
        answer: 'Each poet was competing with the ones before, in front of an audience that knew them by heart. Difficulty became a way to win. There is a saying that Śrīharṣa’s poem is “medicine for scholars”, a cure for their pride. Not everyone was pleased, and many readers still return to Kālidāsa for his ease.',
        evidence: 'inferred',
      },
      {
        claim: 'Which is the oldest that survives?',
        answer: 'Aśvaghoṣa’s Buddhacarita and Saundarananda are the oldest we have. The Buddhacarita is not complete in Sanskrit, though. Only about half of its twenty-eight cantos survive in the original. We know the rest from the Chinese and Tibetan translations.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Raghuvaṃśa', by: 'Kālidāsa', note: 'The kings of Rāma’s line, in 19 cantos. The best place to begin.' },
      { name: 'Kirātārjunīya', by: 'Bhāravi', note: 'Arjuna and Śiva the hunter. Famous for weighty lines.' },
      { name: 'Śiśupālavadha', by: 'Māgha', note: 'Kṛṣṇa and the killing of Śiśupāla, with dazzling wordplay.' },
      { name: 'Naiṣadhīyacarita', by: 'Śrīharṣa', note: 'Nala and Damayantī, up to their wedding and after.' },
      { name: 'Buddhacarita', by: 'Aśvaghoṣa', note: 'The life of the Buddha as a poem.' },
    ],
    sources: [
      { text: 'Wikipedia: Mahākāvya, with Daṇḍin’s list', href: 'https://en.wikipedia.org/wiki/Mahakavya' },
      { text: 'A great poem about great things (Deccan Herald)', href: 'https://www.deccanherald.com/amp/story/features%2Fbooks%2Fa-great-poem-about-great-things-3864225' },
      { text: 'The Kirātārjunīya, canto by canto (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/kuntakas-evaluation-of-sanskrit-literature/d/doc1145185.html' },
      { text: 'Hermann Jacobi, On Bhāravi and Māgha (1889)', href: 'https://fid4sa-repository.ub.uni-heidelberg.de/4704/1/1889_On%20Bharavi%20and%20Magha.pdf' },
      { text: 'Wikipedia: Buddhacarita', href: 'https://en.wikipedia.org/wiki/Buddhacharita' },
      { text: 'Wikipedia: Aihole inscription', href: 'https://en.wikipedia.org/wiki/Aihole_inscription' },
      { text: 'Wikipedia: Mallinātha', href: 'https://en.wikipedia.org/wiki/Mallin%C4%81tha_S%C5%ABri' },
      { text: 'The Naiṣadhacarita of Śrīharṣa, translated by Handiqui', href: 'https://www.wisdomlib.org/hinduism/book/the-naishadha-charita-of-shriharsha' },
    ],
  },
  'kavya/natya': {
    hook: 'You know the hero is only an actor, and still you cry. The Nāṭyaśāstra asked why, and answered with eight flavours of feeling called rasas. Pick one, and see a scene that brings it to life.',
    story: [
      {
        figure: 'stage',
        label: 'The problem',
        title: 'Give us something to see and to hear',
        body: 'The Nāṭyaśāstra tells its own birth as a story. The gods go to Brahmā and ask for a pastime that everyone can see and hear, one that is not closed to the Śūdras as the Vedas were. Brahmā takes words from the Ṛgveda, song from the Sāmaveda, acting from the Yajurveda and feeling from the Atharvaveda. That is drama, the fifth Veda.',
      },
      {
        figure: 'pen',
        label: 'The people',
        title: 'Playwrights, each with a different world',
        body: 'Bhāsa is quick and bold. Śūdraka puts a poor merchant, a courtesan, gamblers and a burglar on one stage. Kālidāsa gives us Śakuntalā. Bhavabhūti makes Rāma weep, and Viśākhadatta writes a spy thriller about Cāṇakya. Behind them stands Bharata, the name given to the author of the handbook.',
      },
      {
        figure: 'masks',
        label: 'The new idea',
        title: 'Your grief hurts. Grief on stage can be tasted',
        body: 'An actor shows the cause of a feeling, its signs in the body and the passing moods around it. When these come together, says Bharata, rasa arises, as a dish gets its taste from many ingredients. It is not the actor’s private sorrow, and not quite ours either. That is why we can enjoy it together.',
      },
      {
        figure: 'roads',
        label: 'What happened next',
        title: 'From the temple stage to Marathi theatre',
        body: 'In Kerala the old plays never quite left the stage. The Kūṭiyāṭṭam tradition still performs them, sometimes giving many nights to a single act. In Maharashtra, Annasaheb Kirloskar brought Śakuntalā into Marathi in 1880 as a musical play, and Marathi sangīt nāṭak found its form.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Power on stage, and a wink at it',
        points: [
          { text: 'Mudrārākṣasa is all politics: Cāṇakya wins over an enemy minister with spies, forged letters and patience.', evidence: 'documented' },
          { text: 'In Mṛcchakaṭika a bad king falls and a herdsman takes the throne. That is a bold thing to show in any age.', evidence: 'documented' },
          { text: 'The jester may tease the king to his face. Laughter was probably one safe way to tell the truth.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and wealth',
        weight: 1,
        headline: 'A show needs somebody to pay',
        points: [
          { text: 'Plays were put on at festivals, weddings and royal occasions, as their own prologues tell us.', evidence: 'documented' },
          { text: 'The Nāṭyaśāstra gives measurements for theatres, and rules for costume, make-up and ornaments. All of it meant work for craftsmen.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society and language',
        weight: 3,
        headline: 'Who speaks what',
        points: [
          { text: 'Kings and Brahmins usually speak Sanskrit; most women and humbler characters speak Prakrit. Mṛcchakaṭika uses several Prakrits.', evidence: 'documented' },
          { text: 'The text promises a Veda for all. But it also has a curse by which actors lost their standing, and law-books often look down on them.', evidence: 'documented' },
          { text: 'Women acted too. The Nāṭyaśāstra speaks of actresses, and Kūṭiyāṭṭam still has its Naṅṅyārs.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Craft and theory',
        weight: 3,
        headline: 'The body as an instrument',
        points: [
          { text: 'The handbook covers movements of the eyes, brows, neck and hands, as well as metre, music and the building of a theatre.', evidence: 'documented' },
          { text: 'It lists ten kinds of play, from the long nāṭaka to a one-man show called bhāṇa.', evidence: 'documented' },
          { text: 'It probably grew over several centuries, between about 200 BCE and 200 CE by the usual estimate.', evidence: 'debated' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 2,
        headline: 'The stage is worshipped first',
        points: [
          { text: 'A performance begins with rites for the stage and a benediction called nāndī.', evidence: 'documented' },
          { text: 'Buddhists wrote plays too. Parts of plays linked with Aśvaghoṣa, found at Turfan in Central Asia, are among the oldest that survive.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Lost in the north, kept in the south',
        points: [
          { text: 'In 1912 T. Ganapati Sastri announced thirteen unknown plays from palm-leaf manuscripts in Kerala, and gave them to Bhāsa.', evidence: 'documented' },
          { text: 'Not every scholar agrees that all thirteen are by Bhāsa.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Festivals where people of every kind came together',
        'Epic stories that people wanted to see, not only hear',
        'Dancers, singers and actors with skills to pass on',
      ],
      idea: 'A feeling shown with art becomes rasa, and strangers can share it',
      changed: [
        'Dancers and musicians across India still speak of rasa',
        'Kerala kept a living link with the ancient stage',
        'Marathi musical theatre grew out of Śakuntalā',
      ],
    },
    timeline: {
      title: 'Two thousand years on stage',
      note: 'Most early dates are estimates. The first bar shows the usual range for the Nāṭyaśāstra.',
      range: [-300, 2050],
      lives: [
        { name: 'Nāṭyaśāstra', from: -200, to: 200, dates: 'c. 200 BCE–200 CE', note: 'Bharata’s handbook, built up over time' },
        { name: 'Kālidāsa', from: 380, to: 460, dates: 'c. 4th–5th c.', note: 'Three plays, Śakuntalā the best loved' },
        { name: 'Bhavabhūti', from: 690, to: 750, dates: 'c. 8th c.', note: 'Uttararāmacarita, Mālatīmādhava' },
        { name: 'Abhinavagupta', from: 950, to: 1016, dates: 'c. 950–1016', note: 'The great commentary on the Nāṭyaśāstra' },
        { name: 'Marathi stage', from: 1843, to: 2026, dates: '1843 to today', note: 'From Vishnudas Bhave’s Sītā Svayaṃvar' },
      ],
      meanwhile: [
        { year: 150, when: 'c. 150', text: 'Rudradāman’s Sanskrit inscription at Junagadh' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
        { year: 1789, when: '1789', text: 'Śakuntalā appears in English' },
        { year: 1880, when: '1880', text: 'Kirloskar stages Saṅgīt Śākuntal' },
      ],
    },
    claims: [
      {
        claim: 'Is it the world’s oldest book on theatre?',
        answer: 'It is the oldest from India, and one of the fullest from anywhere in the ancient world. But Aristotle’s Poetics, from the fourth century BCE, is probably older. The two differ greatly: Aristotle mainly discusses tragedy and plot, while Bharata also teaches gesture, music, costume and the building of a stage.',
        evidence: 'debated',
      },
      {
        claim: 'Are there no tragedies in Sanskrit?',
        answer: 'There is plenty of sorrow, but plays normally end well. Even Bhavabhūti reunites Rāma and Sītā, unlike the Rāmāyaṇa. One famous exception is Ūrubhaṅga, given to Bhāsa, where the defeated Duryodhana dies on stage with some dignity.',
        evidence: 'documented',
      },
      {
        claim: 'Eight rasas or nine?',
        answer: 'The Nāṭyaśāstra, in the form usually accepted, has eight. The ninth, śānta or peace, came in later and was much debated. Abhinavagupta defended it around 1000 CE and treated it as the base of all the others. Today people commonly speak of the nine, the navarasa.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Nāṭyaśāstra', by: 'Bharata', note: 'The handbook. Chapters 6 and 7 deal with rasa and feeling.' },
      { name: 'Mṛcchakaṭika', by: 'Śūdraka', note: 'City life, love and a revolution. Easy to enjoy even today.' },
      { name: 'Abhijñānaśākuntala', by: 'Kālidāsa', note: 'Love, a lost ring and forgetting.' },
      { name: 'Uttararāmacarita', by: 'Bhavabhūti', note: 'Rāma after he has sent Sītā away.' },
      { name: 'Mudrārākṣasa', by: 'Viśākhadatta', note: 'Cāṇakya’s game of spies. It has almost no women and no love story.' },
    ],
    sources: [
      { text: 'Nāṭyaśāstra in English, chapter 1 (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/book/the-natyashastra/d/doc202329.html' },
      { text: 'Nāṭyaśāstra 6: rasas, colours and deities (CSJM University notes)', href: 'https://gyansanchay.csjmu.ac.in/wp-content/uploads/2021/11/Natya-Shastra_Ch.-VI_Rasa.pdf' },
      { text: 'Śūdraka: Mṛcchakaṭika (INFLIBNET)', href: 'https://ebooks.inflibnet.ac.in/engp09/chapter/sudraka-mrichhakatika' },
      { text: 'Wikipedia: Mudrārākṣasa', href: 'https://en.wikipedia.org/wiki/Mudrarakshasa' },
      { text: 'Early Buddhist drama (Ancient Buddhist Texts)', href: 'https://ancient-buddhist-texts.net/Reference/Buddhist-Drama.htm' },
      { text: 'Sahapedia: Bhāsa', href: 'https://www.sahapedia.org/index.php/bhasa' },
      { text: 'UNESCO: Kūṭiyāṭṭam, Sanskrit theatre', href: 'https://ich.unesco.org/en/RL/kutiyattam-sanskrit-theatre-of-india-00010' },
      { text: 'Rasa theory (Brill encyclopaedia article)', href: 'https://wuecampus.uni-wuerzburg.de/moodle/pluginfile.php/3134767/mod_resource/content/1/Rasa%20Theory_Brill.pdf' },
    ],
  },
  'kavya/khanda': {
    hook: 'A man far from home asks a rain cloud to carry a message to his wife. Kālidāsa turns the directions he gives into one of the best-loved poems in Sanskrit. Follow the cloud from Rāmagiri to Alakā.',
    story: [
      {
        figure: 'cloud',
        label: 'The problem',
        title: 'What do you do with one feeling?',
        body: 'A great poem needs heroes, battles and twenty cantos. But suppose there is only this: it is raining, and she is not here. Nothing happens, and yet the whole mind is full. Such a feeling needs a small vessel, or it would be lost.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'From village verses to court poets',
        body: 'Long before the Meghadūta, short love poems were being sung in Prakrit. King Hāla’s collection, the Gāhā Sattasaī, is in Māhārāṣṭrī, an ancestor of Marathi, and is full of village life. In Sanskrit came Kālidāsa, Bhartṛhari and Amaru, and later Bilhaṇa of Kashmir and Jayadeva.',
      },
      {
        figure: 'drop',
        label: 'The new idea',
        title: 'One mood, held to the end',
        body: 'The Meghadūta has a little over a hundred stanzas, all in one slow metre called mandākrāntā, “she who steps gently”. The lover describes the road, and in every river and city he sees what he misses. We learn the map of a country and the state of one heart at the same time.',
      },
      {
        figure: 'roads',
        label: 'What happened next',
        title: 'Everybody wanted a messenger',
        body: 'Poets after Kālidāsa sent the wind, a swan, a parrot, a bee. In one poem Rāma sends a swan to Sītā. The Meghadūta was translated into Tibetan, and in 1813 into English. In Marathi, poets such as Kusumagraj, B. B. Borkar, Shanta Shelke and Vasant Bapat each gave it their own voice.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 1,
        headline: 'Power stands in the background',
        points: [
          { text: 'It all begins with a master’s order. The yakṣa neglected his duty to Kubera, and a year of exile was the price.', evidence: 'documented' },
          { text: 'Some scholars see in the yakṣa the feelings of officials posted far from home.', evidence: 'debated' },
        ],
      },
      {
        id: 'economic',
        label: 'Travel and trade',
        weight: 2,
        headline: 'The rains brought travellers home',
        points: [
          { text: 'Roads were hard to use in the monsoon, so men who travelled for trade or service tried to be home before it. Rain and separation became one theme in Indian poetry.', evidence: 'documented' },
          { text: 'The cloud’s road passes through Vidiśā and Ujjayinī, both famous trading cities.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Love and society',
        weight: 3,
        headline: 'Whose longing do we hear?',
        points: [
          { text: 'Many poems in the Gāhā Sattasaī speak in a woman’s voice, and they can be teasing, frank or sad.', evidence: 'documented' },
          { text: 'In most Sanskrit lyrics a male poet imagines what a woman feels. In the Meghadūta we never hear the wife herself.', evidence: 'documented' },
          { text: 'How far the village scenes come from villagers, and how far from court poets, is not settled.', evidence: 'debated' },
        ],
      },
      {
        id: 'scientific',
        label: 'Craft and observation',
        weight: 3,
        headline: 'Geography set to music',
        points: [
          { text: 'The first half of the Meghadūta names rivers, hills and cities in a believable order.', evidence: 'documented' },
          { text: 'The poet knows what a cloud is made of: “vapour, light, water and wind”. He also asks how such a thing could carry a message, and answers that lovers do not think so far.', evidence: 'documented' },
          { text: 'Later critics gave a name to the form. In the fourteenth century Viśvanātha describes the khaṇḍakāvya as following only a part of what a great poem has.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 2,
        headline: 'Love songs and prayers share a form',
        points: [
          { text: 'The cloud is told to stop and pray to Śiva at Ujjayinī and on the mountain.', evidence: 'documented' },
          { text: 'Hymns to the gods used the same short form. In the Gītagovinda love poetry and devotion can hardly be separated.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Land and season',
        weight: 3,
        headline: 'Six seasons, six moods',
        points: [
          { text: 'The Ṛtusaṃhāra goes from summer through rains, autumn, early winter and cold to spring, and watches people, animals and plants in each.', evidence: 'documented' },
          { text: 'Tradition gives it to Kālidāsa. Some scholars think it is an early work, and others doubt that it is his.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Prakrit songs that said much in two lines',
        'A monsoon that parted people or brought them home',
        'Listeners with an ear for the smallest shade of feeling',
      ],
      idea: 'Leave out the story. Stay with one feeling, and look at the whole world through it',
      changed: [
        'A family of messenger poems in Sanskrit and many other languages',
        'Rain and longing became partners in Indian song',
        'Translators everywhere found that small poems travel well',
      ],
    },
    timeline: {
      title: 'Short poems with long lives',
      note: 'Dates before the eleventh century are estimates.',
      range: [0, 2050],
      lives: [
        { name: 'Gāhā Sattasaī', from: 50, to: 300, dates: 'c. 1st–3rd c.', note: 'Prakrit verses collected under Hāla’s name' },
        { name: 'Kālidāsa', from: 380, to: 460, dates: 'c. 4th–5th c.', note: 'Meghadūta' },
        { name: 'Amaru', from: 600, to: 750, dates: 'c. 7th–8th c.', note: 'A hundred moments of love' },
        { name: 'Bilhaṇa', from: 1040, to: 1100, dates: 'c. 11th c.', note: 'From Kashmir to the Deccan' },
        { name: 'Jayadeva', from: 1150, to: 1210, dates: 'c. 12th c.', note: 'Gītagovinda' },
      ],
      meanwhile: [
        { year: 499, when: '499', text: 'Āryabhaṭa writes the Āryabhaṭīya' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
        { year: 1813, when: '1813', text: 'H. H. Wilson puts the Meghadūta into English' },
        { year: 1956, when: '1956', text: 'Kusumagraj’s Marathi Meghadūta' },
      ],
    },
    claims: [
      {
        claim: 'Is Rāmagiri really Ramtek?',
        answer: 'Most people today think so. Ramtek lies near Nagpur, has an old tradition about Rāma, and fits the cloud’s path towards the Narmadā. But the old commentators Vallabhadeva and Mallinātha took it to be Citrakūṭa. The poem itself does not settle it.',
        evidence: 'debated',
      },
      {
        claim: 'Did Bilhaṇa write his poem the night before his execution?',
        answer: 'It is a wonderful story, and probably only a story. It says that he loved a princess, was caught, and recited fifty verses on his way to death, each beginning “even now I remember”. The king was so moved that he forgave him. The real Bilhaṇa left Kashmir and became a poet at the Chalukya court. Even his authorship of the fifty verses is not certain.',
        evidence: 'debated',
      },
      {
        claim: 'Is khaṇḍakāvya simply “lyric poetry”?',
        answer: 'Nearly. European critics liked the comparison, and it helps. But the word means “part-poem”, a work smaller than a mahākāvya, and critics did not all agree on what belongs there. Hymns, seasonal poems, messenger poems and hundreds of single verses are often placed together under it for convenience.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Meghadūta', by: 'Kālidāsa', note: 'A little over a hundred stanzas. Several Marathi translations exist.' },
      { name: 'Gāhā Sattasaī', by: 'Collected under the name of Hāla', note: 'Seven hundred Prakrit verses, many from village life.' },
      { name: 'Amaruśataka', by: 'Amaru', note: 'Lovers’ quarrels and reunions, one scene per verse.' },
      { name: 'Ṛtusaṃhāra', by: 'Kālidāsa, by tradition', note: 'The six seasons.' },
      { name: 'Caurapañcāśikā', by: 'Bilhaṇa, by tradition', note: 'Fifty memories, each beginning “even now”.' },
    ],
    sources: [
      { text: 'From Rāmagiri to Daśapura: the cloud’s route as historical geography', href: 'https://www.researchgate.net/publication/342870109_Reconstruction_of_Meghaduta%27s_Journey_from_Ramgiri_to_Dasapura_A_Study_in_Historical_Geograph' },
      { text: 'Herman Tieken on the Meghadūta’s route (Asian Literature and Translation)', href: 'https://orca.cardiff.ac.uk/id/eprint/118183/1/Tieken.pdf' },
      { text: 'Kālidāsa’s works in Sanskrit (Sanskrit Documents)', href: 'https://sanskritdocuments.org/sanskrit/kalidasa/' },
      { text: 'Wikipedia: Meghadūta', href: 'https://en.wikipedia.org/wiki/Meghad%C5%ABta' },
      { text: 'Wilson’s translation of 1813 (bibliography entry)', href: 'https://jacksonbibliography.library.utoronto.ca/book/details/the-megha-duta-or-cloud-messenger-a-poem-in-the-sanscrit-language/1578' },
      { text: 'Wikipedia: Bilhaṇa', href: 'https://en.wikipedia.org/wiki/Bilhana' },
      { text: 'On the Marathi Meghadūtas (Music Fundaaz)', href: 'https://music-fundaaz.blogspot.com/2009/04' },
    ],
  },
  'kavya/katha': {
    hook: 'A story, inside a story, inside another story. That is how the Pañcatantra keeps us listening. Open the boxes one by one, and then find your way back out.',
    story: [
      {
        figure: 'fable',
        label: 'The problem',
        title: 'How do you teach someone who will not listen?',
        body: 'The Pañcatantra opens with a worried king. His three sons run from every lesson, and one day they must rule. Viṣṇuśarman, an old teacher, promises to make them wise in six months. He does it with lions, crows, monkeys and crocodiles.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Storytellers, known and unknown',
        body: 'Viṣṇuśarman may himself be a character, for we know nothing else about him. Guṇāḍhya is said to have written the vast Bṛhatkathā in Paiśācī, a language now lost. Somadeva retold it in Kashmir for Queen Sūryavatī. Daṇḍin and Bāṇa made prose an art for the court. Behind them all stand people who told tales at home.',
      },
      {
        figure: 'names',
        label: 'The new idea',
        title: 'Put one story inside another',
        body: 'A character in trouble says, “Remember what happened to the heron?” The other asks, “What did happen?” and a new story opens. So every tale has a teller, a listener and a reason. The verse at the end is easy to remember, and prose carries us along in between.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'The jackals learn Persian and Arabic',
        body: 'In the sixth century the physician Burzōy put the tales into Middle Persian. From there came Syriac, and around 750 Ibn al-Muqaffaʿ’s Arabic Kalīla wa-Dimna, named after our jackals Karaṭaka and Damanaka. Hebrew, Latin, German and Italian followed, and in 1570 Thomas North’s English.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'Politics with a tail and paws',
        points: [
          { text: 'The five books deal with splitting friends, winning friends, war and peace, losing what one has gained, and acting in haste.', evidence: 'documented' },
          { text: 'The text bows to the masters of statecraft at the start, Cāṇakya among them.', evidence: 'documented' },
          { text: 'A lion can be called a fool where a king cannot. Animals probably made plain speech safer.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and wealth',
        weight: 3,
        headline: 'Merchants are everywhere',
        points: [
          { text: 'The first book begins with a merchant on the road, whose bull is left behind in the forest. Many tales are about money, partners and deposits.', evidence: 'documented' },
          { text: 'Tales moved along the same roads as goods and pilgrims. How each one travelled is hard to trace.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Small people, big wits',
        points: [
          { text: 'In story after story the weak win by thinking: a hare drowns a lion, and a crow defeats a snake.', evidence: 'documented' },
          { text: 'Many tales also mock women and show them as faithless. Those are the prejudices of their time, and worth talking about when we tell the stories today.', evidence: 'documented' },
          { text: 'Daśakumāracarita shows gamblers, thieves and courtesans that grand poetry prefers to leave out.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Craft and teaching',
        weight: 2,
        headline: 'A teaching method that works',
        points: [
          { text: 'Critics separated kathā, an invented tale, from ākhyāyikā, a tale based on real events. Daṇḍin thought that the two were really one kind.', evidence: 'documented' },
          { text: 'The Hitopadeśa, written by Nārāyaṇa from Pañcatantra material and other books, became a first reader for students of Sanskrit.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 1,
        headline: 'Many faiths, one stock of tales',
        points: [
          { text: 'Some of the same animal stories appear in the Buddhist Jātakas, the heron and the crab among them.', evidence: 'documented' },
          { text: 'Jain monks copied, retold and carefully edited the Pañcatantra. Pūrṇabhadra’s version is dated 1199.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'A tale at home everywhere',
        points: [
          { text: 'The Pañcatantra is set in a southern city called Mahilāropya. Where it was really written is unknown.', evidence: 'debated' },
          { text: 'Guṇāḍhya is linked by legend with the Sātavāhana court at Pratiṣṭhāna, today’s Paithan on the Godāvarī.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Princes who had to learn how power works',
        'A huge stock of tales told at home and on the road',
        'Prose that readers wanted to enjoy, not only to use',
      ],
      idea: 'Hide the lesson in a story, and hide that story in another',
      changed: [
        'Our animal tales reached Persia, Arabia and Europe',
        'Frame stories became a way of writing across Asia',
        'Generations of children took their first steps in Sanskrit with a crow and a jackal',
      ],
    },
    timeline: {
      title: 'The journey of the tales',
      note: 'The date of the first Pañcatantra is not known. The usual estimate is about 300 CE, with a wide margin.',
      range: [0, 1900],
      lives: [
        { name: 'Pañcatantra', from: 200, to: 500, dates: 'c. 3rd–5th c.', note: 'The Sanskrit original, now lost in its first form' },
        { name: 'Daṇḍin', from: 660, to: 720, dates: 'c. 7th–8th c.', note: 'Daśakumāracarita' },
        { name: 'Bāṇa', from: 600, to: 660, dates: '7th c.', note: 'Harṣacarita and Kādambarī' },
        { name: 'Somadeva', from: 1035, to: 1085, dates: '11th c.', note: 'Kathāsaritsāgara, the ocean of story' },
      ],
      meanwhile: [
        { year: 570, when: '6th c.', text: 'Burzōy’s Middle Persian version' },
        { year: 750, when: 'c. 750', text: 'Kalīla wa-Dimna in Arabic' },
        { year: 1270, when: 'c. 1270', text: 'John of Capua’s Latin version' },
        { year: 1570, when: '1570', text: 'Thomas North’s English version' },
      ],
    },
    claims: [
      {
        claim: 'Is it the most translated book of India?',
        answer: 'It is often called that, and few Indian books have travelled so far. One scholar counted more than two hundred versions in over fifty languages. But nobody has a full and fair count for the Gītā, for instance. It is safer to say that it is among the most widely translated.',
        evidence: 'debated',
      },
      {
        claim: 'Did Aesop borrow from India, or India from Aesop?',
        answer: 'Some fables are shared, and scholars have argued in both directions for two centuries. Greek fables were being told several hundred years before our Pañcatantra, but Indian tales are old too. Most likely stories went both ways, and some grew up separately.',
        evidence: 'debated',
      },
      {
        claim: 'Are these stories for children?',
        answer: 'We give them to children today, but the first listeners were princes learning to rule. The tales do not always reward goodness. In the first book the schemer wins. They teach us how the world works, which is not the same as how it should be.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Pañcatantra', by: 'Attributed to Viṣṇuśarman', note: 'Five books of tales within tales.' },
      { name: 'Hitopadeśa', by: 'Nārāyaṇa', note: 'Shorter and simpler. A good place to begin Sanskrit.' },
      { name: 'Kathāsaritsāgara', by: 'Somadeva', note: 'Kings, thieves, vampires and voyages, all in verse.' },
      { name: 'Daśakumāracarita', by: 'Daṇḍin', note: 'Adventures of ten young men.' },
      { name: 'Kādambarī', by: 'Bāṇa', note: 'A love story across several births. His son finished it.' },
    ],
    sources: [
      { text: 'Encyclopaedia Iranica: Kalīla wa Demna', href: 'https://iranicaonline.org/articles/kalila-demna-i' },
      { text: 'Encyclopedia.com: Pañcatantra', href: 'https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/pancatantra' },
      { text: 'Ryder’s English Pañcatantra (Frances Pritchett, Columbia)', href: 'https://franpritchett.com/00litlinks/panchatantra_ryder/index.html' },
      { text: 'The crane, the crab and the fish: parallel tales (D. L. Ashliman)', href: 'https://sites.pitt.edu/~dash/type0231.html' },
      { text: 'Wikipedia: Borzuya', href: 'https://en.wikipedia.org/wiki/Borzuya' },
      { text: 'Wikipedia: Kathāsaritsāgara', href: 'https://en.wikipedia.org/wiki/Kathasaritsagara' },
      { text: 'Pañcopākhyāna: a medieval Marathi Pañcatantra (Translation Today)', href: 'https://www.ntm.org.in/download/ttvol/volume13-2/article6.pdf' },
    ],
  },
  'kavya-poets': {
    hook: 'We do not know where Kālidāsa was born, or when. But people remembered him as “the lamp”, for one line of verse. Meet five poets who are known by a single picture.',
    story: [
      {
        figure: 'sealed',
        label: 'The problem',
        title: 'Great poems, missing poets',
        body: 'Sanskrit poets wrote about gods, kings and lovers, and seldom about themselves. So legends filled the gap. Kālidāsa became a simpleton blessed by the goddess Kālī. These stories tell us how much people loved the poet, but not who he was.',
      },
      {
        figure: 'court',
        label: 'The people',
        title: 'At court, on the road and at home',
        body: 'Bāṇa is the happy exception. He tells us that he lost his parents young, wandered with actors, singers and gamblers, and was then called to King Harṣa’s court. Others served kings from Kashmir to Bengal. Women wrote too: Vijjakā and Śīlābhaṭṭārikā are quoted in the anthologies, and Queen Gaṅgādevī wrote of her husband’s campaign.',
      },
      {
        figure: 'pen',
        label: 'The new idea',
        title: 'A voice of one’s own',
        body: 'They shared the same metres, the same stories and the same seasons. That is just why a personal voice mattered so much. Critics could tell a poet by the way of comparing, by depth of meaning or by the music of the words. An old verse gives each one a prize.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Copied, collected and found again',
        body: 'Readers kept their favourite verses in anthologies, and many poets survive only there. Commentators such as Mallinātha explained the great works line by line. Whole works could still vanish. The plays credited to Bhāsa came to light again only in 1912.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and courts',
        weight: 3,
        headline: 'A poet needed a king, and a king a poet',
        points: [
          { text: 'Bāṇa wrote a life of his patron, Harṣa. Bilhaṇa did the same for the Chalukya king Vikramāditya VI.', evidence: 'documented' },
          { text: 'By 634 a poet at Aihole in Karnataka was boasting that his fame equalled that of Kālidāsa and Bhāravi.', evidence: 'documented' },
          { text: 'Tradition puts Kālidāsa at the court of a King Vikramāditya. Many scholars think of the Guptas, but there is no direct proof.', evidence: 'debated' },
        ],
      },
      {
        id: 'economic',
        label: 'Gifts and livelihood',
        weight: 2,
        headline: 'Living by verse',
        points: [
          { text: 'Poets hoped for gold, land and honours, and many verses praise a generous patron or tease a mean one.', evidence: 'documented' },
          { text: 'Those without a court have left few traces, so our list of “great poets” leans towards those whom kings paid.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Who got to be a poet?',
        points: [
          { text: 'Most known poets were men with a Sanskrit education, and most of those were Brahmins.', evidence: 'documented' },
          { text: 'Rājaśekhara, around 900, wrote that women can be poets just as men can, because talent belongs to the self and not to the sex.', evidence: 'documented' },
          { text: 'Śūdraka’s play brings gamblers, servants and a burglar on stage. We hear ordinary people, but through a learned pen.', evidence: 'inferred' },
        ],
      },
      {
        id: 'scientific',
        label: 'Learning and craft',
        weight: 3,
        headline: 'Talent, reading and practice',
        points: [
          { text: 'Daṇḍin names what makes a poet: natural gift, wide learning and steady practice.', evidence: 'documented' },
          { text: 'A poet had to know grammar, metre, drama, law, love, elephants and horses. Critics did catch mistakes.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 2,
        headline: 'Sarasvatī’s children',
        points: [
          { text: 'Poems begin with a blessing or a bow to a deity. Kālidāsa bows to Pārvatī and Śiva, joined like word and meaning.', evidence: 'documented' },
          { text: 'Jayadeva’s songs moved from the court to the temple, and are still sung in worship at Puri.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'A whole country of poets',
        points: [
          { text: 'Bāṇa lived in the north, Daṇḍin at Kāñcī in the south, Māgha in the west and Jayadeva in the east. One language joined them.', evidence: 'documented' },
          { text: 'Bhavabhūti says that his family came from Padmapura in Vidarbha.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Courts that competed for the best poets',
        'Old stories that everyone already knew',
        'Critics and listeners with sharp ears',
      ],
      idea: 'When everyone tells the same story, the voice makes the poet',
      changed: [
        'Poets were named and compared, and their verses collected',
        'Kālidāsa’s balance and Bāṇa’s richness became two models for later writers',
        'Songs by Jayadeva passed into temples, dance and music',
      ],
    },
    timeline: {
      title: 'The poets of this section',
      note: 'Most dates are estimates, and Bhāsa’s is the least certain.',
      range: [100, 1300],
      lives: [
        { name: 'Bhāsa', from: 200, to: 350, dates: 'c. 3rd–4th c.', note: 'Early dramatist' },
        { name: 'Kālidāsa', from: 380, to: 460, dates: 'c. 4th–5th c.', note: 'Plays, epics, Meghadūta' },
        { name: 'Bhāravi', from: 520, to: 600, dates: 'c. 6th c.', note: 'Kirātārjunīya' },
        { name: 'Bāṇabhaṭṭa', from: 600, to: 660, dates: '7th c.', note: 'Kādambarī, Harṣacarita' },
        { name: 'Daṇḍin', from: 660, to: 720, dates: 'c. 7th–8th c.', note: 'Prose tales and poetics' },
        { name: 'Bhavabhūti', from: 690, to: 750, dates: 'c. 8th c.', note: 'Uttararāmacarita' },
        { name: 'Śrīharṣa', from: 1130, to: 1190, dates: '12th c.', note: 'Naiṣadhīyacarita' },
        { name: 'Jayadeva', from: 1150, to: 1210, dates: '12th c.', note: 'Gītagovinda' },
      ],
      meanwhile: [
        { year: 473, when: '473', text: 'Mandasor inscription, with echoes of Kālidāsa' },
        { year: 634, when: '634', text: 'Aihole inscription names Kālidāsa and Bhāravi' },
        { year: 900, when: 'c. 900', text: 'Rājaśekhara writes on the life and training of poets' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
      ],
    },
    claims: [
      {
        claim: 'Was Kālidāsa really a fool who became a genius overnight?',
        answer: 'The story is told all over India: he was cutting the branch he sat on, was tricked into marrying a learned princess, and was blessed by Kālī. It is a legend, and quite a late one. His poems show long study of grammar, scripture, drama and nature.',
        evidence: 'debated',
      },
      {
        claim: 'Who was the greatest?',
        answer: 'A famous verse says: “Simile is Kālidāsa’s, weight of meaning Bhāravi’s, grace of words Daṇḍin’s, and Māgha has all three.” It is a lively old argument, not a verdict. Other versions of the verse give a different name for grace of words, and most readers have simply loved Kālidāsa best.',
        evidence: 'debated',
      },
      {
        claim: 'Were there no women poets in Sanskrit?',
        answer: 'There were. Verses by Vijjakā, Śīlābhaṭṭārikā and others are quoted in the medieval anthologies. In the fourteenth century Gaṅgādevī wrote a whole poem about her husband’s conquest of Madurai. Much has been lost, and only a handful of verses remain from most of them.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Raghuvaṃśa', by: 'Kālidāsa', note: 'The best place to meet his similes.' },
      { name: 'Harṣacarita', by: 'Bāṇabhaṭṭa', note: 'The first chapters tell of his own life.' },
      { name: 'Kāvyamīmāṃsā', by: 'Rājaśekhara', note: 'A lively guide to the training and daily life of a poet.' },
      { name: 'Subhāṣitaratnakoṣa', by: 'Collected by Vidyākara', note: 'An eleventh-century anthology with verses by many forgotten poets.' },
      { name: 'Madhurāvijaya', by: 'Gaṅgādevī', note: 'A queen’s account of a war in the south.' },
    ],
    sources: [
      { text: 'Encyclopedia.com: Kālidāsa', href: 'https://encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/kalidasa' },
      { text: 'Wikipedia: Kālidāsa, with the inscription evidence', href: 'https://en.wikipedia.org/wiki/Kalidasa' },
      { text: 'Wikipedia: Vijjakā', href: 'https://en.wikipedia.org/wiki/Vijja' },
      { text: 'A story for a verse: Vijjikā (Prekshaa)', href: 'https://www.prekshaa.in/node/7914' },
      { text: 'Wikipedia: Śīlābhaṭṭārikā', href: 'https://en.wikipedia.org/wiki/Shilabhattarika' },
      { text: 'Wikipedia: Gaṅgādevī', href: 'https://en.wikipedia.org/wiki/Gangadevi' },
      { text: 'Women poets in Sanskrit (Triveni Journal)', href: 'https://www.wisdomlib.org/history/compilation/triveni-journal/d/doc71234.html' },
    ],
  },
  'kavya-poets/kalidasa': {
    hook: 'Kālidāsa took an old story that everyone knew and changed only a few things: a bee, a ring, a curse, a fish. See the same five moments in the Mahābhārata and in his play.',
    story: [
      {
        figure: 'sealed',
        label: 'The problem',
        title: 'A name, seven works and nothing else',
        body: 'He names himself in the prologues of his plays and stops there. No birthplace, no parents, no dates. Ujjain, Kashmir, Vidarbha and Bengal have all claimed him. What we can say with some safety comes from inscriptions, which show that he was already famous by 634.',
      },
      {
        figure: 'court',
        label: 'The people',
        title: 'A shy poet among giants',
        body: 'In his first play he asks why anyone should watch a new poet when there is Bhāsa. His answer is that everything old is not good, and everything new is not bad. His listeners were probably at a Gupta court of the fourth or fifth century, though he never names his king.',
      },
      {
        figure: 'scales',
        label: 'The new idea',
        title: 'Leave a little unsaid',
        body: 'Others pile up ornaments. He finds one comparison that fits exactly, and stops. When Śakuntalā leaves the forest, a fawn holds on to her dress and the creepers shed their leaves like tears. We are not told how sad it is. We simply see it.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'From palm leaf to Goethe',
        body: 'Later poets imitated him and commentators explained him. In 1789 William Jones published Śakuntalā in English. Georg Forster turned that into German, and Goethe praised it in a famous short poem. In 1880 she sang in Marathi, in Kirloskar’s Saṅgīt Śākuntal.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'He praises kings, and shows them failing',
        points: [
          { text: 'The Raghuvaṃśa gives us ideal rulers. It ends with Agnivarṇa, who puts his foot out of a window for his people to see because he is too busy with pleasure to come out.', evidence: 'documented' },
          { text: 'Many scholars place him under the Guptas, perhaps Candragupta II, who used the title Vikramāditya. There is no direct proof.', evidence: 'debated' },
          { text: 'The curse makes the king innocent. A court poet may have wished to protect a royal hero.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and wealth',
        weight: 1,
        headline: 'A rich age in the background',
        points: [
          { text: 'He describes busy city streets, jewels and imported silk, “cloth from China”, as familiar things.', evidence: 'documented' },
          { text: 'In Śakuntalā the king refuses to seize the goods of a merchant lost at sea, and waits to see if there is an heir.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'What happened to her voice?',
        points: [
          { text: 'The Śakuntalā of the epic bargains and argues. The Śakuntalā of the play is gentler, though in court she does call the king a cheat.', evidence: 'documented' },
          { text: 'Some modern readers see here a change in the ideal of womanhood. Romila Thapar has written a whole book on it.', evidence: 'debated' },
          { text: 'The fisherman and the policemen speak their own Prakrit, and the police take a share of his reward for drink.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Craft and observation',
        weight: 3,
        headline: 'A poet who looks closely',
        points: [
          { text: 'Mountains seen from a flying chariot, a deer looking back as it runs, clouds over a river: his pictures come from careful watching.', evidence: 'documented' },
          { text: 'He gives each mood its own metre. The Meghadūta uses only one, slow and swaying.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 2,
        headline: 'Śiva at the threshold',
        points: [
          { text: 'All three plays begin with a prayer to Śiva, and Kumārasambhava tells of his marriage to Pārvatī.', evidence: 'documented' },
          { text: 'He honours other gods too. In the Raghuvaṃśa the gods praise Viṣṇu at length.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Land and nature',
        weight: 3,
        headline: 'Forest and city',
        points: [
          { text: 'He writes about the Himalaya and about Ujjain with special love. Many think he lived in Ujjain for a time.', evidence: 'inferred' },
          { text: 'Trees, deer and creepers are almost members of the family. Kaṇva asks the trees for leave before his daughter goes.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Old epics full of stories waiting to be told afresh',
        'A learned court that loved plays and poems',
        'Great poets before him, and a wish to be different',
      ],
      idea: 'Change a few things in an old tale, choose the exact image, and trust the listener',
      changed: [
        'He became the measure for every later Sanskrit poet',
        'The ring and the curse are now part of the story for most Indians',
        'Europe began to take Indian literature seriously',
      ],
    },
    timeline: {
      title: 'Kālidāsa through time',
      note: 'His dates are an estimate. The inscriptions and the translations are dated.',
      range: [100, 2000],
      lives: [
        { name: 'Bhāsa', from: 200, to: 350, dates: 'c. 3rd–4th c.', note: 'Kālidāsa names him as a famous elder' },
        { name: 'Kālidāsa', from: 380, to: 460, dates: 'c. 4th–5th c.', note: 'Three plays, two epics and the Meghadūta' },
        { name: 'Bāṇabhaṭṭa', from: 600, to: 660, dates: '7th c.', note: 'Praises his verses as sweet as honey-filled blossoms' },
        { name: 'Mallinātha', from: 1350, to: 1450, dates: 'c. 14th–15th c.', note: 'The best-loved commentary on his poems' },
      ],
      meanwhile: [
        { year: 473, when: '473', text: 'Mandasor inscription seems to echo his verses' },
        { year: 634, when: '634', text: 'Aihole inscription names him' },
        { year: 1789, when: '1789', text: 'William Jones’s Śakuntalā in English' },
        { year: 1880, when: '1880', text: 'Saṅgīt Śākuntal on the Marathi stage' },
      ],
    },
    claims: [
      {
        claim: 'Was Kālidāsa from Maharashtra?',
        answer: 'Nobody knows. His Meghadūta begins on Rāmagiri, usually taken as Ramtek near Nagpur, and a lost work of his is said to have dealt with Kuntala in the Deccan. From this some scholars conclude that he visited or served the Vākāṭaka court of Vidarbha. Ujjain has at least as good a claim.',
        evidence: 'debated',
      },
      {
        claim: 'Did he write exactly seven works?',
        answer: 'Six are accepted by almost everyone: three plays, two epics and the Meghadūta. The seventh, Ṛtusaṃhāra, is disputed. Dozens of other works carry his name, and there may have been later poets called Kālidāsa. Many also think that he wrote only the first eight cantos of Kumārasambhava.',
        evidence: 'debated',
      },
      {
        claim: 'Is he “the Shakespeare of India”?',
        answer: 'William Jones used this comparison to introduce him to English readers, and it stuck. It tells us how highly he is regarded. But the two are very different, and Kālidāsa lived about eleven hundred years earlier.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Abhijñānaśākuntala', by: 'Kālidāsa', note: 'Begin here. The fourth act, her farewell, is the best loved.' },
      { name: 'Meghadūta', by: 'Kālidāsa', note: 'A cloud, a map and a message.' },
      { name: 'Raghuvaṃśa', by: 'Kālidāsa', note: 'Rāma’s family, from noble beginnings to a sorry end.' },
      { name: 'Kumārasambhava', by: 'Kālidāsa', note: 'Pārvatī wins Śiva by her own effort.' },
      { name: 'Vikramorvaśīya and Mālavikāgnimitra', by: 'Kālidāsa', note: 'A king and a nymph; a king and a dancer.' },
    ],
    sources: [
      { text: 'Encyclopedia.com: Kālidāsa', href: 'https://encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/kalidasa' },
      { text: 'Wikipedia: Kālidāsa', href: 'https://en.wikipedia.org/wiki/Kalidasa' },
      { text: 'Wikipedia: Shakuntala (play)', href: 'https://en.wikipedia.org/wiki/Shakuntala_(play)' },
      { text: 'Śakuntalā from Vyāsa to Kālidāsa (Aarti Johri)', href: 'https://medium.com/@aarti.johri/the-unfolding-of-shakuntala-from-vyasa-to-kalidasa-3eeda3c8a427' },
      { text: 'Abhijñānaśākuntala, course notes (NIOS)', href: 'https://www.nios.ac.in/media/documents/385-Natyakala/English/Th/Ch-10.pdf' },
      { text: 'Kālidāsa’s works in Sanskrit (Sanskrit Documents)', href: 'https://sanskritdocuments.org/sanskrit/kalidasa/' },
    ],
  },
  'kavya-poets/dramatists': {
    hook: 'A casket of jewels passes from a courtesan to a poor man, a burglar, a maid, a child and a judge. Follow it, and you have followed the whole of the Mṛcchakaṭika, the liveliest play in Sanskrit.',
    story: [
      {
        figure: 'stage',
        label: 'The problem',
        title: 'Rules for everything, and still something new?',
        body: 'The Nāṭyaśāstra told playwrights how to open a play, which hero suits which plot and how it should end. The stories were mostly old. Under so many rules, a dramatist had to find room to surprise us.',
      },
      {
        figure: 'masks',
        label: 'The people',
        title: 'Four writers, four temperaments',
        body: 'Bhāsa is brief and bold. Śūdraka fills the street with gamblers, policemen and a burglar who loves his art. Viśākhadatta gives us spies and forged letters. Bhavabhūti goes straight for the heart. King Harṣa wrote plays too, among them one about a prince who offers his own body to save a serpent.',
      },
      {
        figure: 'charm',
        label: 'The new idea',
        title: 'Let one small thing carry the play',
        body: 'A casket, a signet ring, a dream, a set of painted pictures. Around such an object these writers build a whole plot. In the Uttararāmacarita Rāma looks at paintings of his exile with Sītā beside him, and does not know that he will lose her that same day.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Lost, found and staged again',
        body: 'The plays credited to Bhāsa were known only by name until Ganapati Sastri announced thirteen of them in 1912. The clay cart has rolled a long way: to Paris, London and New York, and into Marathi, where Deval’s Mṛcchakaṭik became a favourite of the musical stage.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'Power, seen from close by',
        points: [
          { text: 'Mudrārākṣasa shows how a new dynasty wins over its best enemy. No battle is fought on stage.', evidence: 'documented' },
          { text: 'In Mṛcchakaṭika the king’s brother-in-law does as he likes, until a revolt ends his good fortune.', evidence: 'documented' },
          { text: 'Harṣa ruled a large kingdom in the seventh century, and three plays bear his name. Some have wondered if his court poets helped.', evidence: 'debated' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and wealth',
        weight: 3,
        headline: 'Money makes the plot move',
        points: [
          { text: 'Cārudatta is from a family of merchants. He says that poverty hurts most when friends begin to stay away.', evidence: 'documented' },
          { text: 'A gambler runs from his creditors, and a maid’s freedom has a price. We learn what debt meant in a city.', evidence: 'documented' },
          { text: 'In Mudrārākṣasa the bravest man is a jeweller, Candanadāsa, who would rather die than betray a friend.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'People from every street',
        points: [
          { text: 'A courtesan becomes a lawful wife, and a masseur who gambled becomes a monk and saves her life.', evidence: 'documented' },
          { text: 'Two executioners refuse to be despised. The ones to be despised, they say, are those who harm a good man.', evidence: 'documented' },
          { text: 'Bhavabhūti’s Rāma obeys public opinion and suffers for it. The play lets us ask if he was right.', evidence: 'inferred' },
        ],
      },
      {
        id: 'scientific',
        label: 'Craft of theatre',
        weight: 2,
        headline: 'Clever stagecraft',
        points: [
          { text: 'Bhāsa breaks rules. He lets a hero die on stage in Ūrubhaṅga.', evidence: 'documented' },
          { text: 'In the third act of Uttararāmacarita Sītā is on stage, but Rāma cannot see her. She hears how he grieves.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 1,
        headline: 'Many paths on one stage',
        points: [
          { text: 'Mṛcchakaṭika opens with Śiva in meditation, and its rescuer is a Buddhist monk.', evidence: 'documented' },
          { text: 'Harṣa’s Nāgānanda has a Buddhist hero and also honours the goddess Gaurī.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Ujjain, Pāṭaliputra and Vidarbha',
        points: [
          { text: 'The clay cart rolls through the streets of Ujjain. The spies of Mudrārākṣasa work in Pāṭaliputra.', evidence: 'documented' },
          { text: 'Bhavabhūti says that his family came from Padmapura, often placed in the Gondia area of Vidarbha.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Strict rules of drama and well-worn stories',
        'Audiences that ranged from kings to the city crowd',
        'Cities full of traders, officials and tricksters',
      ],
      idea: 'Keep the frame, and fill it with people whom we could meet on the street',
      changed: [
        'Politics, crime and city life found a place in high literature',
        'Bhavabhūti made grief itself the subject of a play',
        'Theatres in India and abroad still perform them',
      ],
    },
    timeline: {
      title: 'Playwrights after and before Kālidāsa',
      note: 'Bhavabhūti’s and Harṣa’s dates are fairly safe. The others are estimates and still debated.',
      range: [100, 2000],
      lives: [
        { name: 'Bhāsa', from: 200, to: 350, dates: 'c. 3rd–4th c.', note: 'Svapnavāsavadatta' },
        { name: 'Śūdraka', from: 300, to: 600, dates: 'between c. 3rd and 6th c.', note: 'Mṛcchakaṭika' },
        { name: 'Viśākhadatta', from: 400, to: 850, dates: 'c. 5th–9th c., disputed', note: 'Mudrārākṣasa' },
        { name: 'Harṣa', from: 606, to: 647, dates: 'reigned 606–647', note: 'Ratnāvalī, Nāgānanda' },
        { name: 'Bhavabhūti', from: 690, to: 750, dates: 'c. 8th c.', note: 'Uttararāmacarita' },
      ],
      meanwhile: [
        { year: 640, when: 'c. 640', text: 'Xuanzang visits Harṣa’s court' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
        { year: 1912, when: '1912', text: 'Thirteen “Bhāsa” plays announced in Kerala' },
      ],
    },
    claims: [
      {
        claim: 'Did King Śūdraka write Mṛcchakaṭika?',
        answer: 'The prologue says so. It also says that he lived a hundred years and ten days and then entered the fire, which he can hardly have written himself. So we do not know who the author was. The first four acts closely follow Cārudatta, a play credited to Bhāsa.',
        evidence: 'debated',
      },
      {
        claim: 'Are the thirteen plays really Bhāsa’s?',
        answer: 'Kālidāsa and Bāṇa praise Bhāsa, and an old critic mentions his Svapnavāsavadatta by name. The Kerala manuscripts do not name any author. Many scholars accept at least some of the plays as his. Others think that they were adapted for the stage in Kerala.',
        evidence: 'debated',
      },
      {
        claim: 'Is Uttararāmacarita a tragedy?',
        answer: 'It has the saddest scenes in Sanskrit drama, but not a tragic end. Bhavabhūti changes the epic: after a play within the play, Sītā is accepted by the people, and the family is together again.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Mṛcchakaṭika', by: 'Śūdraka', note: 'The best Sanskrit play to begin with, after Śakuntalā.' },
      { name: 'Svapnavāsavadatta', by: 'Bhāsa', note: 'A king thinks that his queen is dead. She sees him dreaming of her.' },
      { name: 'Mudrārākṣasa', by: 'Viśākhadatta', note: 'A ring, a letter and a perfect trap.' },
      { name: 'Uttararāmacarita', by: 'Bhavabhūti', note: 'Rāma after he has sent Sītā away.' },
      { name: 'Nāgānanda', by: 'Harṣa', note: 'A prince gives himself to save a serpent.' },
    ],
    sources: [
      { text: 'Wikipedia: Mṛcchakaṭika', href: 'https://en.wikipedia.org/wiki/M%E1%B9%9Bcchakatika' },
      { text: 'Śūdraka: Mṛcchakaṭika (INFLIBNET)', href: 'https://ebooks.inflibnet.ac.in/engp09/chapter/sudraka-mrichhakatika' },
      { text: 'Bhāsa: a critical and historical study (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/bhasa-critical-and-historical-study/d/doc1473548.html' },
      { text: 'Wikipedia: Svapnavāsavadatta', href: 'https://en.wikipedia.org/wiki/Svapnavasavadattam' },
      { text: 'Mudrārākṣasa: a literary study (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/mudrarakshasa-literary-study/d/doc1196456.html' },
      { text: 'Mālatīmādhava: on Bhavabhūti’s life and date (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/malatimadhava-study/d/doc628877.html' },
      { text: 'Sahapedia: Bhāsa', href: 'https://www.sahapedia.org/index.php/bhasa' },
    ],
  },
  'kavya-poets/bana': {
    hook: 'Most Sanskrit poets tell us nothing about themselves. Bāṇa gives us a list of his friends: a goldsmith, a snake doctor, a gambler, a Jain monk, a dancer. Meet the company he kept.',
    story: [
      {
        figure: 'limbs',
        label: 'The problem',
        title: 'An orphan at fourteen',
        body: 'Bāṇa was born into a learned Brahmin family in the village of Prītikūṭa. His mother died when he was small, and his father when he was about fourteen. He had money, no one to stop him, and a great wish to see the world. So he left.',
      },
      {
        figure: 'roads',
        label: 'The people',
        title: 'The road was his second school',
        body: 'For years he wandered with poets, musicians, craftsmen, healers, monks and gamblers. He saw royal courts, places of learning and gatherings of clever men. He says honestly that people laughed at him for it. Then he came home, a wiser man.',
      },
      {
        figure: 'garland',
        label: 'The new idea',
        title: 'A sentence as long as a garland',
        body: 'Poets wrote in verse. Bāṇa showed that prose could be just as beautiful. One of his sentences may run for a page: picture upon picture, word play upon word play, and at the very end the verb that holds it all together. Then, suddenly, comes a sentence of three words.',
      },
      {
        figure: 'lineage',
        label: 'What happened next',
        title: 'A son finishes the story',
        body: 'Bāṇa died with Kādambarī half told. His son completed it, and says that he did so because good people were sad that it had been left unfinished. In Marathi and Kannada the name of the book became the word for a novel.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'A summons from the emperor',
        points: [
          { text: 'Harṣa ruled much of north India from 606 to 647. He had heard bad reports about Bāṇa, and at first he received him coldly.', evidence: 'documented' },
          { text: 'Bāṇa answered with dignity, and soon had the king’s trust. The Harṣacarita stops early in the reign, and nobody knows why.', evidence: 'documented' },
          { text: 'It is praise written for a patron, so historians use it with care and compare it with inscriptions and with Xuanzang.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and livelihood',
        weight: 2,
        headline: 'An army on the move',
        points: [
          { text: 'He describes the camp breaking up at dawn, and villagers whose crops are trampled as the army passes.', evidence: 'documented' },
          { text: 'His family had enough wealth for him to travel for years. Few poets could have done that.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Friends from every rank',
        points: [
          { text: 'His list includes two half-brothers whose mother was of a lower caste, women artists and people of many trades.', evidence: 'documented' },
          { text: 'He condemns widow burning in Kādambarī, and calls it a useless act of ignorance.', evidence: 'documented' },
          { text: 'He also tells how Harṣa’s mother entered the fire before her husband died, and how Harṣa saved his sister from it.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Craft of prose',
        weight: 3,
        headline: 'Prose, the poet’s touchstone',
        points: [
          { text: 'An old saying calls prose the touchstone of poets, because no metre is there to help.', evidence: 'documented' },
          { text: 'He describes the parrot, the hunters and the forest like someone who has looked for a long time.', evidence: 'inferred' },
          { text: 'Not everybody was charmed. The nineteenth-century scholar Weber compared his prose to an Indian forest where the traveller must cut his own path.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 2,
        headline: 'Śiva, the Buddha and many teachers',
        points: [
          { text: 'Bāṇa was devoted to Śiva. In the Harṣacarita he also describes a forest hermitage of the Buddhist Divākaramitra, where people of many schools study side by side.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 1,
        headline: 'A village by the Śoṇa',
        points: [
          { text: 'He places his village near the river Śoṇa, in today’s Bihar. The exact spot is not agreed.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Verse had all the honour, and prose very little',
        'A youth spent among people of every kind',
        'A king who wanted to be remembered',
      ],
      idea: 'Write prose with all the riches of poetry, and put yourself into it',
      changed: [
        'Historians got a rare eyewitness of the seventh century',
        'Later writers had to measure their prose against his',
        '“Kādambarī” became a word for the novel',
      ],
    },
    timeline: {
      title: 'Bāṇa’s century and after',
      note: 'Harṣa’s dates are known. Bāṇa’s are worked out from them.',
      range: [380, 1300],
      lives: [
        { name: 'Kālidāsa', from: 380, to: 460, dates: 'c. 4th–5th c.', note: 'Bāṇa praises his verses' },
        { name: 'Subandhu', from: 550, to: 620, dates: 'c. 6th–7th c.', note: 'Vāsavadattā, a romance in prose full of puns' },
        { name: 'Harṣa', from: 606, to: 647, dates: 'reigned 606–647', note: 'Bāṇa’s patron, and a playwright' },
        { name: 'Bāṇabhaṭṭa', from: 600, to: 660, dates: '7th c.', note: 'Harṣacarita, then Kādambarī' },
        { name: 'Daṇḍin', from: 660, to: 720, dates: 'c. 7th–8th c.', note: 'The other master of prose' },
      ],
      meanwhile: [
        { year: 499, when: '499', text: 'Āryabhaṭa writes the Āryabhaṭīya' },
        { year: 634, when: '634', text: 'Aihole inscription: Pulakeśin II of the Deccan halted Harṣa' },
        { year: 640, when: 'c. 640', text: 'Xuanzang at Harṣa’s court' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
      ],
    },
    claims: [
      {
        claim: 'Is Kādambarī the first novel in the world?',
        answer: 'It is a long work of prose fiction with characters whom we get to know, so some do call it one of the earliest novels. But Greek and Latin prose romances are older, and so is Subandhu’s Vāsavadattā. “One of the early novels” is a fair way to put it.',
        evidence: 'debated',
      },
      {
        claim: 'Is the Harṣacarita real history?',
        answer: 'Partly. Harṣa, his sister Rājyaśrī and his murdered brother are historical, and inscriptions bear out the main events. But the book praises its king, includes omens and curses, and leaves much out. It is a poem in prose that has history in it.',
        evidence: 'documented',
      },
      {
        claim: 'What does “the world is Bāṇa’s leftovers” mean?',
        answer: 'It is a compliment: he has tasted every subject, and other poets eat what remains. Of course it is an exaggeration. But his descriptions do run from palaces to a parrot’s nest.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Kādambarī', by: 'Bāṇabhaṭṭa and his son', note: 'A parrot tells a king a tale of love over several births.' },
      { name: 'Harṣacarita', by: 'Bāṇabhaṭṭa', note: 'His own youth, and then the early years of Harṣa.' },
      { name: 'Vāsavadattā', by: 'Subandhu', note: 'A romance written before Bāṇa’s, with a pun at every step.' },
      { name: 'Si-yu-ki', by: 'Xuanzang', note: 'What a Chinese pilgrim saw in the same India.' },
    ],
    sources: [
      { text: 'Harṣacarita, chapter 1, in English (Cowell and Thomas, 1897)', href: 'https://franpritchett.com/00litlinks/harshacharita/chapter01.htm' },
      { text: 'K. Krishnamoorthy: Bāṇabhaṭṭa (Sahitya Akademi)', href: 'https://sahitya-akademi.gov.in/pdf/Banabhatta.pdf' },
      { text: 'Harṣacarita and life in Harṣa’s time (Live History India)', href: 'https://www.livehistoryindia.com/story/people/harshacharita-banabhatta' },
      { text: 'Harṣacarita: a socio-cultural study (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/harshacharita-socio-cultural-study/d/doc1196362.html' },
      { text: 'Bāṇa on suicide and widow burning (University of Utah)', href: 'https://ethicsofsuicide.lib.utah.edu/?p=233' },
      { text: 'Wikipedia: Kādambarī', href: 'https://en.wikipedia.org/wiki/K%C4%81dambar%C4%AB' },
    ],
  },
  'kavya-poets/mahakavya': {
    hook: 'A verse of thirty-two syllables that reads the same from left, right, top and bottom, and still makes sense. Bhāravi wrote it some fourteen centuries ago. Try it in every direction.',
    story: [
      {
        figure: 'climb',
        label: 'The problem',
        title: 'What do you do after Kālidāsa?',
        body: 'Every poet who came later faced the same mountain. Kālidāsa had already told the great stories, and with a light touch. To copy him was pointless. If you wanted to be noticed at court, you had to be able to do something that he had not done.',
      },
      {
        figure: 'court',
        label: 'The people',
        title: 'Three poets, three answers',
        body: 'Bhāravi chose weight: strong arguments and lines that people still quote. Māgha set out to beat him on his own ground. Five hundred years later Śrīharṣa, poet and philosopher, filled the love story of Nala and Damayantī with so much learning that scholars needed help to read it.',
      },
      {
        figure: 'polygon',
        label: 'The new idea',
        title: 'Turn language into a feat',
        body: 'In their battle cantos the words themselves perform. Bhāravi has a verse with almost nothing but the letter n. Māgha gives each quarter of a verse a consonant of its own. Śrīharṣa’s Damayantī meets five men who all look like Nala, and hears verses that fit both the god and the man.',
      },
      {
        figure: 'scales',
        label: 'What happened next',
        title: 'Admired, taught and argued about',
        body: 'Together with Kālidāsa’s two epics, these three became the five great poems that every student had to master. Mallinātha wrote commentaries on them all. But critics have asked ever since whether a poem should make us feel, or make us gasp.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and courts',
        weight: 3,
        headline: 'War councils in verse',
        points: [
          { text: 'Bhāravi’s first cantos are a debate on policy. Draupadī and Bhīma want war at once, and Yudhiṣṭhira wants to wait.', evidence: 'documented' },
          { text: 'Māgha says that his grandfather was minister to a king. An inscription of 625 from Vasantgadh in Rajasthan names a King Varmalāta, probably the same one.', evidence: 'debated' },
          { text: 'Śrīharṣa was at the court of the Gāhaḍavālas of Kanauj in the twelfth century.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Reward and rivalry',
        weight: 2,
        headline: 'A contest with prizes',
        points: [
          { text: 'Śrīharṣa says proudly that the king of Kanauj gave him two betel leaves and a seat, both marks of high honour.', evidence: 'documented' },
          { text: 'Such feats probably paid. A verse that nobody else could write was a poet’s best advertisement.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Readers and society',
        weight: 2,
        headline: 'Poetry for the trained few',
        points: [
          { text: 'These poems assume grammar, logic, myth and the science of love. Most people could never have read them.', evidence: 'documented' },
          { text: 'Yet single lines became everyday sayings. “Do nothing in haste; thoughtlessness is the root of trouble” is Bhāravi’s.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Language as a science',
        weight: 3,
        headline: 'Grammar pushed to its limits',
        points: [
          { text: 'Sanskrit has many synonyms and old one-syllable words. Only with these could a verse of one consonant mean anything.', evidence: 'documented' },
          { text: 'Śrīharṣa also wrote a hard book of philosophy, and logic runs all through his poem.', evidence: 'documented' },
          { text: 'The theorist Daṇḍin explains such patterns, and calls the verse that reads every way sarvatobhadra.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 2,
        headline: 'Each god has a poem',
        points: [
          { text: 'Bhāravi’s hero wins the favour of Śiva. Māgha answers with a poem in praise of Kṛṣṇa.', evidence: 'documented' },
          { text: 'It is often suggested that this too was part of Māgha’s rivalry with Bhāravi.', evidence: 'inferred' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 1,
        headline: 'From the south to Gujarat and Kanauj',
        points: [
          { text: 'Bhāravi is linked by tradition with the south. The earliest mention of him is in the Aihole inscription in Karnataka.', evidence: 'debated' },
          { text: 'Māgha came from the region of Bhīnmāl, on today’s border of Rajasthan and Gujarat.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'The long shadow of Kālidāsa',
        'Courts where poets competed in public',
        'A grammar rich enough to play with',
      ],
      idea: 'If the story is known, let the language be the adventure',
      changed: [
        'Pattern poetry became an art of its own in India',
        'Three poems joined the course of study for centuries',
        'Critics had to say clearly what poetry is for',
      ],
    },
    timeline: {
      title: 'Six centuries of ambition',
      note: 'Bhāravi lived before 634, when an inscription names him. Māgha’s date is still argued over.',
      range: [380, 1500],
      lives: [
        { name: 'Kālidāsa', from: 380, to: 460, dates: 'c. 4th–5th c.', note: 'The one to match' },
        { name: 'Bhāravi', from: 520, to: 600, dates: 'c. 6th c.', note: 'Kirātārjunīya' },
        { name: 'Māgha', from: 650, to: 750, dates: 'c. 7th–8th c.', note: 'Śiśupālavadha' },
        { name: 'Śrīharṣa', from: 1130, to: 1190, dates: '12th c.', note: 'Naiṣadhīyacarita' },
        { name: 'Mallinātha', from: 1350, to: 1450, dates: 'c. 14th–15th c.', note: 'Commentaries on all five great poems' },
      ],
      meanwhile: [
        { year: 625, when: '625', text: 'Inscription of King Varmalāta at Vasantgadh' },
        { year: 634, when: '634', text: 'Aihole inscription names Bhāravi' },
        { year: 850, when: 'c. 850', text: 'Ānandavardhana argues that suggestion is the soul of poetry' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
      ],
    },
    claims: [
      {
        claim: 'Is this real poetry, or only a game?',
        answer: 'Old critics asked this too. Many of them placed pattern verses low, because they leave little room for feeling. But such verses fill only small parts of these poems. The dawns, the quarrels and the portraits elsewhere are poetry by any measure.',
        evidence: 'debated',
      },
      {
        claim: 'Does Māgha really have all the virtues?',
        answer: 'So says the famous verse. Another says: “Bhāravi’s light shines until Māgha rises.” It is a pun, for māgha is also a cold month and bhā-ravi is the light of the sun. Then a third adds: “When the Naiṣadha has risen, where is Māgha, and where Bhāravi?” Every poet had his supporters.',
        evidence: 'documented',
      },
      {
        claim: 'Did Śrīharṣa finish his poem?',
        answer: 'The Naiṣadhīyacarita ends with Nala and Damayantī happily married. The gambling, the loss and the forest, which are the heart of the story in the Mahābhārata, never come. Some think that part is lost, but many feel that the poet chose to stop at happiness.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Kirātārjunīya', by: 'Bhāravi', note: 'Eighteen cantos. Our Mahākāvya page follows it canto by canto.' },
      { name: 'Śiśupālavadha', by: 'Māgha', note: 'Twenty cantos. Kṛṣṇa kills Śiśupāla; canto 19 is full of feats.' },
      { name: 'Naiṣadhīyacarita', by: 'Śrīharṣa', note: 'Twenty-two cantos. A golden swan carries word between two lovers.' },
      { name: 'Khaṇḍanakhaṇḍakhādya', by: 'Śrīharṣa', note: 'The same man as a philosopher, taking every definition apart.' },
    ],
    sources: [
      { text: 'Wikipedia: Kirātārjunīya, with the four-way verse', href: 'https://en.wikipedia.org/wiki/Kir%C4%81t%C4%81rjun%C4%ABya' },
      { text: 'Wikipedia: Shishupala Vadha', href: 'https://en.wikipedia.org/wiki/Shishupala_Vadha' },
      { text: 'Śiśupālavadha: a study (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/shishupala-vadha-study/d/doc1150114.html' },
      { text: 'Wikipedia: Māgha', href: 'https://en.wikipedia.org/wiki/Magha_(poet)' },
      { text: 'Wikipedia: Naishadha Charita', href: 'https://en.wikipedia.org/wiki/Naishadha_Charita' },
      { text: 'Naiṣadhīyacarita in English (K. K. Handiqui, Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/book/the-naishadha-charita-of-shriharsha/d/doc371795.html' },
    ],
  },
  'kavya-poets/dandin': {
    hook: 'A young man’s beloved has bitten his lips, and now it hurts to close them. But it is his turn to tell a story. So Daṇḍin writes the entire chapter without a single p, b or m. Can you manage even one line?',
    story: [
      {
        figure: 'fable',
        label: 'The problem',
        title: 'Heroes were too perfect',
        body: 'Court poetry was full of noble kings and faithful queens. But outside the palace there were gamblers, burglars, merchants, cheats and clever women. Hardly anybody wrote about them in polished Sanskrit.',
      },
      {
        figure: 'pen',
        label: 'The people',
        title: 'A poet of Kāñcī',
        body: 'Daṇḍin seems to have lived in the south, at Kāñcī, under the Pallava kings. A work in his name says that he lost his parents early, left the city in a time of war and famine, and came back when peace returned.',
      },
      {
        figure: 'mirror',
        label: 'The new idea',
        title: 'Hold up two mirrors',
        body: 'In one book he told the adventures of ten young men with speed and mischief. In the other, the Kāvyādarśa or “Mirror of Poetry”, he explained calmly how good writing is made. The storyteller and the teacher were the same man.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'The textbook that crossed the Himalaya',
        body: 'Poets in Kannada, Tamil, Sinhala, Pali and Tibetan learnt from his Mirror and adapted it. In Tibet it was studied for centuries. Few books on writing have had pupils in so many languages.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Princes who have lost everything',
        points: [
          { text: 'The tale starts with a defeated king living in the forest. The ten young men must win back a kingdom by their wits.', evidence: 'documented' },
          { text: 'In the last story a king of Vidarbha laughs at the study of statecraft, trusts a flatterer, and is ruined.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Trade and towns',
        weight: 3,
        headline: 'Money changes hands on every page',
        points: [
          { text: 'Merchants, sea voyages, gambling halls and pawned goods fill the stories.', evidence: 'documented' },
          { text: 'One hero, Apahāravarman, burgles the misers of the city of Campā, and the people whom they had ruined get their wealth back.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Nobody is above a joke',
        points: [
          { text: 'A courtesan wagers that she can make a famous ascetic fall in love with her, and wins.', evidence: 'documented' },
          { text: 'The heroes lie, steal and break into palaces. Daṇḍin does not scold them, and readers have argued about that ever since.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'The study of language',
        weight: 3,
        headline: 'Sounds sorted by the mouth',
        points: [
          { text: 'Indian phonetics had long since grouped sounds by where they are made: throat, palate, teeth, lips. A chapter without lip sounds grows out of that knowledge.', evidence: 'inferred' },
          { text: 'The Kāvyādarśa compares two styles, the clear Vaidarbha and the heavier Gauḍa, and prefers the first.', evidence: 'documented' },
          { text: 'It lists many kinds of simile, and hard feats of sound too.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 1,
        headline: 'Speech as a wishing cow',
        points: [
          { text: 'Daṇḍin says that speech used well is a cow that grants every wish. Used badly, it only shows that the speaker is an ox.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'A map of India in eight tales',
        points: [
          { text: 'The heroes scatter to Campā, Kaliṅga, Vidarbha, Ujjayinī and beyond, then meet again and tell what happened.', evidence: 'documented' },
          { text: 'The “Vaidarbha” style takes its name from Vidarbha, in today’s Maharashtra.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Busy towns full of stories nobody was writing down',
        'Centuries of careful thinking about sound and grammar',
        'Poets in many regions who wanted to learn the craft',
      ],
      idea: 'Tell lively stories in clear prose, and write down plainly how it is done',
      changed: [
        'City life entered Sanskrit literature with all its rogues',
        'Regional languages got a first model for their own poetics',
        'Vidarbha’s name came to stand for clear style',
      ],
    },
    timeline: {
      title: 'The long life of a mirror',
      note: 'Daṇḍin’s date is an estimate. Most scholars place him around 700.',
      range: [540, 1360],
      lives: [
        { name: 'Subandhu', from: 550, to: 620, dates: 'c. 6th–7th c.', note: 'Vāsavadattā' },
        { name: 'Bāṇabhaṭṭa', from: 600, to: 660, dates: '7th c.', note: 'Kādambarī' },
        { name: 'Daṇḍin', from: 660, to: 720, dates: 'c. 7th–8th c.', note: 'Daśakumāracarita, Kāvyādarśa' },
        { name: 'Kavirājamārga', from: 830, to: 870, dates: 'c. 850', note: 'Kannada work that draws on the Mirror' },
        { name: 'Sakya Paṇḍita', from: 1182, to: 1251, dates: '1182–1251', note: 'Brings the Mirror to Tibet' },
      ],
      meanwhile: [
        { year: 640, when: 'c. 640', text: 'Xuanzang visits Kāñcī' },
        { year: 710, when: 'c. 710', text: 'The Kailāsanātha temple rises at Kāñcī' },
        { year: 1000, when: 'c. 1000', text: 'Bṛhadīśvara temple begun at Thanjavur' },
        { year: 1270, when: 'c. 1270', text: 'A full Tibetan translation of the Mirror' },
      ],
    },
    claims: [
      {
        claim: 'Is the seventh chapter really free of lip sounds?',
        answer: 'Yes. Mantragupta’s story has no pa, pha, ba, bha or ma. It is one of the longest pieces of its kind in Sanskrit, and it still reads as an exciting tale with a sorcerer, a princess and a rescue.',
        evidence: 'documented',
      },
      {
        claim: 'Did Daṇḍin write the whole book of ten princes?',
        answer: 'No. What we have from him is the middle: eight stories, the last one unfinished. Others later added a beginning and an end. Another work, the Avantisundarī, may be part of the same plan, but scholars do not agree.',
        evidence: 'debated',
      },
      {
        claim: 'Are the storyteller and the teacher one person?',
        answer: 'Some scholars doubted it, because the stories break rules that the Mirror lays down. Most now think that it was one man, or at least see no strong reason against it. After all, people who write rules do not always obey them.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Daśakumāracarita', by: 'Daṇḍin', note: 'Adventures of ten young men, told by themselves.' },
      { name: 'Kāvyādarśa', by: 'Daṇḍin', note: 'The Mirror of Poetry: styles, qualities, figures of speech.' },
      { name: 'Avantisundarī', by: 'ascribed to Daṇḍin', note: 'Survives in pieces. It contains an account of the poet’s own family.' },
      { name: 'Vāsavadattā', by: 'Subandhu', note: 'The opposite pole of prose: he boasts of a pun in every syllable.' },
    ],
    sources: [
      { text: 'Wikipedia: Dashakumaracharita, with the chapter without labials', href: 'https://en.wikipedia.org/wiki/Dashakumaracharita' },
      { text: 'Wikipedia: Daṇḍin', href: 'https://en.wikipedia.org/wiki/Da%E1%B9%87%E1%B8%8Din' },
      { text: 'Wikipedia: Kavyadarsha', href: 'https://en.wikipedia.org/wiki/Kavyadarsha' },
      { text: 'Kāvyādarśa and its translations (Encyclopedia of Buddhism)', href: 'https://encyclopediaofbuddhism.org/wiki/Kavyadarsha' },
      { text: 'The Tibetan versions of Daṇḍin’s Kāvyādarśa (University of Virginia)', href: 'https://texts.mandala.library.virginia.edu/book_pubreader/15882' },
    ],
  },
  'kavya-poets/jayadeva': {
    hook: 'Two people love each other, quarrel, and find their way back. One of them is God. Jayadeva told it in twelve cantos and twenty-four songs. Follow the two lines as they part and meet.',
    story: [
      {
        figure: 'margin',
        label: 'The problem',
        title: 'Beautiful, but not to be hummed',
        body: 'By the twelfth century Sanskrit poetry had become very learned. The people meanwhile sang in their own languages, with rhymes and refrains. The two hardly touched.',
      },
      {
        figure: 'court',
        label: 'The people',
        title: 'Jayadeva, and Padmāvatī who danced',
        body: 'Jayadeva is counted among the poets of King Lakṣmaṇasena of Bengal. In the poem he names his village, Kenduli, and also Padmāvatī, who by tradition was his wife and danced while he sang.',
      },
      {
        figure: 'lute',
        label: 'The new idea',
        title: 'Write Sanskrit that sings',
        body: 'He set twenty-four songs inside a classical poem. Each has a refrain, soft rhyming sounds, and a note saying which rāga and tāla to use. Between them stand verses in the old metres. Read aloud, the songs start to swing by themselves.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'All of India took up the songs',
        body: 'Within about a hundred years a verse of his was carved on stone in Gujarat. The songs are sung in the temple at Puri, before the shrine in Kerala, and in Odissi dance. Painters in the Himalayan hills made whole albums of them.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and courts',
        weight: 2,
        headline: 'The last great Hindu court of Bengal',
        points: [
          { text: 'King Lakṣmaṇasena ruled from about 1179 and wrote verses himself. Around 1205 his kingdom lost its western part to Bakhtiyār Khaljī.', evidence: 'documented' },
          { text: 'An anthology made at that court in 1205 already quotes Jayadeva.', evidence: 'documented' },
          { text: 'At Puri an inscription of King Pratāparudra, from 1499, orders that only the Gīta-govinda be sung at the offerings.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Patrons and livelihood',
        weight: 1,
        headline: 'Temples that kept singers',
        points: [
          { text: 'Large temples maintained singers and dancers. That gave a song cycle a home that outlived any court.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'A heroine who can say “go away”',
        points: [
          { text: 'Rādhā is hardly known in earlier Sanskrit works. Here she is at the centre, with her anger and her pride.', evidence: 'documented' },
          { text: 'The friend carries messages both ways, and speaks plainly to both. She sings more than one might expect.', evidence: 'documented' },
          { text: 'Because it was sung and danced, people who could not read Sanskrit also knew it.', evidence: 'inferred' },
        ],
      },
      {
        id: 'scientific',
        label: 'Music and metre',
        weight: 3,
        headline: 'A poem with performing notes',
        points: [
          { text: 'It is one of the earliest works in which every song is given a rāga and a tāla.', evidence: 'documented' },
          { text: 'The original tunes are lost. What we hear today was set later, and differs from region to region.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Love as a way to God',
        points: [
          { text: 'It opens with a song to the ten avatāras of Viṣṇu, and the Buddha is one of them, praised for his pity towards animals.', evidence: 'documented' },
          { text: 'Devotees read the longing of Rādhā as the longing of the soul. Others read a love poem. Jayadeva invites both in his opening.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Which Kenduli?',
        points: [
          { text: 'Bengal has a Kenduli on the river Ajay, with a famous fair of Baul singers. Odisha has one near Puri. Both claim him, and the question is not settled.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Learned Sanskrit on one side, songs in the people’s speech on the other',
        'A growing love for Kṛṣṇa of Vṛndāvana',
        'Temples and courts where poetry was performed',
      ],
      idea: 'Tell of God’s love as a human quarrel, in Sanskrit that anyone can sing',
      changed: [
        'Rādhā took her place beside Kṛṣṇa all over India',
        'Dance, painting and music got a shared text',
        'Poets of the regional languages carried the theme on',
      ],
    },
    timeline: {
      title: 'A song that kept travelling',
      note: 'Jayadeva’s own dates come from the king with whom he is linked.',
      range: [1050, 1850],
      lives: [
        { name: 'Jayadeva', from: 1150, to: 1210, dates: 'c. 12th c.', note: 'Gīta-govinda' },
        { name: 'Vidyāpati', from: 1370, to: 1450, dates: 'c. 14th–15th c.', note: 'Sings of Rādhā and Kṛṣṇa in Maithili' },
        { name: 'Mahārāṇā Kumbhā', from: 1433, to: 1468, dates: 'reigned 1433–1468', note: 'King of Mewar with a commentary to his name' },
        { name: 'Caitanya', from: 1486, to: 1533, dates: '1486–1533', note: 'Loved to hear the songs at Puri' },
        { name: 'Mahīpati', from: 1715, to: 1790, dates: '1715–1790', note: 'Tells Jayadeva’s life in Marathi' },
      ],
      meanwhile: [
        { year: 1205, when: '1205', text: 'Anthology of the Sena court quotes him' },
        { year: 1291, when: '1291', text: 'A verse of his carved on stone in Gujarat' },
        { year: 1499, when: '1499', text: 'Puri inscription on singing the Gīta-govinda' },
        { year: 1792, when: '1792', text: 'William Jones’s English translation' },
      ],
    },
    claims: [
      {
        claim: 'Did Kṛṣṇa himself write one line of the poem?',
        answer: 'So the legend says. Jayadeva could not bring himself to write that God asks for Rādhā’s foot upon his head, and went to bathe. When he came back the line was there. It is a loving story that later tellers passed on. It also shows how bold the line felt.',
        evidence: 'inferred',
      },
      {
        claim: 'Are his songs in the Guru Granth Sāhib?',
        answer: 'The Sikh scripture has two hymns under the name Jaidev. Sikh tradition takes him to be the same poet. Some scholars are not certain, because the language and style are very different.',
        evidence: 'debated',
      },
      {
        claim: 'Is it a love poem or a prayer?',
        answer: 'Both, and on purpose. In the opening he says: come to this if your heart wants to remember Hari, and come if you are curious about the arts of love. For him the two did not exclude each other.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Gīta-govinda', by: 'Jayadeva', note: 'Twelve cantos and twenty-four songs, known as aṣṭapadīs.' },
      { name: 'Rasikapriyā', by: 'ascribed to Mahārāṇā Kumbhā', note: 'A commentary by a king who loved music.' },
      { name: 'Saduktikarṇāmṛta', by: 'Śrīdharadāsa', note: 'The anthology of 1205, close to the poet’s own time.' },
      { name: 'Bhaktavijaya', by: 'Mahīpati', note: 'Lives of the saints in Marathi, Jayadeva among them.' },
    ],
    sources: [
      { text: 'Wikipedia: Gita Govinda', href: 'https://en.wikipedia.org/wiki/Gita_Govinda' },
      { text: 'Jayadeva’s world, an introduction (University of Washington)', href: 'https://uw.manifoldapp.org/read/introduction-jayadeva-s-world' },
      { text: 'Suniti Kumar Chatterji: Jayadeva (Sahitya Akademi)', href: 'https://sahitya-akademi.gov.in/pdf/Jayadeva.pdf' },
      { text: 'Gīta-govinda: a comparative study (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/gita-govinda-of-jayadeva-comparative-study' },
      { text: 'Wikipedia: Ashtapadi', href: 'https://en.wikipedia.org/wiki/Ashtapadi' },
    ],
  },
  bhakti: {
    hook: 'A weaver, a barber, a maid at the grindstone. They sang to God while they worked, and used the words of their work. Choose a tool and hear whose it was.',
    story: [
      {
        figure: 'sealed',
        label: 'The problem',
        title: 'God spoke Sanskrit',
        body: 'The old texts were in Sanskrit, and the rites needed a priest. Many castes were kept out of temples, and women and Śūdras were barred from the Veda. A great many people loved God, and had to stand outside.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Singers from every trade',
        body: 'From about the sixth century, poets in the Tamil country walked from temple to temple, singing. Later came the Vīraśaivas of Karnataka, the Vārkarīs of Maharashtra, Kabīr and Mīrābāī in the north, Caitanya in Bengal. There were Brahmins among them, and also weavers, tailors, potters and maids.',
      },
      {
        figure: 'lute',
        label: 'The new idea',
        title: 'Call God in your own language',
        body: 'You need no Sanskrit, no fee and no go-between. Speak to God as you would to a mother, a friend or a lover, and you may even scold. What counts is love, not birth.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'The languages of India found their voice',
        body: 'In Marathi, Hindi, Kannada and many other languages, songs of devotion are among the first great works. They are still sung on the road to Pandharpur, in gurdwaras and at the grindstone. But caste did not vanish. That struggle went on.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Sung under many kinds of rulers',
        points: [
          { text: 'Pallava and Cōḻa kings built great temples, and had the hymns of the Tamil saints sung in them.', evidence: 'documented' },
          { text: 'It is often said that bhakti was a reply to Islamic rule. But the Tamil saints lived centuries before that, so it cannot be the origin.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Work and trade',
        weight: 3,
        headline: 'Craftsmen with a voice',
        points: [
          { text: 'Growing towns and markets gave weavers, tailors and other craftsmen more room and more income.', evidence: 'inferred' },
          { text: 'Songs travelled with traders, pilgrims and soldiers. Nāmdev is honoured both in Pandharpur and in Punjab.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Equal before God, but in the village?',
        points: [
          { text: 'Cokhāmeḷā, a Mahār saint, sang of God and was not let into the temple at Pandharpur.', evidence: 'documented' },
          { text: 'Women such as Āṇṭāḷ, Akkā Mahādevī, Janābāī and Mīrābāī are heard here in their own voice.', evidence: 'documented' },
          { text: 'How far the songs changed daily life is still debated. They gave later reformers words to use.', evidence: 'debated' },
        ],
      },
      {
        id: 'scientific',
        label: 'Language and music',
        weight: 3,
        headline: 'Easy to remember, easy to sing',
        points: [
          { text: 'Abhaṅga, vacana, dohā, pada: short forms in the language of the home, which could be learnt by listening.', evidence: 'documented' },
          { text: 'Many songs were written down long after the poet’s death. So it is hard to say which are truly by Kabīr or Mīrābāī.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'With form and without',
        points: [
          { text: 'Some sang to Viṭṭhal, Kṛṣṇa, Rāma or Śiva. Others, like Kabīr, sang to a God without form or image.', evidence: 'documented' },
          { text: 'The Gītā and the Bhāgavata Purāṇa had already taught bhakti in Sanskrit.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Walking as worship',
        points: [
          { text: 'Pilgrim roads tied the regions together. The walk to Pandharpur is still made every year by hundreds of thousands.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Scripture in a language that few understood',
        'Temples and rites closed to many',
        'Craftsmen, women and wanderers with much to say',
      ],
      idea: 'God listens to anyone who calls with love, in any language',
      changed: [
        'Great literature in the people’s languages',
        'Saints of every caste, whose songs everyone sings',
        'Reformers found words with which to ask for equality',
      ],
    },
    timeline: {
      title: 'A thousand years of songs',
      note: 'Many dates are traditional, and scholars differ about them.',
      range: [500, 1700],
      lives: [
        { name: 'Āḻvārs and Nāyaṉārs', from: 550, to: 900, dates: 'c. 6th–9th c.', note: 'Tamil hymns to Viṣṇu and Śiva' },
        { name: 'Basavaṇṇa', from: 1105, to: 1167, dates: '12th c.', note: 'Vacanas in Kannada' },
        { name: 'Jñāneśvar and Nāmdev', from: 1270, to: 1350, dates: '13th–14th c.', note: 'The Vārkarī path in Marathi' },
        { name: 'Kabīr', from: 1440, to: 1518, dates: '15th c.', note: 'Weaver of Banaras' },
        { name: 'Tukārām', from: 1608, to: 1650, dates: '1608–1650', note: 'Abhaṅgas from Dehū' },
      ],
      meanwhile: [
        { year: 1010, when: '1010', text: 'The great temple at Thanjavur is completed' },
        { year: 1206, when: '1206', text: 'Delhi Sultanate begins' },
        { year: 1526, when: '1526', text: 'Mughal rule begins' },
        { year: 1604, when: '1604', text: 'The Ādi Granth is compiled, with hymns by Nāmdev, Kabīr and Ravidās' },
      ],
    },
    claims: [
      {
        claim: 'Was there one “bhakti movement”?',
        answer: 'The phrase is convenient, but fairly new. John Stratton Hawley has shown that the idea of one movement rolling from south to north took shape in the early twentieth century. He prefers to speak of a network of singers and communities, and not all of them knew one another.',
        evidence: 'debated',
      },
      {
        claim: 'Did bhakti end caste?',
        answer: 'No. It said with great power that all are equal before God, and people of every caste became saints. But outside the song, the old rules mostly stayed. Cokhāmeḷā’s own verses tell how much that hurt.',
        evidence: 'documented',
      },
      {
        claim: 'Is every Kabīr song by Kabīr?',
        answer: 'Hardly. The oldest collections were made decades after he died, and they differ. Singers went on composing in his name. The same is true of Mīrābāī and others. In these traditions a name can also mean “in the spirit of”.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Divya Prabandham and Tirumuṟai', by: 'the Tamil saints', note: 'Hymns to Viṣṇu and to Śiva, sung in temples to this day.' },
      { name: 'Vacanas', by: 'Basavaṇṇa, Akkā Mahādevī and others', note: 'Free, direct speech to Śiva in Kannada.' },
      { name: 'Abhaṅgas', by: 'Nāmdev, Janābāī, Cokhāmeḷā, Tukārām', note: 'Marathi songs of the Vārkarīs.' },
      { name: 'Ādi Granth', by: 'compiled by Guru Arjan', note: 'The Sikh scripture, with hymns by saints of many regions.' },
    ],
    sources: [
      { text: 'J. S. Hawley: A Storm of Songs (Columbia University)', href: 'https://universityseminars.columbia.edu/books/a-storm-of-songs-india-and-the-idea-of-the-bhakti-movement' },
      { text: 'Bhakti across the colonial divide (Harvard Divinity Bulletin)', href: 'https://bulletin.hds.harvard.edu/bhakti-across-the-colonial-divide' },
      { text: 'Seeing the bhakti movement (Oxford Centre for Hindu Studies)', href: 'https://ochs.org.uk/lecture/seeing-the-bhakti-movement/' },
      { text: 'Bhakti (INFLIBNET e-books)', href: 'https://ebooks.inflibnet.ac.in/socp12/chapter/bhakti/' },
      { text: 'Wikipedia: Bhakti movement', href: 'https://en.wikipedia.org/wiki/Bhakti_movement' },
      { text: 'Wikipedia: Namdev', href: 'https://en.wikipedia.org/wiki/Namdev' },
    ],
  },
  'bhakti/alvars': {
    hook: 'It is pouring. The shelter has room for one person to lie down. Then somebody knocks, and then somebody else. This is how the story of the Āḻvārs begins. Open the door and see how many fit in.',
    story: [
      {
        figure: 'surrounded',
        label: 'The problem',
        title: 'Many paths, and a distant God',
        body: 'In the Tamil country of the sixth century, Buddhists and Jains had many followers, and Vedic rites were conducted in Sanskrit. A farmer or a garland maker might well ask: who will speak to God in my language?',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Twelve who were immersed',
        body: 'Āḻvār is usually explained as “one who is immersed”. Tradition counts twelve. There was a king among them, a chieftain said to have been a robber, a singer from a caste kept outside the temple, a temple gardener, and his daughter Āṇṭāḷ.',
      },
      {
        figure: 'lute',
        label: 'The new idea',
        title: 'Love God as a mother, a friend, a bride',
        body: 'They took the old Tamil love poetry, with its waiting and its messengers, and turned it towards Viṣṇu. One sings to the child Kṛṣṇa like a mother. Another sends a bird with a message. Āṇṭāḷ will marry nobody but him.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Songs that were almost lost',
        body: 'Tradition says that in the tenth century only a few of the verses were still remembered. Nāthamuni searched, collected some four thousand, and had them set to music. They came to be honoured as the Tamil Veda.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Temples of stone',
        points: [
          { text: 'Pallava and Pāṇḍya kings began to build in stone. The Āḻvārs sang of particular temples, and made them famous.', evidence: 'documented' },
          { text: 'Kulacēkara, one of the twelve, was a king himself, and sang that he would rather be a step at the Lord’s temple.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Land and livelihood',
        weight: 2,
        headline: 'The temple as the heart of the town',
        points: [
          { text: 'Temples received land, and gave work to gardeners, musicians and cooks. Later gifts also paid for the singing of these hymns.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Carried in on a priest’s shoulders',
        points: [
          { text: 'Tiruppāṇ was not allowed into the temple at Śrīraṅgam. In the story, the Lord orders the priest who had hurt him to carry him in on his shoulders.', evidence: 'inferred' },
          { text: 'Nammāḻvār, the most honoured of all, came from a farming caste. Brahmin teachers bow to his words.', evidence: 'documented' },
          { text: 'There is one woman, Āṇṭāḷ. Her poems speak of longing with a boldness that still surprises.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Language and music',
        weight: 3,
        headline: 'Old Tamil love songs, new meaning',
        points: [
          { text: 'The poems use the landscapes and moods of classical Tamil poetry, and also folk forms such as lullabies and swing songs.', evidence: 'documented' },
          { text: 'At Śrīraṅgam and a few other temples, araiyars still perform the hymns with song and gesture.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Two Vedas, one temple',
        points: [
          { text: 'In Śrīvaiṣṇava temples the Tamil hymns are recited along with the Sanskrit Veda. In processions the Tamil singers walk in front of the deity.', evidence: 'documented' },
          { text: 'Rāmānuja and the teachers after him thought through in Sanskrit what the Āḻvārs had felt in Tamil.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'A hundred and eight holy places',
        points: [
          { text: 'The places that they praised are counted as 108. Śrīraṅgam and Tirupati are among them, and so are Dvārakā and Ayodhyā. Two are not on this earth.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Rites in a language that few could follow',
        'Lively rivalry with Buddhists and Jains',
        'A rich Tamil poetry of love and longing',
      ],
      idea: 'Sing to God in Tamil, as one sings to someone one loves',
      changed: [
        'Hymns in the people’s language were honoured like the Veda',
        'The ground was laid for Rāmānuja’s philosophy',
        'A model for singing saints in many regions',
      ],
    },
    timeline: {
      title: 'From the porch to the philosophers',
      note: 'Tradition gives far older dates. These are the estimates of modern scholars.',
      range: [500, 1300],
      lives: [
        { name: 'Poykai, Pūtam, Pēy', from: 550, to: 700, dates: 'c. 6th–7th c.', note: 'The three on the porch' },
        { name: 'Periyāḻvār and Āṇṭāḷ', from: 780, to: 860, dates: 'c. 8th–9th c.', note: 'Father and daughter at Śrīvilliputtūr' },
        { name: 'Nammāḻvār', from: 800, to: 890, dates: 'c. 8th–9th c.', note: 'Tiruvāymoḻi' },
        { name: 'Nāthamuni', from: 900, to: 980, dates: 'c. 10th c.', note: 'Collects the four thousand verses' },
        { name: 'Rāmānuja', from: 1050, to: 1137, dates: 'trad. 1017–1137', note: 'Philosopher of devotion' },
      ],
      meanwhile: [
        { year: 640, when: 'c. 640', text: 'Xuanzang at Kāñcī, with its many monasteries' },
        { year: 710, when: 'c. 710', text: 'Kailāsanātha temple at Kāñcī' },
        { year: 1010, when: '1010', text: 'The great temple at Thanjavur is completed' },
        { year: 1290, when: '1290', text: 'Jñāneśvar explains the Gītā in Marathi' },
      ],
    },
    claims: [
      {
        claim: 'Did the night on the porch really happen?',
        answer: 'We cannot know. The story comes from later tradition. But the three poems do exist, each a hundred verses long, and two of them do begin by lighting a lamp. The story explains beautifully why they belong together.',
        evidence: 'inferred',
      },
      {
        claim: 'Did Āṇṭāḷ wear the god’s garland?',
        answer: 'So the tradition tells. Her father was horrified and made a fresh garland, but the god wanted the one that she had worn. In her own poems we find a real poet who longs to marry him. The temple at Śrīvilliputtūr honours her as a goddess.',
        evidence: 'inferred',
      },
      {
        claim: 'Are there really four thousand verses?',
        answer: 'Nearly. The usual count comes to four thousand only when one adds a poem in praise of Nammāḻvār and a later one on Rāmānuja, or counts some verses differently. “The Four Thousand” is a name more than a sum.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Nālāyira Divya Prabandham', by: 'the twelve Āḻvārs', note: 'The four thousand: the whole collection.' },
      { name: 'Tiruvāymoḻi', by: 'Nammāḻvār', note: 'More than 1,100 verses, each beginning with the word that ended the last.' },
      { name: 'Tiruppāvai', by: 'Āṇṭāḷ', note: 'Thirty verses for thirty winter mornings: girls wake one another and go to Kṛṣṇa.' },
      { name: 'Periyāḻvār Tirumoḻi', by: 'Periyāḻvār', note: 'The child Kṛṣṇa as seen by a mother.' },
    ],
    sources: [
      { text: 'Wikipedia: Alvars', href: 'https://en.wikipedia.org/wiki/Alvars' },
      { text: 'Wikipedia: Naalayira Divya Prabhandham', href: 'https://en.wikipedia.org/wiki/Naalayira_Divya_Prabhandham' },
      { text: 'Wikipedia: Poigai Alvar, with the night at Tirukkōvalūr', href: 'https://en.wikipedia.org/wiki/Poigai_Alvar' },
      { text: 'Wikipedia: Andal', href: 'https://en.wikipedia.org/wiki/Andal' },
      { text: 'Bhakti (INFLIBNET e-books)', href: 'https://ebooks.inflibnet.ac.in/socp12/chapter/bhakti/' },
    ],
  },
  'bhakti/nayanars': {
    hook: 'A king builds a temple of stone. A poor man builds one in his mind. Both are ready on the same day. Which one does Śiva visit? Build them side by side and see.',
    story: [
      {
        figure: 'scales',
        label: 'The problem',
        title: 'Who can afford a god?',
        body: 'Kings showed their devotion in stone and gold. Learned men showed it in Sanskrit. What could a hunter offer, or a potter, a washerman, a fisherman?',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Sixty-three, and hardly two alike',
        body: 'Among the sixty-three Nāyaṉārs there are kings, Brahmins and merchants, and also a hunter, a potter, a washerman, a fisherman and a farm labourer. Three of them, Appar, Campantar and Cuntarar, wrote the hymns called the Tēvāram.',
      },
      {
        figure: 'lute',
        label: 'The new idea',
        title: 'Serve with whatever you have',
        body: '“My duty is only to serve,” sang Appar, and he went about with a small hoe, clearing weeds from temple courtyards. In these stories Śiva counts the love in a gift and never its price.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Sung every day by order of a king',
        body: 'Around the year 1000 the hymns were collected. The Cōḻa king Rājarāja appointed forty-eight singers for them at his great temple in Thanjavur. In the twelfth century Cēkkiḻār told all the lives in one long poem, the Periya Purāṇam. Temple singers called ōtuvārs still sing the hymns.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'Royal temples and royal converts',
        points: [
          { text: 'Tradition says that Appar won a Pallava king over to Śiva, and that Campantar won over a Pāṇḍya king.', evidence: 'inferred' },
          { text: 'Cōḻa kings made the hymns part of daily worship, and paid for it with land and grain.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Land and livelihood',
        weight: 2,
        headline: 'Every trade has its saint',
        points: [
          { text: 'The lives name occupations all the time: oil presser, weaver, toddy tapper, shepherd. Each serves Śiva through his own work.', evidence: 'documented' },
          { text: 'Many hymns praise the watered rice fields of the Kāvēri, where the temples stood thickest.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Honoured in the story, stopped at the gate',
        points: [
          { text: 'Nantaṉār, a labourer from a caste treated as untouchable, longed to see Śiva and could not enter. At Tiruppuṅkūr, they say, the stone bull moved aside so that he could look in from outside.', evidence: 'inferred' },
          { text: 'At Cidambaram he had to pass through fire before he was let in. Many readers today ask why the fire was needed at all.', evidence: 'debated' },
          { text: 'Three of the sixty-three are women. The poet Kāraikkāl Ammaiyār gave up her beauty and sang as one of Śiva’s ghosts.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Language and music',
        weight: 2,
        headline: 'Hymns with their own melodies',
        points: [
          { text: 'The Tēvāram hymns are arranged by paṇ, the old Tamil melody types. They are among the oldest sung music that India has kept.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and rivalry',
        weight: 3,
        headline: 'Hard words for Jains and Buddhists',
        points: [
          { text: 'Appar had been a Jain teacher before he turned to Śiva. The hymns attack Jains and Buddhists sharply.', evidence: 'documented' },
          { text: 'A later legend says that thousands of Jains were impaled at Madurai. No inscription or Jain record of the time mentions it, and many historians doubt it.', evidence: 'debated' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Songs that made a map',
        points: [
          { text: 'The poets sang of more than 270 places. Those temples are still known as “places that have received a song”.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Costly temples, and many who were kept outside them',
        'Rivalry with well-established Jains and Buddhists',
        'A love of song in the Tamil country',
      ],
      idea: 'Śiva belongs to whoever loves him, and any honest gift will do',
      changed: [
        'Tamil hymns entered the daily worship of great temples',
        'Ordinary trades got saints of their own',
        'Tamil Śaivism had its scripture, and later its philosophy',
      ],
    },
    timeline: {
      title: 'From songs on the road to a scripture',
      note: 'The dates of the saints are estimates, and scholars differ.',
      range: [500, 1300],
      lives: [
        { name: 'Kāraikkāl Ammaiyār', from: 550, to: 610, dates: 'c. 6th c.', note: 'One of the earliest voices' },
        { name: 'Appar and Campantar', from: 600, to: 680, dates: 'c. 7th c.', note: 'An old man and a boy who travelled together' },
        { name: 'Cuntarar', from: 780, to: 840, dates: 'c. 8th–9th c.', note: 'First to list the saints' },
        { name: 'Nampi Āṇṭār Nampi', from: 970, to: 1040, dates: 'c. 1000', note: 'Collects the hymns' },
        { name: 'Cēkkiḻār', from: 1100, to: 1160, dates: '12th c.', note: 'Periya Purāṇam' },
      ],
      meanwhile: [
        { year: 640, when: 'c. 640', text: 'Xuanzang in the Tamil country reports many Jains' },
        { year: 700, when: 'c. 700', text: 'The Kailāsanātha temple at Kāñcī' },
        { year: 1010, when: '1010', text: 'Rājarāja’s great temple at Thanjavur' },
        { year: 1167, when: 'c. 1167', text: 'Basavaṇṇa, who honoured these saints, dies in Karnataka' },
      ],
    },
    claims: [
      {
        claim: 'Did the king really see Pūcalār?',
        answer: 'The story was written down some four hundred years after the event it tells. What we do have is the king’s magnificent temple at Kāñcī, and at Tiruniṉṟavūr a temple to Śiva as “Lord of the heart”. The point of the story does not depend on dates.',
        evidence: 'inferred',
      },
      {
        claim: 'Did Kaṇṇappar offer his own eyes?',
        answer: 'In the legend the hunter sees blood flowing from the eye of the liṅga and gives his own eye to heal it. When the other eye bleeds, he puts his foot there to mark the spot and reaches for his second eye, and Śiva stops him. It is a story about love without limits. Nobody is meant to imitate it.',
        evidence: 'inferred',
      },
      {
        claim: 'Is Māṇikkavācakar one of the sixty-three?',
        answer: 'No, though many people think so. His Tiruvācakam is loved as much as any of the hymns, but his name is not on the list. Perhaps he lived after it was made. His date is still argued over.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Tēvāram', by: 'Appar, Campantar, Cuntarar', note: 'Nearly eight hundred hymns, in the first seven books of the canon.' },
      { name: 'Tiruvācakam', by: 'Māṇikkavācakar', note: '“If this does not melt you, nothing will,” people say.' },
      { name: 'Periya Purāṇam', by: 'Cēkkiḻār', note: 'The lives of the sixty-three.' },
      { name: 'Tirumuṟai', by: 'many authors', note: 'The whole canon of Tamil Śaivism in twelve books.' },
    ],
    sources: [
      { text: 'The history of Pūcalār (Shaivam.org)', href: 'https://shaivam.org/devotees/the-history-of-pusalar-nayanar' },
      { text: 'Wikipedia: Pusalar', href: 'https://en.wikipedia.org/wiki/Pusalar' },
      { text: 'Wikipedia: Kailasanathar Temple, Kanchipuram', href: 'https://en.wikipedia.org/wiki/Kailasanathar_Temple,_Kanchipuram' },
      { text: 'Wikipedia: Nayanars', href: 'https://en.wikipedia.org/wiki/Nayanars' },
      { text: 'Wikipedia: Tirumurai', href: 'https://en.wikipedia.org/wiki/Tirumurai' },
      { text: 'The religion and philosophy of Tēvāram (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/book/tevaram-religion-and-philosophy/d/doc421364.html' },
    ],
  },
  'bhakti/sants': {
    hook: 'What would a city without sorrow look like? A leather-worker of Banaras described one five hundred years ago. It is mostly a list of things that are not there. Take them away one by one.',
    story: [
      {
        figure: 'surrounded',
        label: 'The problem',
        title: 'Two sets of rules, and no room for some',
        body: 'In the Banaras of the fifteenth century, paṇḍits and qāzīs each had their rules. A low-born worker was unwelcome in the temple, and might be looked down on after conversion too. Where was such a person to find God?',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'A weaver, a leather-worker, a cotton carder',
        body: 'Kabīr wove cloth, Ravidās worked with leather, and Dādū is said to have carded cotton. Nānak, who kept accounts in a storehouse, became the first Sikh Guru. Nāmdev the tailor from Maharashtra was honoured by all of them.',
      },
      {
        figure: 'eclipse',
        label: 'The new idea',
        title: 'Look inside',
        body: 'God has no form, no birthplace and no caste. You need no pilgrimage, no fasting and no go-between. Remember the Name, listen to the true teacher, earn your bread honestly, and look within.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'From lips to books',
        body: 'Singers carried the songs from village to village. In 1604 many of them were placed in the Sikh scripture beside the hymns of the Gurus. Later followers formed communities around Kabīr, Dādū and Ravidās. Millions still live by them.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Under the sultans of Delhi and Jaunpur',
        points: [
          { text: 'Persian words of government such as tax, kingship and tribute come easily to Ravidās, and he turns them round in his song.', evidence: 'documented' },
          { text: 'Legend says that Sultan Sikandar Lodī tried to have Kabīr killed three times, and failed. There is no firm evidence of a meeting.', evidence: 'debated' },
        ],
      },
      {
        id: 'economic',
        label: 'Work and trade',
        weight: 3,
        headline: 'Honest work is no shame',
        points: [
          { text: 'Loom, thread, dye, leather and market fill the poems. God himself is called a weaver.', evidence: 'documented' },
          { text: 'Weaving towns such as Banaras were growing, and songs moved along with the cloth.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'If you are a Brahmin, why were you born like me?',
        points: [
          { text: 'Kabīr asks a Brahmin just that: if you are different, why did you not come into the world by some other way?', evidence: 'documented' },
          { text: 'His family were Julāhās, Muslim weavers, probably converted not long before.', evidence: 'inferred' },
          { text: 'Kabīr’s verses on women are often harsh. Equality had its limits even here.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Language',
        weight: 3,
        headline: 'A couplet that fits in the pocket',
        points: [
          { text: 'A dohā has two lines, and one hearing is enough to remember it. That is why Kabīr is quoted in every bazaar.', evidence: 'documented' },
          { text: 'He also made “upside-down” verses, in which the cow drinks the calf’s milk. They shake the mind awake.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Yogis, Sufis and Vaiṣṇavas',
        points: [
          { text: 'The Nāth yogis gave them the language of breath and inner sound. The Sufis were their neighbours. From the Vaiṣṇavas came the name of Rām.', evidence: 'documented' },
          { text: 'Kabīr’s Rām is not the prince of Ayodhyā, but a name for what cannot be named.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Banaras and Maghar',
        points: [
          { text: 'People believed that whoever died in Banaras was saved, and whoever died in Maghar was not. Kabīr ended his life in Maghar.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Caste rules that followed people everywhere',
        'Two religions side by side, each sure of itself',
        'Craftsmen with a sharp tongue and a good ear',
      ],
      idea: 'God without form lives in everyone, so nobody is high or low',
      changed: [
        'Hindi poetry got some of its best-loved lines',
        'The Sikh scripture gave a place to poets from many castes',
        'Ravidās’s city still inspires those who ask for equality',
      ],
    },
    timeline: {
      title: 'Voices of the north',
      note: 'The birth and death years of Kabīr and Ravidās are not certain.',
      range: [1250, 1700],
      lives: [
        { name: 'Nāmdev', from: 1270, to: 1350, dates: '1270–1350', note: 'From Pandharpur to Punjab' },
        { name: 'Kabīr', from: 1440, to: 1518, dates: '15th c.', note: 'Weaver of Banaras' },
        { name: 'Ravidās', from: 1450, to: 1520, dates: 'c. 15th–16th c.', note: 'Leather-worker of Banaras' },
        { name: 'Guru Nānak', from: 1469, to: 1539, dates: '1469–1539', note: 'First of the Sikh Gurus' },
        { name: 'Dādū Dayāl', from: 1544, to: 1603, dates: '1544–1603', note: 'His followers collected the songs of many Sants' },
      ],
      meanwhile: [
        { year: 1489, when: '1489', text: 'Sikandar Lodī becomes sultan of Delhi' },
        { year: 1498, when: '1498', text: 'Vasco da Gama lands near Calicut' },
        { year: 1582, when: '1582', text: 'Fatehpur manuscript: one of the oldest with songs of Kabīr' },
        { year: 1604, when: '1604', text: 'The Ādi Granth is compiled' },
      ],
    },
    claims: [
      {
        claim: 'Was Kabīr a Hindu or a Muslim?',
        answer: 'He would have laughed at the question. He grew up in a family of Muslim weavers, and tradition makes the Vaiṣṇava Rāmānanda his teacher. In his songs he teases both sides. After his death, the legend goes, Hindus and Muslims quarrelled over his body and found only flowers under the sheet.',
        evidence: 'debated',
      },
      {
        claim: 'Do Mīrābāī, Sūrdās and Tulsīdās belong here?',
        answer: 'They are often listed together, but there is a difference. They sang to Kṛṣṇa and Rāma with form and story, which is called saguṇa. Kabīr and Ravidās sang to a God without form, nirguṇa. The line is not sharp, and singers have always crossed it.',
        evidence: 'debated',
      },
      {
        claim: 'Was Ravidās the teacher of Mīrābāī?',
        answer: 'Tradition says so, and some songs in her name mention him. But the dates are difficult, and the earliest sources do not settle it. Many Dalit communities hold the link dear: a princess at the feet of a leather-worker.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Bījak', by: 'Kabīr', note: 'The collection of the Kabīr Panth in the east.' },
      { name: 'Ādi Granth', by: 'compiled by Guru Arjan, 1604', note: 'Many hymns of Kabīr, with others by Nāmdev and Ravidās.' },
      { name: 'Pañcvāṇī', by: 'the followers of Dādū', note: 'Songs of five Sants: Dādū, Kabīr, Nāmdev, Ravidās, Hardās.' },
      { name: 'Rāmcaritmānas', by: 'Tulsīdās', note: 'The other great stream, devotion with form: the story of Rāma in Avadhī.' },
    ],
    sources: [
      { text: 'Ravidās, Begampurā and bhakti (Outlook)', href: 'https://www.outlookindia.com/culture-society/guru-ravidass-begumpura-and-bhakti-episteme' },
      { text: 'Begampurā of Sant Raidās (Countercurrents)', href: 'https://countercurrents.org/2025/02/begumpura-of-sant-raidas-first-interpretation/' },
      { text: 'Kabīr: oral to manuscript transitions (Project MUSE)', href: 'https://muse.jhu.edu/article/607339' },
      { text: 'Early Kabīrian songs and their variants (Project MUSE)', href: 'https://muse.jhu.edu/article/723909' },
      { text: 'Wikipedia: Kabir', href: 'https://en.wikipedia.org/wiki/Kabir' },
      { text: 'Wikipedia: Ravidas', href: 'https://en.wikipedia.org/wiki/Ravidas' },
    ],
  },
  'bhakti/gaudiya': {
    hook: 'In Bengal they danced through the streets with drums. In Maharashtra they walked for three weeks in the rain. Both had found that you can pray with your feet. Take the flag and set out from Āḷandī.',
    story: [
      {
        figure: 'sealed',
        label: 'The problem',
        title: 'God indoors',
        body: 'Worship took place in the sanctum, study in the paṇḍit’s house, and meditation in a cave. For people who worked all day in the fields or the market, that left very little.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'A scholar who danced, and a boy who wrote in Marathi',
        body: 'Caitanya of Navadvīpa was a young teacher of grammar who gave up his books for the name of Kṛṣṇa. Three hundred years earlier in Maharashtra, Jñāneśvar had put the Gītā into Marathi while still in his teens. Nāmdev, Eknāth and Tukārām came after him.',
      },
      {
        figure: 'roads',
        label: 'The new idea',
        title: 'Take it out on the road',
        body: 'Sing the names together, aloud, in the open. Walk together to meet him. Nobody needs to be invited, and nobody needs a book. In the crowd you forget to ask who is walking next to you.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'Still on the move',
        body: 'Caitanya’s disciples made Vṛndāvana a great centre, and in the twentieth century their kīrtana reached cities all over the world. The Vārī still sets out every monsoon, with hundreds of thousands of walkers.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Drums against an order',
        points: [
          { text: 'The Bengali lives tell that a local qāzī had a drum broken and forbade the singing. Caitanya led a huge procession to his door, they talked, and the ban was lifted.', evidence: 'inferred' },
          { text: 'The present form of the palanquin procession owes much to Haibatrāv Ārphaḷkar in the early nineteenth century, a nobleman who had served the Scindias.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Land and livelihood',
        weight: 3,
        headline: 'A pilgrimage that fits the farming year',
        points: [
          { text: 'The Vārī comes when many fields have just been sown. Farmers can leave for three weeks.', evidence: 'inferred' },
          { text: 'Villages on the way feed the walkers. For many families this is an honour that is passed on.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Each bows to the other',
        points: [
          { text: 'Vārkarīs touch one another’s feet and call each other Māulī, “mother”, whatever the age or caste.', evidence: 'documented' },
          { text: 'Yet for centuries Dalits were not allowed into the temple itself. It was opened in 1947, after Sāne Gurujī had fasted for it.', evidence: 'documented' },
          { text: 'Haridās, born in a Muslim family, was among the closest to Caitanya.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Language and music',
        weight: 3,
        headline: 'Drum, cymbals and a simple refrain',
        points: [
          { text: 'The khol in Bengal and the pakhvāj in Maharashtra, with small cymbals in both. The leader sings a line and everyone answers.', evidence: 'documented' },
          { text: 'Bengali and Marathi both grew through these songs and lives of saints.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Kṛṣṇa the lover, Viṭṭhal the mother',
        points: [
          { text: 'In Bengal the model is Rādhā’s love for Kṛṣṇa. In Maharashtra Viṭṭhal is often called mother, and he waits on a brick with his hands on his hips.', evidence: 'documented' },
          { text: 'Caitanya wrote very little: eight verses, by tradition. His disciples, the six Gosvāmīs, wrote the great books.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Caitanya in Paṇḍharpūr',
        points: [
          { text: 'His Bengali biography says that on his journey through the south he also came to Paṇḍharpūr, bathed in the Bhīmā and danced before Viṭṭhal.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Worship behind doors and in a learned language',
        'Working people with little time to spare',
        'A love of drums, dance and company',
      ],
      idea: 'Sing his name together and walk towards him together',
      changed: [
        'The street and the road became places of worship',
        'Marathi and Bengali gained great religious literature',
        'Every year hundreds of thousands of strangers live as one family for three weeks',
      ],
    },
    timeline: {
      title: 'Two streams side by side',
      note: 'The Vārī is older than Jñāneśvar, but nobody knows how old.',
      range: [1200, 1900],
      lives: [
        { name: 'Jñāneśvar', from: 1275, to: 1296, dates: '1275–1296', note: 'Jñāneśvarī, 1290' },
        { name: 'Caitanya', from: 1486, to: 1533, dates: '1486–1533', note: 'Navadvīpa, then Puri' },
        { name: 'Eknāth', from: 1533, to: 1599, dates: '1533–1599', note: 'Prepared a careful text of the Jñāneśvarī' },
        { name: 'Tukārām', from: 1608, to: 1650, dates: '1608–1650', note: 'Abhaṅgas' },
        { name: 'Haibatrāv Ārphaḷkar', from: 1780, to: 1836, dates: 'early 19th c.', note: 'Shaped the Āḷandī procession' },
      ],
      meanwhile: [
        { year: 1510, when: 'c. 1510', text: 'Caitanya sets out for the south' },
        { year: 1590, when: '1590', text: 'The Govindadeva temple stands at Vṛndāvana' },
        { year: 1674, when: '1674', text: 'Śivājī is crowned' },
        { year: 1685, when: '1685', text: 'By tradition, Tukārām’s son takes the sandals in a palanquin' },
      ],
    },
    claims: [
      {
        claim: 'Did Jñāneśvar start the Vārī?',
        answer: 'No. His family already went to Paṇḍharpūr, according to tradition. The walk is older than he is. What came later is the palanquin with the sandals, and then the well-ordered procession that we see today.',
        evidence: 'documented',
      },
      {
        claim: 'Was Tukārām a follower of Caitanya?',
        answer: 'In one abhaṅga Tukārām says that his guru came to him in a dream, and names a line of teachers: Rāghava Caitanya, Keśava Caitanya and Bābājī. Because of the name some connect him with Bengal. Most scholars think that these were different people.',
        evidence: 'debated',
      },
      {
        claim: 'Do all barriers fall on the road?',
        answer: 'Some do, and that is what walkers love. But the groups, or diṇḍīs, were often formed along caste lines, and women and Dalits have written about both the freedom and the limits. The ideal is strong enough for people to measure the practice by it.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Jñāneśvarī', by: 'Jñāneśvar', note: 'About nine thousand ovīs on the Gītā, in Marathi.' },
      { name: 'Tukārām Gāthā', by: 'Tukārām', note: 'The abhaṅgas that are sung on the way.' },
      { name: 'Śikṣāṣṭaka', by: 'Caitanya', note: 'Eight verses in Sanskrit. “Be humbler than grass.”' },
      { name: 'Caitanya-caritāmṛta', by: 'Kṛṣṇadāsa Kavirāja', note: 'His life in Bengali, with the visit to Paṇḍharpūr.' },
    ],
    sources: [
      { text: 'Wikipedia: Pandharpur Wari', href: 'https://en.wikipedia.org/wiki/Pandharpur_Wari' },
      { text: 'An interview with Babasaheb Arphalkar on the origins of the Wari (Sahapedia)', href: 'https://sahapedia.org/oral-histories-baba-arphalkar-origins-wari' },
      { text: 'Walking the Wari (People’s Archive of Rural India)', href: 'https://ruralindiaonline.org/article/walking-the-wari' },
      { text: 'Why two palkhis leave every year (Punekar News)', href: 'https://www.punekarnews.in/?p=210164' },
      { text: 'Caitanya-caritāmṛta, Madhya 9.282: the visit to Paṇḍharpūr', href: 'https://prabhupadabooks.com/cc/madhya/9/282' },
      { text: 'Wikipedia: Pandurang Sadashiv Sane', href: 'https://en.wikipedia.org/wiki/Pandurang_Sadashiv_Sane' },
      { text: 'Wikipedia: Chaitanya Mahaprabhu', href: 'https://en.wikipedia.org/wiki/Chaitanya_Mahaprabhu' },
      { text: 'Wikipedia: Six Goswamis of Vrindavan', href: 'https://en.wikipedia.org/wiki/Six_Goswamis_of_Vrindavan' },
    ],
  },
  agamas: {
    hook: 'A block of stone lies on a hillside. Some months later people stand before it with folded hands. What happened in between? The answer is in the Āgamas. Follow the stone.',
    story: [
      {
        figure: 'eclipse',
        label: 'The problem',
        title: 'A fire is put out, a god stays',
        body: 'The Vedic altar was built for the occasion, and the gods were called as guests for a day. But people also wanted a god who stays in one place, whom they could visit and see. For that there were few rules in the Veda.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Priests, yogis and sculptors',
        body: 'Initiated Śaivas, Vaiṣṇavas and Śāktas wrote down what they did. The books say that God himself taught them: Śiva speaks and Pārvatī asks, or, in many Tantras, it is she who teaches.',
      },
      {
        figure: 'strata',
        label: 'The new idea',
        title: 'Whoever worships must first become divine',
        body: 'Worship starts with oneself. The priest places mantras on his own body, breath and mind, and only then turns to the image. The temple is built like a body, and the body is treated like a temple.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'Temples across half of Asia',
        body: 'Between the sixth and the thirteenth century great temples rose all over India, and also in Cambodia and Java. Many temples of the south still follow a named Āgama every day. Buddhists and Jains had Tantras and image rites of their own.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'A king needs a temple',
        points: [
          { text: 'Kings took initiation from Śaiva teachers and gave them land and monasteries. Inscriptions tell us so.', evidence: 'documented' },
          { text: 'A new dynasty that built a great temple showed everyone that heaven was on its side.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and trade',
        weight: 3,
        headline: 'The temple as employer',
        points: [
          { text: 'The walls of the great temple at Thanjavur list its dancers, musicians, accountants, watchmen, and the lamps with the sheep that supplied their ghee.', evidence: 'documented' },
          { text: 'Daily rites need flowers, milk, cloth, oil and rice, and so a town grew around the temple.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Initiation for all, the shrine for a few',
        points: [
          { text: 'Many Tantras open initiation to every caste and to women. Some say that whoever remembers caste after initiation commits a sin.', evidence: 'documented' },
          { text: 'In public temples the right to touch the image stayed with certain families. Who may become a priest is still being argued in the courts of Tamil Nadu.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Science and craft',
        weight: 3,
        headline: 'Measure, stone, sound',
        points: [
          { text: 'The texts deal with choosing the site, testing the soil, the ground plan, proportions of images and casting in metal.', evidence: 'documented' },
          { text: 'The sounds of the alphabet were studied one by one, since every mantra is made of them.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Beside the Veda',
        points: [
          { text: 'Some teachers placed the Āgamas above the Veda, some beside it, and some orthodox scholars refused them altogether.', evidence: 'documented' },
          { text: 'Fire, mantra and the sacred thread came along from the older rites, and local goddesses came in too.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Kashmir, Nepal, the Tamil country',
        points: [
          { text: 'In the cool climate of Nepal very old palm-leaf manuscripts have survived. In the south the rites themselves have survived.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'People wanted a god whom they could see and visit',
        'New kings wanted temples',
        'Yogis had their own practices of mantra and meditation',
      ],
      idea: 'Body, image and temple are built on one plan, and mantra brings all three to life',
      changed: [
        'The temple became the centre of town life',
        'Sculpture, dance and music found a home',
        'The home shrine with its lamp, bell and flowers took the form that we know',
      ],
    },
    timeline: {
      title: 'A thousand years of Āgamas',
      note: 'The dates of these texts are the estimates of scholars. Tradition holds them to be timeless.',
      range: [300, 1300],
      lives: [
        { name: 'Niśvāsa', from: 450, to: 650, dates: 'c. 5th–7th c.', note: 'Among the oldest surviving Śaiva Tantras' },
        { name: 'Pāñcarātra saṃhitās', from: 600, to: 1200, dates: 'c. 7th c. onward', note: 'The great body of Vaiṣṇava texts' },
        { name: 'The masters of Kashmir', from: 850, to: 1050, dates: 'c. 850–1050', note: 'Vasugupta to Kṣemarāja' },
        { name: 'The Coḷa temples', from: 900, to: 1250, dates: 'c. 900–1250', note: 'Rites engraved in stone' },
      ],
      meanwhile: [
        { year: 500, when: 'c. 500', text: 'The stone temple of Deogarh' },
        { year: 770, when: 'c. 770', text: 'Kailāsa temple is cut from the rock at Ellora' },
        { year: 1010, when: '1010', text: 'The great temple of Thanjavur is completed' },
        { year: 1150, when: 'c. 1150', text: 'Angkor Wat rises in Cambodia' },
      ],
    },
    claims: [
      {
        claim: 'Is Tantra black magic?',
        answer: 'Very little of it. Most of these texts speak of mantra, meditation, initiation, temples and philosophy. Some do contain spells, and some streams used forbidden things such as wine as a test of freedom from disgust and fear. That small part has become the whole in popular films.',
        evidence: 'documented',
      },
      {
        claim: 'Are people worshipping a stone?',
        answer: 'Ask the texts. Before consecration it is a stone, and a sculptor may stand on it. Afterwards the deity is held to be present in it. If the image is badly broken, another rite asks the deity to leave, and the stone is put into water.',
        evidence: 'documented',
      },
      {
        claim: 'Do all temples follow an Āgama?',
        answer: 'No. In the south many do, and can name it. In the north and in Maharashtra most follow Purāṇic and local handbooks, and the priest of a village goddess goes by what his mother or father taught him.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Kāmikāgama', by: 'Śaiva-siddhānta', note: 'Much used in the temples of the south.' },
      { name: 'Sātvata-, Pauṣkara- and Jayākhya-saṃhitā', by: 'Pāñcarātra', note: 'The three “jewels” of Vaiṣṇava worship.' },
      { name: 'Vijñāna-bhairava', by: 'Trika', note: '112 ways into meditation.' },
      { name: 'Mayamata', by: 'attributed to Maya', note: 'Building houses, temples and images.' },
    ],
    sources: [
      { text: 'Wikipedia: Āgama (Hinduism)', href: 'https://en.wikipedia.org/wiki/Agama_(Hinduism)' },
      { text: 'Temple worship and rituals as per Śaiva Āgamas (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/temple-worship-and-rituals-as-per-shaiva-agamas' },
      { text: 'Consecration: Kumbhābhiṣekam (The Pluralism Project)', href: 'https://pluralism.org/consecration-kumbhabhishekam' },
      { text: 'Opening the eyes of the deity (Hindupedia)', href: 'https://www.hindupedia.com/en/Aksimocana' },
      { text: 'Pratiṣṭhā and jīrṇoddhāra (National Sanskrit University)', href: 'https://nsktu.ac.in/wp-content/uploads/2022/01/M30-Pratishtha-and-Jirnoddhara-by-Prof-Rani-Sadasiva-Murty.pdf' },
      { text: 'Wikipedia: Prana pratishtha', href: 'https://en.wikipedia.org/wiki/Prana_pratishtha' },
    ],
  },
  'agamas/shaiva': {
    hook: 'A cow is tied to a post. To the Śaivas this is a picture of us all. They agreed on the picture, and argued for a thousand years about who unties the rope. Hear five of their voices.',
    story: [
      {
        figure: 'surrounded',
        label: 'The problem',
        title: 'Tied, without knowing it',
        body: 'We think that we are free, yet we run where habit, fear and desire pull us. The Śaivas call this state paśu, an animal on a rope. Good deeds only bring a longer rope.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Ash-covered men, temple priests, a king’s minister',
        body: 'Lakulīśa in Gujarat gathered pupils who smeared themselves with ash. Temple priests in the south wrote handbooks of worship. In Kashmir householders such as Abhinavagupta wrote philosophy, music and poetry together. Basavaṇṇa was a minister at a royal court.',
      },
      {
        figure: 'climb',
        label: 'The new idea',
        title: 'Thirty-six steps, not twenty-five',
        body: 'The Sāṃkhya philosophers had counted twenty-five levels of reality, from earth up to pure spirit. The Śaivas added eleven more above them, up to Śiva. What had been the summit became a landing on the stairs.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'From Kashmir to Java',
        body: 'Śaiva teachers were gurus to kings in India, Cambodia and Java. Later the houses in the north declined, while in the Tamil country the temple rites went on without a break. In the twentieth century the Kashmir texts were printed, and found new readers across the world.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'The king kneels before the teacher',
        points: [
          { text: 'Between the fifth and thirteenth centuries many kings call themselves “supreme devotees of Śiva” in their inscriptions.', evidence: 'documented' },
          { text: 'The initiation offered to a king was a short one. He had no time for daily rites, so he gave gifts instead.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and trade',
        weight: 2,
        headline: 'Monasteries with land',
        points: [
          { text: 'Śaiva monasteries, or maṭhas, received whole villages. They ran schools, kitchens and hospitals.', evidence: 'documented' },
          { text: 'The Vīraśaivas had many traders and craftsmen, and taught that honest work is worship.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'A caste of Śiva’s own',
        points: [
          { text: 'Texts of the Siddhānta give initiation to all four varṇas and to women, though often of a lesser kind.', evidence: 'documented' },
          { text: 'Basavaṇṇa’s circle supported a marriage between a tanner’s son and a Brahmin’s daughter. Tradition tells that their fathers were put to death for it.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Thought and practice',
        weight: 3,
        headline: 'A close look at awareness',
        points: [
          { text: 'The Kashmir teachers asked how we recognise anything at all, and answered the Buddhist philosophers in detail.', evidence: 'documented' },
          { text: 'They observed the gap between two breaths and two thoughts, and the moment of a sneeze or of wonder.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Outside in, inside out',
        points: [
          { text: 'In every Śaiva pūjā the priest first burns up his own body in thought, and builds a new one from mantras.', evidence: 'documented' },
          { text: 'Older groups lived in cremation grounds and carried a skull. Later teachers turned this into an inner rite.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'A valley and a delta',
        points: [
          { text: 'Kashmir, with its schools and its trade routes, gave the philosophy. The rich Kāverī delta kept the temples.', evidence: 'inferred' },
        ],
      },
    ],
    chain: {
      pressures: [
        'A wish for freedom in this very life',
        'Kings in search of powerful rites',
        'Sharp debate with Buddhists and Vedāntins',
      ],
      idea: 'The soul is of the same nature as Śiva, and only the rope hides it',
      changed: [
        'A daily temple liturgy that is still in use',
        'A philosophy of recognition, and a theory of rasa along with it',
        'A movement in Kannada that spoke up for equality',
      ],
    },
    timeline: {
      title: 'Śaivas through the ages',
      note: 'Early dates are approximate. The dates of Lakulīśa in particular are uncertain.',
      range: [100, 1300],
      lives: [
        { name: 'Pāśupatas', from: 150, to: 1000, dates: 'c. 2nd–10th c.', note: 'Lakulīśa and his followers' },
        { name: 'Early Siddhānta texts', from: 450, to: 900, dates: 'c. 5th–9th c.', note: 'Niśvāsa, Kiraṇa, Kāmika and others' },
        { name: 'Vasugupta to Kṣemarāja', from: 850, to: 1050, dates: 'c. 850–1050', note: 'The Kashmir masters' },
        { name: 'Basavaṇṇa', from: 1131, to: 1167, dates: '12th c.', note: 'Kalyāṇa in Karnataka' },
        { name: 'Meykaṇṭār', from: 1200, to: 1280, dates: '13th c.', note: 'Siddhānta in Tamil verse' },
      ],
      meanwhile: [
        { year: 380, when: '380', text: 'A pillar at Mathurā names a line of Śaiva teachers' },
        { year: 630, when: 'c. 630', text: 'Xuanzang meets ash-smeared ascetics' },
        { year: 802, when: '802', text: 'The kingdom of Angkor begins, with Śaiva rites' },
        { year: 1010, when: '1010', text: 'The great temple of Thanjavur' },
      ],
    },
    claims: [
      {
        claim: 'Were the Śiva-sūtras found on a rock?',
        answer: 'So tradition says. Śiva appeared to Vasugupta in a dream and told him of a rock with the sūtras on it. Another early account says that he received them in the dream itself. Historians regard Vasugupta, in the ninth century, as their author or first teacher.',
        evidence: 'debated',
      },
      {
        claim: 'Is there one Śaiva teaching about the world?',
        answer: 'No, and that is what makes it interesting. For the Siddhānta, God, souls and world are three real things. For the Trika there is only consciousness, and the world is its play. Both read many of the same Āgamas!',
        evidence: 'documented',
      },
      {
        claim: 'Are Vīraśaivas and Liṅgāyats the same?',
        answer: 'Opinions differ. Many use the two words for one community. Others say that Liṅgāyats follow Basavaṇṇa and are separate from an older Vīraśaiva tradition. The question has also been a political one in Karnataka in recent years.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Pāśupata-sūtra', by: 'tradition: Lakulīśa', note: 'With Kauṇḍinya’s commentary. The strange observances are here.' },
      { name: 'Kiraṇa and Kāmika Āgamas', by: 'Siddhānta', note: 'Two of the twenty-eight.' },
      { name: 'Śiva-sūtra', by: 'Vasugupta', note: 'It opens with two words: caitanyam ātmā.' },
      { name: 'Tantrāloka', by: 'Abhinavagupta', note: 'Light on the Tantras: the great synthesis of Kashmir.' },
    ],
    sources: [
      { text: 'Kashmiri Śaiva philosophy (Internet Encyclopedia of Philosophy)', href: 'https://iep.utm.edu/kashmiri/' },
      { text: 'Wikipedia: Shaiva Siddhanta', href: 'https://en.wikipedia.org/wiki/Shaiva_Siddhanta' },
      { text: 'Wikipedia: Pashupata Shaivism', href: 'https://en.wikipedia.org/wiki/Pashupata_Shaivism' },
      { text: 'Wikipedia: Lakulisa Mathura Pillar Inscription', href: 'https://en.wikipedia.org/wiki/Lakulisa_Mathura_Pillar_Inscription' },
      { text: 'Wikipedia: Kashmir Shaivism', href: 'https://en.wikipedia.org/wiki/Kashmir_Shaivism' },
      { text: 'Wikipedia: Lingayatism', href: 'https://en.wikipedia.org/wiki/Lingayatism' },
    ],
  },
  'agamas/vaishnava': {
    hook: 'You are thirsty. There is water in five places: at the edge of the universe, in an ocean, in a flood, under the ground, and in a pool at your feet. This is how a Tamil teacher explained why God lives in an image.',
    story: [
      {
        figure: 'climb',
        label: 'The problem',
        title: 'A God too great to reach',
        body: 'The Upaniṣads spoke of the infinite. But can you put a garland on the infinite, or tell it what happened at home today? The devotees of Viṣṇu wanted both, a God without limits and one within reach.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Two families of priests',
        body: 'The Vaikhānasas are priests by birth, and keep close to Vedic mantras. The followers of the Pāñcarātra receive initiation. Yāmuna and Rāmānuja defended the Pāñcarātra as true revelation. Between them the two traditions look after most of the great Viṣṇu temples of the south.',
      },
      {
        figure: 'seed',
        label: 'The new idea',
        title: 'The greatest makes himself small',
        body: 'God comes down by steps, and the last step is the image. It is no mere symbol. It counts as a descent like Rāma or Kṛṣṇa, called arcā-avatāra. And he stays on, in spite of heat, dust and our forgetfulness.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'A day of care, a year of festivals',
        body: 'From waking song to bedtime every hour of the temple was given a shape. Outside, the metal images go visiting on Garuḍa, on an elephant or in a boat. In many homes too the day is still arranged around feeding the deity first.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'A Greek ambassador’s pillar',
        points: [
          { text: 'At Besnagar in central India Heliodorus, an envoy of a Greek king, set up a Garuḍa pillar for Vāsudeva in the second century BCE. On it he calls himself a Bhāgavata.', evidence: 'documented' },
          { text: 'The Gupta kings put Garuḍa on their coins and called themselves great devotees of Viṣṇu.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and trade',
        weight: 3,
        headline: 'The god who owns the land',
        points: [
          { text: 'In law the deity could own fields, jewels and tanks. Inscriptions at Tirupati record gifts invested in irrigation, with the yield used for food offerings.', evidence: 'documented' },
          { text: 'The food that had been offered was shared out afterwards, and shares in it could be given and even sold.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Who may come close?',
        points: [
          { text: 'Pāñcarātra texts offer initiation to all four varṇas and to women.', evidence: 'documented' },
          { text: 'Tamil hymns of the Āḻvārs, some of them of humble birth, are recited in the temple alongside the Veda.', evidence: 'documented' },
          { text: 'Even so, many communities had to stay outside the gates until the temple entry movements of the twentieth century.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Science and craft',
        weight: 2,
        headline: 'Architecture as theology',
        points: [
          { text: 'A temple may have three storeys, with Viṣṇu standing, sitting and lying down, as at Uttiramērūr and Kāñcī.', evidence: 'documented' },
          { text: 'The texts give detailed measures for images, halls and pavilions.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'The day in five parts',
        points: [
          { text: 'Go to God in the morning, gather what is needed, worship, study, and end the day in yoga. This is how the Pāñcarātra divides the day.', evidence: 'documented' },
          { text: 'The meaning of the name, “five nights”, is explained in many ways. Nobody knows for certain.', evidence: 'debated' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'An island and seven hills',
        points: [
          { text: 'Śrīraṅgam lies on an island in the Kāverī and follows the Pāñcarātra. Tirumala stands on seven hills and follows the Vaikhānasa.', evidence: 'documented' },
          { text: 'One of the oldest inscriptions with the names Saṃkarṣaṇa and Vāsudeva is in the Nāṇeghāṭ cave near Junnar in Maharashtra.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Longing for a God who is near',
        'Kings and towns with great temples to run',
        'Critics who asked whether these texts agreed with the Veda',
      ],
      idea: 'God himself chooses to live in the image, and lets us take care of him',
      changed: [
        'A temple day arranged like the day of a king',
        'Festivals that take the god out to the people',
        'A place for Tamil hymns beside Sanskrit mantras',
      ],
    },
    timeline: {
      title: 'From a pillar to a temple city',
      note: 'The dates of the saṃhitās are uncertain and much discussed.',
      range: [-200, 1500],
      lives: [
        { name: 'Early Bhāgavatas', from: -150, to: 300, dates: 'c. 2nd c. BCE–3rd c. CE', note: 'Inscriptions to Vāsudeva' },
        { name: 'The older saṃhitās', from: 600, to: 1000, dates: 'c. 7th–10th c.', note: 'Sātvata, Pauṣkara, Jayākhya' },
        { name: 'Yāmuna', from: 960, to: 1038, dates: '10th–11th c.', note: 'Defended the Pāñcarātra' },
        { name: 'Rāmānuja', from: 1077, to: 1157, dates: '11th–12th c.', note: 'Organised the worship at Śrīraṅgam' },
        { name: 'Piḷḷai Lokācārya', from: 1205, to: 1311, dates: '13th–14th c.', note: 'The comparison with water' },
      ],
      meanwhile: [
        { year: -110, when: 'c. 110 BCE', text: 'Heliodorus sets up his Garuḍa pillar' },
        { year: 400, when: 'c. 400', text: 'The Udayagiri caves are carved, with the great Varāha' },
        { year: 966, when: '966', text: 'A silver image is given at Tirumala for processions' },
        { year: 1323, when: 'c. 1323', text: 'Śrīraṅgam is attacked, and the image is carried away to safety' },
      ],
    },
    claims: [
      {
        claim: 'Do Tirupati and Śrīraṅgam worship differently?',
        answer: 'Yes. Tirupati follows the Vaikhānasa and Śrīraṅgam the Pāñcarātra. Mantras, gestures and the training of the priests differ. A visitor would hardly notice, for the main thing is the same: the god is received as a living person.',
        evidence: 'documented',
      },
      {
        claim: 'Did Rāmānuja change the worship at Śrīraṅgam?',
        answer: 'The temple chronicle says that he replaced the Vaikhānasa way with the Pāñcarātra, and gave many groups a part in the service. It was written down later, and grew over time. That he reorganised the temple is widely accepted.',
        evidence: 'inferred',
      },
      {
        claim: 'Is the image only for beginners?',
        answer: 'Many Indian thinkers have said so: first the image, later the formless. Piḷḷai Lokācārya turns this round. The image is where God’s kindness is greatest, since here he depends on us. That is not the lowest step. It is the last and the deepest.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Jayākhya- and Sātvata-saṃhitā', by: 'Pāñcarātra', note: 'Initiation, mantra and worship.' },
      { name: 'Vimānārcana-kalpa', by: 'Marīci', note: 'A handbook of the Vaikhānasas, on building and worship.' },
      { name: 'Āgama-prāmāṇya', by: 'Yāmuna', note: 'Why the Pāñcarātra may be trusted.' },
      { name: 'Śrīvacana-bhūṣaṇam', by: 'Piḷḷai Lokācārya', note: 'Short sūtras on grace. The five waters are in sūtra 39.' },
    ],
    sources: [
      { text: 'Śrīvacana-bhūṣaṇam, sūtra 39: the five waters', href: 'https://granthams.koyil.org/2021/01/24/srivachana-bhushanam-suthram-39-english/' },
      { text: 'Wikipedia: Vaikhanasas', href: 'https://en.wikipedia.org/wiki/Vaikhanasas' },
      { text: 'Wikipedia: Pancharatra', href: 'https://en.wikipedia.org/wiki/Pancharatra' },
      { text: 'Wikipedia: Heliodorus pillar', href: 'https://en.wikipedia.org/wiki/Heliodorus_pillar' },
      { text: 'Wikipedia: Pillai Lokacharya', href: 'https://en.wikipedia.org/wiki/Pillai_Lokacharya' },
    ],
  },
  'agamas/shakta': {
    hook: 'At first sight she is terrifying. A sword, a garland of heads, a tongue hanging out. But to her worshippers this picture is a page of writing. Touch the signs and read it.',
    story: [
      {
        figure: 'seed',
        label: 'The problem',
        title: 'A still God and a moving world',
        body: 'If the highest reality is calm and unchanging, where does all this movement come from? Seeds sprout, hearts beat, stars burn. Something must be at work. And why do most descriptions of that something sound male?',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Village goddesses, yogis and scholars',
        body: 'Every village had its own mother, who protected it and who could be angry. Yogis at cremation grounds and scholars in Kashmir, Bengal, Assam and the south found the one behind the many. Kings chose her as the guardian of their house.',
      },
      {
        figure: 'eclipse',
        label: 'The new idea',
        title: 'She is the power, and power is everything',
        body: 'Śakti means the ability to do. Fire and its heat cannot be separated, and it is the same with Śiva and Śakti. The world, then, is no trap and no illusion. It is her body. So the body, the senses and ordinary life can also become a way to freedom.',
      },
      {
        figure: 'routes',
        label: 'What happened next',
        title: 'From the cremation ground to the living room',
        body: 'Fierce rites became a meditation, and the goddess became Mā. In eighteenth-century Bengal Rāmprasād scolded her in his songs like a cross child. Durgā Pūjā and Navarātra became festivals for everybody.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'The sword from the goddess',
        points: [
          { text: 'Royal houses had their own goddess, and on Vijayādaśamī weapons were worshipped. The Marathas looked to Bhavānī of Tuljāpūr.', evidence: 'documented' },
          { text: 'In the struggle for freedom the motherland herself was sung to as a goddess, in “Vande Mātaram”.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Land and livelihood',
        weight: 2,
        headline: 'Sprouting seeds, spreading disease',
        points: [
          { text: 'Navarātra falls around harvest time. In Maharashtra grain is sown beside the pot and sprouts in nine days.', evidence: 'documented' },
          { text: 'Goddesses such as Śītalā were asked to protect people from smallpox.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Every woman is her form',
        points: [
          { text: 'Tantras say that all women are forms of the Goddess, that they must not be harmed, and that they may be gurus.', evidence: 'documented' },
          { text: 'How far that changed the lives of ordinary women is another matter. The texts were mostly written by men, for men.', evidence: 'debated' },
        ],
      },
      {
        id: 'scientific',
        label: 'Body and sound',
        weight: 3,
        headline: 'A map of the inner body',
        points: [
          { text: 'Letters, breath and points in the body were joined into one map for meditation. Different texts draw the map differently.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Two families',
        points: [
          { text: 'The Śrīkula worships the gentle Lalitā or Tripurasundarī, chiefly in the south. The Kālīkula worships Kālī and Tārā, chiefly in Bengal and Assam.', evidence: 'documented' },
          { text: 'Some streams used wine and meat in secret rites, and others replaced them with milk, ginger and flowers.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 3,
        headline: 'The whole country is her body',
        points: [
          { text: 'The story goes that Satī’s body fell in pieces all over the land, and each spot became a pīṭha. The usual number is fifty-one, but the lists differ.', evidence: 'documented' },
          { text: 'At Kāmākhyā in Assam there is no image, only a cleft in the rock with a spring.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Old mothers of villages, forests and rivers',
        'Kings who needed a strong protector',
        'Yogis who were looking for power within the body',
      ],
      idea: 'The power that moves everything is one, and she is the Goddess',
      changed: [
        'The world and the body were seen as divine',
        'Songs in Bengali in which God is a mother',
        'Navarātra and Durgā Pūjā, shared by whole towns',
      ],
    },
    timeline: {
      title: 'The Goddess through the ages',
      note: 'Clay figures of women are far older, but nobody can be sure how they were worshipped.',
      range: [400, 1950],
      lives: [
        { name: 'Devī-māhātmya', from: 450, to: 650, dates: 'c. 5th–6th c.', note: 'All gods lend her their power' },
        { name: 'The Kula and Krama Tantras', from: 800, to: 1100, dates: 'c. 9th–11th c.', note: 'Kālī and Kubjikā' },
        { name: 'Pūrṇānanda', from: 1520, to: 1590, dates: '16th c.', note: 'The description of six cakras' },
        { name: 'Rāmprasād Sen', from: 1720, to: 1781, dates: '18th c.', note: 'Songs to Kālī in Bengali' },
        { name: 'John Woodroffe', from: 1865, to: 1936, dates: '1865–1936', note: 'A judge in Calcutta who made the Tantras known in English' },
      ],
      meanwhile: [
        { year: 640, when: 'c. 640', text: 'The Durgā panel is carved at Mahābalipuram' },
        { year: 1565, when: '1565', text: 'The Kāmākhyā temple is rebuilt' },
        { year: 1757, when: '1757', text: 'The Battle of Plassey' },
        { year: 1855, when: '1855', text: 'The Kālī temple at Dakshineswar opens' },
      ],
    },
    claims: [
      {
        claim: 'Have there always been seven cakras in rainbow colours?',
        answer: 'No. The texts speak of five, six, nine, twelve or more. The set we know, six and one above, spread mainly through Pūrṇānanda’s work of 1577, and through Woodroffe’s English version in The Serpent Power. The colours in that text are not those of the rainbow.',
        evidence: 'documented',
      },
      {
        claim: 'Is Kālī an evil goddess?',
        answer: 'Colonial writers often said so, and films still do. For her devotees she destroys what is false: demons, fear and pride. She is asked for protection just as a child runs to its mother, even to one with a temper.',
        evidence: 'documented',
      },
      {
        claim: 'Is the goddess older than the Veda?',
        answer: 'Perhaps some of her forms are. Female figures from Harappa have often been called “mother goddesses”, but nothing is written on them. In the Ṛgveda there is a strong hymn in which Vāc, speech, says of herself: “I move with the Rudras, I hold up heaven and earth.”',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Devī-māhātmya', by: 'part of the Mārkaṇḍeya Purāṇa', note: 'Also called Durgā Saptaśatī. Recited at Navarātra.' },
      { name: 'Saundarya-laharī', by: 'attributed to Śaṅkarācārya', note: 'A hundred verses on the beauty and power of the Goddess.' },
      { name: 'Tantrasāra', by: 'Kṛṣṇānanda Āgamavāgīśa', note: 'A great handbook of worship from Bengal.' },
      { name: 'Ṣaṭ-cakra-nirūpaṇa', by: 'Pūrṇānanda, 1577', note: 'A description of the six cakras.' },
    ],
    sources: [
      { text: 'Wikipedia: Mundamala, the garland of fifty letters', href: 'https://en.wikipedia.org/wiki/Mundamala' },
      { text: 'Woodroffe on the garland of letters (Sacred Texts)', href: 'https://sacred-texts.com/tantra/sas/sas25.htm' },
      { text: 'Ṣaṭ-cakra-nirūpaṇa in English (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/book/shat-cakra-nirupana-english' },
      { text: 'Wikipedia: Chakra', href: 'https://en.wikipedia.org/wiki/Chakra' },
      { text: 'Wikipedia: Krishnananda Agamavagisha', href: 'https://en.wikipedia.org/wiki/Krishnananda_Agamavagisha' },
      { text: 'Wikipedia: Ramprasad Sen', href: 'https://en.wikipedia.org/wiki/Ramprasad_Sen' },
    ],
  },
  'tantra-texts': {
    hook: 'A breath, a fright, a question. For the authors of these books each one is a door into the same room. Which of them do you have with you today? Open that one.',
    story: [
      {
        figure: 'sealed',
        label: 'The problem',
        title: 'Not for everyone’s ears',
        body: '“Guard this with care,” the Tantras say again and again. What was powerful was not to fall into careless hands. So the texts hide things. They scramble mantras, use code words, and break off with: “the rest from the teacher’s mouth.”',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Someone asks, someone answers',
        body: 'Most Tantras are conversations. Pārvatī asks and Śiva answers, or it is the other way round. She is not shy: “I have heard all that, and I still have my doubts.” Behind them stood real teachers and pupils, in Kashmir, Bengal, Nepal and the south.',
      },
      {
        figure: 'strata',
        label: 'The new idea',
        title: 'One light, many windows',
        body: 'These six books say very different things, but they share one conviction. There is a single living consciousness, and it is not far away. The body, the senses and daily life are its house. So the search can start wherever you happen to be.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'From whisper to screen',
        body: 'For centuries the texts were copied by hand on palm leaf and birch bark. From 1911 the state of Jammu and Kashmir had many of them printed in Srinagar. Today thousands of manuscripts can be read online. The whisper has become public, but the need for a guide has not gone away.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Protection wanted',
        points: [
          { text: 'Kings asked Tantric teachers for rites of protection, victory and rain, and supported them.', evidence: 'documented' },
          { text: 'When dynasties fell, the big institutions went with them. Teaching at home, from guru to pupil, survived.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and trade',
        weight: 2,
        headline: 'Books on the move',
        points: [
          { text: 'Trade routes linked Kashmir, Nepal, Bengal and Tibet. Teachers and manuscripts used the same roads as the merchants.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Householders too',
        points: [
          { text: 'You did not have to leave home. Many of the great authors lived in families, or among pupils of both sexes.', evidence: 'documented' },
          { text: 'Initiation was often open to all castes, at least within the circle.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Thought and language',
        weight: 3,
        headline: 'Sound under the lens',
        points: [
          { text: 'The authors knew grammar, logic and the theory of poetry very well, and used them all.', evidence: 'documented' },
          { text: 'They described states of attention with great precision, from their own observation.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Hindu, Buddhist, Jain',
        points: [
          { text: 'Buddhists had Tantras as well, and whole passages are found on both sides. Who took from whom is argued case by case.', evidence: 'debated' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 3,
        headline: 'What the climate keeps',
        points: [
          { text: 'In the cool of Nepal palm leaves can last a thousand years. In the damp heat of Bengal and Kerala they had to be copied afresh every few generations.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Experiences for which the old texts had no words',
        'A need to protect what was powerful',
        'Pupils who wanted a method, not only a doctrine',
      ],
      idea: 'Any moment of life can become a door, if someone shows you where the handle is',
      changed: [
        'Clear descriptions of attention and awareness',
        'A philosophy and an aesthetics from the same pens',
        'A path that does not require leaving home',
      ],
    },
    timeline: {
      title: 'The books in time',
      note: 'The older Tantras have no author and no date. These are the estimates of scholars.',
      range: [400, 2000],
      lives: [
        { name: 'The first Śaiva Tantras', from: 450, to: 700, dates: 'c. 5th–7th c.', note: 'Niśvāsa and others' },
        { name: 'Bhairava Tantras', from: 650, to: 900, dates: 'c. 7th–9th c.', note: 'Vijñāna-bhairava among them' },
        { name: 'The Kashmir masters', from: 850, to: 1050, dates: 'c. 850–1050', note: 'Śiva-sūtra, Spanda, Pratyabhijñā, Tantrāloka' },
        { name: 'Śrī-vidyā and the later Kaula', from: 1000, to: 1500, dates: 'c. 11th–15th c.', note: 'Saundarya-laharī, Kulārṇava' },
        { name: 'The digests', from: 1500, to: 1800, dates: '16th–18th c.', note: 'Tantrasāra in Bengal' },
      ],
      meanwhile: [
        { year: 1200, when: 'c. 1200', text: 'Nālandā and Vikramaśīla fall' },
        { year: 1911, when: '1911', text: 'The Kashmir Series begins to print the texts' },
        { year: 1919, when: '1919', text: 'Woodroffe’s “The Serpent Power” appears' },
      ],
    },
    claims: [
      {
        claim: 'If these books are secret, why are they on the internet?',
        answer: 'The secret was never only the words. A recipe does not make a cook. The texts themselves say that a mantra read from a book is dead without a teacher. What we can read is the philosophy, the poetry and the outline. That is a great deal.',
        evidence: 'documented',
      },
      {
        claim: 'Is “Tantra” about sex?',
        answer: 'In a small number of texts, a union of man and woman forms part of a rare and strictly guarded rite. In the vast majority there is nothing of the kind. The modern Western courses under this name are a recent invention.',
        evidence: 'documented',
      },
      {
        claim: 'Āgama and Tantra: is there a difference?',
        answer: 'The two words are used for the same kind of book. Śaiva-siddhānta and Vaiṣṇava texts are more often called Āgama or Saṃhitā, and Śākta texts Tantra. But the Kāmika calls itself both!',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Śiva-sūtra and Spanda-kārikā', by: '9th century', note: 'Aphorisms and verses, the seed of the Kashmir schools.' },
      { name: 'Vijñāna-bhairava', by: 'no author named', note: '112 practices.' },
      { name: 'Tantrāloka', by: 'Abhinavagupta', note: 'Thirty-seven chapters on the whole tradition.' },
      { name: 'Kulārṇava', by: 'no author named', note: 'The ocean of the Kula.' },
    ],
    sources: [
      { text: 'Muktabodha Digital Library', href: 'https://muktabodha.org/digital-library/' },
      { text: 'Kashmir Series of Texts and Studies (library record)', href: 'https://www.oeaw.ac.at/resources/Record/AC02807069' },
      { text: 'Kashmiri Śaiva philosophy (Internet Encyclopedia of Philosophy)', href: 'https://iep.utm.edu/kashmiri/' },
      { text: 'Wikipedia: Tantras (Hinduism)', href: 'https://en.wikipedia.org/wiki/Tantras_(Hinduism)' },
    ],
  },
  'tantra-texts/shiva-sutra': {
    hook: 'On a mountain near Srinagar lies a great rock. There, people say, a man found a whole philosophy in seventy-seven short sentences. Some have only two words. Read them slowly.',
    story: [
      {
        figure: 'surrounded',
        label: 'The problem',
        title: 'Is the world real, and am I?',
        body: 'In the Kashmir of the ninth century, Buddhists said that there was no lasting self. The Śaivas of the Siddhānta said that God and the soul were for ever two. Between them stood somebody whose own experience agreed with neither.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Vasugupta and his pupils',
        body: 'We know very little about Vasugupta himself. He lived in the valley of Harvan below Mount Mahādeva. His pupil Kallaṭa became famous, and more than a century later Kṣemarāja wrote the commentary through which most people read the sūtras today.',
      },
      {
        figure: 'seed',
        label: 'The new idea',
        title: 'Awareness is no thing',
        body: 'Everything you know appears in awareness, but where does awareness itself appear? It cannot be seen as an object, for it is what sees. It is free, it is the same in all, and its other name is Śiva.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'A line that nearly broke',
        body: 'The sūtras grew into the schools of Spanda and Pratyabhijñā. Later few people still knew them. In the twentieth century Swami Lakshman Joo taught them in Srinagar to pupils from all over the world, and so the thread was picked up again.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'A good time under Avantivarman',
        points: [
          { text: 'The chronicle of Kashmir says that in the reign of Avantivarman (855–883) holy men such as Kallaṭa came down to earth to help the people.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Land and livelihood',
        weight: 2,
        headline: 'A river is tamed',
        points: [
          { text: 'The engineer Suyya cleared the bed of the Jhelum and drained the land. Rice became cheaper, says the same chronicle.', evidence: 'documented' },
          { text: 'Good harvests left room for teaching and thinking.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 2,
        headline: 'A valley of schools',
        points: [
          { text: 'Buddhists, grammarians, Vaiṣṇavas and Śaivas lived close together, read one another and argued.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Thought and language',
        weight: 3,
        headline: 'The shortest possible form',
        points: [
          { text: 'A sūtra leaves out every word that can be spared. It is made for memory, and calls for a teacher to explain it.', evidence: 'documented' },
          { text: 'The third section compares the self to a dancer, the mind to a stage and the senses to spectators. The authors knew the theatre well.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Ritual turned inward',
        points: [
          { text: '“The mind is the mantra.” “The body is the offering.” “Knowledge is the food.” Each word of the outer rite gets an inner meaning.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 3,
        headline: 'Śaṅkaropala, Śiva’s rock',
        points: [
          { text: 'People still visit a large rock near Harvan. No writing can be seen on it.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Debate with Buddhists about the self',
        'A Śaivism in which God stayed far away',
        'Experience that wanted a language of its own',
      ],
      idea: 'Consciousness is the self, and it is Śiva',
      changed: [
        'The Spanda teaching of the living pulse',
        'The philosophy of recognition',
        'The idea that rasa and spiritual joy are related',
      ],
    },
    timeline: {
      title: 'The thread of the sūtras',
      note: 'The dates of Vasugupta are inferred from those of his pupil.',
      range: [750, 2000],
      lives: [
        { name: 'Vasugupta', from: 800, to: 870, dates: '9th c.', note: 'The sūtras come to him' },
        { name: 'Kallaṭa', from: 830, to: 890, dates: '9th c.', note: 'His pupil' },
        { name: 'Kṣemarāja', from: 980, to: 1050, dates: '11th c.', note: 'The Vimarśinī commentary' },
        { name: 'Lallā', from: 1320, to: 1392, dates: '14th c.', note: 'Sang the same truth in Kashmiri' },
        { name: 'Swami Lakshman Joo', from: 1907, to: 1991, dates: '1907–1991', note: 'Teacher in Srinagar' },
      ],
      meanwhile: [
        { year: 855, when: '855', text: 'Avantivarman becomes king of Kashmir' },
        { year: 1148, when: '1148', text: 'Kalhaṇa begins his chronicle of Kashmir' },
        { year: 1911, when: '1911', text: 'The Kashmir Series starts with the Śiva-sūtra' },
      ],
    },
    claims: [
      {
        claim: 'Were the sūtras really on a rock?',
        answer: 'The best-known version is by Kṣemarāja: Śiva told Vasugupta in a dream of a rock which would turn over at his touch. Other early authors speak only of a dream, or of teachers whom he met there. So the story was told in several ways quite early.',
        evidence: 'debated',
      },
      {
        claim: 'Are there exactly seventy-seven?',
        answer: 'Kṣemarāja counts seventy-seven, but in Bhāskara’s older commentary the number and the wording differ a little. With such short sentences it is easy to split one or to join two.',
        evidence: 'documented',
      },
      {
        claim: 'Do the three sections teach three paths?',
        answer: 'Kṣemarāja reads them so: the way of Śiva, by direct insight; the way of Śakti, through mantra and thought; and the way of the individual, through breath and body. It is a brilliant reading, but it comes from him. The sūtras themselves do not say it.',
        evidence: 'inferred',
      },
    ],
    texts: [
      { name: 'Śiva-sūtra', by: 'received by Vasugupta', note: 'Seventy-seven sūtras in three sections.' },
      { name: 'Śiva-sūtra-vārttika', by: 'Bhāskara', note: 'An older explanation in verse.' },
      { name: 'Śiva-sūtra-vimarśinī', by: 'Kṣemarāja', note: 'The commentary that made the text famous.' },
      { name: 'Lallā’s vākhs', by: 'Lalleśvarī', note: 'Four-line poems in Kashmiri, three centuries later.' },
    ],
    sources: [
      { text: 'Wikipedia: Shiva Sutras of Vasugupta', href: 'https://en.wikipedia.org/wiki/Shiva_Sutras_of_Vasugupta' },
      { text: 'Wikipedia: Vasugupta', href: 'https://en.wikipedia.org/wiki/Vasugupta' },
      { text: 'Wikipedia: Avantivarman of Kashmir', href: 'https://en.wikipedia.org/wiki/Avantivarman_of_Kashmir' },
      { text: 'Kashmiri Śaiva philosophy (Internet Encyclopedia of Philosophy)', href: 'https://iep.utm.edu/kashmiri/' },
    ],
  },
  'tantra-texts/spanda': {
    hook: 'You are furious. Or overjoyed, or at a complete loss. For an instant every thought stops. The Spanda verses say that this instant is worth more than an hour of meditation, if you notice it. Choose a moment, then open the eye.',
    story: [
      {
        figure: 'eclipse',
        label: 'The problem',
        title: 'A silent God, or a restless world?',
        body: 'If God is pure stillness, the world has nothing to do with him. If he is always changing, then he is like everything else. The thinkers of Kashmir were not content with either.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'A teacher, a pupil and a disputed signature',
        body: 'Some say that Vasugupta wrote these fifty-odd verses, and others that it was his pupil Kallaṭa. The two were close, and perhaps the question would have made them smile.',
      },
      {
        figure: 'lute',
        label: 'The new idea',
        title: 'Stillness that throbs',
        body: 'Spanda means a slight quiver. It is not movement from one place to another, but the liveliness of something that is awake. Think of the sea, which is one, and is never without waves. Consciousness opens its eyes, and there is a world. It closes them, and the world is gone.',
      },
      {
        figure: 'garland',
        label: 'What happened next',
        title: 'A word that spread',
        body: 'Kṣemarāja wrote two commentaries on it, and Abhinavagupta used the idea for music, poetry and the taste of rasa. When a listener’s heart quivers at a song, said the Kashmir teachers, that too is spanda.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 1,
        headline: 'Little to do with the court',
        points: [
          { text: 'The verses ask for no king and no temple. They were passed on within small circles of pupils.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Work and livelihood',
        weight: 1,
        headline: 'Practice while you work',
        points: [
          { text: 'The text says that whoever is awake to spanda finds it at all times, even while busy. That suits people with a household to run.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 2,
        headline: 'Strong feelings are allowed',
        points: [
          { text: 'Many paths tell you to get rid of anger and fear. Here the first thing is to look closely at them.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Observation of the mind',
        weight: 3,
        headline: 'Where does a thought come from?',
        points: [
          { text: 'The text names exact moments to watch: extreme anger, joy, “what shall I do?”, running for one’s life, and the gap between two thoughts.', evidence: 'documented' },
          { text: 'It describes waking, dream and deep sleep, and asks who is there in all three.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Why does a mantra work?',
        points: [
          { text: 'A mantra has no power of its own, say the verses. It draws strength from the same pulse as you do.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 1,
        headline: 'Kashmir again',
        points: [
          { text: 'All the early commentators whom we know of lived in the valley.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'A gap between the still God and the moving world',
        'Buddhists who saw only passing moments',
        'Short sūtras that needed explaining',
      ],
      idea: 'Consciousness is still and yet it pulses, and in sharp moments you can feel it',
      changed: [
        'Emotions became material for practice',
        'Later thinkers explained rasa with the same word',
        'A meditation for people in the middle of life',
      ],
    },
    timeline: {
      title: 'The pulse handed on',
      note: 'Most of these dates are approximate.',
      range: [780, 1100],
      lives: [
        { name: 'Vasugupta', from: 800, to: 870, dates: '9th c.', note: 'Author, according to Kṣemarāja' },
        { name: 'Kallaṭa', from: 830, to: 890, dates: '9th c.', note: 'Author, according to others' },
        { name: 'Utpala Vaiṣṇava', from: 930, to: 990, dates: '10th c.', note: 'Commentary: Spanda-pradīpikā' },
        { name: 'Abhinavagupta', from: 950, to: 1020, dates: 'c. 950–1020', note: 'Used spanda in aesthetics' },
        { name: 'Kṣemarāja', from: 980, to: 1050, dates: '11th c.', note: 'Commentary: Spanda-nirṇaya' },
      ],
      meanwhile: [
        { year: 855, when: '855', text: 'Avantivarman comes to the throne' },
        { year: 950, when: 'c. 950', text: 'Khajurāho’s temples begin to rise' },
        { year: 1010, when: '1010', text: 'The great temple of Thanjavur' },
      ],
    },
    claims: [
      {
        claim: 'Is spanda the same as vibration in physics?',
        answer: 'No. The word is often translated as “vibration”, and since then people like to connect it with atoms and waves. The text is not speaking of matter but of awareness. As a poetic image the comparison is pleasant, but it proves nothing.',
        evidence: 'documented',
      },
      {
        claim: 'So should I get angry in order to meditate?',
        answer: 'No! The text does not recommend anger. It says: when it comes anyway, do not run along with the story in your head. Notice the bare energy. Kṣemarāja adds that this works for someone who is already alert, not for someone who is swept away.',
        evidence: 'documented',
      },
      {
        claim: 'Who wrote it?',
        answer: 'Kṣemarāja names Vasugupta. An additional closing verse in some copies names Kallaṭa. A common view is that the teaching came from the one, and that the other put it into verse or made it known.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Spanda-kārikā', by: 'Vasugupta or Kallaṭa', note: 'Just over fifty verses in three parts.' },
      { name: 'Spanda-sarvasva', by: 'Kallaṭa', note: 'A brief explanation in prose.' },
      { name: 'Spanda-nirṇaya', by: 'Kṣemarāja', note: 'The best-known commentary.' },
    ],
    sources: [
      { text: 'Wikipedia: Bhatta Kallata', href: 'https://en.wikipedia.org/wiki/Bhatta_Kallata' },
      { text: 'Wikipedia: Vasugupta', href: 'https://en.wikipedia.org/wiki/Vasugupta' },
      { text: 'Kashmiri Śaiva philosophy (Internet Encyclopedia of Philosophy)', href: 'https://iep.utm.edu/kashmiri/' },
      { text: 'Wikipedia: Kashmir Shaivism', href: 'https://en.wikipedia.org/wiki/Kashmir_Shaivism' },
    ],
  },
  'tantra-texts/vijnana-bhairava': {
    hook: 'A sneeze, a sweet, an old friend at the station. Here is a book of meditation that needs no cushion and no temple, because your ordinary day is full of doors. Walk through one from morning to night.',
    story: [
      {
        figure: 'sealed',
        label: 'The problem',
        title: '“I have heard it all, and I still doubt”',
        body: 'So the Goddess begins. She knows the mantras, the wheels and the nine forms of Bhairava. But who is he really? He laughs with pleasure and tells her: all that is for beginners, like a sweet that a mother holds out to a child.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Two voices and no author',
        body: 'We do not know who wrote these hundred and sixty or so verses. The text itself says that it is the essence of the Rudrayāmala. In Kashmir it was studied with great respect. Kṣemarāja began a commentary, and Śivopādhyāya finished the work in the eighteenth century.',
      },
      {
        figure: 'roads',
        label: 'The new idea',
        title: 'A hundred and twelve ways in',
        body: 'Every person’s mind catches on something else. So there is no single method here. There is the breath, the empty sky, a swing, a song, a pinprick, the dark of a rainy night. Take one that suits you, and leave the rest.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Out into the world',
        body: 'It was printed in the Kashmir Series in 1918. In 1957 an English version appeared at the end of the American book “Zen Flesh, Zen Bones”, and many Westerners met it there. Today it is one of the most translated Tantras of all.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 1,
        headline: 'No patron named',
        points: [
          { text: 'The text mentions no king, no temple and no gift. It could be carried in one’s head.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Cost',
        weight: 2,
        headline: 'A path without expenses',
        points: [
          { text: 'Fire offerings and image worship need money. Here worship means a firm mind, and offering means giving up one’s smallness.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Food, music, friendship, love',
        points: [
          { text: 'The pleasures of a householder’s life are not put aside. Several practices start from them.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Attention',
        weight: 3,
        headline: 'A catalogue of small gaps',
        points: [
          { text: 'The authors had noticed how attention behaves at a turning point: between two breaths, at the edge of sleep, in a shock.', evidence: 'documented' },
          { text: 'It is a record of experience, not of experiments. Modern research on meditation has other questions and other methods.', evidence: 'inferred' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Ritual words, new meanings',
        points: [
          { text: 'Towards the end the Goddess asks: then what is japa, what is worship, what is a bath? Bhairava gives each an inner meaning.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Sky, wells and dark nights',
        points: [
          { text: 'Many practices use whatever is outside: a cloudless sky, a deep well, a bare hillside, a moonless night.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Rites that had grown long and costly',
        'A Goddess who was not satisfied with doctrine',
        'Minds that differ from person to person',
      ],
      idea: 'Consciousness shows itself in the gaps, so any moment can be the way in',
      changed: [
        'Pleasure and fright became starting points',
        'Meditation outside the shrine',
        'A small text that travels well',
      ],
    },
    timeline: {
      title: 'A small book’s long journey',
      note: 'The first bar is an estimate by scholars.',
      range: [700, 2000],
      lives: [
        { name: 'The text', from: 750, to: 850, dates: 'c. 8th–9th c.', note: 'No author named' },
        { name: 'Abhinavagupta', from: 950, to: 1020, dates: 'c. 950–1020', note: 'Quotes it with respect' },
        { name: 'Kṣemarāja', from: 980, to: 1050, dates: '11th c.', note: 'Commentary on the opening verses' },
        { name: 'Śivopādhyāya', from: 1725, to: 1775, dates: '18th c.', note: 'Completed the commentary' },
        { name: 'Swami Lakshman Joo', from: 1907, to: 1991, dates: '1907–1991', note: 'Explained it orally' },
      ],
      meanwhile: [
        { year: 1918, when: '1918', text: 'Printed in the Kashmir Series' },
        { year: 1957, when: '1957', text: '“Zen Flesh, Zen Bones” brings it to the West' },
        { year: 1979, when: '1979', text: 'Jaideva Singh’s English translation' },
      ],
    },
    claims: [
      {
        claim: 'Are there exactly 112?',
        answer: 'The text itself speaks of 112 instructions. When you count, you get slightly different results, since some verses hold two and others only explain. The number was probably dear to the tradition.',
        evidence: 'documented',
      },
      {
        claim: 'Can one simply try it out?',
        answer: 'Watching the breath, looking at the sky and listening to music will harm nobody. Do leave out the wells, the pinpricks and long holding of the breath. Anyone who is in distress should look for help from a person, not from a verse.',
        evidence: 'inferred',
      },
      {
        claim: 'Is this what we call mindfulness?',
        answer: 'They are related, but not the same. Mindfulness comes from Buddhist practice and is often taught today without any religion. Here the aim is to discover that awareness itself is Bhairava, and that it has no edge.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Vijñāna-bhairava', by: 'no author named', note: 'About 160 verses, a conversation between the Goddess and Bhairava.' },
      { name: 'Vivṛti', by: 'Kṣemarāja and Śivopādhyāya', note: 'A commentary by two hands, seven centuries apart.' },
      { name: 'Divine Consciousness', by: 'Jaideva Singh', note: 'Sanskrit, English and notes, 1979.' },
    ],
    sources: [
      { text: 'Wikipedia: Vijñāna Bhairava Tantra', href: 'https://en.wikipedia.org/wiki/Vij%C3%B1%C4%81na_Bhairava_Tantra' },
      { text: 'Review of Jaideva Singh’s translation (Yoga Chicago)', href: 'https://yogachicago.com/2024/04/the-yoga-of-delight-wonder-and-astonishment-a-translation-of-the-vijnana-bhairava/' },
      { text: 'Kashmiri Śaiva philosophy (Internet Encyclopedia of Philosophy)', href: 'https://iep.utm.edu/kashmiri/' },
    ],
  },
  'tantra-texts/pratyabhijna': {
    hook: 'What do you see in this picture? Look for a while. Then take the hint, and look again. Not a line has changed, and yet you see something quite different. That, says Utpaladeva, is what liberation is like.',
    story: [
      {
        figure: 'balance',
        label: 'The problem',
        title: 'If I am Śiva, why do I not know it?',
        body: 'The Śiva-sūtra had said that the self is Śiva. But a declaration does not convince a clever opponent, and the Buddhist logicians next door were very clever. They wanted arguments. Where is this self? Show us!',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'A line of teachers',
        body: 'Somānanda made a start, and his pupil Utpaladeva wrote the great verses. Utpala was a householder, and he also wrote love songs to Śiva. Then came Abhinavagupta, who studied with fifteen teachers or more and mastered everything from Tantra to theatre. Kṣemarāja was his pupil.',
      },
      {
        figure: 'mirror',
        label: 'The new idea',
        title: 'Not to attain, but to recognise',
        body: 'You remember yesterday, and you compare it with today. Who joins the two? There has to be one awareness which runs through both. It is free, it is what you call “I”, and it is no smaller than Śiva. You lack nothing. You only have not recognised it.',
      },
      {
        figure: 'court',
        label: 'What happened next',
        title: 'From the shrine into the theatre',
        body: 'In the Tantrāloka Abhinavagupta brought all the scattered lines of teaching together. He then explained why we enjoy a sad play: for a while we forget our small self. To this day nobody can study the theory of rasa without him.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Quiet scholars, noisy court',
        points: [
          { text: 'While Abhinavagupta was writing, Queen Diddā ruled Kashmir with an iron hand (until 1003). The court was full of intrigue.', evidence: 'documented' },
          { text: 'He himself praises his city and its learning, and says little about politics.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and learning',
        weight: 2,
        headline: 'A family invited to Kashmir',
        points: [
          { text: 'Abhinavagupta tells us that his forefather Atrigupta was brought from the Ganges plain by King Lalitāditya and given a house by the river.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 2,
        headline: 'For everybody, he says',
        points: [
          { text: 'Utpaladeva wants to be of use to all people, and Abhinavagupta explains: whoever they may be, birth plays no part.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Thought and debate',
        weight: 3,
        headline: 'Sharpened by the Buddhists',
        points: [
          { text: 'The verses answer the Buddhist logicians Dignāga and Dharmakīrti in their own language. Memory is the main witness.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'A teacher from the hills',
        points: [
          { text: 'Abhinavagupta owed his deepest experience to Śambhunātha, a Kaula master from Jālandhara, today’s Kangra.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Pravarapura on the Vitastā',
        points: [
          { text: 'That was the name of Srinagar on the Jhelum. Grammarians, poets, Buddhists and Śaivas all lived within walking distance.', evidence: 'inferred' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Buddhist arguments against a lasting self',
        'Sūtras that declared but did not prove',
        'A great many separate Tantric lineages',
      ],
      idea: 'You are already what you are looking for. All that is missing is recognition',
      changed: [
        'A Tantric teaching that could hold its own in debate',
        'The Tantrāloka, a map of the whole tradition',
        'A new understanding of rasa in art',
      ],
    },
    timeline: {
      title: 'Four generations',
      note: 'The dates are approximate. Only a few of Abhinavagupta’s works carry a year.',
      range: [850, 1100],
      lives: [
        { name: 'Somānanda', from: 900, to: 950, dates: '10th c.', note: 'Śivadṛṣṭi, the first outline' },
        { name: 'Utpaladeva', from: 925, to: 975, dates: 'c. 925–975', note: 'The verses on recognition' },
        { name: 'Abhinavagupta', from: 950, to: 1020, dates: 'c. 950–1020', note: 'Tantrāloka and two commentaries' },
        { name: 'Kṣemarāja', from: 980, to: 1050, dates: '11th c.', note: 'The Heart of Recognition' },
      ],
      meanwhile: [
        { year: 883, when: '883', text: 'Avantivarman dies' },
        { year: 980, when: '980', text: 'Queen Diddā takes the throne herself' },
        { year: 1015, when: '1015', text: 'Abhinavagupta dates his last great commentary' },
        { year: 1017, when: '1017', text: 'Al-Bīrūnī begins his studies of India' },
      ],
    },
    claims: [
      {
        claim: 'If I am Śiva already, need I do nothing?',
        answer: 'Abhinavagupta would answer: whoever truly recognises it need do nothing. But the head understands long before the heart does. For everybody else he wrote thirty-seven chapters of methods!',
        evidence: 'documented',
      },
      {
        claim: 'Is this the same as Advaita Vedānta?',
        answer: 'Both teach that there is only one. But for Śaṅkara’s school the world is a mistaken appearance, like a snake seen in a rope. Here the world is real. It is Śiva’s own play, just as a picture in a mirror belongs to the mirror.',
        evidence: 'documented',
      },
      {
        claim: 'Did Abhinavagupta vanish into a cave with 1,200 pupils?',
        answer: 'People in Kashmir tell it so, and show a cave near Beerwah. He is said to have walked in reciting a hymn to Bhairava, and never to have come out. No text of his own time speaks of it.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Īśvara-pratyabhijñā-kārikā', by: 'Utpaladeva', note: '190 verses, the foundation.' },
      { name: 'Śiva-stotrāvalī', by: 'Utpaladeva', note: 'His songs of longing.' },
      { name: 'Tantrāloka', by: 'Abhinavagupta', note: 'Thirty-seven chapters. The Tantrasāra is his own short version.' },
      { name: 'Pratyabhijñā-hṛdaya', by: 'Kṣemarāja', note: 'Twenty sūtras for those who do not like logic.' },
    ],
    sources: [
      { text: 'Wikipedia: Utpaladeva', href: 'https://en.wikipedia.org/wiki/Utpaladeva' },
      { text: 'Wikipedia: Abhinavagupta', href: 'https://en.wikipedia.org/wiki/Abhinavagupta' },
      { text: 'How to recognize that you are God (C. Wallis on Utpaladeva’s verses)', href: 'https://hareesh.org/blog/2021/12/26/how-to-recognize-that-you-are-god-ipk-111-5' },
      { text: 'Kashmiri Śaiva philosophy (Internet Encyclopedia of Philosophy)', href: 'https://iep.utm.edu/kashmiri/' },
      { text: 'Sahapedia: Abhinavagupta', href: 'https://sahapedia.org/abhinavagupta' },
    ],
  },
  'tantra-texts/saundarya-lahari': {
    hook: 'She looks at Śiva with love, at the river in his hair with anger, and at his snakes with fright. A single verse holds eight glances. Choose whom she looks at, and see to whom the last one goes.',
    story: [
      {
        figure: 'balance',
        label: 'The problem',
        title: 'Is beauty a hindrance?',
        body: 'Teachers of renunciation warned against beauty, because it binds. The worshippers of the Goddess had a different feeling. If the whole world comes from her, then beauty too comes from her. Why look away?',
      },
      {
        figure: 'pen',
        label: 'The people',
        title: 'A poet whom tradition calls Śaṅkara',
        body: 'Tradition says that Śaṅkarācārya wrote the hundred verses. Many scholars doubt it, because the language and the ideas differ from his commentaries. Whoever it was knew the secrets of worship and was also a master of poetry. The two are rarely found in one person.',
      },
      {
        figure: 'climb',
        label: 'The new idea',
        title: 'Read it as you like',
        body: 'The first forty-one verses speak of Śakti, of the Śrī-cakra and of the power that rises through the body. Then the poet starts at her crown and ends at her feet. You can take it as poetry, as a prayer, or as a coded manual. It works in every way.',
      },
      {
        figure: 'garland',
        label: 'What happened next',
        title: 'A hymn that sings',
        body: 'It has dozens of commentaries, and there are painted manuscripts too, with a yantra for each verse. It was translated into Tamil early on. It is sung in homes and temples all over the south, and dancers love it for its glances.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 1,
        headline: 'Kings as commentators’ patrons',
        points: [
          { text: 'The well-known commentator Lakṣmīdhara is linked with the court of the Gajapati kings of Odisha.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and craft',
        weight: 2,
        headline: 'Jewels in every verse',
        points: [
          { text: 'Rubies, pearls, saffron, camphor and betel fill the poem. It knows the workshops and markets of a rich country.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 2,
        headline: 'A Goddess with a family',
        points: [
          { text: 'She is queen of the universe, and also a wife, a mother and a friend, who can be jealous and can laugh.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Poetry and geometry',
        weight: 3,
        headline: 'The art of comparison',
        points: [
          { text: 'The poet uses the full classical art of comparison, and then says that no comparison is good enough for her.', evidence: 'documented' },
          { text: 'Verse 11 gives the count of the triangles and rings of the Śrī-cakra. So geometry also has a place in a hymn.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Śrī-vidyā',
        points: [
          { text: 'Worship of the Goddess Tripura-sundarī through a mantra of fifteen syllables and the Śrī-cakra. Pupils receive both from a teacher.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'A southern child?',
        points: [
          { text: 'Verse 75 speaks of a “Dravidian child” who drank the Goddess’s milk and became a poet. Some think of the poet himself, others of Sambandar.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Teachers who mistrusted beauty',
        'A secret worship that needed a language',
        'Love for a God who was also a mother',
      ],
      idea: 'Without Śakti even Śiva cannot stir, and beauty is a way to her',
      changed: [
        'A hymn that is poem and manual at once',
        'Śrī-vidyā became known far beyond its circles',
        'A treasure for musicians and dancers',
      ],
    },
    timeline: {
      title: 'The wave through the centuries',
      note: 'The date of the poem depends on who wrote it, and nobody is sure of that.',
      range: [700, 2000],
      lives: [
        { name: 'Śaṅkara', from: 760, to: 820, dates: '8th c.', note: 'Author, according to tradition' },
        { name: 'The poem, say many scholars', from: 900, to: 1100, dates: 'c. 10th–11th c.', note: 'Later than Śaṅkara' },
        { name: 'Lakṣmīdhara', from: 1480, to: 1540, dates: 'c. 16th c.', note: 'The best-known commentary' },
        { name: 'Bhāskararāya', from: 1690, to: 1785, dates: 'c. 1690–1785', note: 'Great teacher of Śrī-vidyā' },
      ],
      meanwhile: [
        { year: 1010, when: '1010', text: 'The great temple of Thanjavur' },
        { year: 1336, when: '1336', text: 'Vijayanagara is founded' },
        { year: 1958, when: '1958', text: 'Norman Brown’s edition at Harvard' },
      ],
    },
    claims: [
      {
        claim: 'Did Śaṅkarācārya write it?',
        answer: 'Tradition holds firmly to it, and the hymn is dear to the maṭhas that go back to him. Many scholars disagree, above all because of its Tantric ideas. Nobody can prove it either way.',
        evidence: 'debated',
      },
      {
        claim: 'Did Nandī tear the manuscript?',
        answer: 'So the story goes: Śaṅkara received the hymn on Kailāsa, Nandī snatched it, and only forty-one verses were left in his hand. He composed the other fifty-nine himself. The legend explains quite nicely why the poem has two such different halves.',
        evidence: 'debated',
      },
      {
        claim: 'Can one recite it without initiation?',
        answer: 'As a hymn, yes. Millions do so. But the mantra hidden in it and the worship of the Śrī-cakra are, by tradition, learnt from a teacher.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Saundarya-laharī', by: 'attributed to Śaṅkara', note: 'One hundred verses, in some copies a few more.' },
      { name: 'Lakṣmīdharā', by: 'Lakṣmīdhara', note: 'The commentary for the gentler, inward worship.' },
      { name: 'Lalitā-sahasranāma', by: 'from the Brahmāṇḍa Purāṇa', note: 'Her thousand names, its closest companion.' },
    ],
    sources: [
      { text: 'Wikipedia: Saundarya Lahari', href: 'https://en.wikipedia.org/wiki/Saundarya_Lahari' },
      { text: 'Verse 51 with word meanings (Manblunder)', href: 'https://www.manblunder.com/articlesview/soundarya-lahari-verse-51/' },
      { text: 'Study: Soundarya Lahari of Shri Shankara (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/soundarya-lahari-of-shri-shankara-study/d/doc1527300.html' },
      { text: 'Wikipedia: Virai Kaviraja Pandithar (the Tamil version)', href: 'https://en.wikipedia.org/wiki/Virai_Kaviraja_Pandithar' },
    ],
  },
  'tantra-texts/kaula-tantras': {
    hook: 'The donkey goes naked, the deer lives on leaves, and the fish bathes in the Gaṅgā all day. Are they all yogis? One of the most respected Tantras starts with this joke, and it is deadly serious. Choose a claim.',
    story: [
      {
        figure: 'masks',
        label: 'The problem',
        title: 'Religion as a costume',
        body: 'Ash, matted hair, fasting, loud recitation. The Kulārṇava looks around and sees a great deal of theatre. People argue about scripture as if a lamp could be lit by talking about lamps. Meanwhile life runs away like water from a cracked pot.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'The family of the Goddess',
        body: 'Kula means family. The Kaulas traced their line to Matsyendra, the Fisherman, who is said to have heard the teaching in the belly of a fish. They met in small circles. People of all castes sat there side by side, and women were honoured as teachers.',
      },
      {
        figure: 'strata',
        label: 'The new idea',
        title: 'The body is the temple',
        body: 'If everything is Śiva and Śakti, nothing can be impure in itself. What binds one person can free another, provided that he knows what he is doing. That is a dangerous sentence, and the texts know it.',
      },
      {
        figure: 'scales',
        label: 'What happened next',
        title: 'Admired, feared, rewritten',
        body: 'Outsiders told horror stories, and some insiders gave them reason to. Many lineages turned the disputed rites into inward ones. In Bengal, probably in the eighteenth century, the Mahānirvāṇa Tantra appeared, much milder and full of good conduct. In 1913 it was the first to reach English readers.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Wanted and mistrusted',
        points: [
          { text: 'Rulers wanted the power of the fierce goddesses for war, and at the same time feared for public order.', evidence: 'inferred' },
          { text: 'The Mahānirvāṇa deals at length with inheritance and marriage. The legal scholar Derrett took it for a work of the time of British courts.', evidence: 'debated' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and trade',
        weight: 1,
        headline: 'Teaching is not for sale',
        points: [
          { text: 'The Kulārṇava warns: gurus who take the pupil’s money are many, those who take away his sorrow are few.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Caste stops at the circle',
        points: [
          { text: 'While the circle sits, all castes are equal, say the texts. When it breaks up, everybody goes back to his own. So it was freedom for one night, and no revolution.', evidence: 'documented' },
          { text: 'Women could be initiated and could initiate. How many really did so we do not know.', evidence: 'debated' },
        ],
      },
      {
        id: 'scientific',
        label: 'Thought',
        weight: 2,
        headline: 'A doctor’s argument',
        points: [
          { text: 'By the very thing through which people fall, they can rise. Physicians too use poison as medicine, in the right dose.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'The five Ms',
        points: [
          { text: 'Wine, meat, fish, parched grain and sexual union: a few circles used the real things in strictly guarded rites. Others used substitutes such as coconut water, or took it all inwardly.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Kāmarūpa, Bengal, Kashmir, Kerala',
        points: [
          { text: 'Tradition looks for its origin in Kāmarūpa in Assam. Kaula rites are still alive in Bengal, Assam, Nepal and Kerala.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Holiness that was only on the outside',
        'Rules of purity that shut many people out',
        'A body regarded as an enemy',
      ],
      idea: 'Nothing is impure in itself, and this very body is the temple',
      changed: [
        'Small circles without caste, at least for a time',
        'A strong emphasis on the guru, and on testing him',
        'A bad reputation which lasts to this day',
      ],
    },
    timeline: {
      title: 'The family through time',
      note: 'Hardly any of these texts can be dated precisely.',
      range: [800, 2000],
      lives: [
        { name: 'Matsyendra', from: 880, to: 960, dates: 'c. 9th–10th c.', note: 'Founder, according to tradition' },
        { name: 'Abhinavagupta', from: 950, to: 1020, dates: 'c. 950–1020', note: 'Put Kaula teaching at the summit' },
        { name: 'Kulārṇava Tantra', from: 1000, to: 1400, dates: 'c. 11th–14th c.', note: 'Seventeen chapters' },
        { name: 'Mahānirvāṇa Tantra', from: 1750, to: 1800, dates: 'probably 18th c.', note: 'Bengal' },
        { name: 'John Woodroffe', from: 1865, to: 1936, dates: '1865–1936', note: 'Judge in Calcutta, “Arthur Avalon”' },
      ],
      meanwhile: [
        { year: 1204, when: 'c. 1204', text: 'Bengal comes under the Turkish sultans' },
        { year: 1565, when: '1565', text: 'The Kāmākhyā temple is rebuilt' },
        { year: 1913, when: '1913', text: 'The Mahānirvāṇa in English' },
      ],
    },
    claims: [
      {
        claim: 'Did they really drink wine and eat meat in worship?',
        answer: 'Some circles did, and the texts say so openly. But the same texts add: if drinking wine brought perfection, every drunkard would be perfect! Without mastery it is a fall. Many lineages never used the real things at all.',
        evidence: 'documented',
      },
      {
        claim: 'Is every guru to be trusted, then?',
        answer: 'No. The Kulārṇava praises the guru to the skies, and gives a long list of whom to avoid. Teacher and pupil should test each other, for a year if need be. Whoever demands money, silence or your body should not be followed.',
        evidence: 'documented',
      },
      {
        claim: 'Is the Mahānirvāṇa a forgery?',
        answer: 'It says of itself that it is an ancient revelation, but its concerns point to eighteenth-century Bengal. Derrett called it a fabrication of the early British period. Others see in it an honest attempt at reform in the old form.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Kaula-jñāna-nirṇaya', by: 'ascribed to Matsyendra', note: 'One of the oldest Kaula texts.' },
      { name: 'Kulārṇava Tantra', by: 'no author named', note: 'The ocean of the Kula. Very readable, and often funny.' },
      { name: 'Mahānirvāṇa Tantra', by: 'no author named', note: 'Worship of the formless Brahman, and rules for daily life.' },
    ],
    sources: [
      { text: 'Kulārṇava Tantra, readings by M. P. Pandit with Woodroffe’s introduction (PDF)', href: 'https://www.holybooks.com/wp-content/uploads/Kularnava-Tantra.pdf' },
      { text: 'Hinduism Today: Secrets from the Kularnava Tantra', href: 'https://hinduismtoday.com/magazine/july-august-september-2003/2003-07-secrets-from-the-kularnava-tantra/' },
      { text: 'Indology list on Derrett and the Mahānirvāṇa Tantra', href: 'https://list.indology.info/pipermail/indology/1993-May/000509.html' },
      { text: 'Wikipedia: Panchamakara', href: 'https://en.wikipedia.org/wiki/Panchamakara' },
    ],
  },
  yantra: {
    hook: 'Draw a centre, a border and four openings. Three centimetres wide, it hangs round your neck. A hundred metres wide, you walk through it. The same drawing works in every size. Choose one.',
    story: [
      {
        figure: 'polygon',
        label: 'The problem',
        title: 'Where is the centre?',
        body: 'The world has no edges and no middle. Whoever wants to worship, to build or simply to collect their thoughts needs a place to begin. The Vedic priests already solved it with a peg and a cord: here is the centre, and here the boundary.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Women, masons, priests, monks',
        body: 'No single profession owns this art. A woman draws at her doorstep, a mason lays out the plan with a cord, a priest engraves copper, a monk trickles sand. They seldom read one another’s books, but their hands know the same shapes.',
      },
      {
        figure: 'stage',
        label: 'The new idea',
        title: 'Not a picture of something',
        body: 'A portrait shows a person who is elsewhere. A yantra does not want to show anything. For the worshipper the deity is in it, as sound is in a mantra. That is why the measurements matter so much.',
      },
      {
        figure: 'garland',
        label: 'What happened next',
        title: 'From temple to T-shirt',
        body: 'The forms travelled with Buddhism to Tibet, China and Japan, and with traders and builders to Southeast Asia. In the twentieth century the psychologist Jung drew maṇḍalas, and painters such as S. H. Raza put the bindu on canvas. Today it is found on yoga mats as well.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'The kingdom as a maṇḍala',
        points: [
          { text: 'In the Arthaśāstra the circle of kings, friend and foe by turns, is also called a maṇḍala.', evidence: 'documented' },
          { text: 'Kings had temples and towns laid out round a centre, and so placed themselves near it.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and craft',
        weight: 2,
        headline: 'Copper, crystal, rice flour',
        points: [
          { text: 'There is a yantra for every purse, from gold and crystal down to flour and coloured earth.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'High art and doorstep art',
        points: [
          { text: 'Initiation is needed for some diagrams, and nobody’s permission for others. The rangoli is open to all.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Geometry',
        weight: 3,
        headline: 'Cord, peg and patience',
        points: [
          { text: 'The Śulba-sūtras taught how to make exact squares and circles with a cord, centuries before the Tantras.', evidence: 'documented' },
          { text: 'Whether the yantras descend directly from the Vedic altars cannot be proved.', evidence: 'debated' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Hindu, Buddhist, Jain',
        points: [
          { text: 'All three draw sacred diagrams. Among the Jains the Siddha-cakra is worshipped to this day.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Four directions',
        points: [
          { text: 'The openings face the four directions. East, where the sun rises, usually comes first.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'A world without a visible centre',
        'A mind that keeps running away',
        'Rites that had to be repeated exactly',
      ],
      idea: 'Draw a centre and a boundary, and any place can become the middle of the world',
      changed: [
        'Diagrams that are worshipped like images',
        'Temples and towns with a plan',
        'A language of form shared by half of Asia',
      ],
    },
    timeline: {
      title: 'A line through three thousand years',
      note: 'The early bars are rough estimates.',
      range: [-800, 2000],
      lives: [
        { name: 'Vedic altars and Śulba-sūtras', from: -800, to: -200, dates: 'c. 800–200 BCE', note: 'Cord geometry' },
        { name: 'Plans on a grid', from: 400, to: 900, dates: 'from c. 5th–6th c.', note: 'Bṛhat-saṃhitā and temple building' },
        { name: 'Tantric yantras and maṇḍalas', from: 500, to: 1300, dates: 'c. 6th–13th c.', note: 'Hindu, Buddhist and Jain' },
        { name: 'In Tibet, still alive', from: 800, to: 2000, dates: 'from c. 8th c.', note: 'Maṇḍalas in paint and sand' },
      ],
      meanwhile: [
        { year: 550, when: 'c. 550', text: 'Varāhamihira writes the Bṛhat-saṃhitā' },
        { year: 800, when: 'c. 800', text: 'Borobudur, a maṇḍala of stone in Java' },
        { year: 1916, when: '1916', text: 'Jung paints his first maṇḍala' },
      ],
    },
    claims: [
      {
        claim: 'Yantra and maṇḍala: are they the same?',
        answer: 'The words overlap. Roughly speaking, a yantra belongs to one deity, has few lines and lasts. A maṇḍala is larger, has colours and many inhabitants, and is often destroyed after the rite.',
        evidence: 'documented',
      },
      {
        claim: 'Does a yantra radiate energy that can be measured?',
        answer: 'No such measurement is known that has stood up to examination. What can be observed is that looking calmly at a symmetrical figure helps many people to collect their thoughts. For the believer it works through consecration, and that is not a matter for instruments.',
        evidence: 'documented',
      },
      {
        claim: 'Are they as old as the Indus cities?',
        answer: 'On Indus seals we find crosses, grids and swastikas. But nobody can read what they meant there. Diagrams with a deity and a mantra are only attested in the first millennium CE.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Śulba-sūtras', by: 'Baudhāyana and others', note: 'How to lay out an altar with a cord.' },
      { name: 'Bṛhat-saṃhitā', by: 'Varāhamihira', note: 'The grid under house and temple.' },
      { name: 'Prapañcasāra', by: 'attributed to Śaṅkara', note: 'Many yantras and how to draw them.' },
      { name: 'Śāradā-tilaka', by: 'Lakṣmaṇa Deśika', note: 'A classic handbook of mantras and yantras.' },
    ],
    sources: [
      { text: 'Wikipedia: Yantra', href: 'https://en.wikipedia.org/wiki/Yantra' },
      { text: 'Wikipedia: Mandala', href: 'https://en.wikipedia.org/wiki/Mandala' },
      { text: 'The concept of yantra in the Samarāṅgaṇa-sūtradhāra (Indian Journal of History of Science)', href: 'https://insa.ndl.gov.in/items/1c9c4374-8d98-40c3-9dec-80929c25ed4f/full' },
      { text: 'Architectural data in the Purāṇas (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/architectural-data-in-the-puranas/d/doc1460130.html' },
    ],
  },
  'yantra/yantra': {
    hook: '“Bring my yantra!” The surgeon wants his forceps, the astronomer his sundial, and the priest a sheet of copper with lines on it. One word served them all. What did the five things have in common? Choose who is speaking.',
    story: [
      {
        figure: 'climb',
        label: 'The problem',
        title: 'What cannot be held',
        body: 'A splinter can be held with forceps, and water with a dam. But how do you hold the mind? In the Gītā Arjuna complains that it is as hard to catch as the wind. And how could one possibly hold a god?',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Engineers and worshippers',
        body: 'The word is older with the engineers. Suśruta uses it for the surgeon’s tools, the Arthaśāstra for engines of war. Then Tantric teachers took it over. They too wanted a device which really does something.',
      },
      {
        figure: 'polygon',
        label: 'The new idea',
        title: 'A machine without moving parts',
        body: 'Lines, triangles, petals, a square. The eye enters by the gate, is led inwards from ring to ring, and arrives at the point. The Kulārṇava Tantra explains the name: it is called yantra because it restrains the suffering that comes from desire and anger.',
      },
      {
        figure: 'garland',
        label: 'What happened next',
        title: 'The word divided',
        body: 'In modern Indian languages yantra again means a machine, and a mechanic’s workshop is a yantraśālā. But in the shrine at home a small copper plate still stands beside the images. It bears the same name.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Engines of war and protection',
        points: [
          { text: 'The Arthaśāstra knows fixed and mobile yantras for defence.', evidence: 'documented' },
          { text: 'Kings also had protective diagrams made, for a fort needed both.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Craft and trade',
        weight: 2,
        headline: 'A plate that lasts',
        points: [
          { text: 'The handbooks grade by material: gold for a lifetime, silver for many years, copper for twelve, birch bark for a short time. The numbers differ from book to book.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 2,
        headline: 'A god for a small room',
        points: [
          { text: 'A copper plate takes up little space and can be taken along on a journey. So it suited householders and travellers.', evidence: 'inferred' },
        ],
      },
      {
        id: 'scientific',
        label: 'Technology',
        weight: 3,
        headline: 'Pulleys, pumps and automata',
        points: [
          { text: 'A work ascribed to King Bhoja (11th century) describes devices driven by water, air and counterweights.', evidence: 'documented' },
          { text: 'Which of them were really built, the text does not tell us.', evidence: 'debated' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'First the breath',
        points: [
          { text: 'A finished drawing is only a drawing. It becomes fit for worship when breath is installed in it by a rite.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 1,
        headline: 'Bark from the mountains',
        points: [
          { text: 'Birch bark comes from the Himalaya. Even far to the south it is prescribed for certain yantras.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'A mind that cannot be held by force',
        'Images that needed space and money',
        'A familiar word for “a thing that holds”',
      ],
      idea: 'A diagram too can be a machine, one that holds the attention and the deity',
      changed: [
        'Worship without an image in human form',
        'Exact rules for lines and proportions',
        'A sacred object that fits into a pocket',
      ],
    },
    timeline: {
      title: 'The word’s career',
      note: 'The bars show when each use is well attested.',
      range: [-300, 2000],
      lives: [
        { name: 'War machines', from: -100, to: 300, dates: 'c. 1st c. BCE–3rd c. CE', note: 'Arthaśāstra' },
        { name: 'Surgical tools', from: 100, to: 600, dates: 'early centuries CE', note: 'Suśruta-saṃhitā' },
        { name: 'Ritual diagrams', from: 600, to: 2000, dates: 'from c. 7th c.', note: 'Tantras and handbooks' },
        { name: 'Automata', from: 1000, to: 1060, dates: '11th c.', note: 'Samarāṅgaṇa-sūtradhāra' },
        { name: 'Observatories', from: 1724, to: 1740, dates: '1720s–1730s', note: 'Jai Singh' },
      ],
      meanwhile: [
        { year: 1206, when: '1206', text: 'Al-Jazarī’s book of machines' },
        { year: 1734, when: 'c. 1734', text: 'The great sundial of Jaipur is complete' },
        { year: 1853, when: '1853', text: 'The first passenger train from Bombay' },
      ],
    },
    claims: [
      {
        claim: 'Is a yantra harmful if it is drawn wrongly?',
        answer: 'The texts say so, just as a manual warns against careless assembly. This makes people careful with the measurements. But nobody need be afraid of a crooked line in an exercise book.',
        evidence: 'documented',
      },
      {
        claim: 'Did ancient India have robots and aeroplanes?',
        answer: 'It had ingenious toys, fountains and doors, or at least good descriptions of them. The Samarāṅgaṇa also speaks of a flying wooden bird with fire and mercury in its belly. It adds no plan by which one could build it, and there is no proof that anything ever flew.',
        evidence: 'debated',
      },
      {
        claim: 'Why mantra, yantra and deity together?',
        answer: 'For the worshipper they are one and the same in three forms: for the ear, for the eye and for the heart. In the same way you know a friend by voice, by face and by feeling.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Suśruta-saṃhitā, Sūtrasthāna 7', by: 'Suśruta', note: 'The hundred and one yantras of the surgeon.' },
      { name: 'Kulārṇava Tantra', by: 'no author named', note: 'Explains the word yantra from the root for “restrain”.' },
      { name: 'Samarāṅgaṇa-sūtradhāra', by: 'attributed to King Bhoja', note: 'On building, with a chapter on machines.' },
    ],
    sources: [
      { text: 'Yantra (Dharmawiki)', href: 'https://dharmawiki.org/index.php/Yantra_(यन्त्रम्)' },
      { text: 'Wikipedia: Samarangana Sutradhara', href: 'https://en.wikipedia.org/wiki/Samarangana_Sutradhara' },
      { text: 'The concept of yantra in the Samarāṅgaṇa-sūtradhāra (Indian Journal of History of Science)', href: 'https://insa.ndl.gov.in/items/1c9c4374-8d98-40c3-9dec-80929c25ed4f/full' },
      { text: 'Wikipedia: Jantar Mantar, Jaipur', href: 'https://en.wikipedia.org/wiki/Jantar_Mantar,_Jaipur' },
    ],
  },
  'yantra/sri-yantra': {
    hook: 'Nine big triangles cut across one another, and out come forty-three small ones. Only one of these lies inside all nine. You can get there in nine steps. Start at the gate.',
    story: [
      {
        figure: 'strata',
        label: 'The problem',
        title: 'How does the many come out of the one?',
        body: 'Every philosophy has to face this question. The followers of Śrī-vidyā answered with a drawing instead of a treatise. If you begin at the point, you see how the world unfolds. If you begin at the edge, you see how to go home.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Worshippers of Lalitā',
        body: 'The Goddess is called Lalitā, “the playful one”, or Tripura-sundarī. Her tradition had teachers in Kashmir and in the south. Bhāskararāya, who was born in the Deccan in the seventeenth century, explained it so clearly that people still learn from his books.',
      },
      {
        figure: 'polygon',
        label: 'The new idea',
        title: 'Nine triangles that need one another',
        body: 'Four point one way and stand for Śiva, five point the other way and stand for Śakti. Move a single one, and dozens of crossings no longer meet. That is what makes it so hard to draw, and what makes it such a good image. Nothing in it exists for itself.',
      },
      {
        figure: 'climb',
        label: 'What happened next',
        title: 'Mathematicians get curious',
        body: 'The figure also exists as a mountain, called Meru, with the point on top. In the twentieth century mathematicians asked how to construct it exactly. That turned out to be a real problem, which is solved today by computer. The figure on this page too was calculated.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'The Goddess as empress',
        points: [
          { text: 'Lalitā is praised as Rājarājeśvarī, queen over the kings of kings. She sits on a throne in the city of Śrīpura, and has ministers and an army.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and craft',
        weight: 2,
        headline: 'Gold, crystal, copper',
        points: [
          { text: 'Engraving a correct Śrī-cakra calls for a master’s hand. In many temples of the south it lies before the image or beneath it.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 2,
        headline: 'In the maṭha and in the kitchen',
        points: [
          { text: 'It is worshipped in the maṭhas of the Śaṅkara tradition as well as by married couples at home. In stories Agastya learns it together with his wife Lopāmudrā.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Geometry',
        weight: 3,
        headline: 'Rigid like a bridge',
        points: [
          { text: 'The old construction divides the diameter into 48 parts and gives the place of each line. It comes very close, and the last bit is left to the hand.', evidence: 'documented' },
          { text: 'Each of the 43 triangles lies inside one, three, five, seven or all nine of the big ones. You can count it yourself.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Nine enclosures',
        points: [
          { text: 'In the great worship every petal and every triangle is honoured by name, from the outside to the centre. It takes hours.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Śṛṅgerī, Kāñcī, Kāmākhyā',
        points: [
          { text: 'At Kāñcī a Śrī-cakra is worshipped in front of Kāmākṣī. Tradition says that Śaṅkara placed it there.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'The riddle of the one and the many',
        'A Goddess who is both queen and mother',
        'Delight in exact form',
      ],
      idea: 'Nine triangles can hold the whole world, if each of them holds the others',
      changed: [
        'A worship that goes from the edge to the centre',
        'A drawing which still keeps mathematicians busy',
        'The best-known sacred diagram of India',
      ],
    },
    timeline: {
      title: 'The figure through time',
      note: 'Nobody knows when it was first drawn.',
      range: [700, 2000],
      lives: [
        { name: 'First texts of the tradition', from: 750, to: 1000, dates: 'by c. 10th c.', note: 'Among them the Nityā-ṣoḍaśikārṇava' },
        { name: 'Saundarya-laharī', from: 900, to: 1100, dates: 'c. 10th–11th c., or earlier', note: 'Verse 11 describes it' },
        { name: 'Amṛtānanda', from: 1300, to: 1380, dates: 'c. 14th c.', note: 'Explains its inner meaning' },
        { name: 'Bhāskararāya', from: 1690, to: 1785, dates: 'c. 1690–1785', note: 'The great commentator' },
      ],
      meanwhile: [
        { year: 1010, when: '1010', text: 'The great temple of Thanjavur' },
        { year: 1336, when: '1336', text: 'Vijayanagara is founded' },
        { year: 1990, when: '1990', text: 'Gérard Huet studies its geometry by computer' },
      ],
    },
    claims: [
      {
        claim: 'Can sand on a vibrating plate form a Śrī Yantra when one chants Om?',
        answer: 'This is often said on the internet. Sand on a vibrating plate makes regular patterns, and lovely ones too. But no careful experiment is known in which the nine triangles have appeared.',
        evidence: 'documented',
      },
      {
        claim: 'Which triangles point up?',
        answer: 'That depends on the tradition and on the manner of worship. In one arrangement Śiva’s four point upwards, and in another the figure is turned round. In both cases the five of the Goddess point the other way.',
        evidence: 'documented',
      },
      {
        claim: 'Is it already in the Vedas?',
        answer: 'Some see it in an old hymn, or in the Śvetāśvatara Upaniṣad with its riddle of numbers. Most historians are not convinced, because the clear descriptions come only in the Tantras.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Nityā-ṣoḍaśikārṇava', by: 'no author named', note: 'An early basic text of the tradition.' },
      { name: 'Saundarya-laharī, verse 11', by: 'attributed to Śaṅkara', note: 'The whole construction in four lines.' },
      { name: 'Bhāvanopaniṣad', by: 'no author named', note: 'The body itself as Śrī-cakra.' },
      { name: 'Varivasyā-rahasya', by: 'Bhāskararāya', note: 'The secret of worship.' },
    ],
    sources: [
      { text: 'Wikipedia: Sri Yantra', href: 'https://en.wikipedia.org/wiki/Sri_Yantra' },
      { text: 'Sri Yantra: mathematical construction (TeXample)', href: 'https://texample.net/sri-yantra/' },
      { text: 'S. Kak: Time, space and structure in ancient India', href: 'https://arxiv.org/pdf/0903.3252' },
    ],
  },
  'yantra/bindu-trikona': {
    hook: 'One triangle points up, the other down. Bring them closer, step by step. On the way you will meet a drum, a secret room and a star.',
    story: [
      {
        figure: 'senses',
        label: 'The problem',
        title: 'Draw something that has no size',
        body: 'Take the sharpest pencil and make a dot. It has a width, however small. So it is not a real point, for that has neither length nor breadth. Philosophers had the same trouble with the beginning of the world. How do you show what has no parts?',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Grammarians of form',
        body: 'As Pāṇini reduced language to a few sounds and rules, so the Tantric teachers reduced the diagram to a few shapes: point, triangle, circle, petal, square. Whoever knows these can read almost any yantra.',
      },
      {
        figure: 'balance',
        label: 'The new idea',
        title: 'Three is the smallest house',
        body: 'With one line you can enclose nothing, and with two straight lines nothing either. Only three make a room with an inside and an outside. So the triangle became the sign of the womb, of the first “inside” in the world.',
      },
      {
        figure: 'garland',
        label: 'What happened next',
        title: 'From altar to canvas',
        body: 'The painter S. H. Raza remembered a point which his schoolteacher had drawn on the wall for a restless boy to look at. Decades later, in Paris, it became the black sun of his pictures. He called it Bindu.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 1,
        headline: 'Hardly any',
        points: [
          { text: 'The alphabet of shapes needed no royal order. It was spread by teachers and craftsmen.', evidence: 'inferred' },
        ],
      },
      {
        id: 'economic',
        label: 'Craft',
        weight: 1,
        headline: 'Almost free of charge',
        points: [
          { text: 'A finger and some flour will do. Few arts begin with so little.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 2,
        headline: 'Man and woman in one figure',
        points: [
          { text: 'The down-pointing triangle is called yoni in the texts, quite openly. The female is not an ornament here but the source.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Geometry and grammar',
        weight: 3,
        headline: 'A small set, endless figures',
        points: [
          { text: 'Fire altars in the shape of triangles and double triangles are already measured out in the Śulba-sūtras.', evidence: 'documented' },
          { text: 'Bindu is also the name of the dot in writing: that of the nasal ṁ, and in oṁ.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Śiva and Śakti',
        points: [
          { text: 'Upward is generally read as Śiva and fire, downward as Śakti and water. Some schools read certain figures differently.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Where the triangle is a place',
        points: [
          { text: 'At Kāmākhyā in Assam the Goddess is worshipped not as an image but as a cleft in the rock, moist from a spring.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'How do you show a beginning without parts?',
        'How do you show two that are one?',
        'Signs that everybody can draw',
      ],
      idea: 'A point, a triangle and its mirror image are enough to tell the story of creation',
      changed: [
        'An alphabet for all yantras',
        'The female as origin, drawn in one stroke',
        'A motif in modern art',
      ],
    },
    timeline: {
      title: 'The triangle and the point',
      note: 'The early bars are rough estimates.',
      range: [-800, 2020],
      lives: [
        { name: 'Triangular fire altars', from: -800, to: -200, dates: 'c. 800–200 BCE', note: 'In the Śulba-sūtras' },
        { name: 'Bindu in Tantra', from: 700, to: 1300, dates: 'c. 8th–13th c.', note: 'The point as origin of sound and world' },
        { name: 'Kāma-kalā-vilāsa', from: 1000, to: 1300, dates: 'c. 11th–13th c.', note: 'The point swells into a triangle' },
        { name: 'S. H. Raza', from: 1922, to: 2016, dates: '1922–2016', note: 'Painter of the Bindu' },
      ],
      meanwhile: [
        { year: -300, when: 'c. 300 BCE', text: 'Euclid: “A point is that which has no part”' },
        { year: 628, when: '628', text: 'Brahmagupta calculates with zero' },
        { year: 1948, when: '1948', text: 'The flag of Israel, with the same star' },
      ],
    },
    claims: [
      {
        claim: 'Is it the same star as the Jewish one?',
        answer: 'The form is the same, the history a different one. Two triangles across each other are an obvious figure, and many peoples have drawn it. In India it is called ṣaṭkoṇa, “six-cornered”, and belongs to Śiva and Śakti, or to Kārttikeya with his six faces.',
        evidence: 'documented',
      },
      {
        claim: 'Did the bindu lead to the zero?',
        answer: 'A dot was in fact used to write zero, for example in the Bakhshālī manuscript. The idea of an “empty” that is full of possibilities was also at home here. But that the one came from the other cannot be shown.',
        evidence: 'debated',
      },
      {
        claim: 'Does the bindu mean the Big Bang?',
        answer: 'It is a beautiful comparison and no more. Physicists speak of density and temperature. The Tantras speak of consciousness, which turns towards itself. They were asking about something else.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Kāma-kalā-vilāsa', by: 'Puṇyānanda', note: 'How the point becomes a triangle, and the triangle the world.' },
      { name: 'Yoginī-hṛdaya', by: 'no author named', note: 'The inner meaning of the Śrī-cakra.' },
      { name: 'Śulba-sūtras', by: 'Baudhāyana and others', note: 'Altars in triangle form, praüga.' },
    ],
    sources: [
      { text: 'Wikipedia: Bindu (symbol)', href: 'https://en.wikipedia.org/wiki/Bindu_(symbol)' },
      { text: 'Wikipedia: Shatkona', href: 'https://en.wikipedia.org/wiki/Shatkona' },
      { text: 'Wikipedia: S. H. Raza', href: 'https://en.wikipedia.org/wiki/S._H._Raza' },
      { text: 'Wikipedia: Kamakhya Temple', href: 'https://en.wikipedia.org/wiki/Kamakhya_Temple' },
    ],
  },
  'yantra/mandala': {
    hook: 'Days of work, grain by grain. And at the end comes the broom. Build a maṇḍala in six stages, and do not skip the last one.',
    story: [
      {
        figure: 'climb',
        label: 'The problem',
        title: 'How do you visit a god?',
        body: 'Kings lived in palaces with walls, gates and guards, and a visitor had to pass through all of them. Surely a deity did not live more humbly. But where was this palace, and how could a pupil be led into it?',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Teachers, pupils, painters',
        body: 'From about the sixth century on, Śaiva, Vaiṣṇava and Buddhist teachers drew such palaces on the ground for initiations. They borrowed freely from one another. The Buddhist form went over the mountains to Tibet, and to China and Japan.',
      },
      {
        figure: 'strata',
        label: 'The new idea',
        title: 'A house that you build in your mind',
        body: 'The drawing is a ground plan. The practitioner raises it inwardly into a palace with storeys, jewels and inhabitants, till they can walk about in it with closed eyes. And then lets it dissolve again. The outer sand is only the first lesson.',
      },
      {
        figure: 'drop',
        label: 'What happened next',
        title: 'Sand for the river',
        body: 'Tibetan monks still make maṇḍalas out of coloured sand, and since the 1980s in museums and universities all over the world. After days of work they sweep them up. The sand is given to flowing water, so that the blessing travels on.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 3,
        headline: 'Heaven has a royal court',
        points: [
          { text: 'The central deity rules like an emperor, with ministers and guardians at the gates. The model was the royal court of the time.', evidence: 'inferred' },
          { text: 'Kings themselves received initiation in a maṇḍala, and it raised their standing.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and craft',
        weight: 2,
        headline: 'Powdered jewels, or rice',
        points: [
          { text: 'For the rich the texts permit powdered gems. Others use rice flour, turmeric, brick dust and charcoal.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 2,
        headline: 'Blindfold and flower',
        points: [
          { text: 'The pupil enters blindfolded and throws a flower. It decides the new name or the deity, not birth or purse.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Geometry and memory',
        weight: 2,
        headline: 'A palace as a memory aid',
        points: [
          { text: 'Dozens or even hundreds of figures can be remembered, if each has a fixed place, a colour and a direction.', evidence: 'inferred' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'Hindu and Buddhist side by side',
        points: [
          { text: 'Centre, gates and circles of companions are found in both. Only the names and the teaching differ.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'Monasteries as maṇḍalas',
        points: [
          { text: 'Tabo in Spiti, Borobudur in Java and Samye in Tibet are often understood as maṇḍalas one can walk in.', evidence: 'debated' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Initiations needed a space of their own',
        'Royal courts gave a picture of order',
        'Many deities had to be brought into one whole',
      ],
      idea: 'Draw the deity’s palace on the ground, enter it, and let it go again',
      changed: [
        'An art which reaches from Tamil Nadu to Japan',
        'Meditation as an inner building site',
        'The word “mandala” in all the world’s languages',
      ],
    },
    timeline: {
      title: 'A palace travels',
      note: 'The dates of the early texts are approximate.',
      range: [400, 2020],
      lives: [
        { name: 'Śaiva and Vaiṣṇava initiation maṇḍalas', from: 500, to: 1200, dates: 'from c. 6th c.', note: 'In Tantras and Āgamas' },
        { name: 'Buddhist maṇḍalas in India', from: 600, to: 1200, dates: 'c. 7th–12th c.', note: 'Nālandā, Vikramaśīla' },
        { name: 'In Japan', from: 806, to: 2020, dates: 'from 806', note: 'Kūkai brings them from China' },
        { name: 'In Tibet', from: 800, to: 2020, dates: 'from c. 8th c.', note: 'Painted and in sand' },
      ],
      meanwhile: [
        { year: 996, when: '996', text: 'Tabo monastery founded in Spiti' },
        { year: 1100, when: 'c. 1100', text: 'Niṣpanna-yogāvalī describes 26 maṇḍalas' },
        { year: 1988, when: '1988', text: 'Sand maṇḍala in a New York museum' },
      ],
    },
    claims: [
      {
        claim: 'Why is something so beautiful destroyed?',
        answer: 'Because it was never meant as a picture. It was a seat for a guest, and the guest has left. In the Buddhist reading there is a further lesson: whatever is put together comes apart again. The makers do not merely say so, they practise it.',
        evidence: 'documented',
      },
      {
        claim: 'Are colouring-book mandalas the same thing?',
        answer: 'They use the round form and leave out deity, rite and teacher. The idea that drawing circles calms a person goes back in the West to C. G. Jung. It is a modern use, and nothing speaks against it. It just isn’t an initiation.',
        evidence: 'documented',
      },
      {
        claim: 'Is the maṇḍala Buddhist or Hindu?',
        answer: 'The word is already in the Ṛgveda, whose ten books are called maṇḍalas. The ritual diagram developed in both traditions at about the same time and with much exchange. Who borrowed what from whom is still being discussed.',
        evidence: 'debated',
      },
    ],
    texts: [
      { name: 'Mañjuśrī-mūla-kalpa', by: 'no author named', note: 'An early Buddhist description of a great maṇḍala.' },
      { name: 'Niṣpanna-yogāvalī', by: 'Abhayākaragupta', note: 'Twenty-six maṇḍalas, deity by deity.' },
      { name: 'Tantrāloka, chapter 31', by: 'Abhinavagupta', note: 'How to construct maṇḍalas, among them the trident and lotus.' },
    ],
    sources: [
      { text: 'Wikipedia: Sand mandala', href: 'https://en.wikipedia.org/wiki/Sand_mandala' },
      { text: 'MIT News: Tibetan monks create a sand mandala', href: 'https://news.mit.edu/2004/mandala-0310' },
      { text: 'Wikipedia: Mandala', href: 'https://en.wikipedia.org/wiki/Mandala' },
    ],
  },
  'yantra/vastu-mandala': {
    hook: 'A giant lies face down under your house, with a god sitting on every limb. So the tradition tells it. Go from square to square and ask: who lives here, and what belongs in this place?',
    story: [
      {
        figure: 'polygon',
        label: 'The problem',
        title: 'An empty plot',
        body: 'Before the first brick is laid, a hundred questions wait. Where does the door go, where the fire, where the water? Every family would quarrel over it and every mason begin afresh. A rule was needed that could be carried in the head.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'The astronomer and the masons',
        body: 'In the sixth century Varāhamihira of Ujjain, an astronomer, also wrote about houses, wells and temples. The master-builders, the sthapatis, had their own manuals, such as the Mayamata in the south. Much of it passed only from father to son.',
      },
      {
        figure: 'surrounded',
        label: 'The new idea',
        title: 'The giant and the forty-five gods',
        body: 'Once a being blocked earth and sky, the story goes. The gods threw it down and sat on it, each on the limb they had seized. There they are sitting still. So everyone remembers who is where: a plan which one tells instead of drawing it.',
      },
      {
        figure: 'garland',
        label: 'What happened next',
        title: 'From sixty-four squares to an industry',
        body: 'Temples were laid out on such grids, and many an old house with its courtyard follows the same idea. In the 1990s vāstu became big business in the cities. Not everything sold there under this name can be found in the old books.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 2,
        headline: 'Cities on a grid',
        points: [
          { text: 'The books also plan forts and capitals, with the palace and each trade in its own quarter.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and trade',
        weight: 2,
        headline: 'A guild’s knowledge',
        points: [
          { text: 'A shared plan let priest, mason and carpenter work together on a site for years.', evidence: 'inferred' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Different houses for different castes',
        points: [
          { text: 'The old texts prescribe size, soil and direction separately for each varṇa. That is part of the tradition too, and it should not be hushed up.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Sun, wind and measure',
        weight: 3,
        headline: 'Experience in the form of a myth',
        points: [
          { text: 'True east was found with a peg and its shadow. The texts explain how.', evidence: 'documented' },
          { text: 'Some rules fit the climate of north and west India well. The books themselves give gods as the reason, not the weather.', evidence: 'debated' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'An offering for each',
        points: [
          { text: 'Before building, all the deities of the grid receive their share. The vāstu-śānti at a housewarming has its roots here.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 2,
        headline: 'First ask the soil',
        points: [
          { text: 'Dig a pit and fill it up again with the same earth. If some is left over, the ground is good. If there is too little, look for another place.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Masons who could not carry plans on paper',
        'Fire, water and grain under one roof',
        'Fear of disturbing the earth',
      ],
      idea: 'Tell the plan as a story: a giant, and a god on each of his limbs',
      changed: [
        'Temples whose ground plan is itself a sacred figure',
        'The open courtyard in the heart of the house',
        'Vāstu-śānti, and a modern market of advice',
      ],
    },
    timeline: {
      title: 'Building with gods',
      note: 'The dates of many manuals are uncertain.',
      range: [-1000, 2020],
      lives: [
        { name: 'House rites in the Gṛhya-sūtras', from: -600, to: -200, dates: 'c. 600–200 BCE', note: 'Vāstoṣpati, lord of the house' },
        { name: 'Bṛhat-saṃhitā', from: 505, to: 587, dates: '6th c.', note: 'Varāhamihira on 81 and 64 squares' },
        { name: 'Mayamata, Mānasāra', from: 800, to: 1200, dates: 'c. 9th–12th c.', note: 'Manuals of the southern builders' },
        { name: 'Vāstu as a profession', from: 1990, to: 2020, dates: 'since the 1990s', note: 'Consultants, books, apps' },
      ],
      meanwhile: [
        { year: -25, when: 'c. 25 BCE', text: 'Vitruvius in Rome also advises on sun and wind' },
        { year: 500, when: 'c. 500', text: 'Early stone temples, such as Deogarh' },
        { year: 1727, when: '1727', text: 'Jaipur is laid out on a grid' },
      ],
    },
    claims: [
      {
        claim: 'Does a kitchen in the “wrong” corner bring misfortune?',
        answer: 'There is no evidence for that. What does matter is light, air, dry walls and short distances. The old rules served some of these in their own climate. If your kitchen has a good window, there is no need to tear down a wall.',
        evidence: 'documented',
      },
      {
        claim: 'Was every temple built on this grid?',
        answer: 'The texts say it should be. Measurements show good agreement in some temples, while in others the masons went their own way. Stella Kramrisch made the grid famous. Later scholars are more cautious.',
        evidence: 'debated',
      },
      {
        claim: 'Is it the same as Feng Shui?',
        answer: 'Both ask how a house should sit in its surroundings, and there the likeness ends. Vāstu works with a square, fixed directions and deities. Feng Shui works with the flow of qi, with hills and water. Even the favoured directions differ.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Bṛhat-saṃhitā, chapter 53', by: 'Varāhamihira', note: 'The house, the grid and the test of the soil.' },
      { name: 'Mayamata', by: 'attributed to Maya', note: 'A southern builder’s manual.' },
      { name: 'Matsya-purāṇa, ch. 252 ff.', by: 'no author named', note: 'Tells the myth of the Vāstu-puruṣa.' },
    ],
    sources: [
      { text: 'The Vāstu tradition in Hinduism (Mahavidya)', href: 'https://mahavidya.ca/2015/06/26/the-vastu-tradition-in-hinduism/' },
      { text: 'Wikipedia: Vastu shastra', href: 'https://en.wikipedia.org/wiki/Vastu_shastra' },
      { text: 'Architectural data in the Purāṇas (Wisdom Library)', href: 'https://www.wisdomlib.org/hinduism/essay/architectural-data-in-the-puranas/d/doc1460130.html' },
    ],
  },
  'yantra/ritual-yantras': {
    hook: 'Nine numbers in a square. Add them across, down or slantwise, and the sum is always the same. Such a square hangs in many homes as the yantra of a planet. Choose one and do the sums.',
    story: [
      {
        figure: 'cloud',
        label: 'The problem',
        title: 'The fear of what is coming',
        body: 'A child is ill, the shop is running badly, a journey lies ahead. The great philosophies have little to say about that. But people wanted something they could hold in their hands, today.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'The village priest, the grandmother, the goldsmith',
        body: 'The priest draws the figure, the goldsmith makes the little case, and grandmother ties it round the child’s neck. All faiths took part. Muslim amulets with number squares and Hindu yantras lay side by side in the same bazaar.',
      },
      {
        figure: 'scales',
        label: 'The new idea',
        title: 'Order as protection',
        body: 'What frightens us is disorder. In the number square everything balances, whichever way you add. Perhaps that is the reason why such figures seemed powerful in China, in Arab lands and here: chaos has no foothold in them.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'From amulet to algebra',
        body: 'Mathematicians liked the squares too. In 1356 Nārāyaṇa Paṇḍita devoted a whole chapter to them and gave rules by which one can construct as many as one wishes. What began as a charm became a branch of mathematics.',
      },
    ],
    forces: [
      {
        id: 'political',
        label: 'Kings and power',
        weight: 1,
        headline: 'Amulets for the battlefield',
        points: [
          { text: 'Shirts and armour with prayers and number squares have survived from the time of the sultans and the Mughals.', evidence: 'documented' },
        ],
      },
      {
        id: 'economic',
        label: 'Wealth and trade',
        weight: 3,
        headline: 'A market of hope',
        points: [
          { text: 'Yantras are sold at temples, in the bazaar and now on the internet. Whoever sells fear and the remedy together earns well.', evidence: 'documented' },
        ],
      },
      {
        id: 'social',
        label: 'Society',
        weight: 3,
        headline: 'Mothers and children',
        points: [
          { text: 'The amulet round a child’s neck is found among Hindus, Muslims, Jains and Christians in India.', evidence: 'documented' },
        ],
      },
      {
        id: 'scientific',
        label: 'Numbers',
        weight: 3,
        headline: 'Bhadra-gaṇita',
        points: [
          { text: 'Varāhamihira used a square of numbers in the sixth century for mixing perfumes. Any four that add up right give a good scent.', evidence: 'documented' },
          { text: 'A four-by-four square is carved in a Jain temple at Khajuraho. Each line there gives 34.', evidence: 'documented' },
        ],
      },
      {
        id: 'ritual',
        label: 'Belief and tradition',
        weight: 3,
        headline: 'A syllable in the middle',
        points: [
          { text: 'In the middle of a deity’s yantra stands the seed-syllable, such as gaṁ for Gaṇeśa. It is the deity in one sound.', evidence: 'documented' },
        ],
      },
      {
        id: 'land',
        label: 'Place',
        weight: 1,
        headline: 'At the threshold',
        points: [
          { text: 'Yantras are put up at doors, over shop counters and in vehicles, wherever something comes in or goes out.', evidence: 'documented' },
        ],
      },
    ],
    chain: {
      pressures: [
        'Illness and worry without remedy',
        'Belief in the influence of planets',
        'Delight in numbers that come out even',
      ],
      idea: 'A small, orderly figure on the body, against the great disorder outside',
      changed: [
        'A yantra for each planet and each deity',
        'A chapter of Indian mathematics',
        'A trade that lives on hope, and sometimes on fear',
      ],
    },
    timeline: {
      title: 'Charms and numbers',
      note: 'The amulets themselves seldom survive, so the beginnings are uncertain.',
      range: [-1000, 2020],
      lives: [
        { name: 'Amulets in the Atharvaveda', from: -1000, to: -600, dates: 'before c. 600 BCE', note: 'Made of wood, roots and gold' },
        { name: 'Number squares in India', from: 550, to: 1356, dates: 'from 6th c.', note: 'From Varāhamihira to Nārāyaṇa' },
        { name: 'Yantras for each purpose', from: 900, to: 2020, dates: 'from c. 10th c.', note: 'Handbooks and bazaar' },
      ],
      meanwhile: [
        { year: -100, when: 'c. 1st c. BCE or CE', text: 'The Luoshu square known in China' },
        { year: 1356, when: '1356', text: 'Nārāyaṇa Paṇḍita’s Gaṇita-kaumudī' },
        { year: 1514, when: '1514', text: 'Dürer hides a square of 34 in an engraving' },
      ],
    },
    claims: [
      {
        claim: 'Does a yantra change the influence of a planet?',
        answer: 'It has never been shown that planets steer our fortunes, nor that copper could divert them. What an amulet can do is to give courage, or remind the wearer that somebody cares. It is no substitute for a doctor.',
        evidence: 'documented',
      },
      {
        claim: 'Is magic in the number square?',
        answer: 'It is arithmetic. Take 1 to 9, put 5 in the middle, and set numbers opposite each other that make 10. There is only one such square, if you do not count turning and mirroring. That is exactly what makes it so satisfying.',
        evidence: 'documented',
      },
      {
        claim: 'Do all books give the same numbers for the planets?',
        answer: 'No. The principle is the same, but the arrangement differs from book to book. The series shown here, which counts on by one from planet to planet, is the one most often printed today.',
        evidence: 'documented',
      },
    ],
    texts: [
      { name: 'Bṛhat-saṃhitā, chapter on perfumes', by: 'Varāhamihira', note: 'A number square for blending scents.' },
      { name: 'Gaṇita-kaumudī', by: 'Nārāyaṇa Paṇḍita', note: '1356. The last chapter deals with number squares.' },
      { name: 'Mantra-mahodadhi', by: 'Mahīdhara', note: '1588. Mantras and yantras for every deity.' },
    ],
    sources: [
      { text: 'MacTutor: Nārāyaṇa Paṇḍita', href: 'https://mathshistory.st-andrews.ac.uk/Biographies/Narayana/' },
      { text: 'Wikipedia: Ganita Kaumudi', href: 'https://en.wikipedia.org/wiki/Ganita_Kaumudi' },
      { text: 'The Khajuraho magic square (arXiv)', href: 'https://arxiv.org/pdf/1011.0451' },
      { text: 'Mystical mathematics of the planets (Jain University)', href: 'https://cahc.jainuniversity.ac.in/assets/ijhs/Vol1_2005_03_MYSTICAL%20MATHEMATICS%20IN%20ANCIENT%20PLANETS.pdf' },
    ],
  },
  rangoli: {
    hook: 'The same door, five times over. Go from Maharashtra to Kerala, and see what lies before it in the morning.',
    story: [
      {
        figure: 'climb',
        label: 'The problem',
        title: 'The house ends at the door. What then?',
        body: 'Inside, everything is swept and familiar. Outside is the street with its dust and its strangers. Somebody has to say every morning: here begins a home.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Artists who sign nothing',
        body: 'They are up before the others. There are millions of them, almost all women, and hardly one name is known. They learnt from a grandmother, and she from hers.',
      },
      {
        figure: 'garland',
        label: 'The new idea',
        title: 'An art that wants to be stepped on',
        body: 'Other artists want to be remembered. This drawing will be gone by evening, under feet, wheels and wind. That is no accident. Tomorrow needs a clean floor again.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'From the yard to the world',
        body: 'Mathematicians study the kolam, painters learnt from the alpana, and at weddings one sees all five side by side. At the same time flats have no yards, and many stick a plastic rangoli by the door.',
      },
    ],
    forces: [
      { id: 'political', label: 'Public life', weight: 1, headline: 'Pride on the street',
        points: [{ text: 'Regions and movements also speak through floor drawings, from language day in Dhaka to election drives.', evidence: 'documented' }] },
      { id: 'economic', label: 'Material and money', weight: 2, headline: 'What the soil gives',
        points: [{ text: 'Rice flour in rice country, stone powder on the Deccan, chalk and ochre in Rajasthan, flowers in Kerala.', evidence: 'documented' }] },
      { id: 'social', label: 'Women’s world', weight: 3, headline: 'Mother to daughter',
        points: [{ text: 'It is taught by looking and copying. Many women kept notebooks full of patterns.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Geometry', weight: 2, headline: 'Exact without a ruler',
        points: [{ text: 'Dots give the measure and symmetry does the rest. Children learn both long before school teaches them.', evidence: 'inferred' }] },
      { id: 'ritual', label: 'Belief and tradition', weight: 3, headline: 'A sign of good fortune',
        points: [{ text: 'The drawing invites Lakṣmī, and at a feast the place of worship begins with it.', evidence: 'documented' }] },
      { id: 'land', label: 'Climate', weight: 2, headline: 'Dry, wet, flowering',
        points: [{ text: 'On dry ground powder will lie. In damp Bengal people paint with paste, and in green Kerala with petals.', evidence: 'inferred' }] },
    ],
    chain: {
      pressures: ['A border between home and street', 'Mornings that all look alike', 'Little money, but clever hands'],
      idea: 'Greet each day with a drawing that costs next to nothing and is gone by night',
      changed: ['A living art in millions of homes', 'Regional styles with their own rules', 'Material for mathematicians and modern artists'],
    },
    timeline: {
      title: 'How far back can we see?',
      note: 'The drawings themselves were wiped away, so we know them only from what people wrote.',
      range: [200, 2020],
      lives: [
        { name: 'In the list of the 64 arts', from: 200, to: 400, dates: 'c. 3rd–4th c.', note: 'Kāma-sūtra: patterns of rice and flowers' },
        { name: 'Āṇḍāḷ’s maṇḍalas', from: 700, to: 900, dates: 'c. 8th–9th c.', note: 'She draws on the swept ground in a Tamil poem' },
        { name: 'Powder pictures', from: 1127, to: 1138, dates: '12th c.', note: 'King Someśvara’s Mānasollāsa names them' },
        { name: 'Collected and studied', from: 1900, to: 2020, dates: '20th c. on', note: 'Books, art schools, computers' },
      ],
      meanwhile: [
        { year: 1010, when: '1010', text: 'The great temple of Thanjavur' },
        { year: 1919, when: '1919', text: 'Kala Bhavana, the art school at Santiniketan' },
        { year: 1974, when: '1974', text: '“Array grammars and kolam” is printed' },
      ],
    },
    claims: [
      { claim: 'Is rangoli five thousand years old?',
        answer: 'Perhaps the habit is very old, but there is no proof of that. A powder drawing leaves no trace. The first written hints come from the early centuries CE.', evidence: 'debated' },
      { claim: 'Is it only for Hindus?',
        answer: 'Mostly it is found in Hindu homes, but not only there. Jains and Buddhists draw too, many Christians in the south make a kolam at Christmas, and in Bangladesh the alpana belongs to everyone.', evidence: 'documented' },
      { claim: 'May men do it as well?',
        answer: 'Of course. In temples it was often men who drew the great figures, and today many men take part in competitions. The daily drawing at the door is still mostly left to women.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Kāma-sūtra 1.3', by: 'Vātsyāyana', note: 'Names patterns of rice and flowers among the 64 arts.' },
      { name: 'Nācciyār Tirumoḻi', by: 'Āṇḍāḷ', note: 'The girl sweeps the ground and draws fine maṇḍalas.' },
      { name: 'Mānasollāsa', by: 'King Someśvara III', note: 'Knows a separate kind of picture made with powder.' },
    ],
    sources: [
      { text: 'Wikipedia: Rangoli', href: 'https://en.wikipedia.org/wiki/Rangoli' },
      { text: 'The Wire: Threshold floor drawings and the blurring of private and public', href: 'https://thewire.in/the-arts/mediated-conversations-threshold-floor-drawings-and-the-blurring-of-private-and-public' },
      { text: 'Banglapedia: Alpana', href: 'https://en.banglapedia.org/index.php/Alpana' },
      { text: 'Wikipedia: Mandana painting', href: 'https://en.wikipedia.org/wiki/Mandana_painting' },
    ],
  },
  'rangoli/rangoli': {
    hook: 'You draw one petal, and eight appear. Put together a rangoli of your own. You need no talent for it, only a turn of the wrist.',
    story: [
      {
        figure: 'pen',
        label: 'The problem',
        title: 'A blank floor at six in the morning',
        body: 'No sketch, no rubber, no second try. The water boils, the children must be woken, and meanwhile something beautiful is to come into being on the ground. How does one manage that every single day?',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Two fingers and a steady hand',
        body: 'The powder is taken in the hollow of the hand and let out between thumb and forefinger. If you press too much the line breaks, if too little it spreads. It takes years to make a line as even as if it had been drawn by a pen.',
      },
      {
        figure: 'polygon',
        label: 'The new idea',
        title: 'Draw little, repeat often',
        body: 'The dots are the trick. They divide the floor into equal parts, and from then on one needs to invent only a single piece. The rest is repetition. Out of very little comes something that looks very hard.',
      },
      {
        figure: 'garland',
        label: 'What happened next',
        title: 'Streets full of rangoli',
        body: 'At Guḍhī Pāḍvā and before the pālkhīs whole streets in Maharashtra are decorated, with large free-hand patterns and even portraits. What used to be ten dots by ten may now be as large as a house.',
      },
    ],
    forces: [
      { id: 'political', label: 'Public life', weight: 1, headline: 'From yard to procession',
        points: [{ text: 'Since the public festivals of the 1890s decoration too has moved out into the street.', evidence: 'inferred' }] },
      { id: 'economic', label: 'Material and money', weight: 2, headline: 'Śirgoḷā from the Deccan',
        points: [{ text: 'In Maharashtra the white powder comes from a soft stone that is burnt or ground. Sellers used to go from door to door calling out.', evidence: 'documented' }] },
      { id: 'social', label: 'Women’s world', weight: 3, headline: 'A place of one’s own',
        points: [{ text: 'For many women the doorstep was the one place where the whole village saw their skill.', evidence: 'inferred' }] },
      { id: 'scientific', label: 'Geometry', weight: 2, headline: 'Symmetry in the fingers',
        points: [{ text: 'Turning, mirroring, repeating: mathematicians call it symmetry groups. Here it is called “ten dots by ten”.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Belief and tradition', weight: 3, headline: 'No feast without it',
        points: [{ text: 'It is drawn round the plate at a festive meal, in front of the gods and under the lamp. After a death in the house it is left out.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 1, headline: 'Cow dung and dust',
        points: [{ text: 'White lines show up best on a floor smeared with cow dung. On tiles people took to colours.', evidence: 'inferred' }] },
    ],
    chain: {
      pressures: ['Ten minutes, no more', 'No tool but the hand', 'It should look different each time'],
      idea: 'Dots divide the floor. After that one piece is enough, and the rest repeats it',
      changed: ['Thousands of patterns from a few parts', 'Notebooks handed down in families', 'Festive streets, competitions, portraits in powder'],
    },
    timeline: {
      title: 'The word and the thing',
      note: 'The first bars rest on short mentions in books.',
      range: [200, 2020],
      lives: [
        { name: 'Kāma-sūtra', from: 200, to: 400, dates: 'c. 3rd–4th c.', note: 'Patterns of rice and flowers' },
        { name: 'Powder pictures in the Mānasollāsa', from: 1127, to: 1138, dates: '12th c.', note: 'Written in the Deccan' },
        { name: 'Printed pattern books', from: 1880, to: 2000, dates: 'late 19th–20th c.', note: 'Beside the family notebook' },
        { name: 'Ready-made and stencils', from: 1980, to: 2020, dates: 'since c. 1980', note: 'For flats without a yard' },
      ],
      meanwhile: [
        { year: 1290, when: '1290', text: 'Jñāneśvarī' },
        { year: 1674, when: '1674', text: 'Śivājī Mahārāj is crowned at Raigaḍ' },
        { year: 1893, when: '1893', text: 'Public Gaṇeśa festival' },
      ],
    },
    claims: [
      { claim: 'Was the first rangoli drawn to bring a dead boy to life?',
        answer: 'The story is told often. A king was to paint the dead son of a priest, and Brahmā breathed life into the picture. It comes from the Citralakṣaṇa, a book on painting, and there it explains how painting began, not rangoli in particular.', evidence: 'debated' },
      { claim: 'Does the Kāma-sūtra really speak of rangoli?',
        answer: 'It names “patterns of rice grains and flowers” among the sixty-four arts. This was probably made in front of images or on the floor, and is a close relative. The word rangoli is not found there.', evidence: 'documented' },
      { claim: 'Does it keep germs away?',
        answer: 'You often hear that, but there is no proof of it. What does help is what comes before: every morning somebody sweeps and washes the place.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Kāma-sūtra 1.3', by: 'Vātsyāyana', note: 'The list of the sixty-four arts.' },
      { name: 'Mānasollāsa', by: 'King Someśvara III', note: 'A Deccan king on painting and much else.' },
      { name: 'The rangoli notebook', by: 'somebody’s grandmother', note: 'The most important source, and never printed.' },
    ],
    sources: [
      { text: 'Wikipedia: Rangoli', href: 'https://en.wikipedia.org/wiki/Rangoli' },
      { text: 'Rangoli and floor drawings (Mahavidya)', href: 'https://mahavidya.ca/?p=4150' },
      { text: 'Rangoli (Encyclopedia.com)', href: 'https://encyclopedia.com/international/encyclopedias-almanacs-transcripts-and-maps/rangoli' },
    ],
  },
  'rangoli/kolam': {
    hook: 'Three rows of four dots, and one line goes round them all without the hand being lifted. With four rows of four it does not work. Why? Try the grids, and you will find the rule yourself.',
    story: [
      {
        figure: 'charm',
        label: 'The problem',
        title: 'A line without beginning',
        body: 'What is open, people say, lets misfortune slip in. So the line should close, and best of all it should be a single one. Easy to say. But how do you go round every dot and still get back to the start?',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Before the crows wake',
        body: 'In Tamil homes the doorstep is wetted before sunrise, and the kolam is drawn standing, bent from the hips. In the month of Mārgaḻi women compete by the light of street lamps, and pumpkin flowers in dung balls are set into the pattern.',
      },
      {
        figure: 'polygon',
        label: 'The new idea',
        title: 'Not joining but going round',
        body: 'In the sikku kolam, the “knotted” one, the dots, called puḷḷi, are never touched. They only tell the line where to turn. So a few dots and a few rules produce endless knots.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'The kolam goes to the computer',
        body: 'In the 1970s Gift and Rani Siromoney at Madras Christian College saw that a kolam is like a language with a grammar. With Kamala Krithivasan they published “Array grammars and kolam” in 1974. Since then the doorstep has had a place in computer science.',
      },
    ],
    forces: [
      { id: 'political', label: 'Public life', weight: 1, headline: 'A kolam for a Vice-President',
        points: [{ text: 'For the inauguration in Washington in January 2021 thousands of people made kolam tiles, in honour of Kamala Harris’s Tamil roots.', evidence: 'documented' }] },
      { id: 'economic', label: 'Material and money', weight: 2, headline: 'Rice flour or stone powder',
        points: [{ text: 'Rice flour feeds small creatures but costs more. Stone powder is cheap and whiter, and nobody can eat it.', evidence: 'documented' }] },
      { id: 'social', label: 'Women’s world', weight: 3, headline: 'The neighbours are looking',
        points: [{ text: 'Whoever goes past in the morning can tell how the house is doing. No kolam may mean mourning, or illness.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Mathematics', weight: 3, headline: 'Grammar of pictures',
        points: [
          { text: 'Array grammars describe kolams with rules, as one describes sentences.', evidence: 'documented' },
          { text: 'On a plain grid the number of lines is the greatest common divisor of rows and columns.', evidence: 'documented' },
        ] },
      { id: 'ritual', label: 'Belief and tradition', weight: 3, headline: 'Feeding a thousand souls',
        points: [{ text: 'The old rule says that a household should feed a thousand souls each day. With ants, that is quickly done.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 2, headline: 'Rice country',
        points: [{ text: 'The Kaveri delta has plenty of rice. In Andhra the sister is called muggu, in Karnataka raṅgavalli.', evidence: 'documented' }] },
    ],
    chain: {
      pressures: ['The line should have no gap', 'Every dot wants its turn', 'Each morning something new'],
      idea: 'Let the dots only show the way, and let the line go round them till it comes home',
      changed: ['Knots without end from a handful of rules', 'A new branch of formal languages', 'A first meal for the ants'],
    },
    timeline: {
      title: 'Kolam in poem and computer',
      note: 'The word kolam once meant simply “beauty” or “form”.',
      range: [700, 2025],
      lives: [
        { name: 'Āṇḍāḷ', from: 700, to: 900, dates: 'c. 8th–9th c.', note: 'Draws maṇḍalas on the swept ground' },
        { name: 'Kolam at the doorstep', from: 1500, to: 2025, dates: 'well attested in recent centuries', note: 'Daily, before sunrise' },
        { name: 'Gift Siromoney', from: 1932, to: 1988, dates: '1932–1988', note: 'Kolam as a language' },
      ],
      meanwhile: [
        { year: 1736, when: '1736', text: 'Euler and the seven bridges: can one go over each just once?' },
        { year: 1957, when: '1957', text: 'Chomsky’s grammars' },
        { year: 1974, when: '1974', text: '“Array grammars and kolam”' },
      ],
    },
    claims: [
      { claim: 'Must a good kolam be a single line?',
        answer: 'It is admired, but it is not a law. Many beautiful kolams consist of several lines that run through each other, and in others the dots are joined quite simply.', evidence: 'documented' },
      { claim: 'Did the women know the mathematics?',
        answer: 'They knew which grids “come out” and which do not, and how to turn a line so that it does. They did not call it a theorem. Knowing something and putting it in formulas are two different skills.', evidence: 'inferred' },
      { claim: 'Is it always rice flour?',
        answer: 'Less and less. Most use stone powder in daily life and take rice flour on feast days. If you want to feed ants, look at the packet.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Nācciyār Tirumoḻi', by: 'Āṇḍāḷ', note: 'Fine sand, swept ground, and maṇḍalas for the god of love.' },
      { name: 'Array grammars and kolam (1974)', by: 'G. Siromoney, R. Siromoney, K. Krithivasan', note: 'The kolam as a formal language.' },
      { name: 'Feeding a Thousand Souls (2018)', by: 'Vijaya Nagarajan', note: 'A whole book about the women and their kolams.' },
    ],
    sources: [
      { text: 'Gift Siromoney’s kolam pages (Chennai Mathematical Institute)', href: 'https://www.cmi.ac.in/gift/Kolam.htm' },
      { text: 'A topological approach to creating any pulli kolam (arXiv)', href: 'https://arxiv.org/pdf/1503.02130' },
      { text: 'The Better India: How a professor turned kolams into a computer language', href: 'https://thebetterindia.com/culture/tamil-kolam-art-computer-algorithms-gift-rani-siromoney-12823956' },
      { text: 'Wikipedia: Kolam', href: 'https://en.wikipedia.org/wiki/Kolam' },
    ],
  },
  'rangoli/alpana': {
    hook: 'Small feet, a fish, an owl. On the mud floors of Bengal and Mithila each picture is a wish, written by women who often had never been taught to write. Choose one and read it.',
    story: [
      { figure: 'cloud', label: 'The problem', title: 'Wishes without words',
        body: 'Let there be rain. Let my brother come home safe. Let me have a child. Such things were hard to say aloud, and the priest’s Sanskrit had no words for them. Where should a girl take her wishes?' },
      { figure: 'limbs', label: 'The people', title: 'Girls, aunts, grandmothers',
        body: 'The vrata, the vow, is women’s own rite. There is a story, a little fast, a drawing and a rhyme, and mostly no priest at all. The older ones draw, the little ones hold the bowl with the paste.' },
      { figure: 'pen', label: 'The new idea', title: 'What is drawn comes true',
        body: 'The ring finger dips into wet rice flour and paints what one hopes for: full ears of paddy, fish, jewellery. When the paste dries, the white grows brighter. As if the wish had been heard.' },
      { figure: 'rediscovery', label: 'What happened next', title: 'From the hut to the art school',
        body: 'Abanindranath Tagore collected such drawings in his book Bāṅglār Brata and took them as seriously as old scripts. At Santiniketan Nandalal Bose and others made alpana part of art teaching. In Dhaka it covers the streets on 21 February, the day of the Bengali language.' },
    ],
    forces: [
      { id: 'political', label: 'Politics', weight: 2, headline: 'Our own art',
        points: [{ text: 'In the years of the svadeśī movement Bengali artists looked for something that did not come from London, and found it on the floor at home.', evidence: 'documented' }] },
      { id: 'economic', label: 'Harvest', weight: 2, headline: 'Rice as paint',
        points: [{ text: 'The paint is the harvest itself: sun-dried rice, soaked, ground and thinned with water.', evidence: 'documented' }] },
      { id: 'social', label: 'Women’s world', weight: 3, headline: 'A rite without a priest',
        points: [{ text: 'In the women’s vows the women themselves tell, draw and pray.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Craft', weight: 1, headline: 'Paste that brightens as it dries',
        points: [{ text: 'Wet it is almost invisible, and dry it shines white. One must know the picture before one sees it.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Belief and tradition', weight: 3, headline: 'The night of Kojāgarī',
        points: [{ text: 'On that full moon Lakṣmī goes about asking, “Who is awake?” The footprints show her the way.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 2, headline: 'Rivers, fish and paddy',
        points: [{ text: 'What grows and swims outside is found again on the floor inside.', evidence: 'documented' }] },
    ],
    chain: {
      pressures: ['Wishes one cannot say aloud', 'Rites in which women were only spectators', 'Mud floors and a store full of rice'],
      idea: 'Paint your wish with the rice of last year, and the goddess can read it',
      changed: ['A picture language of the women', 'A source for modern Indian art', 'Streets full of alpana in Kolkata and Dhaka'],
    },
    timeline: {
      title: 'From floor to paper',
      note: 'How old the vows are nobody knows. Many are certainly older than the books about them.',
      range: [1850, 2025],
      lives: [
        { name: 'Abanindranath Tagore', from: 1871, to: 1951, dates: '1871–1951', note: 'Collected the drawings of the vows' },
        { name: 'Nandalal Bose', from: 1882, to: 1966, dates: '1882–1966', note: 'Brought alpana into the art school' },
        { name: 'Mithila painting on paper', from: 1966, to: 2025, dates: 'since the 1960s', note: 'Grew out of wall and floor art' },
      ],
      meanwhile: [
        { year: 1905, when: '1905', text: 'Partition of Bengal, svadeśī movement' },
        { year: 1919, when: '1919', text: 'Kala Bhavana is founded' },
        { year: 1952, when: '1952', text: 'Language movement in Dhaka, 21 February' },
      ],
    },
    claims: [
      { claim: 'Are alpana and Madhubani painting the same?',
        answer: 'They are related. Aripana is the floor art of Mithila, and the wall paintings of the same region became known as Madhubani when women started painting on paper in the 1960s. Many signs are found in both.', evidence: 'documented' },
      { claim: 'Is alpana a Hindu art?',
        answer: 'Its roots lie in the vows of Hindu women and in village custom. But today in Bangladesh it belongs to weddings, to New Year and to language day, for Muslims and Hindus alike.', evidence: 'documented' },
      { claim: 'Can we read the signs like a script?',
        answer: 'Some, yes: feet, paddy and fish are clear. Abanindranath compared them with hieroglyphs. But they are not letters, and the same creeper can mean something else in the next village.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Bāṅglār Brata', by: 'Abanindranath Tagore', note: 'The vows of Bengal and their drawings.' },
      { name: 'The rhymes of the vows', by: 'handed down by women', note: 'Chanted while the drawing is offered.' },
    ],
    sources: [
      { text: 'Banglapedia: Alpana', href: 'https://en.banglapedia.org/index.php/Alpana' },
      { text: 'Wikipedia: Alpana', href: 'https://en.wikipedia.org/wiki/Alpana' },
      { text: 'Bengal alpona, Santiniketan photographic memories (Chantal Jumel)', href: 'https://chantal-jumel-kolam-kalam.com/en/bengal-alpona-santiniketan-photographic-memories' },
      { text: 'The Federal: How alpana became part of Bengal’s cultural milieu', href: 'https://thefederal.com/category/features/how-alpana-the-floor-art-of-bengal-became-a-part-of-its-culture-milieu-180500' },
    ],
  },
  'rangoli/mandana': {
    hook: 'A house of mud, coated with cow dung and red earth, and on it white lines wherever you look. Walk through it and find out what is painted where, and for whom.',
    story: [
      { figure: 'cloud', label: 'The problem', title: 'After the rains',
        body: 'The monsoon gnaws at a mud house. Walls crack, corners crumble, the floor becomes uneven. Before Diwali everything has to be repaired. Tedious work, year after year. Must it also look like work?' },
      { figure: 'limbs', label: 'The people', title: 'The Mīṇā women',
        body: 'In eastern Rajasthan, for instance round Sawai Madhopur, the women of the Mīṇā community are the masters of this art. In other parts of Rajasthan, in Malwa and Nimar, women of many communities draw it.' },
      { figure: 'stage', label: 'The new idea', title: 'Repair turns into a feast',
        body: 'First cow dung and clay fill the cracks, then comes red ochre, and while one is at it, white chalk too. What had to be done anyway ends in beauty. The brush is a twist of cotton, a tuft of hair or a chewed date-palm twig.' },
      { figure: 'drop', label: 'What happened next', title: 'Cement does not drink',
        body: 'Brick houses need no yearly coat of mud, and on oil paint chalk does not hold. So the mandana is disappearing with the mud house. Some women now draw on paper and cloth, and books have been made with them.' },
    ],
    forces: [
      { id: 'political', label: 'Public life', weight: 1, headline: 'Rarely in museums',
        points: [{ text: 'Rajasthan’s fame rests on palaces and forts. The painted village houses were noticed late.', evidence: 'inferred' }] },
      { id: 'economic', label: 'Material and money', weight: 3, headline: 'Dung, earth, chalk',
        points: [{ text: 'All of it lies at the door. Money is not needed, only time, and that is found after the harvest.', evidence: 'documented' }] },
      { id: 'social', label: 'Women’s world', weight: 3, headline: 'Drawn together',
        points: [{ text: 'A girl should know the patterns by the time she marries, for in the new house they will look at her hand.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Building', weight: 2, headline: 'A skin for the wall',
        points: [{ text: 'The yearly coat closes cracks and binds dust. The pattern comes last, but it makes sure that the coat is not forgotten.', evidence: 'inferred' }] },
      { id: 'ritual', label: 'Belief and tradition', weight: 3, headline: 'Each occasion its drawing',
        points: [{ text: 'There are separate mandanas for Diwali, Holi, weddings and the birth of a child.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 3, headline: 'Red earth, tigers next door',
        points: [{ text: 'Near Ranthambhor tigers walk along the walls too, beside peacocks, cats and camels.', evidence: 'documented' }] },
    ],
    chain: {
      pressures: ['Mud walls that crack every monsoon', 'A feast at the end of the harvest', 'Red earth and white chalk close by'],
      idea: 'If the wall must be mended anyway, let the mending end in a picture',
      changed: ['Houses that change their dress every year', 'A sure free hand in every village', 'Books and paper pictures, now that mud houses are fewer'],
    },
    timeline: {
      title: 'A year in the life of a wall',
      note: 'How old the art is nobody can say, since each layer covers the last. What we do know is its recent history.',
      range: [1900, 2025],
      lives: [
        { name: 'Alive in most villages', from: 1900, to: 1980, dates: 'to c. 1980', note: 'As long as houses were built of mud' },
        { name: 'Collected and photographed', from: 1950, to: 2025, dates: 'since c. 1950', note: 'By folklorists and artists' },
        { name: 'On paper and cloth', from: 1990, to: 2025, dates: 'since c. 1990', note: 'Workshops, books, fair stalls' },
      ],
      meanwhile: [
        { year: 1949, when: '1949', text: 'The state of Rajasthan is formed' },
        { year: 1980, when: '1980', text: 'Ranthambhor becomes a national park' },
        { year: 2010, when: 'c. 2010', text: 'A picture book of the Mīṇā women: Nurturing Walls' },
      ],
    },
    claims: [
      { claim: 'Does the cow dung on the wall serve any purpose?',
        answer: 'Yes. Its fibres hold the clay together and the coat binds dust. The claim that it kills all germs goes too far.', evidence: 'debated' },
      { claim: 'Is mandana the same as Warli painting?',
        answer: 'Both are white on a brown or red ground and come from women’s hands. But the Warli paintings from the north of Maharashtra tell stories with little stick figures. Mandana loves pattern, lattice and large animals.', evidence: 'documented' },
      { claim: 'Is the art dying out?',
        answer: 'At the house wall, in many places, yes. As a skill it is still alive. Whether it survives on paper without its wall, only the next generation will show.', evidence: 'debated' },
    ],
    texts: [
      { name: 'No old book', by: 'the walls themselves', note: 'Whoever wants to read has to go there after Diwali.' },
      { name: 'Nurturing Walls', by: 'Madan Meena and the Mīṇā women', note: 'Their animals, printed as a picture book.' },
    ],
    sources: [
      { text: 'Wikipedia: Mandana painting', href: 'https://en.wikipedia.org/wiki/Mandana_painting' },
      { text: 'PARI: Meena women, custodians of the white walls', href: 'https://ruralindiaonline.org/pa/albums/meena-women-custodians-of-the-white-walls' },
      { text: 'The Marginalian: Nurturing Walls', href: 'https://www.themarginalian.org/2011/10/12/nurturing-walls/' },
      { text: '30 Stades: Rajasthan’s mandana art fading away', href: 'https://30stades.com/2022/12/02/rajasthans-ancient-mandana-art-wall-floor-painting-fading-away' },
    ],
  },
  'rangoli/pookalam': {
    hook: 'For ten days a circle grows in front of the house, one ring each morning, made only of flowers. Then the guest arrives for whom it was made. Turn the days and see who it is.',
    story: [
      { figure: 'court', label: 'The problem', title: 'A king who was too good',
        body: 'Under Mahābali, the story goes, nobody in Kerala went hungry, nobody lied, and all were equal. The gods became uneasy. Viṣṇu came as the dwarf Vāmana and begged for three paces of land. With two he covered the world.' },
      { figure: 'limbs', label: 'The people', title: 'Children with baskets',
        body: 'For the third pace the king offered his own head. He asked for one thing only: to visit his people once a year. That is why the children run out at dawn and gather flowers. Nobody wants the king to find an empty yard.' },
      { figure: 'polygon', label: 'The new idea', title: 'A calendar of petals',
        body: 'The carpet is not made in one go. On the day of Atham there is one ring, on the next a second. You can see from the yard how many days are left. Waiting itself becomes beautiful.' },
      { figure: 'garland', label: 'What happened next', title: 'Onam for everybody',
        body: 'Hindus, Christians and Muslims in Kerala celebrate it, and Malayalis from Dubai to New Jersey. Offices hold pookalam competitions, and the flowers now often come by lorry from Tamil Nadu and Karnataka.' },
    ],
    forces: [
      { id: 'political', label: 'Kings and ideals', weight: 3, headline: 'When all were equal',
        points: [{ text: 'A well-known Onam song says: “When Māvēli ruled the land, all people were as one.” It is sung as praise and also as a reproach to the present.', evidence: 'documented' }] },
      { id: 'economic', label: 'Harvest and trade', weight: 3, headline: 'After the lean month',
        points: [
          { text: 'Onam follows Karkkidakam, the rainy month of scarcity. The barns are full again.', evidence: 'documented' },
          { text: 'Marigolds for Kerala are grown by farmers in the neighbouring states.', evidence: 'documented' },
        ] },
      { id: 'social', label: 'Society', weight: 3, headline: 'A feast across religions',
        points: [{ text: 'It is the state festival of Kerala, celebrated far beyond the temples.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Plants', weight: 2, headline: 'Knowing by name',
        points: [{ text: 'Whoever gathers flowers for ten days learns the plants of the hedge. With bought marigolds this knowledge is fading.', evidence: 'inferred' }] },
      { id: 'ritual', label: 'Belief and tradition', weight: 2, headline: 'The dwarf and the king',
        points: [{ text: 'At Thrikkakara near Kochi Vāmana is worshipped, and in the same place people await Mahābali.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 3, headline: 'August after the rain',
        points: [{ text: 'When the monsoon slackens, hedges and fields are in bloom. The art comes exactly when there are flowers.', evidence: 'documented' }] },
    ],
    chain: {
      pressures: ['A lean month of rain has ended', 'Memory of a just king', 'Hedges full of flowers'],
      idea: 'Welcome him with something that grows from day to day and cannot be kept',
      changed: ['A calendar of petals in the yard', 'A festival which unites all of Kerala', 'Marigold fields in the neighbouring states'],
    },
    timeline: {
      title: 'The guest in history',
      note: 'The myth itself has no date. The bars show what can be found in texts.',
      range: [-200, 2025],
      lives: [
        { name: 'Vāmana and Bali in the Purāṇas', from: 200, to: 900, dates: 'c. 3rd–9th c.', note: 'In several versions' },
        { name: 'Onam in Tamil poetry', from: 200, to: 900, dates: 'early centuries CE on', note: 'Maduraikkāñci mentions Ōṇam at Madurai' },
        { name: 'State festival', from: 1961, to: 2025, dates: 'since 1961', note: 'Kerala' },
      ],
      meanwhile: [
        { year: 800, when: 'c. 800', text: 'The Cēra kings rule in Kerala' },
        { year: 1498, when: '1498', text: 'Vasco da Gama lands near Calicut' },
        { year: 1956, when: '1956', text: 'The state of Kerala is formed' },
      ],
    },
    claims: [
      { claim: 'Is Mahābali a demon or a hero?',
        answer: 'Both. In the Purāṇas he is an asura, but a generous and truthful one, and Viṣṇu honours him in the end. In Kerala he is simply our king. In Maharashtra too people say at Diwali: “May sorrow and trouble go, and Baḷī’s kingdom come.”', evidence: 'documented' },
      { claim: 'Must there be ten rings?',
        answer: 'Ten is the ideal, one for each day. In practice it goes by time, flowers and space, and the order of the colours differs from place to place.', evidence: 'documented' },
      { claim: 'Did he rule in Kerala?',
        answer: 'That cannot be proved. Other regions too claim him, and Bharuch in Gujarat is named in the Bhāgavata. Kerala has made him its own through its affection.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Bhāgavata-purāṇa, book 8', by: 'no author named', note: 'Vāmana’s three paces and Bali’s promise.' },
      { name: 'Maduraikkāñci', by: 'Māṅkuṭi Marutaṉār', note: 'An early Tamil poem that mentions Ōṇam.' },
      { name: '“Māvēli nāṭu vāṇīṭum kālam”', by: 'folk song', note: 'The song of the time when all were equal.' },
    ],
    sources: [
      { text: 'Kerala Tourism: Ona pookkalam', href: 'https://keralatourism.org/onam/onam-rituals/ona-pookkalam' },
      { text: 'Wikipedia: Onam', href: 'https://en.wikipedia.org/wiki/Onam' },
      { text: 'The News Minute: Onam then and now', href: 'https://www.thenewsminute.com/article/onam-then-and-now-how-celebrations-kerala-have-changed-over-years-131192' },
      { text: 'The Better India: The ten days of Onam', href: 'https://www.thebetterindia.com/113931/10-days-onam-pookalams-onasadhya-heres-need-know/' },
    ],
  },
  'rangoli/sacred-geometry': {
    hook: 'A guest, a goddess, an ant and the evil eye come to the same door. The pattern on the ground greets three of them and sends one away. Let them in, one after another.',
    story: [
      { figure: 'balance', label: 'The problem', title: 'Neither in nor out',
        body: 'A door is a hole in the wall. Friends come through it, and light and luck, but so do thieves, illness and envy. You cannot keep it shut, for then it is no longer a home. And you do not want to leave it open and unwatched.' },
      { figure: 'limbs', label: 'The people', title: 'Whoever sweeps first',
        body: 'No priest is called for this. She who sweeps the yard in the morning draws the line too. In that moment she is the one who decides where the house begins.' },
      { figure: 'polygon', label: 'The new idea', title: 'A border one can step over',
        body: 'A wall says no. A line on the ground says: here is something, be mindful. One can walk across it, and that is just what it is for. But whoever crosses it knows that they are entering.' },
      { figure: 'garland', label: 'What happened next', title: 'The doormat remembers',
        body: 'Mango leaves over the door, a lamp in a niche, shoes left outside. Much has remained even in the lift lobbies of tall buildings. And thousands of doors there have a small drawing, though it may be a sticker.' },
    ],
    forces: [
      { id: 'political', label: 'Order in the house', weight: 1, headline: 'Who decides at the door?',
        points: [{ text: 'The threshold also divided people: for a long time many were made to stay outside because of their caste. That too belongs to the history of this line.', evidence: 'documented' }] },
      { id: 'economic', label: 'Trade', weight: 1, headline: 'Shops as well',
        points: [{ text: 'Merchants draw or stick signs at the shop door in the morning before the first sale.', evidence: 'documented' }] },
      { id: 'social', label: 'Society', weight: 3, headline: 'A message for the street',
        points: [{ text: 'A fresh drawing reports that all is well. When it is missing, the neighbours ask.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Mind and eye', weight: 2, headline: 'Why symmetry calms us',
        points: [{ text: 'Our eyes take in symmetrical figures quickly and mostly find them pleasing. Experiments confirm this. Whether that was the reason for the custom we do not know.', evidence: 'debated' }] },
      { id: 'ritual', label: 'Belief and tradition', weight: 3, headline: 'The deity of the threshold',
        points: [{ text: 'At weddings and at Diwali the threshold itself is worshipped. In many houses one does not step on it but over it.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 2, headline: 'Found all over the world',
        points: [{ text: 'Signs at the door are also known from other countries: mezuzah, horseshoe, chalk marks at Epiphany.', evidence: 'documented' }] },
    ],
    chain: {
      pressures: ['A door lets in good and bad alike', 'The house should be open, but not to everything', 'Every day begins anew'],
      idea: 'Draw a line that nobody is stopped by, but which everyone notices',
      changed: ['Entering became a small ceremony', 'Women’s hands as keepers of the border', 'A sacred geometry which needs no permission'],
    },
    timeline: {
      title: 'The guarded door',
      note: 'The customs are certainly older than their first mention.',
      range: [-600, 2025],
      lives: [
        { name: 'House rites', from: -600, to: -200, dates: 'c. 600–200 BCE', note: 'Offerings at the door in the Gṛhya-sūtras' },
        { name: 'River goddesses at the temple door', from: 400, to: 1200, dates: 'from c. 5th c.', note: 'Gaṅgā and Yamunā guard the entrance' },
        { name: 'Patterns at the doorstep', from: 700, to: 2025, dates: 'attested from c. 8th–9th c.', note: 'Āṇḍāḷ and after' },
      ],
      meanwhile: [
        { year: -30, when: '1st c. BCE', text: 'In Rome Janus guards the doors' },
        { year: 500, when: 'c. 500', text: 'Temple doors of the Gupta age' },
        { year: 1909, when: '1909', text: 'Van Gennep writes about thresholds and passages' },
      ],
    },
    claims: [
      { claim: 'Is rangoli a simple form of yantra?',
        answer: 'The forms are alike: a centre, symmetry, a border. Some special rangolis for worship are in fact yantras. But a yantra needs rules and consecration, and rangoli needs neither. Which of the two came first, nobody knows.', evidence: 'debated' },
      { claim: 'Can a line really keep evil away?',
        answer: 'It cannot stop a thief. But it reminds those inside to begin the day with care. And whoever comes from outside sees that somebody is looking after things here.', evidence: 'inferred' },
      { claim: 'Why not step on the threshold?',
        answer: 'Because it is considered a seat of the deity, says tradition. There is also a practical side to it: high wooden sills wear out and are easy to trip over.', evidence: 'inferred' },
    ],
    texts: [
      { name: 'Gṛhya-sūtras', by: 'various schools', note: 'Daily offerings in the house, also at the door.' },
      { name: 'Jñāneśvarī', by: 'Jñāneśvar', note: 'Knows the image of the lamp on the threshold, which lights both sides.' },
      { name: 'Les rites de passage (1909)', by: 'Arnold van Gennep', note: 'Why people everywhere take care at thresholds.' },
    ],
    sources: [
      { text: 'The Wire: Threshold floor drawings and the blurring of private and public', href: 'https://thewire.in/the-arts/mediated-conversations-threshold-floor-drawings-and-the-blurring-of-private-and-public' },
      { text: 'Rangoli and floor drawings (Mahavidya)', href: 'https://mahavidya.ca/?p=4150' },
      { text: 'Wikipedia: Kolam', href: 'https://en.wikipedia.org/wiki/Kolam' },
    ],
  },
  sciences: {
    hook: 'A priest, a poet, a man in debt. Each asked a question from daily life, and the answers became mathematics. Choose who asks.',
    story: [
      {
        figure: 'charm',
        label: 'The problem',
        title: 'Life wants exact numbers',
        body: 'An altar must have the right area. A feast must fall on the right day. A debt must be paid to the last coin. “Roughly” is no help in any of these.',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Teachers in a chain',
        body: 'Few of them lived in great institutions. Many learnt from a father or a village teacher, wrote a book in verse, and taught pupils who wrote the next one.',
      },
      {
        figure: 'polygon',
        label: 'The new idea',
        title: 'A rule instead of an answer',
        body: 'They did not only solve one sum. They asked how to solve every sum of that kind. The answer was a method in steps, short enough to learn by heart.',
      },
      {
        figure: 'roads',
        label: 'What happened next',
        title: 'Numbers on the road',
        body: 'In the 770s an Indian astronomical work was translated in Baghdad. In the ninth century al-Khwārizmī wrote about Indian numerals. Through Arabic and Latin the ten digits reached Europe, and today the whole world counts with them.',
      },
    ],
    forces: [
      { id: 'political', label: 'Court and state', weight: 2, headline: 'Kings and star-gazers',
        points: [{ text: 'Courts gave astronomers land and office. In 1207 a college was endowed at Patne in Khandesh to teach the works of Bhāskara.', evidence: 'documented' }] },
      { id: 'economic', label: 'Trade', weight: 3, headline: 'Interest, mixture, profit',
        points: [{ text: 'Textbooks are full of merchants: interest on loans, the purity of gold, shares in a venture.', evidence: 'documented' }] },
      { id: 'social', label: 'Teaching', weight: 2, headline: 'Learnt by heart',
        points: [{ text: 'Rules were put into verse so that pupils could carry them in the head. The explanation came from the teacher.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Astronomy', weight: 3, headline: 'The sky as examiner',
        points: [{ text: 'An eclipse comes at the predicted hour or it does not. Few subjects correct their mistakes so publicly.', evidence: 'inferred' }] },
      { id: 'ritual', label: 'Rite and calendar', weight: 3, headline: 'The right time, the right measure',
        points: [{ text: 'Altars needed geometry, and rites needed a calendar. Both are among the oldest reasons for calculating in India.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 1, headline: 'From Patna to the Malabar coast',
        points: [{ text: 'Work was done in Bihar, Rajasthan, on the Deccan and in Kerala. No single town owns this story.', evidence: 'documented' }] },
    ],
    chain: {
      pressures: ['Altars of an exact size', 'A calendar for feasts and sowing', 'Trade, loans and shares'],
      idea: 'Look for the method that solves every case, and make it short enough to remember',
      changed: ['Ten digits, with zero among them', 'Sines, algebra and rules for minus numbers', 'Endless sums for the circle, in Kerala'],
    },
    timeline: {
      title: 'Two thousand years of calculating',
      note: 'The dates of the oldest texts are estimates. From Āryabhaṭa onward we are on firmer ground.',
      range: [-800, 1700],
      lives: [
        { name: 'Śulba-sūtras', from: -800, to: -200, dates: 'c. 800–200 BCE', note: 'Geometry with a rope' },
        { name: 'Piṅgala', from: -300, to: -100, dates: 'c. 3rd–2nd c. BCE', note: 'Counting rhythms' },
        { name: 'Āryabhaṭa', from: 476, to: 550, dates: '476 – c. 550', note: 'Sines and a turning earth' },
        { name: 'Brahmagupta', from: 598, to: 668, dates: '598 – c. 668', note: 'Rules for zero and debts' },
        { name: 'Bhāskara II', from: 1114, to: 1185, dates: '1114 – c. 1185', note: 'Līlāvatī and algebra' },
        { name: 'The Kerala school', from: 1340, to: 1630, dates: '14th–17th c.', note: 'Sums without end' },
      ],
      meanwhile: [
        { year: -300, when: 'c. 300 BCE', text: 'Euclid’s Elements' },
        { year: 820, when: 'c. 820', text: 'Al-Khwārizmī’s book on algebra' },
        { year: 1202, when: '1202', text: 'Fibonacci explains Indian digits in Italy' },
        { year: 1687, when: '1687', text: 'Newton’s Principia' },
      ],
    },
    claims: [
      { claim: 'Did India discover everything first?',
        answer: 'No, and it does not need to have. Babylon knew the rule of the diagonal earlier, and Greek models of the planets reached India. But zero as a number, the sine and the endless sums of Kerala are great achievements in their own right.', evidence: 'documented' },
      { claim: 'Is all this “Vedic mathematics”?',
        answer: 'The popular book of that name appeared in 1965. Its sixteen tricks for quick sums have not been found in any known Vedic text. The Śulba-sūtras really do belong to Vedic literature, and they are about something else.', evidence: 'documented' },
      { claim: 'Did they prove anything, or only state it?',
        answer: 'The verses usually give only the rule. The reasons are found in the commentaries, and most fully in the Yuktibhāṣā from Kerala.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Āryabhaṭīya (499)', by: 'Āryabhaṭa', note: 'Arithmetic, time and the sky in 121 verses.' },
      { name: 'Līlāvatī (1150)', by: 'Bhāskara II', note: 'The best-loved textbook of them all.' },
      { name: 'Mathematics in India (2009)', by: 'Kim Plofker', note: 'A sober modern history of the whole subject.' },
    ],
    sources: [
      { text: 'MacTutor: The Indian Sulbasutras', href: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Indian_sulbasutras/' },
      { text: 'Wikipedia: Zij as-Sindhind', href: 'https://en.wikipedia.org/wiki/Zij_as-Sindhind' },
      { text: 'Wikipedia: Chakravala method', href: 'https://en.wikipedia.org/wiki/Chakravala_method' },
      { text: 'Epigraphia Indica I: The Patne inscription', href: 'https://www.jainqq.org/explore/032555/374' },
    ],
  },
  'sciences/shulba': {
    hook: 'No ruler, no protractor, only a rope with knots in it. Which knots give a perfect corner? Try six ropes. Two of them are frauds.',
    story: [
      {
        figure: 'charm',
        label: 'The problem',
        title: 'The altar must not be crooked',
        body: 'For the great fire rite a falcon was built out of bricks, seven and a half square “men” in area. In later rounds it grew by one square man each time, but the shape had to stay the same.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'Priests with a rope',
        body: 'Śulba means cord. Baudhāyana, Āpastamba, Kātyāyana and Mānava wrote down the rules for their own Vedic schools. Practically nothing is known about their lives.',
      },
      {
        figure: 'polygon',
        label: 'The new idea',
        title: 'The diagonal knows both sides',
        body: 'Baudhāyana states it for every rectangle: the cord along the diagonal makes by itself the area that the long side and the short side make together. We learnt it at school under the name of Pythagoras.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'A Greek? A Babylonian? An Indian?',
        body: 'In 1875 George Thibaut published a study of the Śulba-sūtras, and Europe was amazed. In the twentieth century still older clay tablets were read in Babylon. The rule belongs to several peoples.',
      },
    ],
    forces: [
      { id: 'political', label: 'Patron', weight: 1, headline: 'Not a poor man’s rite',
        points: [{ text: 'Whoever ordered such an altar had to feed many priests for days. That was for kings and rich householders.', evidence: 'inferred' }] },
      { id: 'economic', label: 'Craft', weight: 2, headline: 'A thousand bricks',
        points: [{ text: 'Five layers of two hundred bricks each, and the joints must not lie above one another. The rules give several shapes of brick.', evidence: 'documented' }] },
      { id: 'social', label: 'Schools', weight: 2, headline: 'Each branch its own book',
        points: [{ text: 'The sūtras belong to the Kalpa literature of separate Vedic schools and were passed on by ear.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Geometry', weight: 3, headline: 'Everything with a cord',
        points: [
          { text: 'Squares are added and subtracted, rectangles turned into squares.', evidence: 'documented' },
          { text: 'The diagonal of a square is given so exactly that on a side of one metre it is out by two thousandths of a millimetre.', evidence: 'documented' },
        ] },
      { id: 'ritual', label: 'Rite', weight: 3, headline: 'Shape has a purpose',
        points: [{ text: 'Whoever wants heaven, says the text, should build a falcon. Other wishes call for a tortoise or a wheel.', evidence: 'documented' }] },
      { id: 'land', label: 'Ground', weight: 1, headline: 'Drawn on the earth',
        points: [{ text: 'The drawing board was level ground with pegs in it. A cord gives both a straight line and a circle.', evidence: 'documented' }] },
    ],
    chain: {
      pressures: ['Altars of a fixed area', 'New shapes with the same area', 'Only cord and pegs as tools'],
      idea: 'Mark lengths on a cord, and let the lengths themselves make the right angle',
      changed: ['The rule of the diagonal, stated for every rectangle', 'A very good value for √2', 'Geometry as part of Vedic learning'],
    },
    timeline: {
      title: 'Cord, tablet and triangle',
      note: 'The Śulba-sūtras cannot be dated exactly. These are the usual estimates.',
      range: [-1900, 1980],
      lives: [
        { name: 'Babylonian tablets', from: -1900, to: -1600, dates: 'c. 1900–1600 BCE', note: 'Lists of such triangles in clay' },
        { name: 'Baudhāyana', from: -800, to: -500, dates: 'c. 800–500 BCE', note: 'The oldest Śulba-sūtra' },
        { name: 'Kātyāyana', from: -400, to: -200, dates: 'c. 4th–3rd c. BCE', note: 'The youngest of the great four' },
      ],
      meanwhile: [
        { year: -530, when: 'c. 530 BCE', text: 'Pythagoras teaches in southern Italy' },
        { year: -300, when: 'c. 300 BCE', text: 'Euclid gives a full proof' },
        { year: 1875, when: '1875', text: 'Thibaut’s study of the Śulba-sūtras' },
        { year: 1975, when: '1975', text: 'The falcon altar is built at Panjal, Kerala' },
      ],
    },
    claims: [
      { claim: 'So is it really “Baudhāyana’s theorem”?',
        answer: 'He is the first we know of in India to state it in words for every rectangle, very probably before Pythagoras. But Babylonian scribes were using the rule a thousand years earlier still.', evidence: 'documented' },
      { claim: 'Did he prove it?',
        answer: 'The text gives no proof. That does not mean that nobody had thought about it, for many of the drawings make the reason easy to see. But a proof on paper comes only later.', evidence: 'documented' },
      { claim: 'Is this rite still performed?',
        answer: 'Very rarely. In April 1975 Nambudiri priests built the bird altar at Panjal in Kerala, and scholars filmed all twelve days.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Baudhāyana Śulba-sūtra', by: 'Baudhāyana', note: 'The oldest and longest of them.' },
      { name: 'Āpastamba Śulba-sūtra', by: 'Āpastamba', note: 'The same craft in another school, with constructions of its own.' },
      { name: 'Agni (1983)', by: 'Frits Staal', note: 'Two thick volumes about the altar of 1975.' },
    ],
    sources: [
      { text: 'MacTutor: The Indian Sulbasutras', href: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Indian_sulbasutras/' },
      { text: 'Wikipedia: Shulba Sutras', href: 'https://en.wikipedia.org/wiki/Shulba_Sutras' },
      { text: 'Altar of Fire: the 1975 Agnicayana', href: 'https://southasiaoutreach.wisc.edu/altar-of-fire/' },
      { text: 'Bhāvanā: The Act as Knowledge', href: 'https://bhavana.org.in/the-act-as-knowledge/' },
    ],
  },
  'sciences/altar-geometry': {
    hook: 'You have a square altar and need a round one that covers exactly as much ground. All you have is a peg and a rope. Five steps will do it.',
    story: [
      {
        figure: 'charm',
        label: 'The problem',
        title: 'Three fires, one size',
        body: 'A Vedic household kept three fires. By tradition one hearth was round, one square and one a half-moon, and all three were to have the same area. None was to feel slighted.',
      },
      {
        figure: 'limbs',
        label: 'The people',
        title: 'The man who held the rope',
        body: 'One pulls, one drives in the pegs, one speaks the rule. The rules are so short that they only make sense on the ground, with a rope in the hand.',
      },
      {
        figure: 'polygon',
        label: 'The new idea',
        title: 'A third of what sticks out',
        body: 'If the rope reaches the corner, the circle is too large. If it reaches only the side, it is too small. The truth lies between, and Baudhāyana says where: one third of the way.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'The answer that cannot exist',
        body: 'In 1882 Ferdinand von Lindemann proved that ruler and compass can never do it exactly. So nobody will ever beat the rope entirely. One can only come closer.',
      },
    ],
    forces: [
      { id: 'political', label: 'Order in the house', weight: 1, headline: 'The householder’s fires',
        points: [{ text: 'Whoever had set up the three fires had a recognised position and lifelong duties.', evidence: 'documented' }] },
      { id: 'economic', label: 'Material', weight: 1, headline: 'Peg, rope, clay',
        points: [{ text: 'The tools cost almost nothing. What was precious was knowing how to use them.', evidence: 'inferred' }] },
      { id: 'social', label: 'Teaching', weight: 2, headline: 'A rule in one breath',
        points: [{ text: 'The whole construction is a single sentence, made to be learnt by heart.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Geometry', weight: 3, headline: 'There and back',
        points: [
          { text: 'The text also gives the way back, from circle to square, and it adds a simpler rule: thirteen fifteenths of the diameter.', evidence: 'documented' },
          { text: 'The word π is not there. We can only work out what value the rule amounts to: about 3.088.', evidence: 'inferred' },
        ] },
      { id: 'ritual', label: 'Rite', weight: 3, headline: 'Different, yet equal',
        points: [{ text: 'Round for the household fire, square for the fire of offering, a half-moon for the southern fire.', evidence: 'documented' }] },
      { id: 'land', label: 'Ground', weight: 1, headline: 'The size of a room',
        points: [{ text: 'On hearths a pace or two across, an error of a few fingers goes unnoticed.', evidence: 'inferred' }] },
    ],
    chain: {
      pressures: ['Round and square hearths', 'The same area for each', 'No formula, only a rope'],
      idea: 'Look at how far the diagonal sticks out, and keep a third of it',
      changed: ['A circle that is right to within two per cent', 'A rule for the way back', 'One of the oldest answers to a famous riddle'],
    },
    timeline: {
      title: 'Four thousand years after the same circle',
      note: 'Many peoples have tried to make a circle and a square equal.',
      range: [-1850, 1900],
      lives: [
        { name: 'Rhind papyrus', from: -1650, to: -1550, dates: 'c. 1550 BCE', note: 'Egypt: a square of 8/9 of the diameter' },
        { name: 'Baudhāyana', from: -800, to: -500, dates: 'c. 800–500 BCE', note: 'The rope and the third part' },
        { name: 'Archimedes', from: -287, to: -212, dates: 'c. 287–212 BCE', note: 'Traps π between two polygons' },
        { name: 'Āryabhaṭa', from: 476, to: 550, dates: '476 – c. 550', note: 'Gives 3.1416' },
      ],
      meanwhile: [
        { year: -430, when: 'c. 430 BCE', text: 'Anaxagoras is said to brood on it in prison' },
        { year: 1400, when: 'c. 1400', text: 'Mādhava’s endless sum for the circle' },
        { year: 1882, when: '1882', text: 'Lindemann: it cannot be done exactly' },
      ],
    },
    claims: [
      { claim: 'So did they know π?',
        answer: 'They knew the task, not the number. Nowhere in the text does it say “the circumference is so many times the diameter, always”. If we work backwards, different rules give different values.', evidence: 'documented' },
      { claim: 'Did they think the result was exact?',
        answer: 'We don’t know. For the simpler way back the text itself seems to call the result anitya, “not fixed” or approximate. So at least there they knew.', evidence: 'debated' },
      { claim: 'Why not simply pour water or count tiles?',
        answer: 'A fair idea! For practice it would have done. But the authors wanted a rule that works for every size without trying.', evidence: 'inferred' },
    ],
    texts: [
      { name: 'Baudhāyana Śulba-sūtra', by: 'Baudhāyana', note: 'The construction in a single sentence.' },
      { name: 'Āpastamba Śulba-sūtra', by: 'Āpastamba', note: 'Gives the same construction.' },
      { name: 'Measurement of a Circle', by: 'Archimedes', note: 'For comparison: the Greek way, with polygons of 96 sides.' },
    ],
    sources: [
      { text: 'MacTutor: The Indian Sulbasutras', href: 'https://mathshistory.st-andrews.ac.uk/HistTopics/Indian_sulbasutras/' },
      { text: 'Wikipedia: Squaring the circle', href: 'https://en.wikipedia.org/wiki/Squaring_the_circle' },
      { text: 'Wikipedia: Shulba Sutras', href: 'https://en.wikipedia.org/wiki/Shulba_Sutras' },
    ],
  },
  'sciences/aryabhata': {
    hook: 'You sit in a train, the one beside you pulls out, and for a moment you don’t know which of the two is moving. Āryabhaṭa looked at the sky with that very question.',
    story: [
      {
        figure: 'charm',
        label: 'The problem',
        title: 'Does the whole sky really race?',
        body: 'Every night thousands of stars go round us, all at the same pace, as if fixed to one wheel. Is that a giant wheel? Or is there a simpler explanation?',
      },
      {
        figure: 'pen',
        label: 'The people',
        title: 'Twenty-three years old',
        body: 'He tells us himself that he was twenty-three when 3,600 years of the Kali age had passed. That is the year 499. He names Kusumapura, probably today’s Patna, as the place where this knowledge was honoured.',
      },
      {
        figure: 'eclipse',
        label: 'The new idea',
        title: 'We are sitting in the boat',
        body: 'Someone in a moving boat sees the trees on the bank run backwards. In just the same way we see the fixed stars run west. So the earth turns, says Āryabhaṭa.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Loved, copied and contradicted',
        body: 'His calculations were used for a thousand years, above all in Kerala. The turning earth was too much for most. Even some of his own commentators explained it away. India’s first satellite was named after him in 1975.',
      },
    ],
    forces: [
      { id: 'political', label: 'Age and court', weight: 1, headline: 'As the Gupta empire was fading',
        points: [{ text: 'Around 500 the Guptas were losing power, and the Hūṇas were pressing in from the north-west. He mentions no king as his patron.', evidence: 'documented' }] },
      { id: 'economic', label: 'Livelihood', weight: 1, headline: 'Numbers for daily life',
        points: [{ text: 'The mathematical chapter also deals with interest and with sharing out.', evidence: 'documented' }] },
      { id: 'social', label: 'Teaching', weight: 2, headline: '121 verses, no more',
        points: [{ text: 'Everything is so tightly packed that hardly anyone understands it without a teacher. Bhāskara I wrote a detailed commentary in 629.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Astronomy', weight: 3, headline: 'Shadow, not demon',
        points: [
          { text: 'He explains eclipses by the shadows of the earth and the moon.', evidence: 'documented' },
          { text: 'His figures give one turn of the earth in 23 hours, 56 minutes and 4.1 seconds, which is astonishingly close.', evidence: 'documented' },
        ] },
      { id: 'ritual', label: 'Belief and tradition', weight: 2, headline: 'With a bow to Brahmā',
        points: [{ text: 'The book begins with a bow to Brahmā, and it calculates in the great ages of tradition. The new thing grows inside the old frame.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 1, headline: 'From the Ganges to the south',
        points: [{ text: 'Kusumapura lay on the Ganges. Yet it was in the far south that his school lived longest.', evidence: 'documented' }] },
    ],
    chain: {
      pressures: ['Old tables no longer matched the sky', 'Greek and Indian methods side by side', 'Eclipses that people wanted to know beforehand'],
      idea: 'What if it isn’t the sky that turns, but we ourselves?',
      changed: ['Eclipses worked out from shadows', 'Half-chords, from which our “sine” comes', 'A method called “the pulveriser” for whole numbers'],
    },
    timeline: {
      title: 'The turning earth',
      note: 'The idea came up several times and was rejected several times.',
      range: [-400, 1980],
      lives: [
        { name: 'Aristarchus', from: -310, to: -230, dates: 'c. 310–230 BCE', note: 'The earth turns, and goes round the sun' },
        { name: 'Āryabhaṭa', from: 476, to: 550, dates: '476 – c. 550', note: 'The boat and the stars' },
        { name: 'Bhāskara I', from: 600, to: 680, dates: '7th c.', note: 'Writes the first great commentary' },
        { name: 'Copernicus', from: 1473, to: 1543, dates: '1473–1543', note: 'Brings the idea back in Europe' },
      ],
      meanwhile: [
        { year: 150, when: 'c. 150', text: 'Ptolemy: the earth stands still' },
        { year: 628, when: '628', text: 'Brahmagupta contradicts Āryabhaṭa' },
        { year: 1851, when: '1851', text: 'Foucault’s pendulum shows the turning in a room' },
        { year: 1975, when: '1975', text: 'The satellite “Aryabhata” is launched' },
      ],
    },
    claims: [
      { claim: 'Did he also say that the earth goes round the sun?',
        answer: 'Not in any clear words. He says that the earth turns on itself. For the planets he calculates with the earth at the centre, as nearly everyone did then.', evidence: 'documented' },
      { claim: 'Did he invent zero?',
        answer: 'That is what people often say, but it doesn’t fit. He writes numbers with letters of the alphabet. His names for the places do show that he knew the place system well. The rules for zero come later, from Brahmagupta.', evidence: 'documented' },
      { claim: 'Did “sine” really come from Sanskrit?',
        answer: 'Yes, by a mistake! Jyā or jīvā, the bowstring, became jiba in Arabic, written only jb. A translator read it as jaib, a fold or bosom, and turned it into the Latin sinus.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Āryabhaṭīya (499)', by: 'Āryabhaṭa', note: 'The only work of his that has survived.' },
      { name: 'Āryabhaṭīya-bhāṣya (629)', by: 'Bhāskara I', note: 'Without this commentary we should understand much less.' },
    ],
    sources: [
      { text: 'Wikipedia: Aryabhatiya', href: 'https://en.wikipedia.org/wiki/Aryabhatiya' },
      { text: 'Wikipedia: Aryabhata', href: 'https://en.wikipedia.org/wiki/Aryabhata' },
      { text: 'A Note on Aryabhata’s Principle of Relativity (arXiv)', href: 'https://arxiv.org/pdf/physics/0610095' },
      { text: 'Schools’ Observatory: Aryabhata', href: 'https://www.schoolsobservatory.org/learn/history/biographies/aryabhata' },
    ],
  },
  'sciences/brahmagupta': {
    hook: 'Coins are what you own. Holes are what you owe. Let the coins fall and see what remains, and you have learnt minus numbers the way Brahmagupta taught them.',
    story: [
      {
        figure: 'charm',
        label: 'The problem',
        title: 'What comes below nothing?',
        body: 'Three mangoes are something one can see. Minus three mangoes nobody has ever seen. For a long time such an answer was thrown away as nonsense in many places. But in life it occurs every day: as a debt.',
      },
      {
        figure: 'pen',
        label: 'The people',
        title: 'The teacher from Bhillamāla',
        body: 'He was thirty when he finished his great book in 628, in the time of King Vyāghramukha. Bhillamāla is today’s Bhinmal in Rajasthan. He had a sharp tongue, and a whole chapter finds fault with other astronomers.',
      },
      {
        figure: 'scales',
        label: 'The new idea',
        title: 'Nothing is a number too',
        body: 'He treats fortune, debt and śūnya as equals. All three can be added, subtracted and multiplied, and for every case there is a rule. As far as we know, nobody had written that down before.',
      },
      {
        figure: 'roads',
        label: 'What happened next',
        title: 'To Baghdad',
        body: 'In the 770s scholars at the court of Caliph al-Manṣūr translated an astronomical work from India, very probably one based on his. It was called Sindhind, and Arab astronomers calculated by it for a long time.',
      },
    ],
    forces: [
      { id: 'political', label: 'Court', weight: 2, headline: 'Under the Cāpa king',
        points: [{ text: 'He himself names King Vyāghramukha of the Cāpa line and the Śaka year 550.', evidence: 'documented' }] },
      { id: 'economic', label: 'Trade', weight: 3, headline: 'Words from the account book',
        points: [{ text: 'Dhana means wealth and ṛṇa means debt. His mathematics speaks the language of the market.', evidence: 'documented' }] },
      { id: 'social', label: 'Argument', weight: 2, headline: 'He did not mince words',
        points: [{ text: 'In the eleventh chapter he goes through the faults of others, Āryabhaṭa above all. Such quarrels kept everyone calculating carefully.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Mathematics', weight: 3, headline: 'Rules without exceptions',
        points: [
          { text: 'He calculates with unknown quantities and names them after colours.', evidence: 'documented' },
          { text: 'He knows how to combine two solutions of a hard equation into a new one. Later the cakravāla method grew out of this.', evidence: 'documented' },
        ] },
      { id: 'ritual', label: 'Belief and tradition', weight: 2, headline: 'Rāhu stays for the public',
        points: [{ text: 'He can calculate eclipses from shadows, and yet he scolds those who say openly that there is no Rāhu. Tradition was not to be offended.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 1, headline: 'On the road to Sindh',
        points: [{ text: 'Bhillamāla lay in Gujarat country, with Sindh to the west. By way of Sindh his science travelled on.', evidence: 'inferred' }] },
    ],
    chain: {
      pressures: ['Debts in every account book', 'An empty place in every written number', 'Astronomy with quantities to add and to take away'],
      idea: 'Stop throwing nothing and less-than-nothing away. Count with them as you do with anything else',
      changed: ['Rules for zero and for minus numbers', 'A single way of handling equations', 'Indian astronomy in Baghdad'],
    },
    timeline: {
      title: 'How nothing became a number',
      note: 'The sign for an empty place is older than the number zero.',
      range: [-300, 1650],
      lives: [
        { name: 'Counting rods in China', from: -200, to: 220, dates: 'c. 2nd c. BCE – 2nd c. CE', note: 'Red and black rods for plus and minus' },
        { name: 'Brahmagupta', from: 598, to: 668, dates: '598 – c. 668', note: 'Rules for fortune, debt and śūnya' },
        { name: 'Al-Khwārizmī', from: 780, to: 850, dates: 'c. 780–850', note: 'Writes about Indian numerals' },
        { name: 'Fibonacci', from: 1170, to: 1250, dates: 'c. 1170–1250', note: 'Brings them to Italian merchants' },
      ],
      meanwhile: [
        { year: 499, when: '499', text: 'The Āryabhaṭīya' },
        { year: 773, when: 'c. 773', text: 'An embassy from Sindh in Baghdad' },
        { year: 1545, when: '1545', text: 'Cardano still calls minus numbers “fictitious”' },
      ],
    },
    claims: [
      { claim: 'Is he the inventor of zero?',
        answer: 'Of the rules, as far as we know, but not of the sign. In Babylon there was already a mark for the empty place, and in India the dot was in use. What is new is that he adds and multiplies with it.', evidence: 'documented' },
      { claim: 'Did he make mistakes?',
        answer: 'One famous one: he says that zero divided by zero is zero. Today we say that the question has no answer. Whoever is first on a new road may stumble.', evidence: 'documented' },
      { claim: 'Did he say that things fall to the earth?',
        answer: 'Yes. He writes that it is the nature of the earth to draw heavy things to itself, just as it is the nature of water to flow. That is a fine thought, but not yet Newton’s law, for there are no numbers in it.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Brāhma-sphuṭa-siddhānta (628)', by: 'Brahmagupta', note: 'The rules for zero stand in chapter 18.' },
      { name: 'Khaṇḍakhādyaka (665)', by: 'Brahmagupta', note: 'A handbook for quick calculation. The name has to do with sweets!' },
    ],
    sources: [
      { text: 'MacTutor: Brahmagupta', href: 'https://mathshistory.st-andrews.ac.uk/Biographies/Brahmagupta/' },
      { text: 'Wikipedia: Brāhmasphuṭasiddhānta', href: 'https://en.wikipedia.org/wiki/Br%C4%81hmasphu%E1%B9%ADasiddh%C4%81nta' },
      { text: 'Biographical Encyclopedia of Astronomers: Fazārī', href: 'https://islamsci.mcgill.ca/RASI/BEA/Fazari_BEA.htm' },
      { text: 'Wikipedia: Zij as-Sindhind', href: 'https://en.wikipedia.org/wiki/Zij_as-Sindhind' },
    ],
  },
  'sciences/bhaskara': {
    hook: 'Bees, jasmine and a lotus that has closed for the night. This is a sum from a schoolbook of 1150. Guess how many bees there are.',
    story: [
      {
        figure: 'charm',
        label: 'The problem',
        title: 'Rules alone put you to sleep',
        body: 'By the twelfth century mathematics in India was a large subject. But who wants to learn it if the book reads like a list of instructions?',
      },
      {
        figure: 'lineage',
        label: 'The people',
        title: 'Taught by his father',
        body: 'Bhāskara was born in 1114, and he names his father Maheśvara as his teacher. He calls his home Vijjaḍaviḍa, near the Sahyādri. His son and grandson served the Yādava kings as scholars.',
      },
      {
        figure: 'seed',
        label: 'The new idea',
        title: 'A sum should be a small story',
        body: 'A monkey jumps from a tree. A lotus is pushed by the wind and dips under the water. A peacock pounces on a snake. Whoever wants to know how it ends has to calculate.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'From the Deccan to the emperor’s court',
        body: 'His grandson founded a college at Patne in Khandesh in 1207 for the study of his books. In 1587 Faizi translated the Līlāvatī into Persian for Akbar, and in 1817 Colebrooke’s English version appeared.',
      },
    ],
    forces: [
      { id: 'political', label: 'Court', weight: 2, headline: 'With the Yādavas of Devagiri',
        points: [{ text: 'An inscription at Patne calls his grandson Caṅgadeva chief astrologer of King Siṅghaṇa.', evidence: 'documented' }] },
      { id: 'economic', label: 'Market', weight: 2, headline: 'Interest, gold and pearls',
        points: [{ text: 'The Līlāvatī also teaches measures and coins, interest, alloys and the price of fruit.', evidence: 'documented' }] },
      { id: 'social', label: 'Teaching', weight: 3, headline: 'Six generations and one school',
        points: [{ text: 'The inscription lists the family’s scholars before and after him. It also records the gifts that kept the college going.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Mathematics', weight: 3, headline: 'The motion of a moment',
        points: [
          { text: 'To find a planet’s speed at a particular moment, he uses a rule that corresponds to what is today called the derivative of the sine.', evidence: 'documented' },
          { text: 'He gives the smallest answer to 61x² + 1 = y². It has nine and ten digits. Fermat set Europe the same sum in 1657.', evidence: 'documented' },
        ] },
      { id: 'ritual', label: 'Belief and tradition', weight: 2, headline: 'A number like Viṣṇu',
        points: [{ text: 'A number divided by zero, he says, does not change, whatever you add or take away. So it is with the endless Viṣṇu when worlds arise and pass away.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 1, headline: 'At the foot of the Sahyādri',
        points: [{ text: 'Where Vijjaḍaviḍa lay is disputed. Some look for it near Patne in Khandesh, others near Bijapur in Karnataka.', evidence: 'debated' }] },
    ],
    chain: {
      pressures: ['Six hundred years of scattered rules', 'Pupils who found it dull', 'A court that wanted good astronomy'],
      idea: 'Put everything in order, and tell each sum so that people want to know the answer',
      changed: ['A textbook used for centuries', 'The best solution of a very hard equation', 'Translations into Persian and English'],
    },
    timeline: {
      title: 'A book and its readers',
      note: 'He wrote the great work at the age of thirty-six, as he tells us himself.',
      range: [600, 1850],
      lives: [
        { name: 'Bhāskara I', from: 600, to: 680, dates: '7th c.', note: 'Another man of the same name!' },
        { name: 'Bhāskara II', from: 1114, to: 1185, dates: '1114 – c. 1185', note: 'Līlāvatī, Bījagaṇita, astronomy' },
        { name: 'Gaṇeśa Daivajña', from: 1507, to: 1560, dates: 'b. 1507', note: 'Explains the Līlāvatī with reasons' },
        { name: 'Faizi', from: 1547, to: 1595, dates: '1547–1595', note: 'Translates it into Persian' },
      ],
      meanwhile: [
        { year: 1202, when: '1202', text: 'Fibonacci’s Liber Abaci' },
        { year: 1207, when: 'c. 1207', text: 'The college at Patne is endowed' },
        { year: 1657, when: '1657', text: 'Fermat’s challenge with the number 61' },
        { year: 1817, when: '1817', text: 'Colebrooke’s translation' },
      ],
    },
    claims: [
      { claim: 'Was Līlāvatī his daughter?',
        answer: 'So the story goes: a pearl fell into the water clock, the lucky moment for her wedding passed unnoticed, and he consoled her with a book. The tale first appears in the Persian translation, four hundred years later. In the book itself there is only a girl who is asked questions.', evidence: 'debated' },
      { claim: 'Did he discover calculus before Newton?',
        answer: 'He had one important piece of it, the change of a sine at a moment. A general method for all curves he did not have. It is better to praise the piece than to exaggerate the whole.', evidence: 'debated' },
      { claim: 'Did he invent the hard “cyclic method” himself?',
        answer: 'Not alone. Brahmagupta laid the foundation, and a certain Jayadeva had the method before 1073. Bhāskara gave it its best-known form.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Līlāvatī', by: 'Bhāskara II', note: 'Arithmetic and geometry, with bees and peacocks.' },
      { name: 'Bījagaṇita', by: 'Bhāskara II', note: 'Algebra: reckoning with what one doesn’t yet know.' },
      { name: 'Siddhānta-śiromaṇi (1150)', by: 'Bhāskara II', note: 'The great work on the sky, with his own explanations.' },
    ],
    sources: [
      { text: 'Epigraphia Indica I: The Patne inscription', href: 'https://www.jainqq.org/explore/032555/374' },
      { text: 'Wikipedia: Bhāskara II', href: 'https://en.wikipedia.org/wiki/Bh%C4%81skara_II' },
      { text: 'Līlāvatī’s swarm (University of Connecticut)', href: 'https://www2.math.uconn.edu/~glaz/math1011f16/Instructor%20Resources/Lilavati%27s%20Swarm.pdf' },
      { text: 'Wikipedia: Chakravala method', href: 'https://en.wikipedia.org/wiki/Chakravala_method' },
    ],
  },
  'sciences/pingala': {
    hook: 'Clap short and long. How many different rhythms can you make with three claps? With four? Pile them up, and a famous triangle appears.',
    story: [
      {
        figure: 'charm',
        label: 'The problem',
        title: 'Have we missed one?',
        body: 'A syllable is short (laghu) or long (guru). Poets use many patterns. But are those all there are? Whoever writes them down at random will forget some.',
      },
      {
        figure: 'pen',
        label: 'The people',
        title: 'A name and little else',
        body: 'Piṅgala wrote the Chandaḥ-sūtra, the basic book of Sanskrit metre. Later tradition makes him a younger brother of Pāṇini. Nobody can prove that, and even his century is an estimate.',
      },
      {
        figure: 'polygon',
        label: 'The new idea',
        title: 'Put them in order',
        body: 'He gives a rule for writing out all the patterns, one after the other, with none left out and none written twice. Then he can say what the hundredth looks like without writing the other ninety-nine.',
      },
      {
        figure: 'rediscovery',
        label: 'What happened next',
        title: 'Two signs are enough',
        body: 'Later teachers of metre unfolded his short sayings: the “Mount Meru” triangle and the series 1, 2, 3, 5, 8. Today every computer works with two signs. There is no known path from Piṅgala to it. The same idea simply came twice.',
      },
    ],
    forces: [
      { id: 'political', label: 'Court', weight: 1, headline: 'Poems for kings',
        points: [{ text: 'Later works on metre were written at courts. Hemacandra worked under the Caulukya kings of Gujarat.', evidence: 'documented' }] },
      { id: 'economic', label: 'Writing', weight: 1, headline: 'A tablet is enough',
        points: [{ text: 'The rules speak of writing patterns one below the other. For that one needs a surface that can be wiped.', evidence: 'inferred' }] },
      { id: 'social', label: 'Poets', weight: 3, headline: 'Everyone had to know metre',
        points: [{ text: 'Whoever wrote verse, sacred or worldly, needed the long and short of it. Science too was written in verse.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Mathematics', weight: 3, headline: 'Halve, and note it down',
        points: [
          { text: 'To find how many patterns there are, the number is halved again and again. So sixty-four comes out after only a few steps.', evidence: 'documented' },
          { text: 'In this rule the word śūnya stands as a mark. It is one of its oldest appearances in a calculation.', evidence: 'documented' },
        ] },
      { id: 'ritual', label: 'Veda', weight: 2, headline: 'One limb of the Veda',
        points: [{ text: 'Metre is one of the six Vedāṅgas. Whoever recites with the wrong metre, it was said, spoils the rite.', evidence: 'documented' }] },
      { id: 'land', label: 'Language', weight: 2, headline: 'Sanskrit keeps time',
        points: [{ text: 'In Sanskrit it is length that counts, not stress as in English. That is why verse can be written with two signs.', evidence: 'documented' }] },
    ],
    chain: {
      pressures: ['Many metres, no overview', 'Two kinds of syllable, short and long', 'Rules that had to be short enough to memorise'],
      idea: 'Give every pattern a place in a row, and calculate instead of hunting',
      changed: ['A list with nothing missing', 'A triangle of numbers, later called Mount Meru', 'The series 1, 2, 3, 5, 8 in the counting of beats'],
    },
    timeline: {
      title: 'From one line to a whole mountain',
      note: 'Piṅgala’s own words are very short. Much that carries his name was unfolded by others.',
      range: [-400, 1700],
      lives: [
        { name: 'Piṅgala', from: -300, to: -100, dates: 'c. 3rd–2nd c. BCE', note: 'Rules for long and short' },
        { name: 'Virahāṅka', from: 600, to: 800, dates: 'c. 7th c.', note: 'States the series 1, 2, 3, 5, 8 clearly' },
        { name: 'Halāyudha', from: 920, to: 1000, dates: '10th c.', note: 'Draws Mount Meru in words' },
        { name: 'Hemacandra', from: 1088, to: 1173, dates: '1088/89–1172/73', note: 'Gives the series again' },
      ],
      meanwhile: [
        { year: 1202, when: '1202', text: 'Fibonacci and his rabbits' },
        { year: 1654, when: '1654', text: 'Pascal writes on the triangle' },
        { year: 1703, when: '1703', text: 'Leibniz explains counting with 0 and 1' },
      ],
    },
    claims: [
      { claim: 'Did Piṅgala invent the computer code?',
        answer: 'He used two signs, and numbered the patterns made with them. That really is the same idea. But he did not write ordinary numbers that way, and no line leads from him to the computer.', evidence: 'documented' },
      { claim: 'Is Pascal’s triangle his?',
        answer: 'His last sūtra on the subject consists of two or three words. Halāyudha reads the triangle into them and describes it beautifully. Whether Piṅgala meant the same is disputed. In any case it was known in India long before Pascal.', evidence: 'debated' },
      { claim: 'And the Fibonacci numbers?',
        answer: 'They appear when one counts beats instead of syllables, for a long one takes twice as long as a short one. The first clear statement we have is by Virahāṅka, some centuries before Fibonacci.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Chandaḥ-sūtra', by: 'Piṅgala', note: 'Eight chapters. The mathematics is in the last.' },
      { name: 'Mṛtasañjīvanī', by: 'Halāyudha', note: '“The one that wakes the dead”: a commentary worthy of its name.' },
      { name: 'Vṛttajātisamuccaya', by: 'Virahāṅka', note: 'Prakrit metres, and the famous series.' },
    ],
    sources: [
      { text: 'Recursion and Combinatorial Mathematics in Chandashāstra (arXiv)', href: 'https://arxiv.org/pdf/math/0703658' },
      { text: 'Wikipedia: Pingala', href: 'https://en.wikipedia.org/wiki/Pingala' },
      { text: 'Rachel Hall: Math for Poets and Drummers', href: 'https://sanskrit.uohyd.ac.in/Algorithms_in_Ancient_India/Material/mathforpoets.pdf' },
      { text: 'History of Information: Pingala', href: 'https://historyofinformation.com/detail.php?entryid=161' },
    ],
  },
  'living-knowledge/zero': {
    hook: 'Somebody owes you 305 rupees and pays 35, because the paper shows an empty gap between the digits. A small dot could have prevented that. Choose a number and see.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'A gap that nobody sees', body: 'Whoever counts with pebbles in columns can leave a column empty. On paper the gap shrinks, and soon no one knows whether there was one.' },
      { figure: 'limbs', label: 'The people', title: 'Clerks and calculators', body: 'We don’t know who first put a dot there. It was probably not one genius but many people who had to write down numbers every day.' },
      { figure: 'seed', label: 'The new idea', title: 'From sign to number', body: 'A dot that keeps a place is useful. The great step comes later: the dot itself can be added, subtracted and multiplied. Brahmagupta wrote down the rules in 628.' },
      { figure: 'roads', label: 'What happened next', title: 'Śūnya becomes “zero”', body: 'In Arabic śūnya, “empty”, was translated as ṣifr. From this came the Latin zephirum, and then our zero. The word cipher has the same source.' },
    ],
    forces: [
      { id: 'political', label: 'State', weight: 1, headline: 'A garden in Gwalior', points: [{ text: 'In 876 a temple inscription at Gwalior records gifts of land and flowers. In the numbers 270 and 50 there is a clear round zero.', evidence: 'documented' }] },
      { id: 'economic', label: 'Trade', weight: 3, headline: 'Accounts need places', points: [{ text: 'The Bakhshālī manuscript is a book of sums, with prices, wages and shares. In it the dot stands for the empty place.', evidence: 'documented' }] },
      { id: 'social', label: 'Schools', weight: 2, headline: 'Easy to learn', points: [{ text: 'With ten signs one can write any number. That is within reach of children and shopkeepers, not only of scholars.', evidence: 'inferred' }] },
      { id: 'scientific', label: 'Mathematics', weight: 3, headline: 'Place gives the value', points: [{ text: 'In 499 Āryabhaṭa describes the places, each ten times the one before.', evidence: 'documented' }, { text: 'Without a sign for “none”, columns cannot safely be written down.', evidence: 'inferred' }] },
      { id: 'ritual', label: 'Philosophy', weight: 1, headline: 'A word already there', points: [{ text: 'Śūnya was an important word among Buddhists. Whether philosophy really led to the number nobody has been able to show.', evidence: 'debated' }] },
      { id: 'land', label: 'Reach', weight: 2, headline: 'As far as Cambodia', points: [{ text: 'One of the oldest dated zeros in the world stands on a stone in Cambodia: the Śaka year 605, that is 683 CE.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Numbers with empty places', 'Merchants and astronomers who write a lot', 'A counting system in tens'], idea: 'Give even “nothing” a sign, and then treat this sign like any other number', changed: ['Every number can be written with ten signs', 'Written sums instead of counting boards', 'Minus numbers, algebra and in the end 0 and 1 in the computer'] },
    timeline: {
      title: 'A dot grows round', note: 'Babylonians and Maya also had signs for an empty place. Reckoning with it as a number begins, as far as we know, in India.', range: [-400, 1700],
      lives: [
        { name: 'Babylonian gap sign', from: -300, to: 0, dates: 'c. 3rd c. BCE on', note: 'Two small wedges for an empty place' },
        { name: 'Bakhshālī manuscript', from: 300, to: 900, dates: 'disputed: 3rd–10th c.', note: 'A dot in place of the zero' },
        { name: 'Brahmagupta', from: 598, to: 668, dates: '598 – c. 668', note: 'The first rules' },
        { name: 'Al-Khwārizmī', from: 780, to: 850, dates: 'c. 780–850', note: 'Explains the Indian digits' },
      ],
      meanwhile: [
        { year: 683, when: '683', text: 'A dot on a stone in Cambodia' },
        { year: 876, when: '876', text: 'The round zero at Gwalior' },
        { year: 1202, when: '1202', text: 'Fibonacci’s book in Italy' },
        { year: 1299, when: '1299', text: 'Florence forbids bankers the new digits' },
      ],
    },
    claims: [
      { claim: 'Who discovered zero?', answer: 'Nobody alone. The gap sign was invented several times in the world. Making it into a number with rules of its own is an Indian achievement, and Brahmagupta is the first known to have written it down.', evidence: 'documented' },
      { claim: 'Did the Bakhshālī manuscript prove the oldest zero?', answer: 'In 2017 one leaf was dated to the 3rd or 4th century. But other leaves came out centuries later, and experts objected that a single book can hardly have been written over so long a time. The question is open.', evidence: 'debated' },
      { claim: 'Why was Florence afraid of zero?', answer: 'In account books a 0 could easily be turned into a 6 or a 9. So bankers were told to write Roman numerals or words. We still write the amount in words on a cheque!', evidence: 'documented' },
    ],
    texts: [
      { name: 'Brāhma-sphuṭa-siddhānta (628)', by: 'Brahmagupta', note: 'The rules for reckoning with śūnya.' },
      { name: 'Bakhshālī manuscript', by: 'unknown', note: 'Birch bark, found by a farmer in 1881, now in Oxford.' },
      { name: 'Āryabhaṭīya (499)', by: 'Āryabhaṭa', note: 'Names the places: one, ten, hundred, thousand …' },
    ],
    sources: [
      { text: 'Bodleian: Carbon dating the Bakhshālī manuscript', href: 'https://www.glam.ox.ac.uk/node/218481' },
      { text: 'Plofker et al.: A response to the radiocarbon dating', href: 'https://journals.library.ualberta.ca/hssa/index.php/hssa/article/view/22' },
      { text: 'National Geographic: The origin of zero', href: 'https://www.nationalgeographic.com/history/article/origin-zero-bakhshali-manuscript-video-spd' },
      { text: 'MacTutor: Brahmagupta', href: 'https://mathshistory.st-andrews.ac.uk/Biographies/Brahmagupta/' },
    ],
  },
  'living-knowledge/eclipses': {
    hook: 'Every month the moon passes between us and the sun, and yet the sun hardly ever goes dark. Why? Move the moon and find out.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'The sun disappears at noon', body: 'Birds fall silent, it turns cold, stars come out. Whoever does not know what is happening is frightened. The Ṛgveda says that a demon called Svarbhānu struck the sun with darkness.' },
      { figure: 'limbs', label: 'The people', title: 'Watchers with tables', body: 'In the same hymn it is the seer Atri who brings the sun back. Later families of astronomers wrote down eclipse after eclipse, and compared them with their calculations.' },
      { figure: 'eclipse', label: 'The new idea', title: 'It is only a shadow', body: '“The moon covers the sun, and the great shadow of the earth covers the moon.” With this half-verse Āryabhaṭa explains it all in 499.' },
      { figure: 'rediscovery', label: 'What happened next', title: 'Rāhu gets a new job', body: 'Astronomers did not drive Rāhu away. They gave his name, and Ketu’s, to the two points where the moon’s path crosses the sun’s. Only near them can an eclipse happen. That is still so in every almanac.' },
    ],
    forces: [
      { id: 'political', label: 'Court', weight: 2, headline: 'A test in public', points: [{ text: 'Whoever announced an eclipse to the king and was right had made his name. Whoever was wrong had too.', evidence: 'inferred' }] },
      { id: 'economic', label: 'Gifts', weight: 1, headline: 'A day for giving', points: [{ text: 'Many inscriptions record land given away on the day of an eclipse. For historians these are a great help in fixing dates.', evidence: 'documented' }] },
      { id: 'social', label: 'Belief', weight: 3, headline: 'Two stories side by side', points: [{ text: 'People bathed and fasted because of Rāhu, and the almanac calculated the shadow. Both went on together for centuries.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Astronomy', weight: 3, headline: 'Predicting a shadow', points: [{ text: 'One needs the size of the earth’s shadow, the distance of the moon and its place on its path.', evidence: 'documented' }, { text: 'Varāhamihira gives a neat proof that it is no demon: in an eclipse of the moon the darkness begins on the eastern side, in one of the sun on the western.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Rite', weight: 2, headline: 'The right hour', points: [{ text: 'The time of an eclipse was considered good for bathing, gifts and mantras. So one had to know exactly when it begins and ends.', evidence: 'documented' }] },
      { id: 'land', label: 'Sky', weight: 1, headline: 'Not everywhere the same', points: [{ text: 'An eclipse of the sun looks different from place to place. The calculation has to take the place into account.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Fear of a dark sun', 'Rites that need the exact time', 'Eclipses noted over a long time'], idea: 'Don’t ask who is swallowing the sun. Ask what is standing in front of it', changed: ['Eclipses calculated beforehand', 'Rāhu and Ketu as points in the sky', 'Trust that the sky keeps to rules'] },
    timeline: {
      title: 'From demon to shadow', note: 'The shadow was discovered in more than one country. In Greece Anaxagoras spoke of it in the fifth century BCE.', range: [-1500, 2000],
      lives: [
        { name: 'Hymn of Atri', from: -1400, to: -1000, dates: 'c. 1400–1000 BCE', note: 'Ṛgveda 5.40: Svarbhānu and the hidden sun' },
        { name: 'Āryabhaṭa', from: 476, to: 550, dates: '476 – c. 550', note: 'Shadow, not demon' },
        { name: 'Varāhamihira', from: 505, to: 587, dates: '6th c.', note: 'Argues against Rāhu' },
        { name: 'Parameśvara', from: 1380, to: 1460, dates: 'c. 1380–1460', note: 'Watches eclipses for 55 years in Kerala' },
      ],
      meanwhile: [
        { year: -450, when: 'c. 450 BCE', text: 'Anaxagoras: the moon gets its light from the sun' },
        { year: 1868, when: '1868', text: 'During an eclipse at Guntur a trace of helium is seen' },
        { year: 1919, when: '1919', text: 'An eclipse confirms Einstein' },
        { year: 1995, when: '1995', text: 'Total eclipse across northern India' },
      ],
    },
    claims: [
      { claim: 'Did Āryabhaṭa’s explanation do away with Rāhu?', answer: 'No. Even Brahmagupta scolded those who said openly that there is no Rāhu, although he himself calculated with shadows. The story and the sum lived side by side.', evidence: 'documented' },
      { claim: 'Is it harmful to eat during an eclipse?', answer: 'There is no evidence that food goes bad because of a shadow. It is an old custom, and everyone may keep it or not. But never look at the sun without proper eclipse glasses. That really is dangerous.', evidence: 'documented' },
      { claim: 'Can one look at an eclipse of the moon?', answer: 'Yes, with the naked eye and for as long as you like. The moon is then darker than usual. It turns coppery red because our air bends a little sunlight into the shadow.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Ṛgveda 5.40', by: 'hymn of the Atri family', note: 'The oldest Indian account of a hidden sun.' },
      { name: 'Āryabhaṭīya, Golapāda', by: 'Āryabhaṭa', note: 'Eclipses in half a verse, and after it how to calculate them.' },
      { name: 'Bṛhat-saṃhitā, chapter 5', by: 'Varāhamihira', note: 'A whole chapter on Rāhu, with arguments against him.' },
    ],
    sources: [
      { text: 'Wikipedia: Grahana', href: 'https://en.wikipedia.org/wiki/Grahana' },
      { text: 'Rigveda 5.40 (translation)', href: 'https://www.wisdomlib.org/hinduism/book/rig-veda-english-translation/d/doc833209.html' },
      { text: 'Vahia & Soma: Eclipse in the Rigveda (arXiv)', href: 'https://www.arxiv.org/abs/2407.19733' },
      { text: 'Indian Astronomy: A Source Book', href: 'https://www.wisdomlib.org/hinduism/book/indian-astronomy-a-source-book/ocr/1621529/240' },
    ],
  },
  'vedangas': {
    hook: 'The Veda was already so old that people no longer understood every word of it. So six sciences grew up around it. Tradition paints them as the limbs of one body. Tap a name.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Old words, new mouths', body: 'Language changes. After a few centuries the hymns sounded foreign, even to those who recited them each day. One wrong sound, it was believed, and the rite fails.' },
      { figure: 'lineage', label: 'The people', title: 'Families who specialised', body: 'Each Vedic school had its own way of reciting and its own rules of ritual. From these notes came books, and from the books subjects.' },
      { figure: 'limbs', label: 'The new idea', title: 'Six questions, six sciences', body: 'How is it said? How is the word formed? What does it mean? In which metre? When? And what is to be done? Nobody could answer all of these at once.' },
      { figure: 'seed', label: 'What happened next', title: 'The helpers grow up', body: 'Grammar, astronomy and metre began as servants of the rite. Later each went its own way, and became a science for everyone.' },
    ],
    forces: [
      { id: 'political', label: 'Patrons', weight: 1, headline: 'Rites for kings', points: [{ text: 'Great royal sacrifices needed many priests and an exact order of events.', evidence: 'documented' }] },
      { id: 'economic', label: 'Livelihood', weight: 1, headline: 'Knowing fed a family', points: [{ text: 'Whoever knew the rites received gifts. That gave families a reason to train their sons for years.', evidence: 'inferred' }] },
      { id: 'social', label: 'Schools', weight: 3, headline: 'Teacher and pupil', points: [{ text: 'Everything was learnt by ear. That is why the rules are so short: a sūtra must fit in the memory.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Method', weight: 3, headline: 'Observe and sort', points: [{ text: 'Sounds were sorted by the place in the mouth where they arise. That is good science in any age.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Rite', weight: 3, headline: 'Nothing may go wrong', points: [{ text: 'The right word, at the right time, in the right order: from this wish came all six.', evidence: 'documented' }] },
      { id: 'land', label: 'Regions', weight: 1, headline: 'Schools across the north', points: [{ text: 'Different schools were at home in different regions, and their recitation still differs today.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Hymns in an ageing language', 'Rites with exact times', 'Knowledge without writing'], idea: 'Divide the task into six parts, and master each one completely', changed: ['A text preserved almost sound for sound', 'Pāṇini’s grammar', 'The beginnings of Indian astronomy and geometry'] },
    timeline: {
      title: 'Limbs of the Veda', note: 'Nearly all of these dates are estimates, often disputed.', range: [-1500, 200],
      lives: [
        { name: 'The four Vedas', from: -1500, to: -900, dates: 'c. 1500–900 BCE', note: 'The hymns come into being' },
        { name: 'Oldest Kalpa-sūtras', from: -800, to: -400, dates: 'c. 800–400 BCE', note: 'Rules for rite and home' },
        { name: 'Yāska', from: -600, to: -400, dates: 'c. 6th–5th c. BCE', note: 'Explains rare words' },
        { name: 'Pāṇini', from: -500, to: -350, dates: 'c. 5th–4th c. BCE', note: 'Grammar' },
        { name: 'Piṅgala', from: -300, to: -100, dates: 'c. 3rd–2nd c. BCE', note: 'Metre' },
      ],
      meanwhile: [
        { year: -560, when: 'c. 6th–5th c. BCE', text: 'The Buddha teaches in the language of the people' },
        { year: -268, when: 'c. 268 BCE', text: 'Aśoka’s reign begins, and his edicts are in writing' },
        { year: -300, when: 'c. 300 BCE', text: 'Euclid’s Elements' },
      ],
    },
    claims: [
      { claim: 'Are the Vedāṅgas part of the Veda itself?', answer: 'No. They are helpers and count as smṛti, works by human teachers. The Muṇḍaka Upaniṣad already lists all six by name.', evidence: 'documented' },
      { claim: 'Which limb is which?', answer: 'The well-known verse in the Pāṇinīya Śikṣā says: metre the feet, ritual the hands, astronomy the eye, nirukta the ear, śikṣā the nose and grammar the mouth. Some modern lists mix up the last two.', evidence: 'documented' },
      { claim: 'Is Jyotiṣa here the same as astrology?', answer: 'Not in the old text. Lagadha’s work is about the calendar: sun, moon and days. Horoscopes came to India later, partly through contact with the Greeks.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Muṇḍaka Upaniṣad 1.1.5', by: '—', note: 'The oldest list of the six known to many readers.' },
      { name: 'Pāṇinīya Śikṣā 41–42', by: 'tradition of Pāṇini', note: 'The picture of the Veda as a person.' },
    ],
    sources: [
      { text: 'Wikipedia: Vedanga', href: 'https://en.wikipedia.org/wiki/Vedanga' },
      { text: 'Wikipedia: Vedanga Jyotisha', href: 'https://en.wikipedia.org/wiki/Vedanga_Jyotisha' },
      { text: 'Wikipedia: Vedic chant', href: 'https://en.wikipedia.org/wiki/Vedic_chant' },
      { text: 'Wikipedia: Shulba Sutras', href: 'https://en.wikipedia.org/wiki/Shulba_Sutras' },
    ],
  },
  'vedangas/jyotisha': {
    hook: 'The moon finishes its twelve rounds eleven days before the sun is done. Leave it alone, and Diwali will end up in summer. See how people solved this more than two thousand years ago.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Two clocks that disagree', body: 'The moon shows the months and the sun the seasons. Both are splendid clocks. Only they don’t keep the same time, and festivals and sowing need them both.' },
      { figure: 'pen', label: 'The people', title: 'Lagadha’s small book', body: 'The Vedāṅga-jyotiṣa names Lagadha as the one whose teaching it hands on. It has come down in two versions, of about 36 and 43 verses. We know nothing about his life.' },
      { figure: 'eclipse', label: 'The new idea', title: 'Five years make one round', body: 'He counts five years as one yuga of 1,830 days. In these there are 62 months of the moon, two more than five times twelve. Put in the two extra months, and everything starts again together.' },
      { figure: 'rediscovery', label: 'What happened next', title: 'The almanac on your wall', body: 'His yuga was too coarse and was later replaced by better ones. But the idea of the extra month, the names of the stars and the thirty tithis are all still in our almanac.' },
    ],
    forces: [
      { id: 'political', label: 'State', weight: 1, headline: 'Dates for the realm', points: [{ text: 'A shared calendar is needed for taxes, courts and seasons of work. The Arthaśāstra uses a very similar five-year reckoning.', evidence: 'documented' }] },
      { id: 'economic', label: 'Farming', weight: 2, headline: 'When will the rain come?', points: [{ text: 'The seasons follow the sun. Whoever counts only moons will soon sow at the wrong time.', evidence: 'inferred' }] },
      { id: 'social', label: 'Festivals', weight: 2, headline: 'One day for everyone', points: [{ text: 'A village can only celebrate together if all agree on the day.', evidence: 'inferred' }] },
      { id: 'scientific', label: 'Astronomy', weight: 3, headline: 'Stars as milestones', points: [{ text: 'Twenty-seven nakṣatras mark the moon’s path, roughly one for each night.', evidence: 'documented' }, { text: 'The longest day is to the shortest as three to two, says the text. That fits the far north-west of the subcontinent.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Rite', weight: 3, headline: '“When” belongs to it', points: [{ text: 'The rites were tied to new moon, full moon and the solstices. The book itself says that it was made for this purpose.', evidence: 'documented' }] },
      { id: 'land', label: 'Sky', weight: 2, headline: 'Where the sun turns back', points: [{ text: 'The text puts the winter solstice at the beginning of Dhaniṣṭhā. That fits the sky of about 1400 to 1200 BCE, but the text itself is probably later.', evidence: 'debated' }] },
    ],
    chain: { pressures: ['Months by the moon', 'Seasons by the sun', 'Rites that could not wait'], idea: 'Look for a number of years after which both begin again together', changed: ['An extra month in the calendar', 'Twenty-seven stars as a scale in the sky', 'The foundation for later astronomy'] },
    timeline: {
      title: 'Looking for the right year', note: 'The date of the book is disputed. The sky it describes may be older than its words.', range: [-1500, 2000],
      lives: [
        { name: 'Vedāṅga-jyotiṣa', from: -1200, to: -300, dates: 'disputed: 12th–4th c. BCE', note: 'Five years as one yuga' },
        { name: 'Āryabhaṭa', from: 476, to: 550, dates: '476 – c. 550', note: 'Much finer measures' },
        { name: 'Varāhamihira', from: 505, to: 587, dates: '6th c.', note: 'Compares five older systems' },
        { name: 'Jai Singh II', from: 1688, to: 1743, dates: '1688–1743', note: 'Builds giant instruments of stone' },
      ],
      meanwhile: [
        { year: -432, when: '432 BCE', text: 'Meton in Athens: 19 years, 235 months' },
        { year: -45, when: '45 BCE', text: 'Julius Caesar’s calendar' },
        { year: 1582, when: '1582', text: 'Pope Gregory drops ten days' },
        { year: 1957, when: '1957', text: 'India’s national calendar' },
      ],
    },
    claims: [
      { claim: 'Is this astrology?', answer: 'No. There is not a single horoscope in the Vedāṅga-jyotiṣa. It is about the calendar. The twelve zodiac signs and birth charts came later.', evidence: 'documented' },
      { claim: 'How old is it?', answer: 'Some rely on the solstice it names and say about 1400 BCE. Others look at the language and say a few centuries before the Common Era. Both may be right: an old observation in a later book.', evidence: 'debated' },
      { claim: 'How often does the extra month come today?', answer: 'Roughly every two and a half to three years. The rule is elegant: a moon month in which the sun does not enter a new sign gets no name of its own and counts as extra.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Vedāṅga-jyotiṣa', by: 'tradition of Lagadha', note: 'India’s oldest separate book on astronomy.' },
      { name: 'Pañca-siddhāntikā', by: 'Varāhamihira', note: 'Five older systems side by side, the most valuable report we have on them.' },
    ],
    sources: [
      { text: 'Wikipedia: Vedanga Jyotisha', href: 'https://en.wikipedia.org/wiki/Vedanga_Jyotisha' },
      { text: 'Encyclopedia.com: Vedanga Jyotisha', href: 'https://encyclopedia.com/international/encyclopedias-almanacs-transcripts-and-maps/vedanga-jyotisha' },
      { text: 'Gondhalekar: The time keepers of the Vedas (IJHS)', href: 'https://cahc.jainuniversity.ac.in/assets/ijhs/Vol43_3_1_PGondhalekar.pdf' },
      { text: 'Wikipedia: Archaeoastronomy and Vedic chronology', href: 'https://en.wikipedia.org/wiki/Archaeoastronomy_and_Vedic_chronology' },
    ],
  },
  'vedangas/shiksha': {
    hook: 'There was no paper, no recorder and no copy. How do you hand on thousands of verses without losing a sound? You weave the words into each other. Try five ways.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Whispers down the line', body: 'You know the children’s game: a sentence is whispered from ear to ear, and what comes out at the end makes everyone laugh. Now imagine this game going on for a hundred generations.' },
      { figure: 'lineage', label: 'The people', title: 'Boys who learnt for years', body: 'A pupil sat before his teacher and repeated each passage again and again. The head, and later the hand, moved with the pitch of the voice.' },
      { figure: 'polygon', label: 'The new idea', title: 'Check by plaiting', body: 'The same words are recited forwards, backwards and crosswise. If one drops out, the pattern no longer works. It is just how computers today check whether data have arrived undamaged.' },
      { figure: 'rediscovery', label: 'What happened next', title: 'Heard all over the world', body: 'In 2003 UNESCO declared Vedic chanting a masterpiece of humanity’s oral heritage. And when linguists in Europe came upon the Indian descriptions of sounds in the 19th century, they learnt a great deal.' },
    ],
    forces: [
      { id: 'political', label: 'Public life', weight: 1, headline: 'A treasure of the world', points: [{ text: 'UNESCO’s recognition of 2003 brought support for schools of recitation.', evidence: 'documented' }] },
      { id: 'economic', label: 'Training', weight: 1, headline: 'Years without earning', points: [{ text: 'Whoever learnt the ghana needed someone to feed him for years. Gifts and foundations made this possible.', evidence: 'inferred' }] },
      { id: 'social', label: 'Schools', weight: 3, headline: 'Who was allowed to learn?', points: [{ text: 'For centuries this teaching was open almost only to boys of Brahmin families. That too is part of its history.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Sound', weight: 3, headline: 'A map of the mouth', points: [{ text: 'Throat, palate, roof of the mouth, teeth, lips: the consonants are arranged by the place where they arise. Our alphabet still follows this order.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Rite', weight: 3, headline: 'One wrong accent', points: [{ text: 'An old story warns: with a wrong accent the wish “may the slayer of Indra grow” turned into its opposite.', evidence: 'documented' }] },
      { id: 'land', label: 'Regions', weight: 1, headline: 'Different ways of chanting', points: [{ text: 'Kerala, Maharashtra, Tamil Nadu: each region has its own recitation, and one can hear where someone learnt.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Hymns that nobody wrote down', 'A language that was changing', 'The belief that every sound counts'], idea: 'Describe each sound exactly, and weave the words so that every mistake shows itself', changed: ['A text more than 2,500 years old, nearly unchanged', 'The first exact science of sounds', 'An alphabet in a sensible order'] },
    timeline: {
      title: 'The long life of a sound', note: 'The surviving Śikṣā books are mostly younger than the craft they describe.', range: [-1500, 2020],
      lives: [
        { name: 'Hymns of the Ṛgveda', from: -1500, to: -1000, dates: 'c. 1500–1000 BCE', note: 'Composed and passed on by ear' },
        { name: 'Śākalya’s word-by-word text', from: -700, to: -500, dates: 'c. 7th–6th c. BCE', note: 'Separates every word' },
        { name: 'Prātiśākhyas', from: -500, to: -150, dates: 'c. 5th–2nd c. BCE', note: 'Rules of sound for each school' },
        { name: 'Pāṇinīya Śikṣā', from: 200, to: 800, dates: 'date uncertain', note: 'The best-known short manual' },
      ],
      meanwhile: [
        { year: -268, when: 'c. 268 BCE', text: 'Aśoka’s edicts are cut in stone' },
        { year: 1300, when: '14th c.', text: 'The great commentary of Sāyaṇa' },
        { year: 1877, when: '1877', text: 'Edison records a voice' },
        { year: 2003, when: '2003', text: 'UNESCO honours Vedic chanting' },
      ],
    },
    claims: [
      { claim: 'Has really nothing changed in three thousand years?', answer: 'Astonishingly little, as the comparison of distant schools shows. But the pitch is chanted differently from place to place, and some sounds are no longer pronounced as in the old days. So: nearly unchanged, not wholly.', evidence: 'documented' },
      { claim: 'Was it forbidden to write the Veda down?', answer: 'It was looked down upon. One verse counts those who recite from a written page among the worst reciters. Manuscripts were made all the same, only late.', evidence: 'documented' },
      { claim: 'Did Pāṇini write the Pāṇinīya Śikṣā?', answer: 'Probably not in the form we have. It carries his name because it follows his school, and its language is later.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Taittirīya Upaniṣad 1.2', by: '—', note: 'Names the six topics of Śikṣā in a single line.' },
      { name: 'Pāṇinīya Śikṣā', by: 'tradition of Pāṇini', note: 'Sixty verses on place, effort and faults.' },
      { name: 'Ṛgveda-prātiśākhya', by: 'attributed to Śaunaka', note: 'Detailed rules of sound for the Ṛgveda.' },
    ],
    sources: [
      { text: 'Wikipedia: Vedic chant', href: 'https://en.wikipedia.org/wiki/Vedic_chant' },
      { text: 'Kamakoti.org: Methods of chanting', href: 'https://kamakoti.org/hindudharma/part5/chap10.htm' },
      { text: 'Wikipedia: Shiksha', href: 'https://en.wikipedia.org/wiki/Shiksha' },
      { text: 'UNESCO: Tradition of Vedic chanting', href: 'https://ich.unesco.org/en/RL/tradition-of-vedic-chanting-00062' },
    ],
  },
  'vedangas/kalpa': {
    hook: 'At a wedding two people take seven steps together. For six of them they wish for something. The seventh is different. Walk along and see.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Who does what, and when?', body: 'A great sacrifice lasts for days and needs up to sixteen or seventeen priests. If nobody has a plan, the soup boils over, so to speak. The hymns are beautiful, but they are no instructions.' },
      { figure: 'pen', label: 'The people', title: 'Handbooks for each school', body: 'Baudhāyana, Āpastamba, Āśvalāyana and others put the rules into sūtras: short lines without a superfluous word. Each school had its own handbook.' },
      { figure: 'strata', label: 'The new idea', title: 'Four kinds of rules', body: 'For the great fires, for the home, for life with others, and for measuring the altar. The same authors thought about offerings, weddings, inheritance and geometry.' },
      { figure: 'roads', label: 'What happened next', title: 'Still with us', body: 'The house rites have outlived the great sacrifices. Whoever marries, gives a child its first rice or names it does so in many homes along the lines of these old books.' },
    ],
    forces: [
      { id: 'political', label: 'State', weight: 2, headline: 'From custom to law', points: [{ text: 'The Dharma-sūtras speak about the king, taxes, courts and inheritance. Later law-books built upon them.', evidence: 'documented' }] },
      { id: 'economic', label: 'Gifts', weight: 2, headline: 'A sacrifice costs a lot', points: [{ text: 'Cattle, grain, cloth and gold as gifts for the priests: the great rites were a matter for the wealthy.', evidence: 'documented' }] },
      { id: 'social', label: 'Household', weight: 3, headline: 'From birth to death', points: [{ text: 'The Gṛhya-sūtras accompany a person through life. They also fix unequal rules for women and lower varṇas. One should read that openly as well.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Geometry', weight: 2, headline: 'Rope and pegs', points: [{ text: 'The Śulba-sūtras belong to Kalpa. The rule of the diagonal is in them because an altar had to have right angles.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Rite', weight: 3, headline: 'The reason for it all', points: [{ text: 'Kalpa means something like “the proper way of doing”.', evidence: 'documented' }] },
      { id: 'land', label: 'Regions', weight: 1, headline: 'Every region its own way', points: [{ text: 'Āśvalāyana says outright that customs differ from village to village, and that one should follow them at weddings.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Rites with many helpers', 'Schools in different regions', 'Texts that say what, but not how'], idea: 'Write the steps down as short rules, in order', changed: ['Household rites still alive today', 'The first law-books', 'The first written geometry of India'] },
    timeline: {
      title: 'From great fire to family fire', note: 'The dates are estimates. Within one handbook the parts can be of different ages.', range: [-900, 2000],
      lives: [
        { name: 'Śrauta- and Śulba-sūtras', from: -800, to: -300, dates: 'c. 800–300 BCE', note: 'The great fires and their altars' },
        { name: 'Gṛhya-sūtras', from: -600, to: -200, dates: 'c. 600–200 BCE', note: 'Rites at home' },
        { name: 'Dharma-sūtras', from: -300, to: -100, dates: 'c. 3rd–1st c. BCE', note: 'Life with others' },
        { name: 'Manusmṛti', from: -100, to: 200, dates: 'c. 1st c. BCE – 2nd c. CE', note: 'Law in verse' },
      ],
      meanwhile: [
        { year: -450, when: 'c. 450 BCE', text: 'Rome’s law of the Twelve Tables' },
        { year: 1955, when: '1955', text: 'Hindu Marriage Act mentions the seventh step' },
        { year: 1975, when: '1975', text: 'A twelve-day fire rite is filmed in Kerala' },
      ],
    },
    claims: [
      { claim: 'Is a marriage valid without the seven steps?', answer: 'In Indian law the custom of either side is decisive. But where the seven steps are part of the rite, the Hindu Marriage Act of 1955 says the marriage is complete with the seventh.', evidence: 'documented' },
      { claim: 'Were there always sixteen saṃskāras?', answer: 'No. The old books count differently: some about a dozen, Gautama as many as forty. That sixteen became the usual number came later.', evidence: 'documented' },
      { claim: 'Do these rules bind everyone today?', answer: 'No. They are the customs of certain schools at a certain time. Much has been dropped or changed, and many communities have customs of their own.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Āśvalāyana Gṛhya-sūtra', by: 'Āśvalāyana', note: 'The house rites of a Ṛgveda school, with the seven steps.' },
      { name: 'Baudhāyana Śrauta- and Śulba-sūtra', by: 'Baudhāyana', note: 'Among the oldest of their kind.' },
      { name: 'Āpastamba Dharma-sūtra', by: 'Āpastamba', note: 'Duties and law, often surprisingly practical.' },
    ],
    sources: [
      { text: 'Āśvalāyana Gṛhya-sūtra 1.7 (Oldenberg)', href: 'https://sacred-texts.com/hin/sbe29/sbe29106.htm' },
      { text: 'Wikipedia: Kalpa (Vedanga)', href: 'https://en.wikipedia.org/wiki/Kalpa_(Vedanga)' },
      { text: 'Wikipedia: Hindu wedding', href: 'https://en.wikipedia.org/wiki/Hindu_wedding' },
      { text: 'Wikipedia: Shulba Sutras', href: 'https://en.wikipedia.org/wiki/Shulba_Sutras' },
    ],
  },
  'vedangas/vyakarana': {
    hook: 'Nobody can learn all the words of a language one by one. But if you know the root, and how words grow from it, you need far less. Choose a root and see.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Too many words', body: 'Patañjali tells a story: Bṛhaspati taught Indra the words one by one, for a thousand years of the gods, and still didn’t come to the end. And who lives that long?' },
      { figure: 'lineage', label: 'The people', title: 'Three sages', body: 'Pāṇini wrote the rules, Kātyāyana examined them critically, and Patañjali discussed both in a lively conversation. Tradition calls them the three sages of grammar.' },
      { figure: 'seed', label: 'The new idea', title: 'Root plus ending', body: 'Take the word apart. What remains is a small root that says what is done. In front and behind come pieces with their own rules. So a few thousand rules are enough for countless words.' },
      { figure: 'roads', label: 'What happened next', title: 'Words we use every day', body: 'Vikās, saṃskār, pravās, anubhav: in Marathi and Hindi we build new words with the same building blocks. The word for television, dūradarśan, was also made like this.' },
    ],
    forces: [
      { id: 'political', label: 'Court', weight: 1, headline: 'A language for the whole land', points: [{ text: 'From the first centuries CE, kings had their inscriptions written in Sanskrit, and correct language became part of a good court.', evidence: 'documented' }] },
      { id: 'economic', label: 'Livelihood', weight: 1, headline: 'A respected profession', points: [{ text: 'Teachers of grammar were invited to courts and monasteries.', evidence: 'inferred' }] },
      { id: 'social', label: 'Society', weight: 2, headline: 'Who speaks correctly?', points: [{ text: 'Patañjali looks to educated people of his region as a model. At the same time he happily quotes a chariot-driver who knows better than the grammarian!', evidence: 'documented' }] },
      { id: 'scientific', label: 'Analysis', weight: 3, headline: 'Rules instead of lists', points: [{ text: 'Describe with as few rules as possible: grammarians are said to rejoice over half a syllable saved as over the birth of a son.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Veda', weight: 3, headline: 'Protecting the text', points: [{ text: 'The first purpose Patañjali names is protecting the Veda. Others follow, among them brevity and freedom from doubt.', evidence: 'documented' }] },
      { id: 'land', label: 'Regions', weight: 2, headline: 'North and east speak differently', points: [{ text: 'Pāṇini notes how people in the east and north say something. He was a careful observer.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Endless words', 'An old text whose language had aged', 'Many local ways of speaking'], idea: 'Take words apart into roots and endings, and give rules for joining them', changed: ['A complete description of a language', 'A shared language of learning for two thousand years', 'New words from old building blocks'] },
    timeline: {
      title: 'Three sages and their heirs', note: 'Pāṇini’s date is not certain. Most think of the fifth or fourth century BCE.', range: [-600, 2000],
      lives: [
        { name: 'Pāṇini', from: -500, to: -350, dates: 'c. 5th–4th c. BCE', note: 'The rules' },
        { name: 'Kātyāyana', from: -300, to: -200, dates: 'c. 3rd c. BCE', note: 'Notes and criticism' },
        { name: 'Patañjali', from: -180, to: -120, dates: 'c. 150 BCE', note: 'The great commentary' },
        { name: 'Bhartṛhari', from: 450, to: 510, dates: 'c. 5th c. CE', note: 'What is language at all?' },
        { name: 'Bhaṭṭoji Dīkṣita', from: 1570, to: 1640, dates: 'c. 1600', note: 'Re-orders the rules for students' },
      ],
      meanwhile: [
        { year: -100, when: 'c. 100 BCE', text: 'Greek grammar of Dionysius Thrax' },
        { year: 1786, when: '1786', text: 'William Jones: Sanskrit, Greek and Latin are related' },
        { year: 1959, when: '1959', text: 'India’s television is born, later called Dūradarśan' },
      ],
    },
    claims: [
      { claim: 'Does every Sanskrit word come from a root?', answer: 'Śākaṭāyana said yes, Gārgya said no. Pāṇini chose a middle way: he derives very many words, but accepts some as they are.', evidence: 'documented' },
      { claim: 'Did grammar freeze the language?', answer: 'For Sanskrit, yes, more or less. But people went on speaking, and Prakrit, Marathi and Hindi grew. Grammarians never stopped anyone from talking!', evidence: 'documented' },
      { claim: 'Is the grammarian Patañjali the same as the one of the Yoga-sūtras?', answer: 'Later tradition says so. Most scholars think of two people, because language and thought are different and centuries probably lie between them.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Aṣṭādhyāyī', by: 'Pāṇini', note: 'About four thousand rules in eight chapters.' },
      { name: 'Mahābhāṣya', by: 'Patañjali', note: 'The great commentary, written like a conversation in a classroom.' },
      { name: 'Siddhānta-kaumudī', by: 'Bhaṭṭoji Dīkṣita', note: 'The same rules arranged by topic, and still a textbook today.' },
    ],
    sources: [
      { text: 'Wikipedia: Vyakarana', href: 'https://en.wikipedia.org/wiki/Vyakarana' },
      { text: 'Wikipedia: Mahabhashya', href: 'https://en.wikipedia.org/wiki/Mahabhashya' },
      { text: 'Britannica: Panini', href: 'https://www.britannica.com/biography/Panini-Indian-grammarian' },
      { text: 'Wikipedia: Dhatupatha', href: 'https://en.wikipedia.org/wiki/Dh%C4%81tup%C4%81%E1%B9%ADha' },
    ],
  },
  'vedangas/nirukta': {
    hook: 'You say the word “fire” every day. But why is it called that? More than two thousand years ago Yāska asked this about hundreds of words. Here are his answers for agni.',
    story: [
      { figure: 'sealed', label: 'The problem', title: 'Words nobody knew any more', body: 'Imagine you find a letter from your great-grandmother and don’t understand every tenth word. That is how it was with the hymns. Some words occur only once in the whole Ṛgveda.' },
      { figure: 'pen', label: 'The people', title: 'Yāska takes the list', body: 'There was already an old word-list, the Nighaṇṭu: 21 words for earth, 15 for gold, and at the end the hard cases. Yāska wrote an explanation of it. We know next to nothing about him.' },
      { figure: 'seed', label: 'The new idea', title: 'Ask what the word does', body: 'His method: look for the action in the word. A river is called nadī because it roars, nad. If the sound does not quite fit, he says, go by the meaning, but never leave a word unexplained.' },
      { figure: 'rediscovery', label: 'What happened next', title: 'Partly wrong and still great', body: 'Many of his derivations don’t hold today. But the questions stayed: what does this word mean here? Can one word have several meanings? Every dictionary lives on that.' },
    ],
    forces: [
      { id: 'political', label: 'Schools', weight: 1, headline: 'Dispute without a judge', points: [{ text: 'Yāska quotes more than a dozen teachers by name, often to contradict them. There was no authority that decided.', evidence: 'documented' }] },
      { id: 'economic', label: 'Fees', weight: 1, headline: 'Who may be taught?', points: [{ text: 'An old verse in the Nirukta lets Knowledge herself speak: don’t give me to an envious person. Teaching was a matter of trust.', evidence: 'documented' }] },
      { id: 'social', label: 'Speech', weight: 2, headline: 'The same word, other places', points: [{ text: 'Yāska notes that a verb is used in one region and only its noun in another.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Language', weight: 3, headline: 'Four kinds of words', points: [{ text: 'Nouns, verbs, prefixes, particles. And he defines: a verb is about becoming, a noun about being.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Veda', weight: 3, headline: 'Do the mantras mean anything?', points: [{ text: 'Kautsa said: no, they work by sound alone. Yāska answers: it is not the post’s fault if a blind man does not see it.', evidence: 'documented' }] },
      { id: 'land', label: 'Nature', weight: 2, headline: 'Gods in three regions', points: [{ text: 'Fire on earth, wind or Indra in the air, the sun in the sky: Yāska arranges the gods by place.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Hymns with forgotten words', 'Teachers who contradict each other', 'Doubt whether the mantras mean anything'], idea: 'Look for the action hidden in the word, and check it against the sentence', changed: ['The oldest surviving Indian book on the meaning of words', 'A tradition of commentaries up to Sāyaṇa', 'The question every dictionary asks'] },
    timeline: {
      title: 'Asking after meaning', note: 'Yāska’s date is disputed. Proposals range from the seventh to the third century BCE.', range: [-900, 1900],
      lives: [
        { name: 'Nighaṇṭu', from: -800, to: -500, dates: 'before Yāska', note: 'The old list of words' },
        { name: 'Yāska', from: -600, to: -300, dates: 'c. 6th–3rd c. BCE', note: 'The Nirukta' },
        { name: 'Durga', from: 600, to: 1200, dates: 'date uncertain', note: 'Commentary on the Nirukta' },
        { name: 'Sāyaṇa', from: 1315, to: 1387, dates: 'd. 1387', note: 'Explains the whole Ṛgveda' },
      ],
      meanwhile: [
        { year: -380, when: 'c. 380 BCE', text: 'Plato’s Cratylus asks where words come from' },
        { year: 600, when: 'c. 600', text: 'Isidore of Seville explains Latin words in the same way' },
        { year: 1852, when: '1852', text: 'The great St Petersburg Sanskrit dictionary begins' },
      ],
    },
    claims: [
      { claim: 'Are Yāska’s derivations correct?', answer: 'Some are, many are not. He could not compare with related languages, and he often gives several explanations side by side. He was looking for meaning more than for history.', evidence: 'documented' },
      { claim: 'Do all nouns come from verbs?', answer: 'Śākaṭāyana and Yāska said so. Gārgya mocked: if aśva, the horse, comes from “covering the road”, then everything that runs along the road would be called a horse! It is a good objection.', evidence: 'documented' },
      { claim: 'Is it any use to recite without understanding?', answer: 'On this the Nirukta quotes a hard verse: such a person is a post carrying a load. Others saw it differently and trusted in the sound. The question is still being discussed.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Nirukta', by: 'Yāska', note: 'Twelve chapters, with one or two more added later.' },
      { name: 'Nighaṇṭu', by: 'unknown', note: 'Five lists of Vedic words: synonyms, hard words and gods.' },
      { name: 'Ṛgveda-bhāṣya', by: 'Sāyaṇa', note: 'The great commentary of the fourteenth century, which often quotes Yāska.' },
    ],
    sources: [
      { text: 'Wikipedia: Nirukta', href: 'https://en.wikipedia.org/wiki/Nirukta' },
      { text: 'Visigalli: Yāska and Kautsa on the meaning of mantras', href: 'https://link.springer.com/article/10.1007/s10781-021-09486-x' },
      { text: 'Nirukta chapter 7, annotated translation (JRAS)', href: 'https://www.cambridge.org/core/journals/journal-of-the-royal-asiatic-society/article/classifying-and-defining-deities-in-the-late-vedic-age-a-study-and-an-annotated-translation-of-yaskas-nirukta-chapter-7/DE11A422CDA40A2A74585A2005026A2A' },
      { text: 'Nirukta and the Vedic interpretation', href: 'https://www.wisdomlib.org/hinduism/essay/nirukta-and-the-vedic-interpretation-study/d/doc1600789.html' },
    ],
  },
  'vedangas/chandas': {
    hook: 'Twenty-four syllables, and you have a Gāyatrī. Add four, and it is a different metre with a different gait. Choose one and count along.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'How does one remember so much?', body: 'Prose slips from the memory. But a verse with a beat stays: if a syllable is missing, you stumble at once. Metre is a safety belt for the text.' },
      { figure: 'lineage', label: 'The people', title: 'Poets who counted by ear', body: 'The poets of the Ṛgveda had no textbook. They had the beat in their blood. Only centuries later did teachers sit down and ask: how many syllables are these, actually?' },
      { figure: 'lute', label: 'The new idea', title: 'Seven metres, four at a time', body: 'From 24 to 48, always four more. In the Vedic metres it is mainly the number of syllables that counts. The end of the line is fixed more strictly, as the beat is loveliest there.' },
      { figure: 'roads', label: 'What happened next', title: 'From hymn to abhaṅga', body: 'Out of the Anuṣṭubh came the śloka. Later poets arranged short and long syllables too, and the Marathi saints made ovī and abhaṅga out of their own rhythm of speech.' },
    ],
    forces: [
      { id: 'political', label: 'Court', weight: 1, headline: 'Verse as an ornament', points: [{ text: 'At the courts later poets competed with ever more intricate metres.', evidence: 'documented' }] },
      { id: 'economic', label: 'Livelihood', weight: 1, headline: 'Poets needed patrons', points: [{ text: 'Many hymns of the Ṛgveda praise generous givers and even list the cattle received.', evidence: 'documented' }] },
      { id: 'social', label: 'Memory', weight: 3, headline: 'Easy to learn together', points: [{ text: 'What has a beat can be recited by many at the same time.', evidence: 'inferred' }] },
      { id: 'scientific', label: 'Counting', weight: 3, headline: 'From rhythm to mathematics', points: [{ text: 'How many patterns can be made of short and long syllables? With this question Piṅgala came upon rules that we today connect with binary numbers.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Rite', weight: 3, headline: 'Each metre has its place', points: [{ text: 'In the sacrifice the metres are assigned to gods and times of day: Gāyatrī to the morning, Triṣṭubh to midday, Jagatī to the evening.', evidence: 'documented' }] },
      { id: 'land', label: 'Speech', weight: 1, headline: 'Everyday language joins in', points: [{ text: 'Mātrā metres, which count beats rather than syllables, probably came from songs in the languages of the people.', evidence: 'inferred' }] },
    ],
    chain: { pressures: ['Long texts without writing', 'Songs for the sacrifice', 'The pleasure in a good beat'], idea: 'Count the syllables, and give each number a name', changed: ['Verses that protect themselves', 'The śloka, and with it the epics', 'Questions that led to combinatorics'] },
    timeline: {
      title: 'How the verse learnt to walk', note: 'Piṅgala’s date is not certain. The mathematics in his book has a page of its own under Sciences.', range: [-1500, 1700],
      lives: [
        { name: 'Hymns of the Ṛgveda', from: -1500, to: -1000, dates: 'c. 1500–1000 BCE', note: 'Triṣṭubh, Gāyatrī, Jagatī' },
        { name: 'Piṅgala', from: -300, to: -100, dates: 'c. 3rd–2nd c. BCE', note: 'The Chandaḥ-sūtra' },
        { name: 'Kālidāsa', from: 380, to: 450, dates: 'c. 400 CE', note: 'A whole poem in one slow metre' },
        { name: 'Marathi saints', from: 1275, to: 1650, dates: '13th–17th c.', note: 'Ovī and abhaṅga' },
      ],
      meanwhile: [
        { year: -750, when: 'c. 8th–7th c. BCE', text: 'Homer’s hexameter' },
        { year: -330, when: 'c. 330 BCE', text: 'Aristoxenus writes on rhythm in Greece' },
        { year: 950, when: 'c. 10th c.', text: 'Halāyudha comments on Piṅgala' },
      ],
    },
    claims: [
      { claim: 'Is the Gāyatrī a goddess, a mantra or a metre?', answer: 'All three. First it is a metre of three times eight syllables. The best-known verse in it is Ṛgveda 3.62.10, and later it was pictured as a goddess.', evidence: 'documented' },
      { claim: 'But the Gāyatrī mantra has only 23 syllables!', answer: 'Well counted! In the first line vareṇyam has to be spoken as vareṇiyam. That gives eight syllables, and the metre is whole again.', evidence: 'documented' },
      { claim: 'Which metre did the poets like best?', answer: 'Triṣṭubh, with about four in ten verses of the Ṛgveda. Gāyatrī follows, with about a quarter.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Chandaḥ-sūtra', by: 'Piṅgala', note: 'The oldest surviving separate textbook on metre.' },
      { name: 'Ṛgveda-prātiśākhya, last chapters', by: 'attributed to Śaunaka', note: 'On the metres of the Ṛgveda.' },
      { name: 'Vṛttaratnākara', by: 'Kedārabhaṭṭa', note: 'The popular later handbook, with examples in the metre they explain.' },
    ],
    sources: [
      { text: 'Wikipedia: Vedic metre', href: 'https://en.wikipedia.org/wiki/Vedic_metre' },
      { text: 'Wikipedia: Sanskrit prosody', href: 'https://en.wikipedia.org/wiki/Sanskrit_prosody' },
      { text: 'Wikipedia: Trishtubh', href: 'https://en.wikipedia.org/wiki/Trishtubh_(Vedic_metre)' },
      { text: 'MacTutor: Pingala and Indian mathematics', href: 'https://mathshistory.st-andrews.ac.uk/Projects/Pearce/' },
    ],
  },
  'living-knowledge/panini-grammar': {
    hook: 'How do you say “all nine vowels” in a single syllable? Pāṇini could do it. Press on ac and see how his shorthand works.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'A grammar that must fit in the head', body: 'No paper and no index: whoever wants to use the rules has to know them by heart. So every syllable too many is a burden.' },
      { figure: 'names', label: 'The people', title: 'A man from Śalātura', body: 'Pāṇini came from the north-west, near today’s Attock in Pakistan. Of his life we know almost nothing. A fable says that a lion killed him, and in the seventh century the Chinese pilgrim Xuanzang heard of a statue of him in his home town.' },
      { figure: 'scales', label: 'The new idea', title: 'Short names, clear order', body: 'He puts the sounds in a clever order and names whole groups by their ends. He leaves out what follows from the rule before. And he lays down what happens when two rules want the same word.' },
      { figure: 'rediscovery', label: 'What happened next', title: 'From the palm leaf to the computer', body: 'European linguists learnt from him in the nineteenth century. Leonard Bloomfield called the work “one of the greatest monuments of human intelligence”. Today people try to turn its rules into programs.' },
    ],
    forces: [
      { id: 'political', label: 'Border country', weight: 1, headline: 'Between two empires', points: [{ text: 'The north-west belonged for a time to the Persian empire. Pāṇini knows the word yavana, for the Greeks and their writing.', evidence: 'documented' }] },
      { id: 'economic', label: 'Trade', weight: 1, headline: 'Words from the market', points: [{ text: 'His examples and rules mention coins, weights, tolls and trades. For historians the grammar is a treasure-house.', evidence: 'documented' }] },
      { id: 'social', label: 'Schools', weight: 2, headline: 'Learning by heart', points: [{ text: 'The brevity makes sense only if pupils were to carry the whole work in their heads.', evidence: 'inferred' }] },
      { id: 'scientific', label: 'Method', weight: 3, headline: 'Rules about rules', points: [{ text: 'Some sūtras say nothing about the language but only how the others are to be read. Today one speaks of a metalanguage.', evidence: 'documented' }, { text: 'He names ten earlier grammarians. He did not start from zero.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Veda', weight: 2, headline: 'Two kinds of Sanskrit', points: [{ text: 'He describes the spoken language of his time and marks separately what is found only in the Veda.', evidence: 'documented' }] },
      { id: 'land', label: 'Regions', weight: 2, headline: 'What the easterners say', points: [{ text: 'He notes differences between east and north, down to the names of rivers and villages.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['A living language with countless forms', 'Knowledge carried in the head', 'Earlier grammarians to build on'], idea: 'Do not list the words. Give the rules by which they arise, as briefly as you can', changed: ['About four thousand rules for a whole language', 'A model for modern linguistics', 'Ideas that programmers find familiar'] },
    timeline: {
      title: 'A book that kept on working', note: 'Pāṇini’s date is estimated from the coins, places and words he mentions.', range: [-600, 2030],
      lives: [
        { name: 'Pāṇini', from: -500, to: -350, dates: 'c. 5th–4th c. BCE', note: 'Aṣṭādhyāyī' },
        { name: 'Patañjali', from: -180, to: -120, dates: 'c. 150 BCE', note: 'Discusses the rules one by one' },
        { name: 'Kāśikā-vṛtti', from: 600, to: 700, dates: 'c. 7th c.', note: 'The first complete surviving commentary on every rule' },
        { name: 'Leonard Bloomfield', from: 1887, to: 1949, dates: '1887–1949', note: 'Learns method from Pāṇini' },
      ],
      meanwhile: [
        { year: -326, when: '326 BCE', text: 'Alexander crosses the Indus' },
        { year: 1839, when: '1839', text: 'Böhtlingk prints Pāṇini in Europe' },
        { year: 1959, when: '1959', text: 'Backus describes a programming language by rules' },
        { year: 2022, when: '2022', text: 'A Cambridge thesis reads rule 1.4.2 anew' },
      ],
    },
    claims: [
      { claim: 'Was Pāṇini the first programmer?', answer: 'That is a comparison. He gave rules that work step by step and refer to one another, and that is indeed like a program. But he was describing a language, not a machine.', evidence: 'debated' },
      { claim: 'Is Sanskrit the best language for computers?', answer: 'That is an exaggeration that grew out of an article of 1985. Its author, Rick Briggs, showed that scholars paraphrased Sanskrit sentences in a very precise way. No computer is programmed in Sanskrit for that reason.', evidence: 'documented' },
      { claim: 'Was the riddle of Pāṇini solved in 2022?', answer: 'Rishi Rajpopat proposed reading rule 1.4.2 differently: if two rules collide, the one for the right-hand part of the word wins. It is an interesting proposal, and experts are still debating it.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Aṣṭādhyāyī', by: 'Pāṇini', note: 'Eight chapters of four sections each.' },
      { name: 'Śiva-sūtras', by: 'handed down with Pāṇini', note: 'The sounds in fourteen groups. By legend they come from Śiva’s drum.' },
      { name: 'Kāśikā-vṛtti', by: 'Jayāditya and Vāmana', note: 'Explains every rule with examples.' },
    ],
    sources: [
      { text: 'Britannica: Panini', href: 'https://www.britannica.com/biography/Panini-Indian-grammarian' },
      { text: 'Wikipedia: Shiva Sutras', href: 'https://en.wikipedia.org/wiki/Shiva_Sutras' },
      { text: 'Cambridge: Solving grammar’s greatest puzzle', href: 'https://www.cam.ac.uk/stories/solving-grammars-greatest-puzzle' },
      { text: 'Kiparsky: On the architecture of Pāṇini’s grammar', href: 'https://web.stanford.edu/~kiparsky/Papers/panini-2026.rev.pdf' },
    ],
  },
  'living-knowledge/charaka-medicine': {
    hook: 'Who heals the sick? The physician alone, one would think. Caraka counts four, and one of them is you. Take away a leg and see what happens.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Why does he recover and she doesn’t?', body: 'Two people with the same fever get the same medicine. One gets well, the other doesn’t. Was it luck, fate, or did somebody overlook something?' },
      { figure: 'lineage', label: 'The people', title: 'Many hands, one book', body: 'Ātreya taught, his pupil Agniveśa wrote it down, Caraka revised it, and centuries later Dṛḍhabala filled the gaps. So the book is the work of generations.' },
      { figure: 'balance', label: 'The new idea', title: 'See the whole person', body: 'What does this person eat? How do they sleep? How strong are they, which season is it, where do they live? The same illness needs a different treatment in a different person.' },
      { figure: 'roads', label: 'What happened next', title: 'From the Indus to Baghdad', body: 'The work was translated into Persian and Arabic around the eighth century. In India it is still studied today at colleges of Āyurveda.' },
    ],
    forces: [
      { id: 'political', label: 'Court', weight: 1, headline: 'Physicians of kings', points: [{ text: 'Physicians attended kings and armies. A Chinese tradition places a physician Caraka at Kaniṣka’s court, but whether it is the same man is unclear.', evidence: 'debated' }] },
      { id: 'economic', label: 'Fees', weight: 2, headline: 'Healing is not a trade', points: [{ text: 'Caraka says: whoever sells treatment like goods chases a heap of dust and lets the gold go.', evidence: 'documented' }] },
      { id: 'social', label: 'Trust', weight: 3, headline: 'The physician’s oath', points: [{ text: 'The pupil vows not to harm the sick, not to gossip about what he sees in the house, and to work for the patient even at the cost of his own life.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Method', weight: 3, headline: 'Look, ask, conclude', points: [{ text: 'He speaks of three sources: reliable teaching, one’s own observation and inference. And he describes how physicians should debate with each other.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Belief', weight: 2, headline: 'From charm to reason', points: [{ text: 'Mantras and offerings are mentioned too. But the weight lies on treatment by reasoning, yukti.', evidence: 'documented' }] },
      { id: 'land', label: 'Climate', weight: 2, headline: 'Medicine from the neighbourhood', points: [{ text: 'Dry land, marshland, ordinary land: food and plants are judged by where they come from. In doubt, says the book, ask herdsmen and forest people about plants.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Illnesses that charms did not cure', 'Wandering physicians with much experience', 'Teaching handed on from many schools'], idea: 'Look for causes, and treat the person, not only the illness', changed: ['Diagnosis in clear steps', 'Rules for the physician’s conduct', 'A textbook for nearly two thousand years'] },
    timeline: {
      title: 'A book of many hands', note: 'When Caraka himself lived is uncertain. Most think of the first two centuries CE.', range: [-600, 2000],
      lives: [
        { name: 'Agniveśa’s teaching', from: -500, to: -200, dates: 'date uncertain', note: 'The first version, now lost' },
        { name: 'Caraka', from: 50, to: 200, dates: 'c. 1st–2nd c. CE', note: 'Revises and rearranges it' },
        { name: 'Dṛḍhabala', from: 300, to: 500, dates: 'c. 4th–5th c.', note: 'Completes about a third of the book' },
        { name: 'Cakrapāṇidatta', from: 1040, to: 1090, dates: '11th c.', note: 'The great commentary' },
      ],
      meanwhile: [
        { year: -400, when: 'c. 400 BCE', text: 'Hippocrates in Greece' },
        { year: 170, when: 'c. 170', text: 'Galen in Rome' },
        { year: 1025, when: '1025', text: 'Ibn Sīnā’s Canon of Medicine' },
        { year: 1970, when: '1970', text: 'India regulates training in Āyurveda by law' },
      ],
    },
    claims: [
      { claim: 'Does everything in the book help?', answer: 'No. It is a book of its time. Some of it is still sensible, such as rest, diet and a clean sick-room, some has been overtaken. If you are seriously ill, please see a doctor, and tell them which herbs you take.', evidence: 'documented' },
      { claim: 'Did Caraka know about microbes or blood circulation?', answer: 'He mentions tiny creatures in the body and channels coming from the heart. But that is not today’s knowledge of germs and circulation. One should not read that into it.', evidence: 'documented' },
      { claim: 'Is his oath the same as that of Hippocrates?', answer: 'It is independent, yet similar in much: do no harm, keep secrets. But it also contains conditions we no longer accept, for example not to treat enemies of the king.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Caraka-saṃhitā', by: 'Agniveśa, Caraka, Dṛḍhabala', note: '120 chapters in eight parts.' },
      { name: 'Āyurveda-dīpikā', by: 'Cakrapāṇidatta', note: 'The commentary without which much would remain obscure.' },
      { name: 'Suśruta-saṃhitā', by: 'Suśruta', note: 'The sister work, with the emphasis on surgery.' },
    ],
    sources: [
      { text: 'Caraka-saṃhitā, Sūtrasthāna 9 (translation)', href: 'https://www.wisdomlib.org/hinduism/book/charaka-samhita-english/d/doc627519.html' },
      { text: 'Wikipedia: Charaka Samhita', href: 'https://en.wikipedia.org/wiki/Charaka_Samhita' },
      { text: 'Britannica: Charaka-samhita', href: 'https://www.britannica.com/topic/Charaka-samhita' },
      { text: 'Heidelberg: study of Caraka’s physician', href: 'https://hasp.ub.uni-heidelberg.de/catalog/view/1386/2395/110475' },
    ],
  },
  'upavedas': {
    hook: 'Hymns alone don’t set a broken leg or roof a house. Something happens in the village: at whose door do you knock?',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Life asks for more', body: 'Someone has a fever, bandits are coming, the bride’s family wants music, the roof leaks. For this you need people with skill in their hands.' },
      { figure: 'lineage', label: 'The people', title: 'Craft passed from hand to hand', body: 'Healers, archers, musicians and builders had their own teachers and their own rules long before anyone wrote them down.' },
      { figure: 'limbs', label: 'The new idea', title: 'A place beside the Veda', body: 'Tradition gave these four a noble name: upaveda, “knowledge beside the Veda”. That meant: this too is worth learning properly.' },
      { figure: 'roads', label: 'What happened next', title: 'Four roads into the present', body: 'The physician’s book is still studied, rāgas are heard every evening, builders still consult the old measures. Only the bow has become a sport.' },
    ],
    forces: [
      { id: 'political', label: 'State', weight: 2, headline: 'Kings needed all four', points: [{ text: 'Physicians for the army, archers, court musicians and builders: the Arthaśāstra has paid posts for such people.', evidence: 'documented' }] },
      { id: 'economic', label: 'Livelihood', weight: 3, headline: 'A trade feeds a family', points: [{ text: 'Skilled craftsmen worked in guilds and families, and passed the knowledge on within them.', evidence: 'documented' }] },
      { id: 'social', label: 'Standing', weight: 3, headline: 'Honoured in the book, less so in life', points: [{ text: 'Law-books often gave physicians, actors and craftsmen a low rank. The name “upaveda” speaks a different language.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Experience', weight: 2, headline: 'What works remains', points: [{ text: 'All four live from trying out, measuring and correcting.', evidence: 'inferred' }] },
      { id: 'ritual', label: 'Veda', weight: 2, headline: 'Sheltered by a great name', points: [{ text: 'Whoever connects his art with the Veda makes it respectable. That is probably one reason for these pairings.', evidence: 'inferred' }] },
      { id: 'land', label: 'Region', weight: 1, headline: 'Different soil, different methods', points: [{ text: 'Plants, wood, stone and modes of song differ by region. That is why there are many handbooks and not just one.', evidence: 'inferred' }] },
    ],
    chain: { pressures: ['Illness, war, festivals and rain', 'Crafts without a high rank', 'The wish to belong to the Veda'], idea: 'Place practical knowledge beside sacred knowledge', changed: ['Crafts receive textbooks', 'Teachers and pupils over many generations', 'Living traditions in healing, music and building'] },
    timeline: {
      title: 'Four arts, many centuries', note: 'The books are younger than the crafts. Each collects much that is older.', range: [-600, 1700],
      lives: [
        { name: 'Caraka and Suśruta', from: -300, to: 500, dates: 'c. 3rd c. BCE – 5th c. CE', note: 'Healing, grown in layers' },
        { name: 'Nāṭyaśāstra', from: -200, to: 300, dates: 'c. 200 BCE – 300 CE', note: 'Stage, music, dance' },
        { name: 'Mayamata, Mānasāra', from: 600, to: 1200, dates: 'c. 7th–12th c., disputed', note: 'Building' },
        { name: 'Dhanurveda in the Agni Purāṇa', from: 800, to: 1100, dates: 'c. 9th–11th c.', note: 'Bow and weapons' },
      ],
      meanwhile: [
        { year: -25, when: 'c. 25 BCE', text: 'Vitruvius on building in Rome' },
        { year: 850, when: 'c. 850', text: 'Baghdad’s House of Wisdom' },
        { year: 1230, when: 'c. 1230', text: 'Śārṅgadeva’s great book on music' },
        { year: 1450, when: 'c. 1450', text: 'Printing in Europe' },
      ],
    },
    claims: [
      { claim: 'Which upaveda belongs to which Veda?', answer: 'The lists don’t agree. One old list gives Āyurveda to the Ṛgveda and puts Arthaśāstra fourth, others give Āyurveda to the Atharvaveda, as the physicians themselves do. Only the bow with the Yajurveda and music with the Sāmaveda are nearly always the same.', evidence: 'documented' },
      { claim: 'Are these parts of the Veda?', answer: 'No. They are independent fields. No ancient book called “Gāndharvaveda” or “Sthāpatyaveda” has survived. What we have are works such as the Nāṭyaśāstra or the Mayamata.', evidence: 'documented' },
      { claim: 'Why isn’t farming among them?', answer: 'A good question! There were books about farming too, such as the Kṛṣi-parāśara. But lists are made by people, and they reveal who was sitting at the table when they were drawn up.', evidence: 'inferred' },
    ],
    texts: [
      { name: 'Caraka- and Suśruta-saṃhitā', by: 'several hands', note: 'Healing and surgery.' },
      { name: 'Nāṭyaśāstra', by: 'attributed to Bharata', note: 'Theatre, music and dance.' },
      { name: 'Agni Purāṇa 249–252', by: '—', note: 'A short Dhanurveda.' },
      { name: 'Mayamata', by: 'attributed to Maya', note: 'Houses, temples and towns.' },
    ],
    sources: [
      { text: 'Hindupedia: Upaveda', href: 'https://www.hindupedia.com/en/Upaveda' },
      { text: 'Vedic Heritage Portal: Upavedas', href: 'https://vedicheritage.gov.in/?p=720' },
      { text: 'Wikipedia: Dhanurveda', href: 'https://en.wikipedia.org/wiki/Dhanurveda' },
      { text: 'Wikipedia: Upaveda', href: 'https://en.wikipedia.org/wiki/Upaveda' },
    ],
  },
  'dhanurveda': {
    hook: 'An army is marching through strange country. Where does the attack come from: ahead, behind, the sides? For each danger there was a different shape.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Courage is not enough', body: 'A crowd of brave men loses against a small troop that knows where each man stands. And whoever pulls a bow wrongly hits nothing but his own arm.' },
      { figure: 'lineage', label: 'The people', title: 'Teachers of the bow', body: 'Droṇa in the Mahābhārata is the best-known of them. The epic also tells of Ekalavya, who as a forest boy was not accepted and had to give his thumb. That question still hurts.' },
      { figure: 'stage', label: 'The new idea', title: 'Stand, breathe, aim', body: 'The books begin with the feet. How far apart, which knee bent? Only then come grip, draw and aim. First the big target, then the small one, and in the end the moving one.' },
      { figure: 'roads', label: 'What happened next', title: 'From battlefield to sport', body: 'Gunpowder made the bow superfluous in war. What lives on are kaḷarippayaṟṟu in Kerala, wrestling, malkhamb in Maharashtra, and archery as a sport.' },
    ],
    forces: [
      { id: 'political', label: 'Kingdoms', weight: 3, headline: 'Rivals on every side', points: [{ text: 'The Arthaśāstra devotes a whole part to battle and formations, and weighs up which arrangement breaks which other.', evidence: 'documented' }] },
      { id: 'economic', label: 'Resources', weight: 2, headline: 'Horses and elephants cost', points: [{ text: 'An elephant needs years of training and mountains of fodder. Elephant forests were guarded property of the state.', evidence: 'documented' }] },
      { id: 'social', label: 'Status', weight: 3, headline: 'Who may carry arms?', points: [{ text: 'The books assign the bow above all to warriors. Yet armies also had forest people, guild soldiers and hired men.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Body and material', weight: 2, headline: 'Bamboo, horn and sinew', points: [{ text: 'Composite bows of horn and sinew are strong and short. Megasthenes’ successors describe Indian long-bows as tall as a man.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Discipline', weight: 2, headline: 'Mantra and practice', points: [{ text: 'The bow was honoured, the teacher asked for permission, and an auspicious day chosen.', evidence: 'documented' }] },
      { id: 'land', label: 'Terrain', weight: 2, headline: 'Plain, forest, river', points: [{ text: 'Chariots need level ground, elephants forest and water. The terrain decides the shape of the army.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Many small kingdoms at war', 'Weapons that need long practice', 'Mixed armies of foot, horse, chariot and elephant'], idea: 'Teach fighting step by step, like a language: stance, grip, target, formation', changed: ['Textbooks for bow and sword', 'Formations with names', 'Rules about whom one must not kill'] },
    timeline: {
      title: 'The long life of the bow', note: 'An ancient Dhanurveda has not survived. What we have are chapters in other works, and late handbooks.', range: [-1300, 2000],
      lives: [
        { name: 'Bow hymn of the Ṛgveda', from: -1200, to: -1000, dates: 'c. 1200–1000 BCE', note: '6.75, praise of the weapons' },
        { name: 'Arthaśāstra on war', from: -100, to: 300, dates: 'c. 1st c. BCE – 3rd c. CE', note: 'Formations and tactics' },
        { name: 'Dhanurveda in the Agni Purāṇa', from: 800, to: 1100, dates: 'c. 9th–11th c.', note: 'The oldest manual preserved' },
        { name: 'Vāsiṣṭha Dhanurveda-saṃhitā', from: 1500, to: 1700, dates: 'late, perhaps 17th c.', note: 'Bow and target practice' },
      ],
      meanwhile: [
        { year: -326, when: '326 BCE', text: 'Porus fights Alexander on the Jhelum' },
        { year: 1192, when: '1192', text: 'Mounted archers decide the battle of Tarain' },
        { year: 1526, when: '1526', text: 'Cannon at Panipat' },
        { year: 1972, when: '1972', text: 'Archery returns to the Olympics' },
      ],
    },
    claims: [
      { claim: 'Were the rules of war kept?', answer: 'They existed: don’t strike anyone unarmed, asleep or fleeing. But the Mahābhārata itself shows how one after another is broken. And the Arthaśāstra recommends night attacks and poison without blushing.', evidence: 'documented' },
      { claim: 'Were there missiles like today’s in ancient times?', answer: 'No. The divine weapons of the epics belong to the story. The handbooks speak of bow, sword, spear, noose, mace and wrestling.', evidence: 'documented' },
      { claim: 'What was the Cakravyūha?', answer: 'A round, turning formation in which Abhimanyu was trapped. Many drawings of it as a labyrinth are later. How it really looked we don’t know exactly.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Agni Purāṇa 249–252', by: '—', note: 'The oldest preserved short Dhanurveda.' },
      { name: 'Arthaśāstra, Book 10', by: 'Kauṭilya', note: 'Camp, march and battle formations.' },
      { name: 'Dhanurveda-saṃhitā', by: 'attributed to Vasiṣṭha', note: 'A late handbook on the bow.' },
      { name: 'Manusmṛti 7', by: '—', note: 'Formations on the march, and rules of battle.' },
    ],
    sources: [
      { text: 'Agni Purāṇa: Dhanurveda (translation)', href: 'https://www.wisdomlib.org/hinduism/book/the-agni-purana/d/doc1083478.html' },
      { text: 'Wikipedia: Dhanurveda', href: 'https://en.wikipedia.org/wiki/Dhanurveda' },
      { text: 'Manusmṛti 7.187 with Medhātithi', href: 'https://www.wisdomlib.org/hinduism/book/manusmriti-with-the-commentary-of-medhatithi/d/doc200855.html' },
      { text: 'On battle arrays in the Śiśupālavadha', href: 'https://www.wisdomlib.org/hinduism/essay/shishupala-vadha-study/d/doc1150187.html' },
    ],
  },
  'gandharvaveda': {
    hook: 'Sa, Ri, Ga, Ma, Pa, Dha, Ni. Between them the old masters heard twenty-two tiny steps. Turn up the sound and tap a note.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'A song without paper', body: 'A voice rises, and the next moment it is gone. How do you describe a note to someone who hasn’t heard it? And how does he know whether he is singing it right?' },
      { figure: 'lineage', label: 'The people', title: 'Bharata and Śārṅgadeva', body: 'The Nāṭyaśāstra devotes several chapters to music, because no play was without it. A thousand years later Śārṅgadeva, an accountant at the Yādava court in Devagiri, wrote the Saṅgīta-ratnākara.' },
      { figure: 'lute', label: 'The new idea', title: 'Two vīṇās, one test', body: 'Bharata suggests: tune two vīṇās exactly alike. Lower one step by step and compare with the other. The ear is the measuring instrument! That is how he arrives at twenty-two.' },
      { figure: 'roads', label: 'What happened next', title: 'From temple to radio', body: 'Later the paths divided into Hindustani and Carnatic music. The old scales are no longer sung as they were, but Sa Ri Ga Ma is what every child still begins with.' },
    ],
    forces: [
      { id: 'political', label: 'Court', weight: 3, headline: 'Patrons with an ear', points: [{ text: 'Śārṅgadeva served King Siṅghaṇa in Devagiri, near today’s Chhatrapati Sambhajinagar.', evidence: 'documented' }] },
      { id: 'economic', label: 'Livelihood', weight: 2, headline: 'Musicians needed patrons', points: [{ text: 'Courts, temples and festivals paid singers and dancers. Inscriptions name them and their land.', evidence: 'documented' }] },
      { id: 'social', label: 'Standing', weight: 2, headline: 'Loved and looked down upon', points: [{ text: 'The song was praised, the singer often despised. Women of music families bore this most of all.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Hearing', weight: 3, headline: 'Measuring with the ear', points: [{ text: 'How far apart are two notes? Without instruments for frequency Bharata found a method that can be repeated.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Sāmaveda', weight: 2, headline: 'Song in the sacrifice', points: [{ text: 'Bharata says that song came from the Sāmaveda. The melodies of the Sāman are the oldest of which we know anything.', evidence: 'documented' }] },
      { id: 'land', label: 'Region', weight: 2, headline: 'Mārga and deśī', points: [{ text: 'Beside the old, strict music the books place deśī: what people in each region sing for their own delight.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Notes that fade away', 'Theatre that needs moods', 'Songs from many regions'], idea: 'Listen closely, name the steps, and say how they are combined', changed: ['Seven names that everyone knows', 'Rāga and tāla as a common language', 'Two great living traditions of music'] },
    timeline: {
      title: 'Listening through the ages', note: 'The dates of the early books are estimates.', range: [-1200, 2000],
      lives: [
        { name: 'Sāman song', from: -1000, to: -600, dates: 'c. 1000–600 BCE', note: 'Verses become melodies' },
        { name: 'Nāṭyaśāstra', from: -200, to: 300, dates: 'c. 200 BCE – 300 CE', note: 'Notes, steps, instruments' },
        { name: 'Mataṅga’s Bṛhaddeśī', from: 500, to: 800, dates: 'c. 6th–8th c.', note: 'First speaks at length of rāga' },
        { name: 'Śārṅgadeva', from: 1210, to: 1247, dates: '13th c.', note: 'The Saṅgīta-ratnākara' },
        { name: 'Tyāgarāja', from: 1767, to: 1847, dates: '1767–1847', note: 'Carnatic songs to Rāma' },
      ],
      meanwhile: [
        { year: -530, when: 'c. 6th c. BCE', text: 'Pythagoras and the string, by tradition' },
        { year: 1025, when: 'c. 1025', text: 'Guido of Arezzo: ut re mi fa' },
        { year: 1580, when: '16th c.', text: 'Tānsen at Akbar’s court' },
        { year: 1916, when: '1916', text: 'Bhātkhaṇḍe’s first music conference, in Baroda' },
      ],
    },
    claims: [
      { claim: 'Are there really exactly twenty-two notes in an octave?', answer: 'Twenty-two is the old count of the finest steps. Whether they were all equal is disputed to this day. In living music the pitch glides, and no singer counts along.', evidence: 'debated' },
      { claim: 'Do the notes come from animals?', answer: 'It is a charming way of remembering, not a measurement. The books don’t agree either: for Ri one names the bull, another the cātaka bird.', evidence: 'documented' },
      { claim: 'Can a rāga bring rain?', answer: 'There are beautiful stories about that, for instance about Tānsen. There is no evidence. That music can calm or stir us, everyone knows from experience.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Nāṭyaśāstra, ch. 28–33', by: 'attributed to Bharata', note: 'Notes, instruments, songs and drums.' },
      { name: 'Bṛhaddeśī', by: 'Mataṅga', note: 'Music of the regions, and rāga.' },
      { name: 'Saṅgīta-ratnākara', by: 'Śārṅgadeva', note: 'Seven chapters: notes, rāgas, ensembles, compositions, tāla, instruments, dance.' },
    ],
    sources: [
      { text: 'Wikipedia: Shruti (music)', href: 'https://en.wikipedia.org/wiki/Shruti_(music)' },
      { text: 'Wikipedia: Sangita Ratnakara', href: 'https://en.wikipedia.org/wiki/Sangita_Ratnakara' },
      { text: 'Kak: The idea of 22 śrutis', href: 'https://www.ece.lsu.edu/kak/shruti.pdf' },
      { text: 'Wikipedia: Svara', href: 'https://en.wikipedia.org/wiki/Svara' },
    ],
  },
  'sthapatyaveda': {
    hook: 'Why does Gaṇeśa look like a child and Viṣṇu so sublime? The sculptor changes a single number. Choose one and see how the figure alters.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'A temple without a drawing on paper', body: 'A hundred people hew stone for a tower that will be finished in thirty years. How do they know that everything will fit together in the end?' },
      { figure: 'names', label: 'The people', title: 'The man with the cord', body: 'The leader was called sūtradhāra, “he who holds the cord”. Beside him stood the surveyor, the carver and the joiner. We know a few by name, for example Kokāsa, whom legend made famous, and the Hoysaḷa sculptor Mallitamma, who signed his work.' },
      { figure: 'scales', label: 'The new idea', title: 'Everything from one measure', body: 'Not in metres but in parts. For a figure, the length of the face is the unit, for a temple the width of the shrine. If the first measure is right, the rest follows by itself.' },
      { figure: 'roads', label: 'What happened next', title: 'From cave to skyscraper', body: 'The books travelled as far as South-East Asia. In Tamil Nadu and Swamimalai bronze-casters still measure with a strip of palm leaf that they fold into parts.' },
    ],
    forces: [
      { id: 'political', label: 'Kings', weight: 3, headline: 'Stone lasts longer than fame', points: [{ text: 'Great temples are also monuments of power. Rājarāja had his gifts carved into the walls of the temple in Thanjavur.', evidence: 'documented' }] },
      { id: 'economic', label: 'Building site', weight: 3, headline: 'Work for a whole region', points: [{ text: 'Quarrymen, carriers, smiths, cooks: a large temple was an employer for decades.', evidence: 'inferred' }] },
      { id: 'social', label: 'Guilds', weight: 2, headline: 'Knowledge within the family', points: [{ text: 'The craft was handed down from father to son. In books the craftsmen are honoured as descendants of Viśvakarman, in everyday life often less.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Measuring', weight: 3, headline: 'Cord, plumb, water', points: [{ text: 'The horizontal was found with water, the vertical with the plumb line, and east with a peg and its shadow.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Worship', weight: 3, headline: 'A figure must be able to be seen', points: [{ text: 'The eyes are opened last of all, in a rite of their own. Only then does the figure count as alive.', evidence: 'documented' }] },
      { id: 'land', label: 'Material', weight: 2, headline: 'Granite is not sandstone', points: [{ text: 'In soft stone lace can be carved, in granite large calm forms. The books recognise good stone by its ring.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Large buildings with many hands', 'No drawings that all could read', 'Gods who must be recognised at once'], idea: 'Choose one measure and derive everything else from it', changed: ['Figures with the same grace over centuries', 'Temples that fit together stone by stone', 'A craft that can be taught'] },
    timeline: {
      title: 'Measure upon measure', note: 'The dates of the building manuals are disputed. Often a temple is older than the book that describes it.', range: [-300, 2000],
      lives: [
        { name: 'Bṛhat-saṃhitā', from: 505, to: 587, dates: '6th c.', note: 'Houses, temples and figures in a few chapters' },
        { name: 'Mayamata', from: 700, to: 1100, dates: 'c. 8th–11th c., disputed', note: 'The southern way of building' },
        { name: 'Samarāṅgaṇa-sūtradhāra', from: 1010, to: 1055, dates: '11th c.', note: 'Attributed to King Bhoja' },
        { name: 'Mānasāra', from: 600, to: 1200, dates: 'disputed', note: 'A detailed handbook' },
      ],
      meanwhile: [
        { year: -250, when: 'c. 250 BCE', text: 'Aśoka’s polished pillars' },
        { year: 1010, when: '1010', text: 'The great temple of Thanjavur' },
        { year: 1163, when: '1163', text: 'Notre-Dame is begun in Paris' },
        { year: 1490, when: 'c. 1490', text: 'Leonardo draws the man in the circle' },
      ],
    },
    claims: [
      { claim: 'Does vāstu bring luck or misfortune?', answer: 'Much in it is good sense: light from the east, air, a dry site. That a door in the “wrong” place makes one poor or ill has not been shown. Nobody has to tear down a wall for it.', evidence: 'documented' },
      { claim: 'Did the sculptors measure strictly by the book?', answer: 'Not always. Where someone has measured, one finds close matches as well as cheerful deviations. The books themselves give several numbers for the same god.', evidence: 'documented' },
      { claim: 'Is Sthāpatyaveda a book?', answer: 'No book of that name has survived. It is a collective name for the knowledge in works like the Mayamata and the Mānasāra.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Mayamata', by: 'attributed to Maya', note: 'Site, house, temple, town, figures.' },
      { name: 'Mānasāra', by: 'unknown', note: 'About seventy chapters, very detailed on measures.' },
      { name: 'Samarāṅgaṇa-sūtradhāra', by: 'attributed to Bhoja', note: 'Building, painting and even chapters on machines.' },
      { name: 'Bṛhat-saṃhitā 53–58', by: 'Varāhamihira', note: 'A short, clear summary.' },
    ],
    sources: [
      { text: 'Wikipedia: Talamana', href: 'https://en.wikipedia.org/wiki/Talamana' },
      { text: 'Mānasāra: ten-tāla measures (translation)', href: 'https://www.wisdomlib.org/hinduism/book/manasara-english-translation/d/doc421113.html' },
      { text: 'Canons of architecture', href: 'https://www.wisdomlib.org/hinduism/book/vastu-shastra-1-canons-of-architecture/d/doc1085304.html' },
      { text: 'Wikipedia: Vastu shastra', href: 'https://en.wikipedia.org/wiki/Vastu_shastra' },
    ],
  },
  'parallel': {
    hook: 'Jains, Buddhists and Sikhs have holy books of their own. Put the same question to all three. Where do they agree, and where not?',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Is everything written in the Veda?', body: 'No, said some, clearly and early. They didn’t want sacrifices at which animals die, nor priests by birth. And they wanted to be understood by the fruit-seller too.' },
      { figure: 'names', label: 'The people', title: 'A prince, another prince, an accountant’s son', body: 'Mahāvīra and the Buddha gave up their homes in the same part of Bihar, at roughly the same time. Two thousand years later Nānak set out from Punjab.' },
      { figure: 'seed', label: 'The new idea', title: 'Look for yourself, live accordingly', body: 'What counts is not birth and rite but how you live: without violence, attentively, honestly, sharing what you have.' },
      { figure: 'roads', label: 'What happened next', title: 'Three ways, one country', body: 'They argued with Vedic thinkers and learnt from each other. Ahiṃsā, vegetarian food, monasteries, singing together: much of this has long belonged to everyone.' },
    ],
    forces: [
      { id: 'political', label: 'Rulers', weight: 2, headline: 'Protection, and persecution', points: [{ text: 'Aśoka supported the Buddhist community and spoke of respect for all. Two Sikh Gurūs, Arjan and Tegh Bahādur, were executed by order of Mughal emperors.', evidence: 'documented' }] },
      { id: 'economic', label: 'Trade', weight: 3, headline: 'Merchants gave generously', points: [{ text: 'Traders found travelling monks and nuns congenial. Many inscriptions at Sanchi and Mathura name merchants, craftsmen and women as donors.', evidence: 'documented' }] },
      { id: 'social', label: 'Society', weight: 3, headline: 'Doors for more people', points: [{ text: 'Nuns had communities of their own, and in the Sikh laṅgar all sit in one row. Caste did not disappear for all that.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Thought', weight: 2, headline: 'Sharp questions', points: [{ text: 'Debate with Jains and Buddhists forced the Vedic schools to give better reasons. Indian logic grew from this quarrel.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Practice', weight: 3, headline: 'Without animal sacrifice', points: [{ text: 'All three reject sacrifices that kill. In their place come meditation, fasting, song and service.', evidence: 'documented' }] },
      { id: 'land', label: 'Region', weight: 2, headline: 'Out of the plains of the east and north', points: [{ text: 'Magadha was the home of the first two, Punjab of the third.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Costly sacrifices and power by birth', 'Growing towns with new questions', 'Teaching in a language few understood'], idea: 'Speak the language of the people, and judge a life by what one does', changed: ['Libraries in Prakrit, Pali and Punjabi', 'Ahiṃsā as a common ideal', 'Communities that reach around the world'] },
    timeline: {
      title: 'Three beginnings', note: 'The dates of Mahāvīra and the Buddha are disputed by several decades.', range: [-600, 1800],
      lives: [
        { name: 'Mahāvīra', from: -540, to: -468, dates: 'c. 6th–5th c. BCE', note: '24th Tīrthaṅkara of the Jains' },
        { name: 'The Buddha', from: -480, to: -400, dates: 'c. 5th c. BCE', note: 'Teaches for some forty-five years' },
        { name: 'Gurū Nānak', from: 1469, to: 1539, dates: '1469–1539', note: 'The first of ten Gurūs' },
        { name: 'Gurū Gobind Siṅgh', from: 1666, to: 1708, dates: '1666–1708', note: 'Makes the book the Gurū' },
      ],
      meanwhile: [
        { year: -268, when: 'c. 268 BCE', text: 'Aśoka becomes king' },
        { year: 460, when: 'c. 5th c.', text: 'Jain texts are written down in Valabhī' },
        { year: 1193, when: 'c. 1200', text: 'Nālandā is destroyed' },
        { year: 1604, when: '1604', text: 'The Ādi Granth is completed' },
      ],
    },
    claims: [
      { claim: 'Are they branches of Hinduism?', answer: 'Jains, Buddhists and Sikhs see themselves as traditions of their own, and we follow that. They grew from the same soil and share many words. But often they mean something else by them.', evidence: 'documented' },
      { claim: 'Did Mahāvīra found Jainism?', answer: 'According to Jain tradition he was the last of twenty-four teachers. For the one before him, Pārśva, many historians too think a real person is likely.', evidence: 'documented' },
      { claim: 'Did the three always live peacefully side by side with the Vedic traditions?', answer: 'There were centuries of good neighbourliness, and also mockery, rivalry for patrons and at times violence. Both belong to the history.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Jain Āgamas', by: 'tradition of Mahāvīra', note: 'In Ardhamāgadhī Prakrit.' },
      { name: 'Tipiṭaka', by: 'tradition of the Buddha', note: 'Three baskets in Pali.' },
      { name: 'Gurū Granth Sāhib', by: 'Gurūs and saints', note: '1,430 pages in Gurmukhī.' },
    ],
    sources: [
      { text: 'Wikipedia: Jain literature', href: 'https://en.wikipedia.org/wiki/Jain_literature' },
      { text: 'Wikipedia: Pali Canon', href: 'https://en.wikipedia.org/wiki/Pali_Canon' },
      { text: 'Wikipedia: Guru Granth Sahib', href: 'https://en.wikipedia.org/wiki/Guru_Granth_Sahib' },
      { text: 'Wikipedia: Śramaṇa', href: 'https://en.wikipedia.org/wiki/%C5%9Arama%E1%B9%87a' },
    ],
  },
  'parallel/jain': {
    hook: 'Is there a pot on the shelf? Yes or no? The Jain thinkers smile and say: that depends, and it depends in exactly seven ways.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'A truth with many sides', body: 'Ask six blind men what an elephant is. Rope, wall, pillar, fan: each is right, and yet none of them has the elephant.' },
      { figure: 'lineage', label: 'The people', title: 'Teachers who made the crossing', body: 'Tīrthaṅkara means “one who makes a ford”. Tradition knows twenty-four of them. The last, Mahāvīra, left his home at thirty, went without clothing and possessions, and taught in the language of the people.' },
      { figure: 'sealed', label: 'The new idea', title: 'What was lost and what was saved', body: 'The teachings were learnt by heart. In famines many monks died, and with them their knowledge. In the fifth century or so the Śvetāmbaras wrote down in Valabhī what was left. The Digambaras hold that the old texts themselves were lost.' },
      { figure: 'roads', label: 'What happened next', title: 'A small community, a great influence', body: 'Libraries in Patan and Jaisalmer preserved books of every religion. And from his Jain friend Rājacandra, Gandhi learnt much about ahiṃsā.' },
    ],
    forces: [
      { id: 'political', label: 'Courts', weight: 2, headline: 'Kings who listened', points: [{ text: 'In Karnataka the Gaṅgas and Rāṣṭrakūṭas supported Jains, in Gujarat King Kumārapāla, a pupil of Hemacandra.', evidence: 'documented' }] },
      { id: 'economic', label: 'Trade', weight: 3, headline: 'A calling without killing', points: [{ text: 'Farming harms small creatures, so many laymen went into trade and banking. Their wealth paid for temples and libraries.', evidence: 'documented' }] },
      { id: 'social', label: 'Community', weight: 2, headline: 'Four pillars', points: [{ text: 'Monks, nuns, laymen, laywomen. There have always been more nuns than monks, tradition reports.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Thought', weight: 3, headline: 'Say from where you are looking', points: [{ text: 'Every statement holds from a standpoint. This made Jains careful thinkers and good reporters of others’ views.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Practice', weight: 3, headline: 'As little harm as possible', points: [{ text: 'Water is strained, the path swept, and many do not eat after sunset.', evidence: 'documented' }] },
      { id: 'land', label: 'Journeys', weight: 2, headline: 'From Magadha to the west and south', points: [{ text: 'Tradition speaks of a move south in a time of famine, to Śravaṇa Beḷagoḷa. Its early inscriptions are from around the seventh century.', evidence: 'debated' }] },
    ],
    chain: { pressures: ['Sacrifices with animals', 'Quarrels in which each knows best', 'Knowledge that lived only in the head'], idea: 'Harm nothing that lives, and leave room for the other view too', changed: ['Ahiṃsā as a rule for every day', 'An art of careful speech', 'Great libraries'] },
    timeline: {
      title: 'From ford to library', note: 'The dates of the early teachers and texts are disputed.', range: [-900, 1950],
      lives: [
        { name: 'Pārśva', from: -850, to: -750, dates: 'by tradition c. 8th c. BCE', note: 'The 23rd Tīrthaṅkara' },
        { name: 'Mahāvīra', from: -540, to: -468, dates: 'c. 6th–5th c. BCE', note: 'The 24th' },
        { name: 'Umāsvāti', from: 100, to: 500, dates: 'c. 2nd–5th c. CE', note: 'Tattvārtha-sūtra' },
        { name: 'Hemacandra', from: 1088, to: 1172, dates: '1088–1172', note: 'Scholar at the court of Gujarat' },
        { name: 'Rājacandra', from: 1867, to: 1901, dates: '1867–1901', note: 'Poet and friend of Gandhi' },
      ],
      meanwhile: [
        { year: 460, when: 'c. 5th c.', text: 'Writing down in Valabhī' },
        { year: 981, when: 'c. 981', text: 'The Bāhubali of Śravaṇa Beḷagoḷa' },
        { year: 1231, when: '1231', text: 'The marble temple Lūṇa Vasahī on Mount Abu' },
      ],
    },
    claims: [
      { claim: 'Does syādvāda mean that everything is equally true?', answer: 'No. It means: say in which respect. “The pot is of clay” is right, “the pot is of gold” is wrong. Those who leave out the standpoint are the ones who quarrel.', evidence: 'documented' },
      { claim: 'What is the difference between Digambara and Śvetāmbara?', answer: 'Digambara monks go without clothing, Śvetāmbaras wear white. They also differ over which old texts have been preserved and whether women can reach liberation in this life.', evidence: 'documented' },
      { claim: 'Does the story of the blind men and the elephant come from the Jains?', answer: 'It is told by Buddhists, Jains, Hindus and Sufis. The oldest written version known to us is Buddhist, in the Udāna.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Ācārāṅga-sūtra', by: 'tradition of Mahāvīra', note: 'One of the oldest texts, on not harming.' },
      { name: 'Tattvārtha-sūtra', by: 'Umāsvāti / Umāsvāmī', note: 'The whole teaching in short sentences, valued by both schools.' },
      { name: 'Ṣaṭkhaṇḍāgama', by: 'Puṣpadanta and Bhūtabali', note: 'The oldest great text of the Digambaras.' },
    ],
    sources: [
      { text: 'Wikipedia: Anekantavada', href: 'https://en.wikipedia.org/wiki/Anekantavada' },
      { text: 'Wikipedia: Jain literature', href: 'https://en.wikipedia.org/wiki/Jain_literature' },
      { text: 'Wikipedia: Jain councils', href: 'https://en.wikipedia.org/wiki/Jain_councils' },
      { text: 'Theory of Anekāntavāda', href: 'https://jainworld.com/library/jain-books/books-on-line/jainworld-books-in-indian-languages/jainism-a-religion-of-asceticism-new/theory-of-anekantavada/' },
    ],
  },
  'parallel/buddhist': {
    hook: 'The Buddha wrote nothing down. Yet his words fill three baskets, and whole shelves in Lhasa, Kyoto and Colombo. How did that happen?',
    story: [
      { figure: 'charm', label: 'The problem', title: '“Thus have I heard”', body: 'Most of the talks begin with these words. Tradition says that Ānanda, the Buddha’s cousin, spoke them. He had been at his side for years and had an excellent memory.' },
      { figure: 'names', label: 'The people', title: 'A community of memory', body: 'After the Buddha’s death the monks came together in Rājagṛha, so it is told. Upāli recited the rules, Ānanda the talks. Later there were groups of reciters, each responsible for one part.' },
      { figure: 'pen', label: 'The new idea', title: 'From the mouth to the palm leaf', body: 'In Sri Lanka the texts were written down in the first century BCE, the chronicles say, when war and famine threatened. The oldest manuscripts that survive are of birch bark and come from Gandhāra.' },
      { figure: 'routes', label: 'What happened next', title: 'Texts on a journey', body: 'Monks carried them across deserts and seas. Much that was lost in India is preserved in Chinese and Tibetan. Without the translators we would know nothing of it.' },
    ],
    forces: [
      { id: 'political', label: 'Kings', weight: 3, headline: 'Aśoka and his successors', points: [{ text: 'Aśoka’s inscriptions name texts he recommends to monks and laypeople. Later the Kuṣāṇas and the Pālas gave support.', evidence: 'documented' }] },
      { id: 'economic', label: 'Trade routes', weight: 3, headline: 'Monasteries along the caravan roads', points: [{ text: 'The caves of Kārle, Bhāje and Nashik lie on the old routes over the Western Ghats. Merchants paid for pillars and cisterns.', evidence: 'documented' }] },
      { id: 'social', label: 'Community', weight: 3, headline: 'Nuns with their own voice', points: [{ text: 'The Therīgāthā holds poems by the first nuns. It is among the oldest collections of women’s poetry in the world.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Thought', weight: 2, headline: 'Look closely at the mind', points: [{ text: 'The Abhidhamma sorts states of mind into lists. In Nālandā logic, grammar and medicine were taught as well.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Practice', weight: 2, headline: 'Meditation and recitation', points: [{ text: 'Watching the breath, reciting together, and twice a month the avowal of the rules.', evidence: 'documented' }] },
      { id: 'land', label: 'Region', weight: 2, headline: 'From the Ganges to the islands', points: [{ text: 'Born in the plain of the Ganges, at home in Sri Lanka, Gandhāra, Central Asia, China, Tibet and Japan.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Suffering, which no wealth prevents', 'Teachers wandering from town to town', 'A master who names no successor'], idea: 'Remember the teaching together, and test it yourself', changed: ['The Tipiṭaka in Pali', 'Great libraries in Chinese and Tibetan', 'Universities like Nālandā'] },
    timeline: {
      title: 'How the words travelled', note: 'The Buddha’s dates are disputed. Many scholars place his death around 400 BCE, tradition earlier.', range: [-500, 1300],
      lives: [
        { name: 'The Buddha', from: -480, to: -400, dates: 'c. 5th c. BCE', note: 'Teaches in Magadha and Kosala' },
        { name: 'Buddhaghosa', from: 400, to: 450, dates: '5th c.', note: 'Great commentaries in Pali' },
        { name: 'Kumārajīva', from: 344, to: 413, dates: '344–413', note: 'Translates into Chinese' },
        { name: 'Xuanzang', from: 602, to: 664, dates: '602–664', note: 'Fetches texts from India' },
      ],
      meanwhile: [
        { year: -250, when: 'c. 250 BCE', text: 'Aśoka’s inscriptions' },
        { year: -29, when: '1st c. BCE', text: 'Written down in Sri Lanka, says the chronicle' },
        { year: 50, when: 'c. 1st c. CE', text: 'Birch-bark scrolls of Gandhāra' },
        { year: 1200, when: 'c. 1200', text: 'Nālandā is destroyed' },
      ],
    },
    claims: [
      { claim: 'Is the Tipiṭaka word for word what the Buddha said?', answer: 'Not entirely. It was recited by heart for centuries and grew. But where Pali, Gāndhārī and Chinese versions agree, scholars take it that something old has been preserved.', evidence: 'debated' },
      { claim: 'Did Buddhism disappear from India?', answer: 'From most regions, after 1200. In Ladakh, Sikkim and around Chittagong it remained alive. In 1956 Dr. Ambedkar embraced it in Nagpur, together with several hundred thousand people.', evidence: 'documented' },
      { claim: 'Does the Buddha teach that everything is suffering?', answer: 'He names suffering, its cause, its end and the way there. Like a doctor, he doesn’t stop at the diagnosis.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Dhammapada', by: 'in the Sutta-piṭaka', note: '423 verses, the best door in.' },
      { name: 'Therīgāthā', by: 'the early nuns', note: 'Poems about sorrow and freedom.' },
      { name: 'Lotus Sūtra', by: 'Mahāyāna', note: 'One of the most loved texts of East Asia.' },
    ],
    sources: [
      { text: 'Wikipedia: Pali Canon', href: 'https://en.wikipedia.org/wiki/Pali_Canon' },
      { text: 'Wikipedia: Gandhāran Buddhist texts', href: 'https://en.wikipedia.org/wiki/Gandh%C4%81ran_Buddhist_texts' },
      { text: 'Wikipedia: Therigatha', href: 'https://en.wikipedia.org/wiki/Therigatha' },
      { text: 'Wikipedia: Nalanda', href: 'https://en.wikipedia.org/wiki/Nalanda_mahavihara' },
    ],
  },
  'parallel/sikh': {
    hook: 'A book that has a bed of its own, is woken in the morning, and is a Gurū. And between its covers sing a weaver, a tailor and a Sufi.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'A song by the river', body: 'Nānak kept accounts in a grain store in Sultānpur. One day he went to bathe and stayed away for three days, the stories say. When he came back he said: “There is no Hindu, there is no Muslim.”' },
      { figure: 'names', label: 'The people', title: 'Collecting before it was scattered', body: 'The Gurūs’ songs were sung and copied. Soon versions by others were going round too. So the fifth Gurū, Arjan, sat down with Bhāī Gurdās as his scribe and put together one reliable book. In 1604 it was ready.' },
      { figure: 'lute', label: 'The new idea', title: 'Arranged by melody', body: 'Not by subject, nor by author: the hymns stand under the rāga in which they are to be sung. The book is a songbook from beginning to end.' },
      { figure: 'seed', label: 'What happened next', title: 'The book becomes the Gurū', body: 'In 1708 the tenth Gurū, Gobind Siṅgh, named no person as his successor, but the book. Since then it has been honoured as the living Gurū, and everyone may read from it, women and men alike.' },
    ],
    forces: [
      { id: 'political', label: 'Power', weight: 3, headline: 'From goodwill to persecution', points: [{ text: 'Akbar is said to have thought well of the book. Under Jahāṅgīr, Gurū Arjan was put to death in 1606.', evidence: 'documented' }] },
      { id: 'economic', label: 'Work', weight: 2, headline: 'Earn it yourself, and share it', points: [{ text: 'Farmers, traders and craftsmen carried the community. A share of the income went to common purposes.', evidence: 'documented' }] },
      { id: 'social', label: 'Society', weight: 3, headline: 'Everybody in one row', points: [{ text: 'In the laṅgar all sit on the floor and eat the same. The book takes in poets of low caste as equals.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Script and book', weight: 2, headline: 'A careful editor', points: [{ text: 'Gurmukhī was given its form by Gurū Aṅgad, tradition says. Arjan numbered the hymns, so nothing could be slipped in unnoticed.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Practice', weight: 3, headline: 'Sing, listen, serve', points: [{ text: 'Kīrtan is at the centre, not sacrifice or image. Added to it is sevā, work for others.', evidence: 'documented' }] },
      { id: 'land', label: 'Region', weight: 2, headline: 'Punjab, land of many roads', points: [{ text: 'Between Lahore and Delhi, Hindus, Muslims, yogis and Sufis met. The language of the book is mixed accordingly.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Quarrels between religions', 'Songs that circulate in many versions', 'Saints of many regions who sing alike'], idea: 'Gather all the voices that sing of the One, and set them to music', changed: ['A holy book in 31 rāgas', 'Laṅgar, open to everyone', 'A Gurū made of words'] },
    timeline: {
      title: 'From song to Gurū', note: 'Dates of the saints before Nānak are partly uncertain.', range: [1150, 1750],
      lives: [
        { name: 'Farīd', from: 1188, to: 1266, dates: 'c. 1188–1266', note: 'Sufi in Pakpattan' },
        { name: 'Nāmdev', from: 1270, to: 1350, dates: 'c. 1270–1350', note: 'Tailor from Maharashtra' },
        { name: 'Kabīr', from: 1440, to: 1518, dates: 'c. 15th c.', note: 'Weaver in Kāśī' },
        { name: 'Gurū Nānak', from: 1469, to: 1539, dates: '1469–1539', note: 'First Gurū' },
        { name: 'Gurū Arjan', from: 1563, to: 1606, dates: '1563–1606', note: 'Compiles the book' },
        { name: 'Gurū Gobind Siṅgh', from: 1666, to: 1708, dates: '1666–1708', note: 'Tenth Gurū' },
      ],
      meanwhile: [
        { year: 1526, when: '1526', text: 'Bābur wins at Panipat' },
        { year: 1604, when: '1604', text: 'The Ādi Granth is completed' },
        { year: 1675, when: '1675', text: 'Gurū Tegh Bahādur is executed in Delhi' },
        { year: 1699, when: '1699', text: 'Founding of the Khālsā' },
      ],
    },
    claims: [
      { claim: 'Did all ten Gurūs write in it?', answer: 'No. It holds hymns by the first five and by the ninth, Tegh Bahādur, some fifteen saints, and several bards. The writings of Gobind Siṅgh are in a book of their own, the Dasam Granth.', evidence: 'documented' },
      { claim: 'Do Sikhs worship a book?', answer: 'They bow before the word, the śabad, that stands in it. Paper and ink are its body, many Sikhs say.', evidence: 'documented' },
      { claim: 'Is the text the same everywhere?', answer: 'Today, yes: in the printed standard edition of 1,430 pages every hymn stands on the same page. Older manuscripts show differences, and scholars study them.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Japjī Sāhib', by: 'Gurū Nānak', note: 'The morning prayer, right at the beginning.' },
      { name: 'Sukhmanī Sāhib', by: 'Gurū Arjan', note: 'A long, calm poem about peace.' },
      { name: 'Salok Farīd', by: 'Sheikh Farīd', note: 'Couplets on age, longing and humility.' },
    ],
    sources: [
      { text: 'Wikipedia: Guru Granth Sahib', href: 'https://en.wikipedia.org/wiki/Guru_Granth_Sahib' },
      { text: 'Wikipedia: Writers of the Guru Granth Sahib', href: 'https://en.wikipedia.org/wiki/Writers_of_the_Guru_Granth_Sahib' },
      { text: 'SGPC', href: 'https://sgpc.net/?p=99' },
      { text: 'The Tribune: The Word of Faith', href: 'https://www.tribuneindia.com/2004/20040905/spectrum/main1.htm' },
    ],
  },
  'marathi-sants': {
    hook: 'A boy, a tailor, a householder, a bankrupt grocer. Over four hundred years they built a temple together, and there isn’t a single stone in it.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'God stands and waits', body: 'In Pandharpur Viṭṭhal stands on a brick, hands on his hips. He is waiting for Puṇḍalīk, who is busy caring for his parents and has told him: just a moment! So goes the story.' },
      { figure: 'names', label: 'The people', title: 'Not in Sanskrit, please', body: 'Whoever knew no Sanskrit was shut out of the great books. The sants opened them in Marathi, in short verses that one can sing while grinding, ploughing and walking.' },
      { figure: 'strata', label: 'The new idea', title: 'Four hundred years, one line', body: 'Jñāneśvar and Nāmdev in the thirteenth century, Eknāth in the sixteenth, Tukārām in the seventeenth. Each knew those before him by heart and added his own floor.' },
      { figure: 'roads', label: 'What happened next', title: 'Still walking today', body: 'Every year in Āṣāḍh hundreds of thousands walk to Pandharpur for days, with palkhīs from Dehū and Āḷandī. They sing the same songs, and the whole road knows them.' },
    ],
    forces: [
      { id: 'political', label: 'Rulers', weight: 2, headline: 'From Devagirī to Swarājya', points: [{ text: 'Jñāneśvar names the Yādava king Rāmacandra in his book. After him came the Delhi and Deccan sultans, and in Tukārām’s time young Śivājī.', evidence: 'documented' }] },
      { id: 'economic', label: 'Work', weight: 3, headline: 'Saints with a trade', points: [{ text: 'Tailor, gardener, potter, goldsmith, barber, grocer. Work was not given up for the sake of God but sung through.', evidence: 'documented' }] },
      { id: 'social', label: 'Society', weight: 3, headline: 'Greeting without rank', points: [{ text: 'Vārkarīs touch each other’s feet, whoever it may be. Yet Cokhāmeḷā had to stay outside, and the temple was opened to Dalits only in 1947.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Language', weight: 3, headline: 'Marathi grows up', points: [{ text: 'With the Jñāneśvarī, Marathi showed that it could carry philosophy. A century and more of older inscriptions and Mahānubhāva prose had prepared the way.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Practice', weight: 3, headline: 'Name, kīrtan, vārī', points: [{ text: 'No costly rites. One sings, one fasts on Ekādaśī, one wears a tuḷsī necklace, one walks.', evidence: 'documented' }] },
      { id: 'land', label: 'Region', weight: 2, headline: 'Between Bhīmā, Indrāyaṇī and Godāvarī', points: [{ text: 'Āḷandī, Dehū, Paiṭhaṇ, Pandharpur: the map of the sants follows the rivers of the Deccan.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['Knowledge in Sanskrit for a few', 'People with hard work and little time', 'A beloved god on a brick'], idea: 'Sing it in Marathi, and sing it together', changed: ['Thousands of abhaṅgas people know by heart', 'The vārī, a walk that never ended', 'A Marathi everyone understands'] },
    timeline: {
      title: 'Four hundred years, one song', note: 'For the early sants the dates come from tradition, and some are disputed.', range: [1200, 1750],
      lives: [
        { name: 'Jñāneśvar', from: 1275, to: 1296, dates: '1275–1296', note: 'Jñāneśvarī' },
        { name: 'Nāmdev', from: 1270, to: 1350, dates: '1270–1350', note: 'Kīrtan' },
        { name: 'Eknāth', from: 1533, to: 1599, dates: '1533–1599', note: 'Bhāgavata, bhārūḍs' },
        { name: 'Tukārām', from: 1608, to: 1650, dates: '1608–1650', note: 'Gāthā' },
        { name: 'Rāmdās', from: 1608, to: 1681, dates: '1608–1681', note: 'Dāsbodh' },
        { name: 'Bahiṇābāī', from: 1628, to: 1700, dates: '1628–1700', note: 'Pupil of Tukārām' },
      ],
      meanwhile: [
        { year: 1290, when: '1290', text: 'The Jñāneśvarī is completed' },
        { year: 1318, when: 'c. 1318', text: 'End of the Yādava kingdom' },
        { year: 1630, when: '1630', text: 'The great famine' },
        { year: 1674, when: '1674', text: 'Śivājī is crowned' },
      ],
    },
    claims: [
      { claim: 'Is Rāmdās a Vārkarī?', answer: 'Not in the strict sense. His god is Rāma, his way a different one, and he founded his own tradition. He belongs in this section as a great Marathi voice.', evidence: 'documented' },
      { claim: 'Did the sants abolish caste?', answer: 'No. They spoke sharply against pride in caste and sang together. But outside the song the old order mostly remained, and Cokhāmeḷā complained of it bitterly.', evidence: 'documented' },
      { claim: 'Did the sants prepare the ground for Swarājya?', answer: 'Justice Ranade thought so in 1900. Many historians are more careful today: the sants gave a shared language and self-respect, but no political programme.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Jñāneśvarī', by: 'Jñāneśvar, 1290', note: 'The Gītā in some 9,000 ovīs.' },
      { name: 'Eknāthī Bhāgavata', by: 'Eknāth', note: 'The eleventh book of the Bhāgavata.' },
      { name: 'Tukārām Gāthā', by: 'Tukārām', note: 'Some 4,500 abhaṅgas, according to the edition.' },
    ],
    sources: [
      { text: 'Wikipedia: Warkari', href: 'https://en.wikipedia.org/wiki/Warkari' },
      { text: 'Wikipedia: Vithoba', href: 'https://en.wikipedia.org/wiki/Vithoba' },
      { text: 'UCLA: Tukaram', href: 'https://southasia.ucla.edu/religions/gurus-saints/tukaram' },
      { text: 'Wikipedia: Bahinabai', href: 'https://en.wikipedia.org/wiki/Bahinabai' },
    ],
  },
  'marathi-sants/jnaneshwar': {
    hook: 'He was about fifteen, an orphan, an outcast. He put the Gītā into Marathi, and at the end asked for nothing for himself.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Children nobody wanted', body: 'Their father had become a monk and then returned to his wife. For this the family was cast out. The four children, Nivṛttī, Jñāndev, Sopān and Muktā, were left alone, and went from door to door.' },
      { figure: 'names', label: 'The people', title: 'A brother as guru', body: 'Nivṛttī, the eldest, had been taken in by a Nāth yogi in a cave near Tryambakeshwar, it is told. He taught Jñāndev, and Jñāndev never speaks of him but with love.' },
      { figure: 'pen', label: 'The new idea', title: 'Leaning against a pillar in Nevāse', body: 'There he expounded the Gītā in ovīs, and Saccidānanda wrote along. In 1290 the book was ready: some nine thousand ovīs for the Gītā’s seven hundred verses.' },
      { figure: 'seed', label: 'What happened next', title: 'A stone before the cave', body: 'At twenty-one he went into samādhi in Āḷandī. Nāmdev describes how the stone was set in place and everyone wept. A palkhī still sets out from there every year.' },
    ],
    forces: [
      { id: 'political', label: 'Court', weight: 1, headline: 'The last good years of the Yādavas', points: [{ text: 'He names King Rāmacandra of Devagirī and praises him. A few years later the army of Alāuddīn stood before the city.', evidence: 'documented' }] },
      { id: 'economic', label: 'Daily life', weight: 2, headline: 'Comparisons from field and kitchen', points: [{ text: 'Water-wheels, looms, seed, cooks, mothers with babies: the book is full of people at work.', evidence: 'documented' }] },
      { id: 'social', label: 'Society', weight: 3, headline: 'Learning from outside', points: [{ text: 'The family was refused the thread ceremony. In Paiṭhaṇ, says the legend, a buffalo then recited the Veda.', evidence: 'debated' }] },
      { id: 'scientific', label: 'Language', weight: 3, headline: 'Marathi against nectar', points: [{ text: '“My Marathi will win even a wager against nectar,” he promises. And keeps his word.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Tradition', weight: 3, headline: 'Nāth yoga and Viṭṭhal', points: [{ text: 'From the Nāths came yoga and the thought that everything is one. The bhakti of Pandharpur joined it.', evidence: 'documented' }] },
      { id: 'land', label: 'Region', weight: 2, headline: 'Along the Godāvarī', points: [{ text: 'Āpegāv, Paiṭhaṇ, Nevāse, and in the end Āḷandī on the Indrāyaṇī.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['The Gītā, locked up in Sanskrit', 'Four orphans without a place', 'The teaching of the Nāth yogis'], idea: 'Say the deepest things in the language of the kitchen and the field', changed: ['The Jñāneśvarī, read aloud to this day', 'The Pasāydān, a prayer for all', 'The foundation of the Vārkarī path'] },
    timeline: {
      title: 'Twenty-one years', note: 'Some scholars put his birth in 1271.', range: [1260, 1320],
      lives: [
        { name: 'Nivṛttināth', from: 1273, to: 1297, dates: 'c. 1273–1297', note: 'Brother and guru' },
        { name: 'Jñāneśvar', from: 1275, to: 1296, dates: '1275–1296', note: '' },
        { name: 'Sopāndev', from: 1277, to: 1296, dates: 'c. 1277–1296', note: 'Brother' },
        { name: 'Muktābāī', from: 1279, to: 1297, dates: 'c. 1279–1297', note: 'Sister' },
      ],
      meanwhile: [
        { year: 1271, when: '1271', text: 'Rāmacandra becomes king of the Yādavas' },
        { year: 1290, when: '1290', text: 'The Jñāneśvarī is completed' },
        { year: 1296, when: '1296', text: 'Alāuddīn attacks Devagirī' },
      ],
    },
    claims: [
      { claim: 'Could a fifteen-year-old write that?', answer: 'The book itself names the year 1212 of the Śaka era, which is 1290. If one accepts 1275 as the year of birth, he was about fifteen. With 1271 he would be nineteen. Astonishing either way.', evidence: 'documented' },
      { claim: 'Did the wall really move?', answer: 'The story goes that Cāṅgdev came riding on a tiger, and the four siblings rode towards him on a wall. We read it as a picture: even a wall can be stirred, pride is harder to shift.', evidence: 'debated' },
      { claim: 'Do we have the text just as he gave it?', answer: 'Not quite. Copies had many errors by the 16th century, and Eknāth prepared a cleaned text. Older manuscripts are still being compared.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Jñāneśvarī', by: '1290', note: 'The Gītā in ovīs, with pictures nobody forgets.' },
      { name: 'Amṛtānubhava', by: 'Jñāneśvar', note: 'His own philosophy, short and dense.' },
      { name: 'Cāṅgdev Pāsaṣṭī', by: 'Jñāneśvar', note: 'Sixty-five verses in reply to a blank letter.' },
    ],
    sources: [
      { text: 'Wikipedia: Dnyaneshwar', href: 'https://en.wikipedia.org/wiki/Dnyaneshwar' },
      { text: 'Wikipedia: Dnyaneshwari', href: 'https://en.wikipedia.org/wiki/Dnyaneshwari' },
      { text: 'Wikipedia: Pasaydan', href: 'https://en.wikipedia.org/wiki/Pasaydan' },
      { text: 'UCLA: Jnaneshvari', href: 'https://southasia.ucla.edu/religions/texts/jnaneshvari' },
    ],
  },
  'marathi-sants/namdev': {
    hook: 'How does a tailor from the Bhīmā come to have a shrine in Punjab, and a place in the holy book of the Sikhs?',
    story: [
      { figure: 'charm', label: 'The problem', title: '“Eat, God!”', body: 'His father was away, so little Nāmā was to bring the god his meal. He put the plate down and waited. The god did not eat. The boy cried and threatened, until the plate was empty. So the legend tells.' },
      { figure: 'names', label: 'The people', title: 'A friend for life', body: 'He met Jñāneśvar, who was a little younger, and they went on pilgrimage together. When Jñāneśvar took samādhi, Nāmdev was there and put his grief into songs.' },
      { figure: 'lute', label: 'The new idea', title: 'Kīrtan: a whole village sings', body: 'One stands and tells, many sing the refrain, tāḷ and pakhavāj carry them along. Nāmdev is held to be the one who made kīrtan great in Maharashtra.' },
      { figure: 'roads', label: 'What happened next', title: 'Northwards', body: 'Tradition has him live in Punjab for many years. Whether everything happened that way we don’t know. But his songs were sung there, and in 1604 they entered the Ādi Granth.' },
    ],
    forces: [
      { id: 'political', label: 'Upheaval', weight: 2, headline: 'His world broke apart', points: [{ text: 'Within a few years the Yādavas of Devagirī fell to the sultans of Delhi. His songs speak of fear and flight, and of the Name that remains.', evidence: 'debated' }] },
      { id: 'economic', label: 'Trade', weight: 2, headline: 'Needle, thread and yardstick', points: [{ text: 'As a śimpī he knew cloth. In one hymn the mind is his yardstick and the tongue his scissors.', evidence: 'documented' }] },
      { id: 'social', label: 'Fellowship', weight: 3, headline: 'A house full of poets', points: [{ text: 'His family and Janābāī, who worked in his house, are counted among the poets too.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Language', weight: 2, headline: 'In Marathi and in the north’s own tongue', points: [{ text: 'His Marathi abhaṅgas and his northern hymns differ in language. Some scholars therefore ask if there was more than one Nāmdev.', evidence: 'debated' }] },
      { id: 'ritual', label: 'Practice', weight: 3, headline: 'The Name is enough', points: [{ text: 'No need for long rites. Whoever sings the Name has done everything, he says.', evidence: 'documented' }] },
      { id: 'land', label: 'Route', weight: 3, headline: 'From the Bhīmā to the Beās', points: [{ text: 'Pandharpur and Ghumān lie some 1,700 kilometres apart by road.', evidence: 'debated' }] },
    ],
    chain: { pressures: ['A god people long to talk to', 'Rites only a few may perform', 'Friendship with Jñāneśvar'], idea: 'Sing his name, all together, wherever you are', changed: ['Kīrtan in every village', 'Hymns in the Sikh holy book', 'A bridge between Maharashtra and Punjab'] },
    timeline: {
      title: 'A song goes north', note: 'The usual dates come from tradition. Some scholars place him later.', range: [1250, 1620],
      lives: [
        { name: 'Nāmdev', from: 1270, to: 1350, dates: '1270–1350', note: '' },
        { name: 'Jñāneśvar', from: 1275, to: 1296, dates: '1275–1296', note: 'Friend' },
        { name: 'Kabīr', from: 1440, to: 1518, dates: 'c. 15th c.', note: 'Names Nāmdev with respect' },
        { name: 'Gurū Arjan', from: 1563, to: 1606, dates: '1563–1606', note: 'Takes his hymns into the book' },
      ],
      meanwhile: [
        { year: 1296, when: '1296', text: 'Jñāneśvar takes samādhi' },
        { year: 1318, when: 'c. 1318', text: 'End of the Yādavas' },
        { year: 1604, when: '1604', text: 'The Ādi Granth is completed' },
      ],
    },
    claims: [
      { claim: 'Did the temple of Auṇḍhā turn round for him?', answer: 'He was sent behind the temple to sing there, the legend tells, and the temple turned its face to him. He tells of something similar himself in a hymn in the Granth. As history we cannot check it.', evidence: 'debated' },
      { claim: 'Did he die in Ghumān or in Pandharpur?', answer: 'Both places honour him. In Pandharpur the first step of the temple is called the “Nāmdev step”, where according to tradition he wanted to lie, so that every devotee’s foot would touch him.', evidence: 'debated' },
      { claim: 'Was he a robber as a young man?', answer: 'Some old accounts say so. Most scholars today regard it as a mix-up or a later addition.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Nāmdev Gāthā', by: 'Nāmdev and others', note: 'Marathi abhaṅgas. The collection also holds songs by later poets of the same name.' },
      { name: 'Hymns in the Gurū Granth Sāhib', by: 'Bhagat Nāmdev', note: 'About sixty, in rāgas.' },
      { name: 'Songs on Jñāneśvar’s samādhi', by: 'Nāmdev', note: 'A farewell to his friend.' },
    ],
    sources: [
      { text: 'Wikipedia: Namdev', href: 'https://en.wikipedia.org/wiki/Namdev' },
      { text: 'The Tribune: Remembering Sant Namdev', href: 'https://m.tribuneindia.com/news/archive/lifestyle/remembering-sant-namdev-485658' },
      { text: 'Wikipedia: Visoba Khechara', href: 'https://en.wikipedia.org/wiki/Visoba_Khechara' },
      { text: 'Wikipedia: Writers of the Guru Granth Sahib', href: 'https://en.wikipedia.org/wiki/Writers_of_the_Guru_Granth_Sahib' },
    ],
  },
  'marathi-sants/tukaram': {
    hook: 'The shop bankrupt, his wife dead in the famine, his notebooks in the river. What was left? Songs that all Maharashtra knows by heart.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'The famine', body: 'Around 1630 the rains failed in the Deccan. Grain grew dear, cattle died, then people. Tukārām’s first wife died calling for bread, he writes. His son died too, and the shop was finished.' },
      { figure: 'names', label: 'The people', title: 'Away with the promissory notes', body: 'Tradition says he took his half of the family’s promissory notes and threw them into the river. Nobody should owe him anything. Then he climbed the hill of Bhaṇḍārā and read Jñāneśvar, Nāmdev, Eknāth.' },
      { figure: 'pen', label: 'The new idea', title: '“Nāmdev woke me in a dream”', body: 'He came with Viṭṭhal, he tells, and gave him a task: complete the songs. A Kuṇbī as teacher and poet? Some learned men were outraged.' },
      { figure: 'drop', label: 'What happened next', title: 'What the water did not keep', body: 'His notebooks had to go into the Indrāyaṇī. He sat on the bank and fasted. After thirteen days they rose again undamaged, says the legend. And the songs were in everyone’s mouth anyway.' },
    ],
    forces: [
      { id: 'political', label: 'Rulers', weight: 1, headline: 'Between the Sultanates and Swarājya', points: [{ text: 'The Pune region changed hands and was laid waste. Young Śivājī is said to have sent gifts, and Tukā to have sent them back.', evidence: 'debated' }] },
      { id: 'economic', label: 'Famine', weight: 3, headline: 'Ruined by 1630', points: [{ text: 'The famine of 1629–32 was one of the worst of its century. It is attested by travellers and chronicles too.', evidence: 'documented' }] },
      { id: 'social', label: 'Caste', weight: 3, headline: '“You are not allowed to”', points: [{ text: 'He was counted a śūdra. A learned Brahmin named Rāmeśvar Bhaṭṭ objected to him, and later became his follower.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Language', weight: 3, headline: 'Marathi as it is spoken', points: [{ text: 'Comparisons from the market, the field and the kitchen. Many of his lines are proverbs today.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Practice', weight: 3, headline: 'Kīrtan at night, the hill by day', points: [{ text: 'He mistrusted rites, robes and miracles, and trusted the Name and honest conduct.', evidence: 'documented' }] },
      { id: 'land', label: 'Place', weight: 2, headline: 'Dehū on the Indrāyaṇī', points: [{ text: 'The river, the hills of Bhaṇḍārā and Bhāmcandra: he speaks of them all.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['A famine that took everything', 'Three hundred years of songs before him', 'A learned world that shuts its doors'], idea: 'Tell God everything, in the words you use every day', changed: ['The Gāthā, some 4,500 abhaṅgas', 'Lines that became proverbs', 'A palkhī that starts from Dehū every year'] },
    timeline: {
      title: 'Forty-two years', note: 'The year of his birth is disputed. 1608 is the one most often named.', range: [1600, 1700],
      lives: [
        { name: 'Tukārām', from: 1608, to: 1650, dates: '1608–1650', note: '' },
        { name: 'Rāmdās', from: 1608, to: 1681, dates: '1608–1681', note: 'Contemporary' },
        { name: 'Śivājī', from: 1630, to: 1680, dates: '1630–1680', note: 'Twenty when Tukā departed' },
        { name: 'Bahiṇābāī', from: 1628, to: 1700, dates: '1628–1700', note: 'Pupil and poet' },
      ],
      meanwhile: [
        { year: 1630, when: '1629–32', text: 'The great famine' },
        { year: 1650, when: '1650', text: 'He leaves Dehū, and is not seen again' },
        { year: 1685, when: '1685', text: 'His son Nārāyaṇ begins the palkhī to Pandharpur, says tradition' },
      ],
    },
    claims: [
      { claim: 'What happened at the end?', answer: 'Devotees say he went bodily to Vaikuṇṭha. Others suspect that he was murdered. What is certain is only that he disappeared in 1650, and there is no evidence for how.', evidence: 'debated' },
      { claim: 'Are all the abhaṅgas his?', answer: 'Probably not. The collections differ, and other people’s songs were added. The official edition of 1873 and 1950 has 4,607. The Dehū temple shows a manuscript said to be in his hand.', evidence: 'debated' },
      { claim: 'Was he against the world?', answer: 'He had a family and children, and he worked. What he disliked was show. “Speak as you act, and act as you speak” sums him up well.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Tukārām Gāthā', by: 'Tukārām', note: 'Open it anywhere. Every page is a conversation.' },
      { name: 'Autobiographical abhaṅgas', by: 'Tukārām', note: 'He tells of the famine and of his beginnings himself.' },
      { name: 'Bahiṇābāī’s Gāthā', by: 'Bahiṇābāī', note: 'An eyewitness of his kīrtans.' },
    ],
    sources: [
      { text: 'UCLA: Tukaram', href: 'https://southasia.ucla.edu/religions/gurus-saints/tukaram' },
      { text: 'Wikipedia: Tukaram', href: 'https://en.wikipedia.org/wiki/Tukaram' },
      { text: 'Wikipedia: Dehu', href: 'https://en.wikipedia.org/wiki/Dehu' },
      { text: 'British Library: Endangered Archives, EAP023', href: 'https://eap.bl.uk/archive-file/EAP023-1-1-116' },
    ],
  },
  'marathi-sants/ramdas': {
    hook: 'The priest calls out “Sāvadhān!”, be alert. And the bridegroom of twelve takes him at his word, and runs away.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'A boy runs from his wedding', body: 'Nārāyaṇ Ṭhosar from Jāmb was to be married. At the word “sāvadhān” he fled from the wedding canopy, tradition tells. He lived in Nashik for twelve years, by the river, reciting and studying.' },
      { figure: 'roads', label: 'The people', title: 'Twelve years on foot', body: 'Then he walked across India for another twelve years. He saw famine, plunder and people without courage. That stayed with him.' },
      { figure: 'limbs', label: 'The new idea', title: 'Strength and thought', body: 'In 1644 he settled on the Kṛṣṇā. He set up Mārutis in the villages, the god of strength, and founded maṭhs. Whoever worships Hanumān should exercise too!' },
      { figure: 'pen', label: 'What happened next', title: 'A book for daily life', body: 'In the Dāsbodh he writes about God and the self. But also about how one writes a clean hand, how one leads people, and what makes a fool a fool.' },
    ],
    forces: [
      { id: 'political', label: 'Power', weight: 2, headline: 'In the time of Śivājī', points: [{ text: 'Śivājī gave land to the maṭh at Cāphaḷ, and in old age Rāmdās lived at Sajjangaḍ. How early the two met is disputed.', evidence: 'documented' }] },
      { id: 'economic', label: 'Hard times', weight: 2, headline: 'After the famine', points: [{ text: 'He describes in verse what he saw on his journeys: empty villages and hungry people.', evidence: 'documented' }] },
      { id: 'social', label: 'Organisation', weight: 3, headline: 'Women at the head of maṭhs too', points: [{ text: 'Among his pupils Veṇābāī and Akkābāī held responsible posts. Veṇābāī gave kīrtans, which was unusual for a widow then.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Practical sense', weight: 3, headline: 'Write, read, plan', points: [{ text: 'Handwriting, public speaking, dealing with people: the Dāsbodh has a chapter for each.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Worship', weight: 3, headline: 'Rāma and Māruti', points: [{ text: 'Rāma’s birthday at Cāphaḷ, and Māruti in the village. The hymn “Bhīmarūpī” is his.', evidence: 'documented' }] },
      { id: 'land', label: 'Region', weight: 2, headline: 'Along the Kṛṣṇā', points: [{ text: 'The eleven Mārutis stand in villages around Satara, Karad and Kolhapur.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['A land worn out by war and famine', 'Boys who grow up without strength or schooling', 'Devotion that only waits'], idea: 'Pray, and get going', changed: ['Two hundred and five verses to the mind', 'Eleven Mārutis, and wrestling pits beside them', 'A network of maṭhs'] },
    timeline: {
      title: 'Seventy-three years', note: 'The dates of his early life come from his followers’ writings.', range: [1600, 1700],
      lives: [
        { name: 'Rāmdās', from: 1608, to: 1681, dates: '1608–1681', note: '' },
        { name: 'Tukārām', from: 1608, to: 1650, dates: '1608–1650', note: 'Contemporary' },
        { name: 'Śivājī', from: 1630, to: 1680, dates: '1630–1680', note: '' },
        { name: 'Veṇābāī', from: 1627, to: 1678, dates: 'c. 1627–1678', note: 'Pupil and poet' },
      ],
      meanwhile: [
        { year: 1620, when: 'c. 1620', text: 'Flight from the wedding, says tradition' },
        { year: 1644, when: '1644', text: 'Return to the Kṛṣṇā' },
        { year: 1674, when: '1674', text: 'Śivājī is crowned' },
      ],
    },
    claims: [
      { claim: 'Was he Śivājī’s guru?', answer: 'The followers of Rāmdās say yes, and place their meeting as early as 1649. Many historians point to a letter of 1672 and see a first meeting only then. What is documented: in his last years Śivājī honoured him and made gifts to his maṭh.', evidence: 'debated' },
      { claim: 'Is he a worldly teacher or a spiritual one?', answer: 'Both. Much of the Dāsbodh deals with the self and the one reality. But whoever is a sluggard in daily life won’t get far there either, he thinks.', evidence: 'documented' },
      { claim: 'How old are the Manāce Ślok?', answer: 'There is a story that they were composed in a single night, for boys going out to beg. That can’t be checked. It is certain that they are his and belong among the best-known verses in Marathi.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Dāsbodh', by: 'Rāmdās', note: 'Twenty daśaks of ten chapters each.' },
      { name: 'Manāce Ślok', by: 'Rāmdās', note: '205 verses to one’s own mind.' },
      { name: 'Karuṇāṣṭakes', by: 'Rāmdās', note: 'Here the strong man weeps and asks for help.' },
    ],
    sources: [
      { text: 'Wikipedia: Samarth Ramdas', href: 'https://en.wikipedia.org/wiki/Samarth_Ramdas' },
      { text: 'Wikipedia: Dasbodh', href: 'https://en.wikipedia.org/wiki/Dasbodh' },
      { text: 'ThePrint: the row about Shivaji’s guru', href: 'https://theprint.in/politics/brahminical-spin-on-history-why-governor-koshyaris-remarks-on-shivajis-guru-sparked-a-row/853839' },
      { text: 'Manāce Ślok with meanings', href: 'https://sanskritdocuments.org/marathi/documents/manshk_all_sa.html' },
    ],
  },
  'marathi-sants/eknath': {
    hook: 'A learned Brahmin gets up on the stage and shouts: “Help, a scorpion has stung me!” What is he up to?',
    story: [
      { figure: 'charm', label: 'The problem', title: 'Someone spits', body: 'A man in Paiṭhaṇ spat on Eknāth each time he came from his bath in the Godāvarī. Eknāth went back and bathed again, without a word, over a hundred times. In the end the man was at his feet. So it is told.' },
      { figure: 'names', label: 'The people', title: 'A guru in the fort', body: 'He was orphaned early and grew up with his grandparents. As a boy he went to Janārdanasvāmī, who held office in the fort of Devagirī. There he learnt accounts and devotion.' },
      { figure: 'pen', label: 'The new idea', title: 'Repairing the Jñāneśvarī', body: 'In three hundred years of copying, errors had crept in. Around 1584 he compared manuscripts and made a clean text. And he asked that nobody insert verses of their own.' },
      { figure: 'masks', label: 'What happened next', title: 'Philosophy as theatre', body: 'For the people at the fair he wrote bhārūḍs. Fortune-teller, watchman, daughter-in-law: they laugh, and on the way home the meaning begins to work.' },
    ],
    forces: [
      { id: 'political', label: 'Rulers', weight: 2, headline: 'Under the sultans of Ahmadnagar', points: [{ text: 'Hindu officials served in the forts, as his guru did. In one of his poems a Hindu and a Turk quarrel, and are reconciled in the end.', evidence: 'documented' }] },
      { id: 'economic', label: 'Paiṭhaṇ', weight: 2, headline: 'An old trading town', points: [{ text: 'Paiṭhaṇ had lived from cloth and trade since antiquity. Eknāth had a house in which many ate.', evidence: 'documented' }] },
      { id: 'social', label: 'Society', weight: 3, headline: 'The meal for the wrong guests', points: [{ text: 'He gave the food meant for the ancestors’ rite to hungry Mahārs, tradition tells. The town’s Brahmins were furious.', evidence: 'debated' }] },
      { id: 'scientific', label: 'Text work', weight: 3, headline: 'An early editor', points: [{ text: 'Compare manuscripts, remove errors, warn against additions: this is how scholars still work today.', evidence: 'documented' }] },
      { id: 'ritual', label: 'Practice', weight: 3, headline: 'Holy in the middle of the household', points: [{ text: 'Married, children, guests, and kīrtan every evening. One needn’t go to the forest for it.', evidence: 'documented' }] },
      { id: 'land', label: 'Region', weight: 2, headline: 'On the Godāvarī', points: [{ text: 'Paiṭhaṇ is the old Pratiṣṭhāna. His samādhi lies near the river, and at Nāth Ṣaṣṭhī great crowds come.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['A holy book full of copying errors', 'A learned town that keeps others at a distance', 'A people who love stories and theatre'], idea: 'Speak of the highest so that the whole fair can laugh and learn', changed: ['A reliable Jñāneśvarī', 'The Eknāthī Bhāgavata', 'Bhārūḍs that are performed to this day'] },
    timeline: {
      title: 'Between Jñāneśvar and Tukārām', note: 'The dates of his birth and of his guru come from tradition.', range: [1480, 1660],
      lives: [
        { name: 'Janārdanasvāmī', from: 1504, to: 1575, dates: 'c. 1504–1575', note: 'Guru' },
        { name: 'Eknāth', from: 1533, to: 1599, dates: '1533–1599', note: '' },
        { name: 'Tulsīdās', from: 1532, to: 1623, dates: 'c. 1532–1623', note: 'Contemporary in the north' },
        { name: 'Mukteśvar', from: 1574, to: 1645, dates: 'c. 1574–1645', note: 'Grandson and poet' },
      ],
      meanwhile: [
        { year: 1565, when: '1565', text: 'Vijayanagara falls' },
        { year: 1573, when: '1573', text: 'The Eknāthī Bhāgavata is completed in Kāśī' },
        { year: 1584, when: 'c. 1584', text: 'The cleaned Jñāneśvarī' },
      ],
    },
    claims: [
      { claim: 'Did he really give Ganges water to a donkey?', answer: 'The story goes that he was carrying it from Kāśī to Rāmeśvar and gave it to a donkey dying of thirst. “My Rāmeśvar is here,” he said. It is found in later life stories, and it fits him well.', evidence: 'debated' },
      { claim: 'Did the scholars of Kāśī accept a Bhāgavata in Marathi?', answer: 'First they objected, then they carried the book in procession, his followers tell. He himself asks in the text: if Sanskrit was made by the gods, did Marathi come from thieves?', evidence: 'documented' },
      { claim: 'Did he abolish untouchability?', answer: 'No. But he crossed the line in his own life and gave the Mahār a voice of his own on the stage. For the 16th century that was a lot.', evidence: 'documented' },
    ],
    texts: [
      { name: 'Eknāthī Bhāgavata', by: '1573', note: 'The eleventh book of the Bhāgavata, some 18,000 ovīs.' },
      { name: 'Bhāvārtha Rāmāyaṇa', by: 'Eknāth', note: 'He died before finishing it. His pupil Gāvbā completed it, tradition says.' },
      { name: 'Bhārūḍs', by: 'Eknāth', note: 'About three hundred. Best seen, not read.' },
    ],
    sources: [
      { text: 'Wikipedia: Eknath', href: 'https://en.wikipedia.org/wiki/Eknath' },
      { text: 'Wikipedia: Eknathi Bhagwat', href: 'https://en.wikipedia.org/wiki/Eknathi_Bhagwat' },
      { text: 'eSamskriti: Ekanath, the reformer', href: 'https://www.esamskriti.com/e/History/Great-Indian-Leaders/EKANATH,-the-reformer--1.aspx' },
      { text: 'PARI: Meera Umap, singing in the change', href: 'https://ruralindiaonline.org/article/meera-umap-singing-in-the-change-bho' },
    ],
  },
  'marathi-sants/sant-mandali': {
    hook: 'Before Viṭṭhal all are equal, says the song. But one stood outside the gate, one sat at the grindstone, one outside a closed door. Listen to them.',
    story: [
      { figure: 'charm', label: 'The problem', title: 'A maid at work', body: 'Janābāī sweeps, grinds, fetches water. Nobody helps her. Then someone sits down across the grindstone and turns it with her. It is Viṭṭhal himself. So she sings.' },
      { figure: 'surrounded', label: 'The people', title: 'Outside the gate', body: 'Cokhāmeḷā was a Mahār, and the temple was closed to him. He carried away dead cattle and built walls. While building one, it fell on him and killed him. Nāmdev fetched his bones and buried them before the temple, it is told.' },
      { figure: 'names', label: 'The new idea', title: 'A family that writes', body: 'His wife Soyarābāī, his sister Nirmaḷā, her husband Baṅkā and his son Karmameḷā composed too. The son asks bitterly: “You made us lowly. Why?”' },
      { figure: 'garland', label: 'What happened next', title: 'Remembered together', body: 'In every bhajan the names are called one after another: potter, gardener, barber, goldsmith, maid. In this way none is forgotten.' },
    ],
    forces: [
      { id: 'political', label: 'Power', weight: 1, headline: 'Far from the courts', points: [{ text: 'Few of them are named in chronicles. We know them from songs and from later collections of lives.', evidence: 'documented' }] },
      { id: 'economic', label: 'Trade', weight: 3, headline: 'Each sings of their own work', points: [{ text: 'Gorā forms pots, Narahari weighs gold, Sāvatā waters onions. The tool becomes a comparison for God.', evidence: 'documented' }] },
      { id: 'social', label: 'Caste and gender', weight: 3, headline: 'Those the order kept outside', points: [{ text: 'Mahārs, maids, a courtesan’s daughter. That their songs survived is thanks to the community that went on singing them.', evidence: 'documented' }] },
      { id: 'scientific', label: 'Handing down', weight: 2, headline: 'From mouth to mouth', points: [{ text: 'Many songs were written down only much later. For some it is uncertain who composed them.', evidence: 'debated' }] },
      { id: 'ritual', label: 'Practice', weight: 3, headline: 'The same songs for all', points: [{ text: 'In the kīrtan, songs of the maid and the Brahmin stand side by side.', evidence: 'documented' }] },
      { id: 'land', label: 'Region', weight: 1, headline: 'Villages around Pandharpur', points: [{ text: 'Maṅgaḷveḍhā, Araṇ, Ter: many lived only a few days’ walk from the Bhīmā.', evidence: 'documented' }] },
    ],
    chain: { pressures: ['An order that shuts many out', 'Work from morning till night', 'A god of whom it is said that he asks no one’s caste'], idea: 'Sing in your own voice, wherever you happen to stand', changed: ['Some of the oldest women’s poetry in Marathi', 'The earliest Dalit voices in Marathi', 'A model later reformers appealed to'] },
    timeline: {
      title: 'Voices of the circle', note: 'Nearly all these dates are estimates from tradition.', range: [1250, 1720],
      lives: [
        { name: 'Muktābāī', from: 1279, to: 1297, dates: 'c. 1279–1297', note: 'Sister of Jñāneśvar' },
        { name: 'Janābāī', from: 1270, to: 1350, dates: 'c. 13th–14th c.', note: 'Maid in Nāmdev’s house' },
        { name: 'Cokhāmeḷā', from: 1275, to: 1338, dates: 'd. 1338', note: 'Mahār from Maṅgaḷveḍhā' },
        { name: 'Kānhopātrā', from: 1430, to: 1470, dates: 'c. 15th c.', note: 'From Maṅgaḷveḍhā' },
        { name: 'Bahiṇābāī', from: 1628, to: 1700, dates: '1628–1700', note: 'Tells her own life in verse' },
      ],
      meanwhile: [
        { year: 1296, when: '1296', text: 'Samādhi of Jñāneśvar' },
        { year: 1338, when: '1338', text: 'Cokhāmeḷā dies when a wall collapses' },
      ],
    },
    claims: [
      { claim: 'Were they really treated as equals?', answer: 'In the song, yes. In the village and at the temple, no. Cokhāmeḷā’s own verses are the best witness: he loves the god and suffers from the order.', evidence: 'documented' },
      { claim: 'When was the temple opened to Dalits?', answer: 'In 1947, after Sāne Gurujī had fasted for it. That was more than six hundred years after Cokhāmeḷā.', evidence: 'documented' },
      { claim: 'Do we know that Muktābāī’s abhaṅgas at the door are from her?', answer: 'They bear her name and are loved like hardly any others. Some scholars think they may have been composed later. It does not make them any less beautiful.', evidence: 'debated' },
    ],
    texts: [
      { name: 'Janābāī’s abhaṅgas', by: 'Janābāī', note: 'Some three hundred go under her name.' },
      { name: 'Cokhāmeḷā Gāthā', by: 'Cokhāmeḷā and family', note: 'Tender and bitter at once.' },
      { name: 'Tāṭīce abhaṅga', by: 'Muktābāī', note: 'A little sister comforts her great brother.' },
    ],
    sources: [
      { text: 'Wikipedia: Chokhamela', href: 'https://en.wikipedia.org/wiki/Chokhamela' },
      { text: 'Wikipedia: Muktabai', href: 'https://en.wikipedia.org/wiki/Muktabai' },
      { text: 'Wikipedia: Kanhopatra', href: 'https://en.wikipedia.org/wiki/Kanhopatra' },
      { text: 'Manushi: Three Women Sants of Maharashtra', href: 'https://manushi.safyrus.com/wp-content/uploads/2022/11/pdfs_issues/pdf_files-50-51-52/three_women_sants_of_maharashtra.pdf' },
    ],
  },
};
