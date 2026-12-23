export type UpavedaConcept = {
  name: string;
  deva: string;
  desc: string;
};

export type UpavedaBranch = {
  name: string;
  desc: string;
};

export type UpavedaVerse = {
  deva: string;
  translit: string;
  trans: string;
  cite: string;
};

export interface UpavedaDetails {
  id: string;
  title: string;
  deva: string;
  vedaPair: string;
  texts: string;
  focus: string;
  branches: UpavedaBranch[];
  concepts: UpavedaConcept[];
  explanation: string[];
  verse: UpavedaVerse;
}

export const UPAVEDAS_DETAILS: Record<string, UpavedaDetails> = {
  ayurveda: {
    id: 'ayurveda',
    title: 'Āyurveda',
    deva: 'आयुर्वेद',
    vedaPair: 'Atharvaveda',
    texts: 'Caraka-saṃhitā, Suśruta-saṃhitā, Aṣṭāṅga-hṛdaya',
    focus: 'Holistic health, medicine, longevity, and constitutional balance',
    branches: [
      { name: 'Kāyacikitsā', desc: 'Internal medicine, dealing with the diagnosis and treatment of systemic body ailments.' },
      { name: 'Śalyatantra', desc: 'Surgery, detailing operational techniques, surgical instruments, and wound management.' },
      { name: 'Śālākyatantra', desc: 'Ophthalmology and ENT, focusing on diseases of the eyes, ears, nose, and throat.' },
      { name: 'Kaumārabhrtya', desc: 'Pediatrics, obstetrics, and gynecology, covering childcare and maternal health.' },
      { name: 'Agadatantra', desc: 'Toxicology, treating poisons from animals, plants, minerals, and artificial toxins.' },
      { name: 'Bhūtavidyā', desc: 'Psychiatry, treating mental disturbances through spiritual, herbal, and behavioral means.' },
      { name: 'Rasāyana', desc: 'Rejuvenation therapy, focus on longevity, memory improvement, and immune defense.' },
      { name: 'Vājīkaraṇa', desc: 'Virility and reproductive health, enhancing vitality and the health of offspring.' }
    ],
    concepts: [
      { name: 'Tridoṣa (Three Bio-Energies)', deva: 'त्रिदोष', desc: 'The fundamental constitution of Vāta (air/ether), Pitta (fire/water), and Kapha (water/earth) that governs physiological processes.' },
      { name: 'Saptadhātu (Seven Tissues)', deva: 'सप्तधातु', desc: 'The structural components of the body: Rasa (plasma), Rakta (blood), Māṃsa (muscle), Medas (fat), Asthi (bone), Majjā (marrow), and Śukra (reproductive).' },
      { name: 'Pañcakarma (Five Cleansings)', deva: 'पञ्चकर्म', desc: 'The five therapeutic processes of detoxification: Vamana, Virecana, Basti, Nasya, and Raktamokṣaṇa.' },
      { name: 'Prakṛti (Individual Constitution)', deva: 'प्रकृति', desc: 'The unique genetic and physical blueprint of an individual determined at the moment of conception.' }
    ],
    explanation: [
      'Āyurveda, the "science of longevity," is the Upaveda of the Atharvaveda. It treats the human being as an integrated whole of body, mind, and spirit, proposing that health is not merely the absence of disease but a dynamic state of physiological and psychological equilibrium.',
      'The system operates around the balance of the Tridoṣas (biological humors) and recognizes that every individual possesses a distinct constitutional blueprint (Prakṛti). Disease arises when these humors fall out of balance due to improper diet, stress, seasonal shifts, or lifestyle. Treatment ranges from complex herbal pharmacology and dietary adjustments to Panchakarma (physical detoxification) and rejuvenation therapies.'
    ],
    verse: {
      deva: 'हिताहितं सुखं दुःखमायुस्तस्य हिताहितम् ।\nमानं च तच्च यत्रोक्तमायुर्वेदः स उच्यते ॥',
      translit: 'hitāhitaṃ sukhaṃ duḥkhamāyustasya hitāhitam |\nmānaṃ ca tacca yatroktamāyurvedaḥ sa ucyate ||',
      trans: 'That science is called Āyurveda which describes what is good and bad for life, what is happy and unhappy, and provides the measure and guidelines for a wholesome lifespan.',
      cite: 'Caraka-saṃhitā · Sūtrasthāna 1.41'
    }
  },
  dhanurveda: {
    id: 'dhanurveda',
    title: 'Dhanurveda',
    deva: 'धनुर्वेद',
    vedaPair: 'Yajurveda',
    texts: 'Agni Purāṇa 249–252, Dhanurveda-saṃhitā attributed to Vasiṣṭha',
    focus: 'How to stand, how to aim, how to arrange an army, and whom one must not strike.',
    branches: [
      { name: 'Thrown by a device', desc: 'Yantra-mukta: arrows from the bow, stones from the sling.' },
      { name: 'Thrown by hand', desc: 'Pāṇi-mukta: stones, spears and the like.' },
      { name: 'Thrown and drawn back', desc: 'Mukta-sandhārita: a weapon on a line or one that is recovered.' },
      { name: 'Never thrown', desc: 'Amukta: sword and club, held in the hand.' },
      { name: 'No weapon at all', desc: 'Bāhu-yuddha: wrestling with bare arms.' },
    ],
    concepts: [
      { name: 'Stance', deva: 'स्थान', desc: 'Ālīḍha: right knee bent, left leg stretched back or away. Pratyālīḍha is the mirror image. Many figures of gods stand like this.' },
      { name: 'Formation', deva: 'व्यूह', desc: 'The shape of an army: staff, cart, bird, sea-beast, needle, lotus.' },
      { name: 'Rules of battle', deva: 'युद्धधर्म', desc: 'No strike against someone unarmed, asleep, wounded or asking for mercy. An ideal, and often broken.' },
    ],
    explanation: [
      'Dhanurveda means knowledge of the bow, and stands for all fighting arts.',
      'The Agni Purāṇa sorts weapons by a simple question: does it leave the hand?',
    ],
    verse: { deva: 'चतुष्पादं धनुर्वेदं वदे पञ्चविधं द्विज ।\nरथनागाश्वपत्तीनां योधांश्चाश्रित्य कीर्तितम् ॥', translit: 'catuṣpādaṃ dhanurvedaṃ vade pañcavidhaṃ dvija |\nrathanāgāśvapattīnāṃ yodhāṃś cāśritya kīrtitam ||', trans: '“I shall tell you of the four-footed Dhanurveda, which is of five kinds. It is taught with regard to the warriors on chariots, elephants and horses, on foot, and wrestlers.”', cite: 'Agni Purāṇa 249.1 (counted 248.1 in some editions)' },
  },
  gandharvaveda: {
    id: 'gandharvaveda',
    title: 'Gāndharvaveda',
    deva: 'गान्धर्ववेद',
    vedaPair: 'Sāmaveda',
    texts: 'Nāṭyaśāstra, Bṛhaddeśī, Saṅgīta-ratnākara',
    focus: 'Notes, beats, dance and stage: how sound becomes a mood, and many listeners one heart.',
    branches: [
      { name: 'Song (gīta)', desc: 'The voice comes first. The other two follow it.' },
      { name: 'Playing (vādya)', desc: 'Four kinds of instrument: with strings, with skin, with breath, and solid ones like cymbals.' },
      { name: 'Dance (nṛtta, nṛtya)', desc: 'Pure movement to the beat, or movement that tells a story.' },
      { name: 'Theatre (nāṭya)', desc: 'Where all of this comes together.' },
    ],
    concepts: [
      { name: 'The finest step', deva: 'श्रुति', desc: 'The smallest difference in pitch that an ear can catch. An octave has twenty-two of them by the old count.' },
      { name: 'Melody with a character', deva: 'राग', desc: 'Not a scale and not a song, but a mood with rules: which notes, how to climb, where to linger.' },
      { name: 'Cycle of beats', deva: 'ताल', desc: 'Time that turns in a circle. When everybody meets on the first beat, the hall nods along.' },
    ],
    explanation: [
      'The Gandharvas are the musicians of heaven. The science of music is named after them.',
      'There is no old book called Gāndharvaveda. What we know comes from the Nāṭyaśāstra and its successors.',
    ],
    verse: { deva: 'गीतं वाद्यं तथा नृत्तं त्रयं सङ्गीतमुच्यते ।', translit: 'gītaṃ vādyaṃ tathā nṛttaṃ trayaṃ saṅgītam ucyate |', trans: '“Song, instrumental music and dance, these three together are called saṅgīta.”', cite: 'Saṅgīta-ratnākara 1.1.21' },
  },
  sthapatyaveda: {
    id: 'sthapatyaveda',
    title: 'Sthāpatyaveda',
    deva: 'स्थापत्यवेद',
    vedaPair: 'Atharvaveda (the lists differ)',
    texts: 'Mayamata, Mānasāra, Samarāṅgaṇa-sūtradhāra',
    focus: 'Which ground, which side for the door, how high the tower? And how do you carve a face that looks at everyone?',
    branches: [
      { name: 'Choosing the site', desc: 'Smell, colour, water and firmness of the soil.' },
      { name: 'House and town', desc: 'Rooms, courtyards, streets, wells and gates.' },
      { name: 'Temple', desc: 'From the ground plan to the pot on the spire.' },
      { name: 'Figures', desc: 'Measures, posture, hands and ornaments of the gods.' },
      { name: 'Painting', desc: 'Plaster, colours and lines on the wall.' },
    ],
    concepts: [
      { name: 'Dwelling place', deva: 'वास्तु', desc: 'Everything in which someone lives: ground, building, vehicle and even seat.' },
      { name: 'Measure', deva: 'ताल', desc: 'The length of the face, usually divided into twelve finger-breadths. From it the whole body is calculated.' },
      { name: 'Holder of the cord', deva: 'सूत्रधार', desc: 'The master builder. In the theatre the director bears the same name, for he too holds the threads.' },
    ],
    explanation: [
      'Sthapati is the master builder. Sthāpatya is his art.',
      'It includes everything from testing the soil to opening the eyes of the finished figure.',
    ],
    verse: { deva: 'अमर्त्याश्चैव मर्त्याश्च यत्र यत्र वसन्ति हि ।\nतद्वस्त्विति मतं तज्ज्ञैस्तद्भेदं च वदाम्यहम् ॥', translit: 'amartyāś caiva martyāś ca yatra yatra vasanti hi |\ntad vastv iti mataṃ tajjñais tadbhedaṃ ca vadāmy aham ||', trans: '“Wherever immortals and mortals dwell, that the experts call vastu, a dwelling place. I shall tell of its kinds.”', cite: 'Mayamata 2.1' },
  }
};
