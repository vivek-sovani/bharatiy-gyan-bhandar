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
  | 'surrounded' | 'limbs';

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
};
