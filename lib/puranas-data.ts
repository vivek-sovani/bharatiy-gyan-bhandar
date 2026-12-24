export type PuranaConcept = {
  name: string;
  deva: string;
  desc: string;
};

export type PuranaText = {
  name: string;
  verses: string;
  desc: string;
};

export type PuranaVerse = {
  deva: string;
  translit: string;
  trans: string;
  cite: string;
};

export interface PuranaDetails {
  id: string;
  title: string;
  deva: string;
  deity: string;
  guna: string;
  textsList: PuranaText[];
  concepts: PuranaConcept[];
  explanation: string[];
  verse: PuranaVerse;
}

export const PURANAS_DETAILS: Record<string, PuranaDetails> = {
  vaishnava: {
    id: 'vaishnava',
    title: 'Vaiṣṇava Purāṇas',
    deva: 'वैष्णव पुराणानि',
    deity: 'Viṣṇu',
    guna: 'Sattva, brightness (a classification made by Vaiṣṇavas)',
    explanation: [
      'These books don’t want to prove anything, they want one to fall in love. In the Bhāgavata learned men understand less than the cowherd women, and an elephant is saved because he calls out.',
      'Prahlāda, Dhruva, Gajendra, Vāmana and Bali, Sudāmā: most of the stories that grandparents tell have their home here.',
    ],
    concepts: [
      { name: 'Avatāra', deva: 'अवतार', desc: 'God comes down, whenever it’s needed.' },
      { name: 'Līlā', deva: 'लीला', desc: 'Play. God does it out of joy, not because he must.' },
      { name: 'Hearing', deva: 'श्रवण', desc: 'The simplest of the nine kinds of bhakti: to listen.' },
    ],
    textsList: [
      { name: 'Viṣṇu-purāṇa', verses: 'c. 6,000 today, 23,000 by tradition', desc: 'Clear and well-ordered, one of the older ones.' },
      { name: 'Bhāgavata-purāṇa', verses: '18,000', desc: 'Twelve books. The tenth is about Kṛṣṇa.' },
      { name: 'Padma-purāṇa', verses: '55,000', desc: 'Holy places, festivals, Rāma’s story.' },
      { name: 'Nārada-purāṇa', verses: '25,000', desc: 'Bhakti, festivals, and contents of all the others.' },
      { name: 'Garuḍa-purāṇa', verses: '19,000', desc: 'Known for the journey after death. It also has medicine and gems.' },
      { name: 'Varāha-purāṇa', verses: '24,000', desc: 'The boar lifts up the earth. Praise of Mathurā.' },
    ],
    verse: {
      deva: 'स वै पुंसां परो धर्मो यतो भक्तिरधोक्षजे ।\nअहैतुक्यप्रतिहता ययात्मा सम्प्रसीदति ॥',
      translit: 'sa vai puṃsāṃ paro dharmo yato bhaktiradhokṣaje |\nahaitukyapratihatā yayātmā samprasīdati ||',
      trans: 'That is the highest dharma from which love of God grows, love without a purpose and without a break, by which the heart grows quite still.',
      cite: 'Bhāgavata Purāṇa · 1.2.6',
    },
  },
  brahma: {
    id: 'brahma',
    title: 'Brāhma Purāṇas',
    deva: 'ब्राह्म पुराणानि',
    deity: 'Brahmā, the Goddess, the Sun',
    guna: 'Rajas, energy (a later classification)',
    explanation: [
      'When someone recites the “Saptaśatī” during Navarātri, they’re reading seven hundred verses from a Purāṇa. Perhaps the oldest great text in which the Goddess is the highest reality herself.',
      'The six books are very different. In the Mārkaṇḍeya clever birds answer the questions the Mahābhārata has left open. The Bhaviṣya, the book “of the future”, was still being added to in modern times.',
    ],
    concepts: [
      { name: 'Śakti', deva: 'शक्ति', desc: 'Power, and the goddess who is that power.' },
      { name: 'Five topics', deva: 'पञ्चलक्षण', desc: 'Creation, re-creation, families of gods and sages, ages of Manu, dynasties.' },
      { name: 'Added to', deva: 'संवर्धन', desc: 'Purāṇas grew. Each age wrote something in.' },
    ],
    textsList: [
      { name: 'Mārkaṇḍeya-purāṇa', verses: '9,000', desc: 'Contains the Devī-māhātmya.' },
      { name: 'Brahmāṇḍa-purāṇa', verses: '12,000', desc: 'Contains the Lalitā-sahasranāma.' },
      { name: 'Brahma-purāṇa', verses: '10,000', desc: 'Holy places, among them the Godāvarī.' },
      { name: 'Brahmavaivarta-purāṇa', verses: '18,000', desc: 'Rādhā and Kṛṣṇa, Gaṇeśa.' },
      { name: 'Bhaviṣya-purāṇa', verses: '14,500', desc: 'Sun worship, festivals. With very late additions.' },
      { name: 'Vāmana-purāṇa', verses: '10,000', desc: 'The dwarf, Śiva and Pārvatī, Kurukṣetra.' },
    ],
    verse: {
      deva: 'सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके ।\nशरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥',
      translit: 'sarvamaṅgalamāṅgalye śive sarvārthasādhike |\nśaraṇye tryambake gauri nārāyaṇi namo\'stu te ||',
      trans: 'You who are the blessing in every blessing, who grant every wish, our shelter, three-eyed Gaurī: Nārāyaṇī, I bow to you.',
      cite: 'Devī Māhātmya · 11.10 (Mārkaṇḍeya Purāṇa)',
    },
  },
  shaiva: {
    id: 'shaiva',
    title: 'Śaiva Purāṇas',
    deva: 'शैव पुराणानि',
    deity: 'Śiva',
    guna: 'Tamas, darkness (so say the Vaiṣṇavas. Śaivas see it differently)',
    explanation: [
      'How does one tell of something without form? With a pillar whose top and bottom even gods can’t find. From this story come the liṅga, Mahāśivarātri and the twelve jyotirliṅgas.',
      'Beside it there’s much for home use: Pārvatī’s stubborn love, the birth of Kārttikeya, Gaṇeśa’s new head. And in the Skanda-purāṇa one place after another, from Kedārnāth to Rāmeśvaram.',
    ],
    concepts: [
      { name: 'Liṅga', deva: 'लिङ्ग', desc: 'A sign for what has no form.' },
      { name: 'Ardhanārīśvara', deva: 'अर्धनारीश्वर', desc: 'Half Śiva, half Pārvatī. Neither is whole without the other.' },
      { name: 'Tīrtha', deva: 'तीर्थ', desc: 'A ford, a place where one gets across more easily.' },
    ],
    textsList: [
      { name: 'Śiva-purāṇa', verses: '24,000', desc: 'The great book of Śiva stories. Some lists name the Vāyu-purāṇa in its place.' },
      { name: 'Liṅga-purāṇa', verses: '11,000', desc: 'The pillar of light.' },
      { name: 'Skanda-purāṇa', verses: '81,000', desc: 'The largest. Many books about holy places.' },
      { name: 'Matsya-purāṇa', verses: '14,000', desc: 'The fish and the flood. Also how to build temples and images.' },
      { name: 'Kūrma-purāṇa', verses: '17,000', desc: 'The tortoise. With the Īśvara-gītā.' },
      { name: 'Agni-purāṇa', verses: '15,000', desc: 'Almost an encyclopaedia: poetics, medicine, weapons, grammar.' },
    ],
    verse: {
      deva: 'नमः शिवाय शान्ताय कारणत्रयहेतवे ।\nनिवेदयामि चात्मानं त्वं गतिः परमेश्वर ॥',
      translit: 'namaḥ śivāya śāntāya kāraṇatrayahetave |\nnivedayāmi cātmānaṃ tvaṃ gatiḥ parameśvara ||',
      trans: 'I bow to Śiva, the peaceful one, the cause of the three causes. I give myself to you. You, highest Lord, are my refuge.',
      cite: 'Traditional prayer to Śiva, also in the Kālikā Purāṇa',
    },
  }
};
