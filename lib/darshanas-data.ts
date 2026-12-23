export type DarshanaConcept = {
  name: string;
  deva: string;
  desc: string;
};

export type MajorText = {
  name: string;
  author: string;
  desc: string;
};

export type DarshanaVerse = {
  deva: string;
  translit: string;
  trans: string;
  cite: string;
};

export interface DarshanaDetails {
  id: string;
  title: string;
  deva: string;
  founder: string;
  coreText: string;
  epistemology: string;
  metaphysics: string;
  pairedSchool: string;
  pairedSchoolId: string;
  explanation: string[];
  keyConcepts: DarshanaConcept[];
  majorWorks: MajorText[];
  verse: DarshanaVerse;
}

export const DARSHANAS_DETAILS: Record<string, DarshanaDetails> = {
  nyaya: {
    id: 'nyaya',
    title: 'Nyāya',
    deva: 'न्याय',
    founder: 'Akṣapāda Gautama',
    coreText: 'Nyāya-sūtra',
    epistemology: 'Four: perception, inference, comparison, testimony',
    metaphysics: 'The world is real, and it can be known',
    pairedSchool: 'Vaiśeṣika',
    pairedSchoolId: 'vaisheshika',
    explanation: [
      'Nyāya is the art of thinking and arguing cleanly. Whoever errs acts wrongly and suffers. So clear knowledge isn’t a pastime for scholars but the way to freedom.',
      'Its best-known example is the smoke on the hill. From what I see I infer what I don’t see. But I have to give a reason, a rule and an example, otherwise it counts for nothing.',
    ],
    keyConcepts: [
      { name: 'Four sources of knowledge', deva: 'प्रमाण', desc: 'See, infer, compare, be told by someone reliable.' },
      { name: 'Five steps', deva: 'पञ्चावयव', desc: 'Claim, reason, example, application, conclusion.' },
      { name: 'False reasons', deva: 'हेत्वाभास', desc: 'They look like reasons but prove nothing. Nyāya sorted them.' },
    ],
    majorWorks: [
      { name: 'Nyāya-sūtra', author: 'Gautama', desc: 'Sixteen topics, from doubt to defeat.' },
      { name: 'Nyāya-bhāṣya', author: 'Vātsyāyana', desc: 'The oldest surviving commentary.' },
      { name: 'Tattva-cintāmaṇi', author: 'Gaṅgeśa', desc: 'The beginning of “new” Nyāya, 14th century.' },
    ],
    verse: {
      deva: 'प्रमाण-प्रमेय-संशय-प्रयोजन-दृष्टान्त-सिद्धान्तावयव-तर्क-निर्णय-वाद-जल्प-वितण्डा-हेत्वाभास-छल-जाति-निग्रहस्थानानां तत्त्वज्ञानात् निःश्रेयसाधिगमः ॥',
      translit: 'pramāṇa-prameya-saṃśaya-prayojana-dṛṣṭānta-siddhāntāvayava-tarka-nirṇaya-vāda-jalpa-vitaṇḍā-hetvābhāsa-chala-jāti-nigrahasthānānāṃ tattvajñānāt niḥśreyasādhigamaḥ ||',
      trans: 'Knowing truly the means of knowledge, its objects, doubt, purpose, example, tenet, the parts of a proof, reasoning, decision, discussion, disputation, wrangling, false reasons, quibbles, futile objections and points of defeat, one reaches the highest good.',
      cite: 'Nyāya-sūtra · 1.1.1',
    },
  },
  vaisheshika: {
    id: 'vaisheshika',
    title: 'Vaiśeṣika',
    deva: 'वैशेषिक',
    founder: 'Kaṇāda',
    coreText: 'Vaiśeṣika-sūtra',
    epistemology: 'Two: perception and inference',
    metaphysics: 'Many real things, built from atoms',
    pairedSchool: 'Nyāya',
    pairedSchoolId: 'nyaya',
    explanation: [
      'Vaiśeṣika puts everything there is into a few drawers: things, qualities, movements, and what connects them. It sounds dry, but it was an attempt to understand the world without gaps.',
      'The boldest thought is the atom: tiny, eternal, without parts. Nobody could see it. Kaṇāda’s followers inferred it, because dividing has to stop somewhere.',
    ],
    keyConcepts: [
      { name: 'Atom', deva: 'परमाणु', desc: 'The smallest piece of earth, water, fire or air. Without parts, eternal.' },
      { name: 'Categories', deva: 'पदार्थ', desc: 'Substance, quality, movement, the general, the particular, inherence. Later also absence.' },
      { name: 'The unseen', deva: 'अदृष्ट', desc: 'What sets atoms moving where no visible cause is found.' },
    ],
    majorWorks: [
      { name: 'Vaiśeṣika-sūtra', author: 'Kaṇāda', desc: 'The basic text.' },
      { name: 'Padārtha-dharma-saṅgraha', author: 'Praśastapāda', desc: 'The teaching in order, 6th century.' },
    ],
    verse: {
      deva: 'धर्मविशेषप्रसूताद् द्रव्यगुणकर्मसामान्यविशेषसमवायानां पदार्थानां साधर्म्यवैधर्म्याभ्यां तत्त्वज्ञानान्निःश्रेयसम् ॥',
      translit: 'dharmaviśeṣaprasūtād dravyaguṇakarmasāmānyaviśeṣasamavāyānāṃ padārthānāṃ sādharmyavaidharmyābhyāṃ tattvajñānānniḥśreyasam ||',
      trans: 'The highest good comes from true knowledge, born of a particular dharma, of substance, quality, action, the general, the particular and inherence, through what they share and how they differ.',
      cite: 'Vaiśeṣika-sūtra · 1.1.4',
    },
  },
  sankhya: {
    id: 'sankhya',
    title: 'Sāṅkhya',
    deva: 'साङ्ख्य',
    founder: 'Kapila (legendary)',
    coreText: 'Sāṅkhya-kārikā of Īśvarakṛṣṇa',
    epistemology: 'Three: perception, inference, reliable testimony',
    metaphysics: 'Two: consciousness and nature',
    pairedSchool: 'Yoga',
    pairedSchoolId: 'yoga',
    explanation: [
      'Sāṅkhya means “having to do with number”. It counts what the world consists of, and it does so in an order: from the finest, the intellect, to the coarsest, earth.',
      'Its real news is a separation. Not between body and mind, but between everything that is seen, mind included, and the one who sees. Whoever recognises that is free.',
    ],
    keyConcepts: [
      { name: 'Seer and nature', deva: 'पुरुष · प्रकृति', desc: 'One sees and does nothing. The other does everything and doesn’t see.' },
      { name: 'Three guṇas', deva: 'त्रिगुण', desc: 'Light, drive, weight. In everything there is a mixture.' },
      { name: 'The effect lies in the cause', deva: 'सत्कार्यवाद', desc: 'Oil is in the sesame before it is pressed. Nothing comes from nothing.' },
    ],
    majorWorks: [
      { name: 'Sāṅkhya-kārikā', author: 'Īśvarakṛṣṇa', desc: 'Some seventy verses, the oldest complete text.' },
      { name: 'Tattva-kaumudī', author: 'Vācaspati Miśra', desc: 'The clearest commentary.' },
    ],
    verse: {
      deva: 'मूलप्रकृतिरविकृतिः महदाद्याः प्रकृतिविकृतयः सप्त ।\nषोडशकस्तु विकारो न प्रकृतिर्न विकृतिः पुरुषः ॥',
      translit: 'mūlaprakṛtiravikṛtiḥ mahadādyāḥ prakṛtivikṛtayaḥ sapta |\nṣoḍaśakastu vikāro na prakṛtirna vikṛtiḥ puruṣaḥ ||',
      trans: 'Root nature isn’t made from anything. The seven beginning with intellect are both made and making. The sixteen are only made. Puruṣa is neither made nor making.',
      cite: 'Sāṅkhya-kārikā · 3',
    },
  },
  yoga: {
    id: 'yoga',
    title: 'Yoga',
    deva: 'योग',
    founder: 'Patañjali',
    coreText: 'Yoga-sūtra',
    epistemology: 'Three: perception, inference, reliable testimony',
    metaphysics: 'As in Sāṅkhya, with Īśvara added',
    pairedSchool: 'Sāṅkhya',
    pairedSchoolId: 'sankhya',
    explanation: [
      'The Yoga-sūtra is about the mind. It moves in five ways, and we take each movement for ourselves. When it comes to rest, the seer remains.',
      'For that Patañjali gives a way in eight steps, and simple helpers for beginners too: be friendly to the happy, compassionate to the unhappy, glad for the good, and don’t get worked up about the bad (1.33).',
    ],
    keyConcepts: [
      { name: 'Movements of the mind', deva: 'चित्तवृत्ति', desc: 'Knowledge, error, imagination, sleep, memory.' },
      { name: 'Eight limbs', deva: 'अष्टाङ्ग', desc: 'From dealing with others to samādhi.' },
      { name: 'Kaivalya', deva: 'कैवल्य', desc: 'The seer rests in himself. That is the goal.' },
    ],
    majorWorks: [
      { name: 'Yoga-sūtra', author: 'Patañjali', desc: 'Four short chapters.' },
      { name: 'Yoga-bhāṣya', author: 'ascribed to Vyāsa', desc: 'The oldest commentary, perhaps by Patañjali himself.' },
    ],
    verse: {
      deva: 'योगश्चित्तवृत्तिनिरोधः ॥\nतदा द्रष्टुः स्वरूपेऽवस्थानम् ॥',
      translit: 'yogaścittavṛttinirodhaḥ ||\ntadā draṣṭuḥ svarūpe\'vasthānam ||',
      trans: 'Yoga is the coming to rest of the movements of the mind. Then the seer rests in his own nature.',
      cite: 'Yoga-sūtras · 1.2 – 1.3',
    },
  },
  mimamsa: {
    id: 'mimamsa',
    title: 'Mīmāṃsā',
    deva: 'पूर्व-मीमांसा',
    founder: 'Jaimini',
    coreText: 'Mīmāṃsā-sūtra',
    epistemology: 'Five or six, depending on the teacher',
    metaphysics: 'The world is real, words and meanings belong together',
    pairedSchool: 'Uttara-Mīmāṃsā (Vedānta)',
    pairedSchoolId: 'vedanta',
    explanation: [
      'Mīmāṃsā deals with the older part of the Veda, the part about action. Thousands of instructions, some unclear, some contradictory. Its answer isn’t “just believe”, but “read carefully”.',
      'For this it built a tool kit. What’s the main sentence, what only praise? Is an exception meant? Does a word stand for more than itself, like the crow for everyone who steals curd?',
    ],
    keyConcepts: [
      { name: 'Dharma through words', deva: 'चोदना', desc: 'What one ought to do can’t be seen. Only an instruction tells us.' },
      { name: 'No author', deva: 'अपौरुषेय', desc: 'The Veda was composed by nobody. So there’s nobody who could have been mistaken.' },
      { name: 'Unseen effect', deva: 'अपूर्व', desc: 'The sacrifice is over today, its fruit comes later. What bridges the gap is called apūrva.' },
    ],
    majorWorks: [
      { name: 'Mīmāṃsā-sūtra', author: 'Jaimini', desc: 'More than nine hundred topics.' },
      { name: 'Śābara-bhāṣya', author: 'Śabara', desc: 'The commentary on which all others build.' },
      { name: 'Śloka-vārttika', author: 'Kumārila Bhaṭṭa', desc: 'Sharp arguments in verse, 7th century.' },
    ],
    verse: {
      deva: 'अथातो धर्मजिज्ञासा ।\nचोदनालक्षणोऽर्थो धर्मः ॥',
      translit: 'athāto dharmajijñāsā |\ncodanālakṣaṇo\'rtho dharmaḥ ||',
      trans: 'Now, therefore, the wish to know dharma. Dharma is what is good and is made known by an instruction.',
      cite: 'Mīmāṃsā-sūtras · 1.1.1 – 1.1.2',
    },
  },
  vedanta: {
    id: 'vedanta',
    title: 'Vedānta',
    deva: 'वेदान्त',
    founder: 'Bādarāyaṇa',
    coreText: 'Brahma-sūtra',
    epistemology: 'Up to six, the Upaniṣads above all',
    metaphysics: 'Brahman is the ground of everything. How we relate to it is disputed',
    pairedSchool: 'Pūrva-Mīmāṃsā',
    pairedSchoolId: 'mimamsa',
    explanation: [
      'Vedānta means “end of the Veda”, that is, the Upaniṣads, and also what the Veda aims at. The Brahma-sūtra tries to show that all those texts speak of the same thing.',
      'The sūtras are so short that each great teacher could read them in his own way. Is the soul the same as Brahman, a part of it, or something else entirely? From this one question a whole family of schools grew.',
    ],
    keyConcepts: [
      { name: 'Brahman', deva: 'ब्रह्मन्', desc: 'That from which everything comes, in which it lives, into which it returns.' },
      { name: 'Ātman', deva: 'आत्मन्', desc: 'The self. Its relation to Brahman is the great point at issue.' },
      { name: 'Three foundations', deva: 'प्रस्थानत्रयी', desc: 'Upaniṣads, Brahma-sūtra, Bhagavad-gītā.' },
    ],
    majorWorks: [
      { name: 'Brahma-sūtra', author: 'Bādarāyaṇa', desc: '555 sūtras in four chapters (the count varies a little).' },
      { name: 'Brahma-sūtra-bhāṣya', author: 'Śaṅkara', desc: 'The oldest surviving commentary.' },
      { name: 'Śrī-bhāṣya', author: 'Rāmānuja', desc: 'The great counter-proposal.' },
    ],
    verse: {
      deva: 'अथातो ब्रह्मजिज्ञासा ।\nजन्माद्यस्य यतः ॥',
      translit: 'athāto brahmajijñāsā |\njanmādyasya yataḥ ||',
      trans: 'Now, therefore, the wish to know Brahman. It is that from which come the birth, life and end of this world.',
      cite: 'Brahma-sūtras · 1.1.1 – 1.1.2',
    },
  }
};
