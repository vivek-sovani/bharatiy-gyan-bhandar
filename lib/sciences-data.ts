// C1 — Sciences with Real Mathematics (IMPLEMENTATION_PLAN.md Part C1).
// Each item shows the actual mathematics, not just a claim about it.
// Renders with inline SVG (components/figures) + Unicode — no KaTeX/MathJax,
// keeping the static export lean.

export type MathBlock = {
  heading: string;
  body: string[];
  figure?: string; // key into FIGURES in components/figures/ScienceFigures.tsx
};

export type ScienceItem = {
  id: string;
  title: string;
  deva: string;
  epithet: string;
  era: string;
  tldr: string;
  narrative: string[];
  theMath: MathBlock[];
  source: { text: string; trans: string; citation: string };
  interactive?: 'kuttaka' | 'madhava';
};

export const SCIENCES: ScienceItem[] = [
  {
    id: 'shulba',
    title: 'Śulba-sūtras',
    deva: 'शुल्बसूत्राणि',
    epithet: 'Geometry with a rope',
    era: 'c. 800–200 BCE',
    tldr: 'Whoever built a fire altar had pegs, bricks and a rope. That was enough for the rule of the right-angled triangle and for a value of √2 that is still astonishing.',
    narrative: [
      'The Śulba-sūtras are building instructions for Vedic altars. Śulba means cord, and with the cord everything is done: straight lines, circles, corners.',
      'They contain the rule of the diagonal for every rectangle, and rules for turning one shape into another of the same area.',
    ],
    theMath: [
      {
        heading: 'How long is the diagonal of a square?',
        body: [
          'Take a square with side 1. Baudhāyana’s recipe for the diagonal: “Increase the measure by its third, and this by its own fourth, less the thirty-fourth part of that fourth.”',
          '1 + 1/3 + 1/(3·4) − 1/(3·4·34) = 577/408 = 1.4142157',
          'The true value is 1.4142136. Five places after the point are right. The text itself adds the word saviśeṣa, “with a difference”. So the author probably knew that it was not perfectly exact.',
        ],
        figure: 'sqrtTwo',
      },
    ],
    source: {
      text: 'dīrghacaturaśrasyākṣṇayārajjuḥ pārśvamānī tiryaṅmānī ca yat pṛthagbhūte kurutas tad ubhayaṃ karoti',
      trans: '“The cord along the diagonal of a rectangle makes both the areas that the long side and the short side make separately.”',
      citation: 'Baudhāyana Śulba-sūtra 1.12',
    },
  },
  {
    id: 'altar-geometry',
    title: 'Circling the Square',
    deva: 'वर्ग-वृत्त-समीकरणम्',
    epithet: 'Two altars, one area',
    era: 'c. 800–500 BCE',
    tldr: 'How do you turn a square into a circle that covers just as much ground? Baudhāyana needs a peg, a rope and one sentence. The result is right to within two per cent.',
    narrative: [
      'Round and square hearths were to have the same area. So one had to be turned into the other.',
      'The rope is first pulled to the corner, then swung to the side, and a third of what sticks out is kept.',
    ],
    theMath: [
      {
        heading: 'Checking the rope',
        body: [
          'Let the side of the square be 2. Its area is 4. Half the side is 1, and from the middle to the corner it is √2 = 1.4142.',
          'So 0.4142 sticks out. A third of that is 0.1381. The rope is 1 + 0.1381 = 1.1381 long.',
          'Area of the circle: π × 1.1381² = 4.069 instead of 4. That is 1.7 per cent too much. If one took it to be exact, π would have to be 3.088.',
        ],
        figure: 'altarSquareCircle',
      },
    ],
    source: {
      text: 'caturaśraṃ maṇḍalaṃ cikīrṣann akṣṇayārdhaṃ madhyāt prācīm abhyapātayet | yad atiśiṣyate tasya saha tṛtīyena maṇḍalaṃ parilikhet',
      trans: '“Whoever wishes to make a square into a circle should let half the diagonal fall from the centre toward the east. Together with a third of what is left over, let him draw the circle.”',
      citation: 'Baudhāyana Śulba-sūtra 1.58 (2.9 in another count)',
    },
  },
  {
    id: 'pingala',
    title: 'Piṅgala',
    deva: 'पिङ्गलः',
    epithet: 'The one who counted rhythms',
    era: 'c. 3rd–2nd c. BCE',
    tldr: 'How many rhythms can be made from short and long syllables? Piṅgala put them all in a row and numbered them. From this simple question came a triangle, a series and a way of counting with only two signs.',
    narrative: [
      'Piṅgala’s Chandaḥ-sūtra is about the metres of Sanskrit verse. In its last chapter a book about poetry turns into a book about numbers.',
      'Later teachers, above all Virahāṅka and Halāyudha, unfolded what he had only hinted at.',
    ],
    theMath: [
      {
        heading: 'What does pattern number 13 look like?',
        body: [
          'Take lines of four syllables. There are sixteen of them. We want the thirteenth, without writing out the other twelve. The rule: if the number is even, halve it and write a short one. If it is odd, add one, halve it, and write a long one.',
          '13 is odd: long, and (13+1)/2 = 7. 7 is odd: long, and 4 remains. 4 is even: short, 2 remains. 2 is even: short.',
          'So number 13 is long, long, short, short. A computer writes 12, one less than 13, as 1100. Read it backwards, with 0 for long and 1 for short, and it is the same pattern!',
        ],
      },
      {
        heading: 'Mount Meru',
        body: [
          'How many lines of four syllables have no long one? 1. Exactly one? 4. Two? 6. Three? 4. All four? 1.',
          'Write 1 4 6 4 1 below 1 3 3 1 and 1 2 1, and every number is the sum of the two above it. Halāyudha describes it as boxes piled up to a peak.',
        ],
        figure: 'meruTriangle',
      },
      {
        heading: 'Beats instead of syllables',
        body: [
          'A short syllable takes one beat, a long one takes two. How many patterns fill five beats? The last syllable is either short, and four beats come before it, or long, and three do.',
          'So the number for five is the number for four plus the number for three: 5 + 3 = 8. And on it goes: 1, 2, 3, 5, 8, 13. Drummers know this from practice.',
        ],
      },
    ],
    source: {
      text: 'dvir ardhe | rūpe śūnyam | dviḥ śūnye | tāvad ardhe tad guṇitam',
      trans: '“When halved: two. When one is taken away: śūnya. At śūnya, twice. At the half, as many times itself.” That is the whole recipe for 2 × 2 × 2 … Six syllables: 64 patterns.',
      citation: 'Chandaḥ-sūtra 8.28–31',
    },
  },
  {
    id: 'aryabhata',
    title: 'Āryabhaṭa',
    deva: 'आर्यभटः',
    epithet: 'The one who set the earth turning',
    era: '476 – c. 550 CE',
    tldr: 'At twenty-three he wrote 121 verses. In them are π as 3.1416, a table of sines, eclipses as shadows, and the thought that it is not the stars that turn but we.',
    narrative: [
      'The Āryabhaṭīya of 499 is a thin book with an enormous content: arithmetic, time and the sky in 121 verses.',
      'Its boldest idea is the turning earth, explained with a boat on a river.',
    ],
    theMath: [
      {
        heading: 'π in a verse',
        body: [
          '“Add four to a hundred, multiply by eight, add sixty-two thousand. That is roughly the circumference of a circle whose diameter is twenty thousand.”',
          '(100 + 4) × 8 + 62,000 = 62,832. Divide by 20,000 and you get 3.1416.',
          'The true value begins 3.14159. The finest word in the verse is āsanna, “close to it”. He knew that he had not reached the end. In China Liu Hui had come to the same value in the third century.',
        ],
      },
      {
        heading: 'Half a bowstring',
        body: [
          'Draw an arc, like a bow. The straight line between its ends is the string, jyā. Āryabhaṭa works with half the string, and that is precisely our sine.',
          'He gives 24 steps of 3¾ degrees each, and packs all the differences into a single verse. From these an astronomer could work out where a planet stands.',
        ],
        figure: 'sineTable',
      },
    ],
    source: {
      text: 'anulomagatir nausthaḥ paśyaty acalaṃ vilomagaṃ yadvat | acalāni bhāni tadvat samapaścimagāni laṅkāyām',
      trans: '“As a man in a boat moving forward sees what stands still going backward, just so the fixed stars are seen at Laṅkā going straight to the west.”',
      citation: 'Āryabhaṭīya, Golapāda 9',
    },
  },
  {
    id: 'brahmagupta',
    title: 'Brahmagupta',
    deva: 'ब्रह्मगुप्तः',
    epithet: 'The one who counted with nothing',
    era: '598 – c. 668 CE',
    tldr: 'A fortune, a debt and nothing: with these three words he wrote down, in 628, the first rules we know for zero and minus numbers.',
    narrative: [
      'In the eighteenth chapter of his great book he sets out how fortunes, debts and śūnya are to be added, subtracted and multiplied.',
      'He also found the area of a four-sided figure in a circle, and a way of building new solutions of an equation out of old ones.',
    ],
    theMath: [
      {
        heading: 'His rules in our signs',
        body: [
          'Fortune plus fortune is fortune: 3 + 2 = 5. Debt plus debt is debt: (−3) + (−2) = −5. Equal fortune and debt make śūnya: 4 + (−4) = 0.',
          'Debt times debt is fortune: (−3) × (−2) = 6. Anything times śūnya is śūnya.',
          'Only in division does he stumble: he makes 0 ÷ 0 equal to 0. Five hundred years later Bhāskara said that a number divided by zero is endless. People went on struggling with this question for a long time.',
        ],
      },
      {
        heading: 'Four sides, one circle',
        body: [
          'A field has four corners that all lie on one circle. How large is it? Add up the sides and halve the sum. That is s.',
          'Area = √[(s−a)(s−b)(s−c)(s−d)]. With the sides 3, 4, 5 and 6 we get s = 9, and √(6·5·4·3) = √360, which is almost 19.',
          'Let one side shrink to nothing, and it becomes the formula for a triangle that bears Heron’s name. Brahmagupta does not say in so many words that the corners must lie on a circle. Without that the rule is wrong.',
        ],
        figure: 'cyclicQuad',
      },
    ],
    source: {
      text: 'dhanayor dhanam ṛṇam ṛṇayor dhanarṇayor antaraṃ samaikyaṃ kham',
      trans: '“Of two fortunes the sum is a fortune, of two debts a debt. Of a fortune and a debt it is the difference. If they are equal, it is nothing.”',
      citation: 'Brāhma-sphuṭa-siddhānta 18.30',
    },
  },
  {
    id: 'bhaskara',
    title: 'Bhāskara II',
    deva: 'भास्कराचार्यः',
    epithet: 'The teacher who told sums as stories',
    era: '1114 – c. 1185 CE',
    tldr: 'In his Līlāvatī the bees swarm and the peacocks pounce, and by the end you have learnt arithmetic. In his other books he solves equations that Europe was still puzzling over five hundred years later.',
    narrative: [
      'Bhāskara put six hundred years of Indian mathematics in order and told it so well that it was read for centuries.',
      'The great work of 1150 has four parts: Līlāvatī, Bījagaṇita, and two books about the sky.',
    ],
    theMath: [
      {
        heading: 'Checking the bees',
        body: [
          'Let the swarm have n bees. √(n/2) are on the jasmine, 8n/9 have gone elsewhere, and one pair is left over.',
          'So √(n/2) + 8n/9 + 2 = n. That means the root and the pair together make just one ninth of the swarm.',
          'With n = 72: √36 = 6, and 6 + 2 = 8, and 72 ÷ 9 = 8. It fits!',
        ],
      },
      {
        heading: 'The pulveriser',
        body: [
          'A number leaves 6 when divided by 15, and 3 when divided by 11. What is the smallest such number?',
          'The method is called kuṭṭaka, “the pulveriser”. The two numbers are divided into each other again and again until only crumbs remain. Then one climbs back up. Āryabhaṭa already knew it, and Bhāskara explains it at length. Try it step by step.',
        ],
        figure: 'kuttakaLadder',
      },
    ],
    source: {
      text: 'alikuladalamūlaṃ mālatīṃ yātam aṣṭau nikhilanavamabhāgāś cālinī bhṛṅgam ekam | niśi parimalalubdhaṃ padmamadhye niruddhaṃ pratiraṇati raṇantaṃ brūhi kānte ’lisaṃkhyām',
      trans: '“The root of half a swarm of bees has gone to the jasmine, and eight ninths of the whole as well. One bee answers her mate, who hums, caught at night inside the lotus whose scent had lured him. Tell me, dear one, how many bees there are.”',
      citation: 'Līlāvatī, on roots',
    },
    interactive: 'kuttaka',
  },
  {
    id: 'kerala',
    title: 'Mādhava & the Kerala School',
    deva: 'माधव · केरल-गणित-सम्प्रदायः',
    epithet: 'An infinite series for π, two centuries before Leibniz',
    era: '14th–16th c. CE',
    tldr: 'The exact infinite series for π that Europe would credit to Leibniz — derived, proved, and numerically refined in Kerala two hundred years earlier.',
    narrative: [
      'Mādhava of Saṅgamagrāma (c. 1340–1425) and the lineage of mathematicians who followed him — Parameśvara, Nīlakaṇṭha, and Jyeṣṭhadeva, who wrote it all up in the 1530 Yuktibhāṣā — derived infinite-series expansions for sine, cosine, and the arctangent function. Set tan θ = 1 in the arctangent series and it collapses to a beautifully simple formula for π.',
      'The series converges slowly — reaching a good approximation from raw partial sums alone takes a great many terms. What is remarkable is that Mādhava did not stop there: the Yuktibhāṣā works out correction terms for the tail of the series, converting a slow trickle of digits into a fast, controlled approximation. The Yuktibhāṣā is also unusual in its form: it sets out the reasoning in Malayalam prose, where most of the school’s works are in Sanskrit verse.',
    ],
    theMath: [
      {
        heading: 'The series',
        body: [
          'π/4 = 1 − 1/3 + 1/5 − 1/7 + 1/9 − 1/11 + …',
          'Multiply both sides by 4 and the partial sums should approach π = 3.14159265… Watch how slowly, term by term, below.',
        ],
        figure: 'madhavaSeries',
      },
    ],
    source: {
      text: 'vyāse vāridhi-nihate rūpahṛte vyāsa-sāgarābdhihate | rūpādi-viṣama-saṅkhyā-bhaktam ṛṇaṃ svaṃ pṛthak kramāt kuryāt ||',
      trans: '"Multiply the diameter by four and divide by one; then multiply the diameter by four and divide successively by the odd numbers three, five, seven…, alternately subtracting and adding, to get a close approximation to the circumference."',
      citation: 'Attributed to Mādhava, preserved in Śaṅkara Vāriyar’s Yuktidīpikā, a commentary on the Tantrasaṅgraha',
    },
    interactive: 'madhava',
  },
];
