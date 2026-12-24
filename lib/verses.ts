export type VerseText = {
  title: string;
  moods: string[];
  source: string;
  meaning: string;
  who: string;
  words: [string, string][];
  storyTitle: string;
  // A line is either plain narration or [speaker, words].
  story: (string | [string, string])[];
  point: string;
  today: string;
  note?: string;
  more: { label: string; path: string }[];
};

export type Verse = {
  id: string;
  kind: 'mahavakya' | 'subhashita';
  deva: string[];
  translit: string[];
  mr: VerseText;
  en: VerseText;
};

export const VERSES: Verse[] = [
  {
    id: 'tat-tvam-asi',
    kind: 'mahavakya',
    deva: ['तत्त्वमसि श्वेतकेतो ॥'],
    translit: ['tat tvam asi śvetaketo'],
    mr: {
      title: 'ते तूच आहेस',
      moods: ['मी कोण, असा प्रश्न पडतो', 'एकटे वाटते'],
      source: 'छांदोग्य उपनिषद ६.८.७',
      meaning: 'श्वेतकेतू, या सगळ्या जगाच्या मुळाशी जे आहे, ते तूच आहेस.',
      who: 'हे वाक्य उद्दालक आरुणी यांनी आपल्या मुलाला, श्वेतकेतूला सांगितले आहे. सहाव्या अध्यायात ते नऊ वेळा येते, आणि प्रत्येक वेळी त्याआधी एक नवे उदाहरण असते.',
      words: [
        ['तत्', 'ते, म्हणजे सगळ्याच्या मुळाशी असलेले सत्य'],
        ['त्वम्', 'तू'],
        ['असि', 'आहेस'],
        ['श्वेतकेतो', 'अरे श्वेतकेतू'],
      ],
      storyTitle: 'वडील, मुलगा आणि वडाचे फळ',
      story: [
        'श्वेतकेतू बारा वर्षे गुरूंकडे राहून शिकला आणि चोविसाव्या वर्षी घरी आला. सगळे वेद पाठ झाले होते, आणि त्याबरोबर थोडा गर्वही आला होता. वडिलांच्या ते लगेच लक्षात आले.',
        ['उद्दालक', 'जे कळले की न ऐकलेलेही ऐकल्यासारखे होते, ते तू गुरूंना विचारलेस का?'],
        ['श्वेतकेतू', 'असे काही असते का? मला तर कोणी सांगितले नाही. तुम्हीच सांगा.'],
        ['उद्दालक', 'समोरच्या वडाचे एक फळ आण. ते फोड. काय दिसते?'],
        ['श्वेतकेतू', 'अगदी बारीक बिया दिसतात.'],
        ['उद्दालक', 'त्यातली एक बी फोड. आता काय दिसते?'],
        ['श्वेतकेतू', 'काहीच नाही.'],
        ['उद्दालक', 'जे तुला दिसत नाही, त्यातूनच हा एवढा मोठा वड उभा राहिला आहे. सगळ्या जगाच्या मुळाशी असेच एक सूक्ष्म सत्य आहे. आणि श्वेतकेतू, ते तूच आहेस.'],
        'तरीही श्वेतकेतूचे समाधान झाले नाही. ‘अजून समजावून सांगा,’ तो म्हणाला. मग वडिलांनी त्याला मिठाचा खडा दिला.',
      ],
      point: 'वडिलांनी मुलाचा गर्व रागावून मोडला नाही. त्यांनी त्याला फळ फोडायला लावले, पाणी चाखायला लावले आणि स्वतःच पाहू दिले. मोठे सत्य सांगताना त्यांनी घरातल्याच वस्तू वापरल्या.',
      today: 'आज कोणाचा तरी राग आला, तर उत्तर देण्याआधी एकदा मनात म्हणा: ‘माझ्यात जे आहे, तेच याच्यातही आहे.’ मग बोलण्यात काय फरक पडतो ते पाहा.',
      note: 'या वाक्याचा अर्थ सगळे सारखा लावत नाहीत. शंकराचार्य म्हणतात, जीव आणि ब्रह्म एकच आहेत. रामानुजाचार्य म्हणतात, ब्रह्म हा जीवाचाही आत्मा आहे. मध्वाचार्य हेच वाक्य ‘अतत् त्वम् असि’, म्हणजे ‘तू ते नाहीस’, असे वाचतात.',
      more: [
        { label: 'छांदोग्य उपनिषद', path: '/upanishads/chandogya/' },
        { label: 'आत्मविचार: मी कोण?', path: '/living-knowledge/self-inquiry/' },
      ],
    },
    en: {
      title: 'You are that',
      moods: ['Who am I?', 'Feeling alone'],
      source: 'Chāndogya Upaniṣad 6.8.7',
      meaning: 'Śvetaketu, what lies at the root of this whole world is what you are.',
      who: 'Uddālaka Āruṇi says this to his son Śvetaketu. It comes nine times in the sixth chapter, and each time a new example comes before it.',
      words: [
        ['tat', 'that, the truth at the root of everything'],
        ['tvam', 'you'],
        ['asi', 'are'],
        ['śvetaketo', 'O Śvetaketu'],
      ],
      storyTitle: 'A father, a son, and the fruit of a banyan',
      story: [
        'Śvetaketu studied with his teachers for twelve years and came home at twenty-four. He knew all the Vedas by heart, and he had grown a little proud. His father noticed at once.',
        ['Uddālaka', 'Did you ask your teachers for the one thing by which even what has not been heard becomes heard?'],
        ['Śvetaketu', 'Is there such a thing? Nobody told me. Please teach me.'],
        ['Uddālaka', 'Bring me a fruit from that banyan. Break it open. What do you see?'],
        ['Śvetaketu', 'Very tiny seeds.'],
        ['Uddālaka', 'Break one of them. What do you see now?'],
        ['Śvetaketu', 'Nothing at all.'],
        ['Uddālaka', 'This great banyan has grown out of what you cannot see. Something just as fine lies at the root of the whole world. And that, Śvetaketu, is what you are.'],
        'Śvetaketu was still not satisfied. “Explain it to me further,” he said. So his father handed him a lump of salt.',
      ],
      point: 'The father did not scold his son for being proud. He had him break open a fruit and taste some water, and let him see for himself. He explained a very large truth with things found around the house.',
      today: 'If someone makes you angry today, say this to yourself before you answer: “What is in me is in this person too.” Then notice whether you speak differently.',
      note: 'Not everyone reads this sentence the same way. Śaṅkara says the self and Brahman are one. Rāmānuja says Brahman is the self within each self. Madhva reads the same words as “atat tvam asi”, which means “you are not that”.',
      more: [
        { label: 'Chāndogya Upaniṣad', path: '/upanishads/chandogya/' },
        { label: 'Self-inquiry: who am I?', path: '/living-knowledge/self-inquiry/' },
      ],
    },
  },
  {
    id: 'do-not-give-up',
    kind: 'subhashita',
    deva: [
      'प्रारभ्यते न खलु विघ्नभयेन नीचैः',
      'प्रारभ्य विघ्नविहता विरमन्ति मध्याः ।',
      'विघ्नैः पुनः पुनरपि प्रतिहन्यमानाः',
      'प्रारब्धमुत्तमगुणा न परित्यजन्ति ॥',
    ],
    translit: [
      'prārabhyate na khalu vighnabhayena nīcaiḥ',
      'prārabhya vighnavihatā viramanti madhyāḥ',
      'vighnaiḥ punaḥ punar api pratihanyamānāḥ',
      'prārabdham uttamaguṇā na parityajanti',
    ],
    mr: {
      title: 'सुरू केलेले सोडू नये',
      moods: ['काम अर्धवट राहिले आहे', 'सुरुवात करायची भीती वाटते'],
      source: 'भर्तृहरी, नीतिशतक २७',
      meaning: 'काही जण अडचणींच्या भीतीने कामाला सुरुवातच करत नाहीत. काही जण सुरुवात करतात, पण अडचण आली की थांबतात. उत्तम माणसे मात्र पुन्हा पुन्हा अडचणी आल्या तरी हाती घेतलेले काम सोडत नाहीत.',
      who: 'हा श्लोक भर्तृहरींच्या नीतिशतकात आहे. तो कोणा एकाला उद्देशून नाही, प्रत्येक वाचणाऱ्यासाठी आहे. विक्रम-वेताळाच्या गोष्टी सांगणाऱ्या ‘वेतालपंचविंशति’तही तो सुरुवातीलाच येतो.',
      words: [
        ['प्रारभ्यते न खलु', 'सुरूच केले जात नाही'],
        ['विघ्नभयेन', 'अडचणींच्या भीतीने'],
        ['नीचैः', 'सर्वांत खालच्या पायरीवरच्या माणसांकडून'],
        ['प्रारभ्य', 'सुरू करून'],
        ['विघ्नविहताः', 'अडचणींनी अडवलेले'],
        ['विरमन्ति मध्याः', 'मधल्या पायरीवरचे लोक थांबतात'],
        ['पुनः पुनः अपि प्रतिहन्यमानाः', 'पुन्हा पुन्हा अडवले गेले तरीही'],
        ['प्रारब्धम्', 'सुरू केलेले काम'],
        ['उत्तमगुणाः न परित्यजन्ति', 'उत्तम गुणांची माणसे सोडत नाहीत'],
      ],
      storyTitle: 'समुद्रमंथन मध्येच थांबले असते तर?',
      story: [
        'याच नीतिशतकात पुढे भर्तृहरी समुद्रमंथनाचे उदाहरण देतात. देव आणि दानव अमृतासाठी समुद्र घुसळत होते. आधी समुद्रातून मौल्यवान रत्ने वर आली. ती घेऊन देव घरी जाऊ शकले असते, पण ते थांबले नाहीत.',
        'मग भयंकर विष वर आले. भीतीने सगळे सोडून पळावे, असाच तो प्रसंग होता. तरीही त्यांनी दोरी सोडली नाही.',
        'शेवटी अमृत मिळाले, तेव्हाच ते थांबले. ‘धीर माणसे ठरवलेल्या गोष्टीपासून मागे फिरत नाहीत,’ असे तो श्लोक म्हणतो.',
      ],
      point: 'या गोष्टीत दोन वेळा थांबण्याची संधी आली. एकदा लाभामुळे आणि एकदा भीतीमुळे. आपणही बहुतेक वेळा या दोनच कारणांनी थांबतो: थोडेसे मिळाले की पुरे वाटते, किंवा अडचण आली की नको वाटते.',
      today: 'अर्धवट राहिलेले एक काम आठवा. त्यातली सर्वांत लहान पुढची पायरी कागदावर लिहा, आणि आज फक्त दहा मिनिटे ती करा.',
      note: '‘नीच’, ‘मध्यम’ आणि ‘उत्तम’ हे शब्द इथे जन्माविषयी नाहीत. अडचण आल्यावर माणूस काय करतो, यावरून ते ठरतात. त्यामुळे आज मध्यम असलेला उद्या उत्तम होऊ शकतो. चुकीच्या कामाला चिकटून राहावे, असाही याचा अर्थ नाही.',
      more: [
        { label: 'सुभाषिते', path: '/subhashita/' },
        { label: 'कर्मयोग', path: '/living-knowledge/karma-yoga/' },
      ],
    },
    en: {
      title: 'Finish what you began',
      moods: ['Something is half done', 'Afraid to begin'],
      source: 'Bhartṛhari, Nītiśataka 27',
      meaning: 'Some people are so afraid of obstacles that they never begin. Some begin and stop when an obstacle comes. The best are struck by obstacles again and again, and still do not give up what they have begun.',
      who: 'This verse is from Bhartṛhari’s Nītiśataka. It is not spoken to any one person but to every reader. It also stands near the start of the Vetālapañcaviṃśati, the book of the Vikram and Vetāl stories.',
      words: [
        ['prārabhyate na khalu', 'is not even begun'],
        ['vighnabhayena', 'out of fear of obstacles'],
        ['nīcaiḥ', 'by those on the lowest step'],
        ['prārabhya', 'having begun'],
        ['vighnavihatāḥ', 'struck by obstacles'],
        ['viramanti madhyāḥ', 'those in the middle stop'],
        ['punaḥ punar api pratihanyamānāḥ', 'even when struck again and again'],
        ['prārabdham', 'what has been begun'],
        ['uttamaguṇāḥ na parityajanti', 'people of the best qualities do not give up'],
      ],
      storyTitle: 'What if the churning had stopped halfway?',
      story: [
        'Later in the same book Bhartṛhari gives the example of the churning of the ocean. The gods and the demons were churning it to find the nectar of immortality. First, precious jewels came up. The gods could have taken them and gone home, but they went on.',
        'Then a terrible poison came up. Anyone might have dropped everything and run. Still they did not let go of the rope.',
        'They stopped only when they had the nectar. “The steadfast do not turn back from what they have decided,” says the verse.',
      ],
      point: 'The story offers two chances to stop, once because of a gain and once because of fear. Most of us stop for the same two reasons. A small success feels like enough, or a difficulty feels like too much.',
      today: 'Think of one thing you left half done. Write down the smallest next step, and give it just ten minutes today.',
      note: 'The words “lowest”, “middle”, and “best” have nothing to do with birth here. They depend on what a person does when an obstacle comes, so someone in the middle today can be among the best tomorrow. Nor does the verse ask anyone to cling to a wrong course.',
      more: [
        { label: 'Subhāṣita', path: '/subhashita/' },
        { label: 'Karma-yoga', path: '/living-knowledge/karma-yoga/' },
      ],
    },
  },
  {
    id: 'a-true-friend',
    kind: 'subhashita',
    deva: [
      'पापान्निवारयति योजयते हिताय',
      'गुह्यं निगूहति गुणान् प्रकटीकरोति ।',
      'आपद्गतं च न जहाति ददाति काले',
      'सन्मित्रलक्षणमिदं प्रवदन्ति सन्तः ॥',
    ],
    translit: [
      'pāpān nivārayati yojayate hitāya',
      'guhyaṃ nigūhati guṇān prakaṭīkaroti',
      'āpadgataṃ ca na jahāti dadāti kāle',
      'sanmitralakṣaṇam idaṃ pravadanti santaḥ',
    ],
    mr: {
      title: 'खरा मित्र कसा ओळखावा?',
      moods: ['मित्राने दुखावले आहे', 'खरा मित्र कोण, कळत नाही'],
      source: 'भर्तृहरी, नीतिशतक ७३',
      meaning: 'चुकीच्या गोष्टीपासून अडवतो, भल्याच्या वाटेला लावतो, गुपित जपतो, चांगले गुण लोकांना सांगतो, संकटात सोडून जात नाही आणि वेळेला मदत करतो. खऱ्या मित्राची हीच लक्षणे आहेत, असे सज्जन सांगतात.',
      who: 'हा श्लोक भर्तृहरींच्या नीतिशतकात आहे. ‘असे सज्जन सांगतात’ असे म्हणून ते हे शहाणपण फक्त स्वतःचे नाही, तर अनुभवी माणसांचे आहे, असे सुचवतात.',
      words: [
        ['पापात् निवारयति', 'चुकीच्या कामापासून अडवतो'],
        ['योजयते हिताय', 'भल्याच्या गोष्टीकडे वळवतो'],
        ['गुह्यं निगूहति', 'गुपित झाकून ठेवतो'],
        ['गुणान् प्रकटीकरोति', 'गुण लोकांसमोर आणतो'],
        ['आपद्गतं च न जहाति', 'संकटात सापडलेल्याला सोडत नाही'],
        ['ददाति काले', 'योग्य वेळी देतो'],
        ['सन्मित्रलक्षणम् इदम्', 'हे खऱ्या मित्राचे लक्षण'],
        ['प्रवदन्ति सन्तः', 'असे सज्जन सांगतात'],
      ],
      storyTitle: 'चार मित्र आणि एक शिकारी',
      story: [
        'पंचतंत्रात एक कावळा, एक उंदीर, एक कासव आणि एक हरीण असे चार मित्र आहेत. एके दिवशी हरीण जाळ्यात सापडले. कावळ्याने उंचावरून त्याला शोधले आणि उंदराला पाठीवर बसवून आणले. उंदराने जाळे कुरतडून हरणाला सोडवले.',
        'तेवढ्यात कासवही काळजीने हळूहळू तिथे पोहोचले. शिकारी आला तेव्हा बाकीचे तिघे पळाले, पण कासवाला पळता आले नाही. शिकाऱ्याने त्याला उचलले आणि बांधून घेतले.',
        'आता तिघांनी मिळून युक्ती केली. हरीण तळ्याकाठी मेल्यासारखे पडून राहिले आणि कावळा त्याच्यावर बसला. शिकारी कासवाला खाली ठेवून हरणाकडे धावला. उंदराने लगेच कासवाची दोरी कुरतडली. कासव पाण्यात गेले, हरीण उठून पळाले आणि शिकारी रिकाम्या हाताने परतला.',
      ],
      point: 'या चौघांत कोणीच फार बलवान नव्हते. प्रत्येकाने आपल्याला जे जमते ते योग्य वेळी केले, आणि संकटात कोणालाही मागे सोडले नाही. श्लोकातली शेवटची दोन लक्षणे हीच आहेत.',
      today: 'आज एका मित्राचा एक चांगला गुण दुसऱ्या कोणाला तरी सांगा, तो समोर नसताना. सहा लक्षणांपैकी हे सर्वांत सोपे आहे, आणि बहुतेक वेळा तेच राहून जाते.',
      note: 'ही यादी मित्राला गुण देण्यासाठी नाही. सहाही गोष्टी नेहमी जमणारा माणूस क्वचितच मिळतो. आपण स्वतः कसे मित्र आहोत, हे पाहायला ती जास्त उपयोगी आहे.',
      more: [
        { label: 'पंचतंत्र', path: '/living-knowledge/panchatantra/' },
        { label: 'सुभाषिते', path: '/subhashita/' },
      ],
    },
    en: {
      title: 'How do you know a true friend?',
      moods: ['A friend has hurt me', 'Who is a real friend?'],
      source: 'Bhartṛhari, Nītiśataka 73',
      meaning: 'He holds you back from wrong, sets you on a good path, keeps your secrets, tells others what is good in you, does not leave you in trouble, and gives when it is needed. Good people say these are the marks of a true friend.',
      who: 'This verse is from Bhartṛhari’s Nītiśataka. By ending with “so good people say”, he suggests that the wisdom is not his alone but comes from people who have lived and learned.',
      words: [
        ['pāpāt nivārayati', 'holds back from wrong'],
        ['yojayate hitāya', 'turns towards what is good'],
        ['guhyaṃ nigūhati', 'keeps a secret hidden'],
        ['guṇān prakaṭīkaroti', 'brings good qualities into the open'],
        ['āpadgataṃ ca na jahāti', 'does not leave one who is in trouble'],
        ['dadāti kāle', 'gives at the right time'],
        ['sanmitralakṣaṇam idam', 'this is the mark of a true friend'],
        ['pravadanti santaḥ', 'so good people say'],
      ],
      storyTitle: 'Four friends and a hunter',
      story: [
        'The Pañcatantra tells of four friends: a crow, a mouse, a turtle, and a deer. One day the deer was caught in a net. The crow found him from the air and carried the mouse there on his back. The mouse gnawed through the net and set the deer free.',
        'By then the turtle, who had been worried, had slowly made his way there too. When the hunter came, the other three got away, but the turtle could not run. The hunter picked him up and tied him.',
        'So the three made a plan. The deer lay beside a lake as if dead, and the crow sat on him. The hunter put the turtle down and ran towards the deer. At once the mouse gnawed through the turtle’s cord. The turtle slipped into the water, the deer jumped up and ran, and the hunter went home with nothing.',
      ],
      point: 'None of the four was very strong. Each did what he could at the right moment, and nobody was left behind in trouble. Those are the last two marks in the verse.',
      today: 'Tell someone about one good quality of a friend of yours, when that friend is not there. It is the easiest of the six, and the one we most often forget.',
      note: 'This is not a list for grading your friends. Hardly anyone manages all six all the time. It is more useful for asking what kind of friend you are yourself.',
      more: [
        { label: 'Pañcatantra', path: '/living-knowledge/panchatantra/' },
        { label: 'Subhāṣita', path: '/subhashita/' },
      ],
    },
  },
];
