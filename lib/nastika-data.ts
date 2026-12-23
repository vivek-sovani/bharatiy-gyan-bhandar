export type NastikaConcept = {
  name: string;
  deva: string;
  desc: string;
};

export type NastikaSchool = {
  name: string;
  desc: string;
};

export type NastikaVerse = {
  deva: string;
  translit: string;
  trans: string;
  cite: string;
};

export interface NastikaDetails {
  id: string;
  title: string;
  deva: string;
  founder: string;
  texts: string;
  epistemology: string;
  metaphysics: string;
  schools: NastikaSchool[];
  concepts: NastikaConcept[];
  explanation: string[];
  verse: NastikaVerse;
}

export const NASTIKA_DETAILS: Record<string, NastikaDetails> = {
  carvaka: {
    id: 'carvaka',
    title: 'Cārvāka',
    deva: 'चार्वाक',
    founder: 'Bṛhaspati (legendary)',
    texts: 'Bṛhaspati-sūtras, preserved only in quotations',
    epistemology: 'Perception. Some also accepted everyday inference',
    metaphysics: 'Earth, water, fire, air. Nothing more',
    explanation: [
      'The Cārvāka asks for proof. Nobody has come back from heaven, nobody has seen a soul without a body. So why pay for ceremonies?',
      'Our picture of them is coloured by their opponents. They like to quote the line about borrowing money and drinking ghee. The surviving fragments show something more serious: people who thought hard about what can be known at all.',
    ],
    concepts: [
      { name: 'Thinking body', deva: 'देहात्मवाद', desc: 'Consciousness arises in the body as redness arises in pān.' },
      { name: 'Four elements', deva: 'भूतचतुष्टय', desc: 'Earth, water, fire, air. Ether can’t be seen, so they leave it out.' },
      { name: 'Doubt about inference', deva: 'अनुमानखण्डन', desc: 'How do you know that it is always so?' },
    ],
    schools: [
      { name: 'The strict ones', desc: 'Only perception counts.' },
      { name: 'The moderate ones', desc: 'Inference too, but only about things in this world.' },
    ],
    verse: {
      deva: 'यावज्जीवं सुखं जीवेन्नास्ति मृत्योरगोचरः ।\nभस्मीभूतस्य देहस्य पुनरागमनं कुतः ॥',
      translit: 'yāvaj jīvaṃ sukhaṃ jīven nāsti mṛtyor agocaraḥ |\nbhasmībhūtasya dehasya punar āgamanaṃ kutaḥ ||',
      trans: 'As long as you live, live happily. Nothing is beyond the reach of death. When the body has become ashes, how should it come back?',
      cite: 'Quoted in Sarva-darśana-saṅgraha 1',
    },
  },
  bauddha: {
    id: 'bauddha',
    title: 'Bauddha',
    deva: 'बौद्ध',
    founder: 'Siddhārtha Gautama, the Buddha',
    texts: 'Tipiṭaka, later the Mahāyāna sūtras',
    epistemology: 'Two: perception and inference (after Dignāga)',
    metaphysics: 'No lasting self. Everything arises from conditions and passes',
    explanation: [
      'We suffer because we cling to things that flow. Whoever sees that clearly, lives decently and trains the mind can let go. That is the eightfold path, neither luxury nor self-torment.',
      'From this simple beginning grew schools that argued passionately with each other: about whether things exist when nobody is looking, and whether anything has an essence of its own at all.',
    ],
    concepts: [
      { name: 'Dependent arising', deva: 'प्रतीत्यसमुत्पाद', desc: 'This is, because that is. When that ends, this ends too.' },
      { name: 'Not-self', deva: 'अनात्मन्', desc: 'There is no owner to be found in body or mind.' },
      { name: 'Middle way', deva: 'मध्यमा प्रतिपद्', desc: 'Not everything, not nothing. A string neither too tight nor too slack.' },
    ],
    schools: [
      { name: 'Vaibhāṣika', desc: 'Things outside exist, and we perceive them directly.' },
      { name: 'Sautrāntika', desc: 'They exist, but we only infer them.' },
      { name: 'Yogācāra', desc: 'What we experience is mind.' },
      { name: 'Mādhyamaka', desc: 'Nothing has an essence of its own, emptiness included.' },
    ],
    verse: {
      deva: 'ये धर्मा हेतुप्रभवा हेतुं तेषां तथागतो ह्यवदत् ।\nतेषां च यो निरोधो एवंवादी महाश्रमणः ॥',
      translit: 'ye dharmā hetuprabhavā hetuṃ teṣāṃ tathāgato hyavadat |\nteṣāṃ ca yo nirodho evaṃvādī mahāśramaṇaḥ ||',
      trans: 'The things that arise from a cause, their cause the Tathāgata has told, and also how they cease. So teaches the great monk.',
      cite: 'Pratītyasamutpāda-gāthā · Vinaya Piṭaka',
    },
  },
  jaina: {
    id: 'jaina',
    title: 'Jaina',
    deva: 'जैन',
    founder: '24 Tīrthaṅkaras. The last is Mahāvīra',
    texts: 'Āgamas, Tattvārtha-sūtra',
    epistemology: 'Many-sidedness: every statement holds from a point of view',
    metaphysics: 'Countless living souls and lifeless matter',
    explanation: [
      'Jains see life everywhere: in people, ants, plants, even in water. So they walk carefully, eat no meat, and many trades were closed to them. That’s one reason why so many became merchants.',
      'Karma for them is something almost material, a fine dust that sticks to the soul. Anger and greed make it sticky, restraint and austerity shake it off. A soul without dust rises and is free.',
    ],
    concepts: [
      { name: 'Non-violence', deva: 'अहिंसा', desc: 'In what one does, says and thinks. The first of all vows.' },
      { name: 'Many-sidedness', deva: 'अनेकान्तवाद', desc: 'Whoever says “only” has overlooked something.' },
      { name: '“From one side”', deva: 'स्याद्वाद', desc: 'Put a syāt before your sentence: in a certain way it is so.' },
    ],
    schools: [
      { name: 'Digambara', desc: '“Clad in the sky”. Their monks own nothing, not even clothes.' },
      { name: 'Śvetāmbara', desc: '“Clad in white”. Monks and nuns wear white cloth, and women too can be freed in this life.' },
    ],
    verse: {
      deva: 'सम्यग्दर्शनज्ञानचारित्राणि मोक्षमार्गः ॥\nपरस्परोपग्रहो जीवानाम् ॥',
      translit: 'samyagdarśanajñānacāritrāṇi mokṣamārgaḥ ||\nparasparopagraho jīvānām ||',
      trans: 'Right faith, right knowledge and right conduct are the way to freedom. Living beings are there to help one another.',
      cite: 'Tattvārtha-sūtra · 1.1 & 5.21',
    },
  }
};
