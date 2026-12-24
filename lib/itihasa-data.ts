export type ItihasaConcept = {
  name: string;
  deva: string;
  desc: string;
};

export type ItihasaChapter = {
  name: string;
  desc: string;
};

export type ItihasaVerse = {
  deva: string;
  translit: string;
  trans: string;
  cite: string;
};

export interface ItihasaDetails {
  id: string;
  title: string;
  deva: string;
  author: string;
  verses: string;
  structure: string;
  message: string;
  chapters: ItihasaChapter[];
  concepts: ItihasaConcept[];
  explanation: string[];
  verse: ItihasaVerse;
}

export const ITIHASA_DETAILS: Record<string, ItihasaDetails> = {
  ramayana: {
    id: 'ramayana',
    title: 'Rāmāyaṇa',
    deva: 'रामायण',
    author: 'Vālmīki, the “first poet”',
    verses: 'About 24,000 verses',
    structure: '7 kāṇḍas',
    message: 'To do what’s right, even when it hurts',
    explanation: [
      'Vālmīki sees a hunter kill a bird, and his grief turns into a verse. So begins, tradition says, not only this story but poetry itself: śoka became śloka.',
      'No two regions tell it alike. Kampaṉ in Tamil, Kṛttivāsa in Bengali, Eknāth in Marathi, Tulsīdās in Avadhī. In Thailand kings are called Rāma. And women at the grindstone sing about what Sītā felt.',
    ],
    concepts: [
      { name: 'Maryādā', deva: 'मर्यादा', desc: 'Knowing one’s limits and keeping to them.' },
      { name: 'A word given', deva: 'सत्यवचन', desc: 'Daśaratha’s promise sets everything in motion.' },
      { name: 'Vānaras', deva: 'वानर', desc: 'Those who are least expected help the most.' },
    ],
    chapters: [
      { name: 'Bāla-kāṇḍa', desc: 'Childhood, Viśvāmitra, Śiva’s bow, the wedding.' },
      { name: 'Ayodhyā-kāṇḍa', desc: 'Two boons, exile, and Bharata’s sandals.' },
      { name: 'Araṇya-kāṇḍa', desc: 'In the forest. The golden deer.' },
      { name: 'Kiṣkindhā-kāṇḍa', desc: 'Hanumān, Sugrīva, and the death of Vālī.' },
      { name: 'Sundara-kāṇḍa', desc: 'Hanumān’s leap. Many read only this book, again and again.' },
      { name: 'Yuddha-kāṇḍa', desc: 'The bridge, the war, the return.' },
      { name: 'Uttara-kāṇḍa', desc: 'Sītā is sent away. Researchers consider it a later part.' },
    ],
    verse: {
      deva: 'तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् ।\nनारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम् ॥',
      translit: 'tapaḥsvādhyāyanirataṃ tapasvī vāgvidāṃ varam |\nnāradaṃ paripapraccha vālmīkirmunipuṅgavam ||',
      trans: 'The ascetic Vālmīki asked Nārada, who is devoted to austerity and study and is the best of all who know speech.',
      cite: 'Rāmāyaṇa · Bāla Kāṇḍa 1.1',
    },
  },
  mahabharata: {
    id: 'mahabharata',
    title: 'Mahābhārata',
    deva: 'महाभारत',
    author: 'Kṛṣṇa Dvaipāyana Vyāsa',
    verses: 'About 100,000 verses. The critical edition has about 74,000',
    structure: '18 parvas, plus the Harivaṃśa',
    message: 'Dharma is subtle',
    explanation: [
      'Here nobody is only good. Yudhiṣṭhira gambles, Bhīṣma stays silent, Karṇa is loyal to the wrong man, Kṛṣṇa bends the rules. That’s why one can read the book again at every age.',
      '“What is here may be found elsewhere. What isn’t here is nowhere.” The book says that about itself. It contains the Bhagavad-gītā, Nala and Damayantī, Sāvitrī, and Bhīṣma’s long teachings on government.',
    ],
    concepts: [
      { name: 'Dharma is subtle', deva: 'सूक्ष्म धर्म', desc: 'What’s right can’t always be looked up.' },
      { name: 'Dice', deva: 'द्यूत', desc: 'Chance, skill, addiction, and a king who can’t stop.' },
      { name: 'Non-cruelty', deva: 'आनृशंस्य', desc: 'Not to be cruel. For Yudhiṣṭhira the highest dharma.' },
    ],
    chapters: [
      { name: 'Ādi- and Sabhā-parva', desc: 'How it all begins, up to the game of dice.' },
      { name: 'Vana-parva', desc: 'Twelve years in the forest, full of stories.' },
      { name: 'Udyoga-parva', desc: 'Attempts at peace. Kṛṣṇa as envoy.' },
      { name: 'Bhīṣma-parva', desc: 'The war begins. The Bhagavad-gītā.' },
      { name: 'Droṇa- to Śalya-parva', desc: 'Abhimanyu, Droṇa, Karṇa, Duryodhana.' },
      { name: 'Strī-parva', desc: 'The women on the battlefield.' },
      { name: 'Śānti-parva', desc: 'Bhīṣma teaches Yudhiṣṭhira what a king has to know.' },
    ],
    verse: {
      deva: 'धर्मे चार्थे च कामे च मोक्षे च भरतर्षभ ।\nयदिहास्ति तदन्यत्र यन्नेहास्ति न तत्क्वचित् ॥',
      translit: 'dharme cārthe ca kāme ca mokṣe ca bharatarṣabha |\nyadihāsti tadanyatra yannehāsti na tatkvacit ||',
      trans: 'On dharma, artha, kāma and mokṣa, best of the Bharatas: what is here may be found elsewhere. What isn’t here is nowhere.',
      cite: 'Mahābhārata · Ādi Parva 56.33 (critical edition)',
    },
  }
};
