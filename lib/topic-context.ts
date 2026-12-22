// "The world behind it" — the depth layers and historical forces behind a topic.
// Keyed by science id. A topic without an entry keeps the plain layout.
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

export type StoryFigureId = 'eclipse' | 'lineage' | 'polygon' | 'rediscovery';

export type TopicContext = {
  hook: string;
  story: { figure: StoryFigureId; label: string; title: string; body: string }[];
  forces: Force[];
  chain: { pressures: string[]; idea: string; changed: string[] };
  timeline: {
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
};
