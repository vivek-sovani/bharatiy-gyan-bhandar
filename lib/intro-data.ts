// "The Living Tree" — the narrative introduction to the knowledge tree.
// Original synthesis written as source material for Bhāratīya Jñāna Bhaṇḍāra.
// Editorial "Map note" lines from the source essay are intentionally omitted —
// only reader-facing prose ships here. Paragraph strings may carry inline
// <strong>/<em> markup and are rendered with dangerouslySetInnerHTML.

export type IntroSection = {
  id: string;
  number: string;
  tabLabel: string;
  title: string;
  paragraphs: string[];
  pullQuote?: string;
};

export type IntroThread = { label: string; text: string };

export type IntroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  note: string;
  lede: string[];
  sections: IntroSection[];
  conclusion: {
    title: string;
    intro: string;
    threads: IntroThread[];
  };
  closing: string;
  // Bridge line that leads from the essay's close into the "How to explore" guide.
  guideBridge: string;
  guideEyebrow: string;
};

export const INTRO: IntroContent = {
  eyebrow: 'The introduction',
  title: 'The Living Tree',
  subtitle: 'How Indian knowledge grew, from the Vedas to our own time',
  note: 'Written for Bhāratīya Jñāna Bhaṇḍāra. Dates follow scholarly estimates, and many of them are still debated.',

  lede: [
    'A library can show you <em>what</em> a civilisation knew. It is harder to show <em>how</em> it came to know it. The most interesting part is that nobody planned any of this. No committee ever sat down to design Āyurveda, grammar, algebra or the philosophy of the self. One thing grew out of another, and often it began with a small, practical problem that somebody had to solve. The same curiosity ran on through the centuries, and every so often it put out a branch that the generation before could not have imagined.',
    'This is the story of those branches. Once you have read it, the catalogue below will no longer look like a list of unfamiliar Sanskrit titles. You will hear it as a conversation that has gone on for three thousand years: with the universe, with other people, and with oneself.',
  ],

  sections: [
    {
      id: 'wonder',
      number: '1',
      tabLabel: 'It began with wonder',
      title: 'It began with wonder',
      paragraphs: [
        'The oldest layer is the <strong>Ṛgveda</strong>. Much of it reads like the notebook of people who could not stop looking at the sky. Dawn (<em>Uṣas</em>) comes, and somebody has to say what she looks like. Fire (<em>Agni</em>) cooks what is raw and carries the offering upward, so the very first hymn is his. And one hymn, the <em>Nāsadīya Sūkta</em>, asks how the universe began. Then it says something astonishing: perhaps nobody knows. The gods came later. Perhaps even <em>he</em> who watches from the highest heaven does not know.',
        'The whole tradition carries this habit in it: <strong>to keep a question open instead of closing it in a hurry.</strong> The hymns do ask for rain, cattle and long life. But beside the asking there is a wish to <em>understand</em>, and to find words for those great forces so exact that people would want to say them again and again.',
        'The other three Vedas put the same hymns and the same impulse to different uses. The <strong>Yajurveda</strong> is the working handbook of the ritual: what to say, what to do, and in what order. The <strong>Sāmaveda</strong> sets the verses to melody, and its chant is among the oldest living traditions of singing in the world. The <strong>Atharvaveda</strong> comes closer to the household. It has remedies for fever, charms against fear, and blessings for a marriage. Āyurveda later looked back to it as its source.',
      ],
      pullQuote: 'Four Vedas, four uses: knowing, doing, singing and healing.',
    },
    {
      id: 'branching',
      number: '2',
      tabLabel: 'The first branches',
      title: 'How guarding a text gave birth to sciences',
      paragraphs: [
        'The Veda was <strong>oral.</strong> It had to pass from teacher to pupil, century after century, without losing a syllable, because a mantra wrongly spoken was thought to be useless and even dangerous. Think what that means. <em>How do you carry so large a text through a thousand years, without error and without writing it down?</em>',
        'The search for an answer set off a whole chain of discoveries. Six disciplines grew up to guard the Veda. They are called the <strong>Vedāṅgas</strong>, its limbs. To keep the sounds right came phonetics (<strong>Śikṣā</strong>), which describes exactly where in the mouth each sound is made. For the ritual came <strong>Kalpa</strong>, and with it the <strong>Śulba-sūtras</strong>, whose rules for building altars include the relation we know as Pythagoras’ theorem. For the language came grammar (<strong>Vyākaraṇa</strong>), and in it Pāṇini’s <em>Aṣṭādhyāyī</em>, which derives the whole of Sanskrit from about four thousand short rules. <strong>Nirukta</strong> explained difficult words. <strong>Chandas</strong> studied metre, and by counting long and short syllables it arrived at patterns we now know from binary numbers and from the Fibonacci sequence. And <strong>Jyotiṣa</strong> watched the sky to find the right day for the ritual. The calendar grew out of that.',
        'So <strong>several of India’s sciences began in the service of ritual and later went their own way.</strong> Geometry began with laying bricks for an altar, astronomy with fixing the time of a rite, and the study of language with the wish to say a prayer correctly. Practical work and deep thought lived side by side, and so the knowledge stayed close to life.',
      ],
      pullQuote: 'They wanted to protect a text. On the way they found phonetics, geometry and grammar.',
    },
    {
      id: 'inward',
      number: '3',
      tabLabel: 'The inward turn',
      title: 'From the altar to the self',
      paragraphs: [
        'Around the middle of the first millennium BCE the conversation took a new direction. The <strong>Upaniṣads</strong> come at the end of the Veda, and so they are also called <em>Vedānta</em>. The word is usually explained as “sitting down near” a teacher. Here people still talk about the fire on the altar, but more and more they ask about the one who lights it.',
        'The aim moves from prosperity to <strong>liberation</strong> (<em>mokṣa</em>). People used to ask, “How do I perform the sacrifice?” Now they ask, “Who is it that performs it?” <em>Who am I, without my name and my body? If everything changes, what stays?</em> One answer returns again and again: <em>tat tvam asi</em>, “you are that.” The innermost self (<em>ātman</em>) and the ultimate reality (<em>brahman</em>) are one. Few cultures have dared to say anything so bold.',
        'The manner is just as important. The Upaniṣads are full of <strong>conversations</strong>: a son and his father, a king and a sage. A woman, Gārgī, questions Yājñavalkya so persistently that he warns her: ask no further, or your head will fall off. Later she stands up in the same assembly and questions him again. Knowledge here has to be earned by asking. That habit of arguing with care will drive much of what comes next.',
      ],
      pullQuote: 'Knowledge here has to be earned by asking.',
    },
    {
      id: 'classical',
      number: '4',
      tabLabel: 'Thinking in order',
      title: 'When thinking became a discipline',
      paragraphs: [
        'The Upaniṣads ask great questions, but they do not answer them in any fixed order. In the centuries just before and after the beginning of the Common Era, thinkers set about working through them step by step. Out of this came the six <strong>āstika darśanas</strong>. A <em>darśana</em> is a way of seeing, and together the six are like the departments of an old university.',
        '<strong>Nyāya</strong> asks what counts as true knowledge and how anything can be proved. <strong>Vaiśeṣika</strong> sorts out what the world is made of, and says matter consists of indivisible atoms (<em>aṇu</em>). <strong>Sāṅkhya</strong> counts up reality and finds two roots: consciousness (<em>puruṣa</em>) and nature (<em>prakṛti</em>). <strong>Yoga</strong> takes the map of Sāṅkhya and actually walks the road. <strong>Mīmāṃsā</strong> works out how a text should be interpreted, and its rules were later used in Indian law. <strong>Vedānta</strong> returns to the Upaniṣads’ question about the self, and its schools still disagree about the answer.',
        'What drove all this was <strong>open debate</strong> (<em>śāstrārtha</em>). Rival schools met and argued before an audience, and the loser was expected to admit defeat. A loud voice does not win such a debate. You need clear definitions, rules of evidence, and an explanation of how people come to be mistaken. That is how India came to have one of the world’s great traditions of logic. Its spiritual thinkers were willing to be questioned.',
      ],
      pullQuote: 'Six schools, one debating hall. Disagreement was how the work got done.',
    },
    {
      id: 'dissenters',
      number: '5',
      tabLabel: 'Those who disagreed',
      title: 'Those who disagreed, and what we owe them',
      paragraphs: [
        'It would not be honest to pretend that everyone spoke with one voice. Beside the six schools stood the <strong>nāstika darśanas</strong>, which did not accept the authority of the Veda. The <strong>Cārvākas</strong> trusted only what the senses show, and laughed at the idea of a next world. The <strong>Buddhists</strong> built a vast world of thought, with logicians as sharp as Dignāga and Dharmakīrti. And the <strong>Jains</strong> taught <em>anekāntavāda</em>, many-sidedness: each of us sees only a part, so say what you have to say with a <em>syāt</em>, “from one point of view.”',
        'We need not hide this. We can be proud of it. <strong>The disagreement made everyone better.</strong> Buddhist logic forced Nyāya to become more exact. The Jains and Buddhists helped to make non-violence a value far beyond their own communities. And the Cārvākas kept asking, “Where is your proof?” Some of these quarrels were bitter. Still, for many centuries the opponents went on reading one another and answering one another. A tradition that can do that is alive.',
      ],
      pullQuote: '“Where is your proof?” A tradition that puts up with this question stays alive.',
    },
    {
      id: 'living',
      number: '6',
      tabLabel: 'Knowledge for living',
      title: 'Knowledge comes home',
      paragraphs: [
        'The same care was given to everyday life. The <strong>Upavedas</strong> are practical sciences, and tradition attaches each of them to one of the Vedas. In <strong>Āyurveda</strong>, Caraka and Suśruta wrote about diagnosis, medicines, surgery, and how not to fall ill in the first place. <strong>Dhanurveda</strong> is about archery and war. <strong>Gāndharvaveda</strong> is about music, dance and drama. <strong>Sthāpatyaveda</strong> is about building houses, temples and towns.',
        'The <strong>śāstras</strong> are about living together. <strong>Dharmaśāstra</strong> deals with duty and law, and the best-known names are Manu and Yājñavalkya. Some of its rules, on caste and on women, were challenged later, and rightly so. Kauṭilya’s <strong>Arthaśāstra</strong> explains with a cool head how to run a state, from taxes to spies. <strong>Kāmaśāstra</strong> takes pleasure and companionship seriously as a subject of study. The <strong>Nāṭyaśāstra</strong> and the <strong>Kāvya</strong> poets ask how a play or a poem moves us, and call that flavour <em>rasa</em>.',
        'Behind it all is a simple and far-reaching idea: a human life has four proper aims, the <strong>puruṣārthas</strong>. They are <em>dharma</em> (doing right), <em>artha</em> (livelihood and prosperity), <em>kāma</em> (pleasure and love) and <em>mokṣa</em> (freedom). Money and love have their place here beside duty and liberation. This tradition is often said to turn its back on the world. In fact it thought hard about how to live a <em>whole</em> life.',
      ],
      pullQuote: 'Money and love have their place here, beside duty and liberation.',
    },
    {
      id: 'democratisation',
      number: '7',
      tabLabel: 'Story and song',
      title: 'Wisdom reaches everyone’s lips',
      paragraphs: [
        'So far we have mostly met specialists, and they wrote mostly in Sanskrit. Now the same thoughts began to reach <em>everyone.</em> The two epics, the <strong>Rāmāyaṇa</strong> and the <strong>Mahābhārata</strong>, are called <strong>Itihāsa</strong>. Together with the <strong>Purāṇas</strong> they turned philosophy into stories. A farmer who would never hold an Upaniṣad in his hands could hear its thoughts of an evening, year after year. Within the Mahābhārata is the <strong>Bhagavad-gītā</strong>. It brings together the paths of action, knowledge and devotion, as if three trails led up the same mountain.',
        'Then, from about the sixth century, came <strong>bhakti</strong>. The Āḻvārs and Nāyaṉārs in the Tamil country, the Vārkarīs in Maharashtra and the Sants of the north did something that changed everything: they sang of God <strong>in the language people spoke at home</strong>. And many of them said that the door is open to all, whatever their caste, man or woman, learned or not. In Maharashtra <strong>Jñāneśvar</strong> brought the Gītā from Sanskrit into Marathi, so that his neighbours could understand it too. <strong>Nāmdev</strong>, <strong>Janābāī</strong> and <strong>Tukārām</strong> put the deepest thoughts into songs you can sing while grinding grain.',
        'The door did not open by itself. Those who held the knowledge often guarded it, and the sants met with scorn and resistance. But over two thousand years the circle kept widening, from the priest to the philosopher, then to the storyteller’s listeners, and at last to a woman at the grindstone, making her own songs in her own language.',
      ],
      pullQuote: 'From Sanskrit to the language of home, and from a few to everyone.',
    },
    {
      id: 'golden',
      number: '8',
      tabLabel: 'Numbers, and new readers',
      title: 'An age of numbers, and those who read it all again',
      paragraphs: [
        'Two more branches, and the picture is complete. In the classical and early medieval centuries <strong>mathematics and astronomy</strong> flourished. Āryabhaṭa said that the earth turns on its axis. Brahmagupta gave rules for reckoning with zero and with negative numbers. Bhāskara worked with quantities that grow endlessly small. And in Kerala, more than two centuries before Newton, <strong>Mādhava and his pupils</strong> found infinite series for the circle and for the sine. The way of writing numbers with ten digits, zero among them, travelled from India to the Arab world and on to Europe. Today almost everyone on earth uses it, every day.',
        'Under colonial rule and after it came those who <strong>read everything again</strong>: Rammohan Roy, Vivekananda, Tagore, Aurobindo, Gandhi, Ambedkar and Krishnamurti. They asked what still helps people to live, and what does harm and has to go. They did not agree with one another. Some of them left the old house altogether. But they too belong to this conversation. <strong>The tree is still growing.</strong>',
      ],
      pullQuote: 'Even those who read it all again, and disagreed, are part of the conversation.',
    },
  ],

  conclusion: {
    title: 'What we can take with us',
    intro: 'If you remember only four things, let them be these.',
    threads: [
      {
        label: 'One: knowledge stayed close to life.',
        text: 'Geometry served the altar, medicine the body, and law the village. Even the loftiest philosophy was meant to be <em>practised</em>. Believing it was not enough.',
      },
      {
        label: 'Two: it grew by argument.',
        text: 'Gārgī asked her questions, the schools debated in public, and the Cārvākas denied the next world. The library is so large because nobody had the last word.',
      },
      {
        label: 'Three: the door opened wider and wider.',
        text: 'The road from the priest’s Sanskrit to the song of an unlettered saint was long, and there was resistance on the way. The sants opened that door from within, and others after them pushed it wider.',
      },
      {
        label: 'Four: it kept the whole person in view.',
        text: 'Prosperity, pleasure, duty and freedom each had books of their own. The aim was a full life in which each has its place.',
      },
    ],
  },

  closing: 'This library is an invitation. It is not a museum of something finished. People asked the largest questions they could, were not content with easy answers, and handed the conversation on. Now it has reached us.',

  guideBridge: 'The reading paths below take you through the texts in order. Here is what else there is to see along the way.',
  guideEyebrow: 'Beyond the reading path',
};
