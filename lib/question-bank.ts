// Question-and-answer WhatsApp posts: a question in the morning, the answer in the evening.
// The evening post ends on a second question that the day's page answers, so a teaser must never
// promise something the page does not have. Marathi and English are written separately.

import { COMPLETE_PATH_ID, JOURNEYS } from './journeys-data';

export type BankLang = 'mr' | 'en';
export type BankSlot = 'morning' | 'evening';

type BankText = {
  // Heading of the morning post, e.g. "Today's question".
  label: string;
  ask: string;
  options: [string, string, string, string];
  // Last line of the morning post; the usual call for a number is used when absent.
  close?: string;
  reveal: string;
  tease: string;
  // Lead-in to the link, for days that end on something to try instead of a question.
  cta?: string;
};

export type BankDay = { day: number; emoji: string; answer: 1 | 2 | 3 | 4; mr: BankText; en: BankText };

const Q_MR = 'आजचा प्रश्न';
const Q_EN = 'Today’s question';

export const QUESTION_BANK: BankDay[] = [
  {
    day: 70, emoji: '🪙', answer: 1,
    mr: {
      label: Q_MR,
      ask: 'समजा, राज्याचं वर्षाचं उत्पन्न *चोवीस रुपये* आहे.\n\n*शुक्रनीती* या ग्रंथानुसार त्यातले राजाने स्वतःसाठी किती घ्यावेत?',
      options: ['एक रुपया', 'तीन रुपये', 'सहा रुपये', 'बारा रुपये'],
      reveal: 'बारा रुपये तिजोरीत, सहा सैन्याला, आणि राजाला फक्त एक! राजा हाही प्रजेचा नोकरच, आणि कर हा त्याचा पगार, असं हा ग्रंथ म्हणतो.',
      tease: 'नोकरांना आजारपणात पाऊण पगार आणि म्हातारपणी पेन्शन, हेही यात आहे. आणि चक्क बंदुकांचं वर्णनसुद्धा! मग हा ग्रंथ नेमका किती जुना?',
    },
    en: {
      label: Q_EN,
      ask: 'Suppose a kingdom earns *twenty-four coins* a year.\n\nAccording to the *Śukranīti*, how many may the king keep for himself?',
      options: ['One', 'Three', 'Six', 'Twelve'],
      reveal: 'Twelve go to the treasury, six to the army, and only one to the king. He too is a servant of the people, the book says, and taxes are his wages.',
      tease: 'It also promises sick pay and a pension. And it describes guns! So how old can this book really be?',
    },
  },
  {
    day: 71, emoji: '⚖️', answer: 4,
    mr: {
      label: Q_MR,
      ask: 'एका गुन्ह्यासाठी सामान्य माणसाला *एक* नाणं दंड होतो.\n\nतोच गुन्हा *राजाने* केला, तर मनुस्मृतीनुसार त्याला किती दंड?',
      options: ['काहीच नाही, तो राजा आहे', 'तेवढाच, एक नाणं', 'शंभर नाणी', 'हजार नाणी'],
      reveal: 'ज्याच्या हाती सत्ता, त्याची चूकही मोठी, असा हा नियम.',
      tease: 'पण मग मनुस्मृती सगळ्यांना एकाच तराजूत तोलते का? नाही. चोरी केली, तर ब्राह्मणाला शूद्रापेक्षा *जास्त* दोष. आणि अपमान केला तर?',
    },
    en: {
      label: Q_EN,
      ask: 'For a certain crime, an ordinary person is fined *one* coin.\n\nIf the *king* commits the same crime, what does he pay under the Manusmṛti?',
      options: ['Nothing, he is the king', 'The same, one coin', 'A hundred coins', 'A thousand coins'],
      reveal: 'The more power you hold, the more your wrongdoing costs.',
      tease: 'So does the Manusmṛti weigh everyone on the same scale? No. For theft, a Brahmin bears *more* guilt than a Śūdra. And for an insult?',
    },
  },
  {
    day: 72, emoji: '📚', answer: 2,
    mr: {
      label: Q_MR,
      ask: 'परंपरा सांगते, कामशास्त्राचा पहिला ग्रंथ *हजार* अध्यायांचा होता. पुढे प्रत्येकाने तो आणखी लहान केला.\n\nआज आपल्याकडे असलेल्या *कामसूत्रात* किती अध्याय आहेत?',
      options: ['५००', '३६', '१५०', '६४'],
      reveal: 'आधीचे मोठे ग्रंथ हरवले, आणि वात्स्यायनांचा हा छोटा ग्रंथ टिकला. त्यात नगरातलं जगणं, विवाह आणि नातेसंबंध यांवरही बरंच काही आहे.',
      tease: '१८८३ मध्ये त्याचं इंग्रजी भाषांतर झालं, आणि नाव झालं रिचर्ड बर्टनचं. पण भाषांतराचं खरं काम कोणी केलं होतं?',
    },
    en: {
      label: Q_EN,
      ask: 'Tradition says the first book on kāma had a *thousand* chapters, and each teacher after that made it shorter.\n\nHow many chapters does the *Kāmasūtra* we have today contain?',
      options: ['500', '36', '150', '64'],
      reveal: 'The big early books were lost and Vātsyāyana’s short one survived. Much of it is about city life, marriage and relationships.',
      tease: 'The English translation of 1883 made Richard Burton famous. But who really did most of the translating?',
    },
  },
  {
    day: 73, emoji: '🪞', answer: 3,
    mr: {
      label: Q_MR,
      ask: 'सतराशे वर्षांपूर्वीचा एक शौकीन शहरी माणूस. सकाळी चंदन, काजळ आणि आरसा. मग कामं, मग जेवण.\n\nआणि जेवणानंतर तो कोणाला *बोलायला शिकवायचा*?',
      options: ['नातवाला', 'शेजाऱ्याला', 'पोपटाला', 'हत्तीला'],
      reveal: 'आणि हे वर्णन कुठे आहे? चक्क *कामसूत्रात!* अशा रसिक शहरी माणसाला तिथे ‘नागरक’ म्हटलं आहे.',
      tease: 'पोपटाचा तास संपला. मग संध्याकाळपर्यंत हा माणूस काय काय करायचा?',
    },
    en: {
      label: Q_EN,
      ask: 'Meet a stylish man about town, some 1,700 years ago. In the morning: sandal paste, kohl and a look in the mirror. Then work, then lunch.\n\nAfter lunch, whom did he teach *to talk*?',
      options: ['His grandson', 'His neighbour', 'His parrot', 'His elephant'],
      reveal: 'And where do we read this? In the *Kāmasūtra*! It calls such a cultured city man a nāgaraka.',
      tease: 'The parrot’s lesson is over. How did he fill the rest of the day, until evening?',
    },
  },
  {
    day: 74, emoji: '🔐', answer: 1,
    mr: {
      label: 'आजची गुप्त लिपी',
      ask: 'एक जुनी गुप्त लिपी सोडवा! अक्षरांची अदलाबदल करायची:\n*न ↔ म,  स ↔ ल,  त ↔ प*\n\nमग *मनल्पे* म्हणजे काय?',
      options: ['नमस्ते', 'मनापासून', 'समजले', 'नमन'],
      close: 'सोडवलंत, तर आकडा कळवा. उत्तर आज संध्याकाळी! 😊',
      reveal: 'म चा न, न चा म, ल चा स आणि प चा त. कामसूत्रातल्या चौसष्ट कलांमध्ये ‘गुप्त लेखन’ ही एक कला आहे. ते करायचं कसं, हे *यशोधर* या टीकाकाराने सांगितलं.',
      tease: 'या लिपीत *तुमचं* नाव कसं दिसेल? पानावर लिहून पाहा, आणि ग्रुपवर पाठवा. बाकीचे ओळखतील का?',
      cta: 'इथे करून पाहा',
    },
    en: {
      label: 'Today’s secret code',
      ask: 'Can you break an old Indian code? Swap these letters:\n*n ↔ m,  s ↔ l,  t ↔ p*\n\nWhat does *manalpe* say?',
      options: ['Namaste', 'Maharaja', 'Mantra', 'Moksha'],
      close: 'Solved it? Reply with a number. Answer this evening! 😊',
      reveal: 'm becomes n, n becomes m, l becomes s and p becomes t. ‘Secret writing’ is one of the sixty-four arts in the Kāmasūtra, and the commentator *Yaśodhara* tells us how it was done.',
      tease: 'How would *your* name look in code? Try it on the page and post it in the group. Can the others read it?',
      cta: 'Try it here',
    },
  },
  {
    day: 75, emoji: '🪷', answer: 2,
    mr: {
      label: Q_MR,
      ask: 'पार्वतीच्या लग्नाची बोलणी चालली आहेत. ती लाजली आहे, आणि मनातून खूश आहे. कालिदास मात्र हे सरळ सांगत नाहीत. ते म्हणतात, ती मान खाली घालून *काहीतरी मोजत राहिली.*\n\nकाय मोजत होती?',
      options: ['माळेतले मणी', 'कमळाच्या पाकळ्या', 'हातातल्या बांगड्या', 'आकाशातले तारे'],
      reveal: 'लाज नाही, आनंद नाही, यांतला एकही शब्द नाही. तरी आपल्याला सगळं कळतं. यालाच म्हणतात *काव्य*!',
      tease: 'कालिदासांचं शाकुंतल वाचून जर्मन महाकवी गटे भारावून गेला. पण त्याच्या प्रसिद्ध ‘फाउस्ट’ नाटकावरही त्याची छाप आहे का?',
    },
    en: {
      label: Q_EN,
      ask: 'Pārvatī’s marriage is being arranged in front of her. She is shy, and secretly delighted. Kālidāsa never says so. He says that she looked down and *began to count something.*\n\nWhat was she counting?',
      options: ['The beads of a necklace', 'The petals of a lotus', 'Her bangles', 'The stars'],
      reveal: 'Not one word about shyness or joy, and yet we know everything. That is *kāvya*, poetry.',
      tease: 'The great German poet Goethe was enchanted by Kālidāsa’s Śakuntalā. Did it also leave its mark on his famous Faust?',
    },
  },
  {
    day: 76, emoji: '📜', answer: 3,
    mr: {
      label: Q_MR,
      ask: 'अश्वघोषांचं *बुद्धचरित* हे संस्कृत महाकाव्य. त्याचा साधारण निम्मा भाग संस्कृतात हरवला आहे. तरी ती गोष्ट आपल्याला पूर्ण माहीत आहे!\n\nकोणत्या भाषांतरांमुळे?',
      options: ['ग्रीक आणि लॅटिन', 'पर्शियन आणि अरबी', 'चिनी आणि तिबेटी', 'तमिळ आणि कन्नड'],
      reveal: 'आपल्याकडे हरवलेलं काव्य दूरच्या देशांनी जपून ठेवलं. आज उपलब्ध असलेल्या महाकाव्यांत अश्वघोषांची काव्यं सर्वांत जुनी आहेत.',
      tease: 'थांबा! मग *रामायण आणि महाभारत* ही महाकाव्यं नाहीत का?',
    },
    en: {
      label: Q_EN,
      ask: 'About half of Aśvaghoṣa’s great poem on the Buddha, the *Buddhacarita*, is lost in Sanskrit. Yet we know the whole story!\n\nWhich translations saved it?',
      options: ['Greek and Latin', 'Persian and Arabic', 'Chinese and Tibetan', 'Tamil and Kannada'],
      reveal: 'Faraway countries kept what was lost at home. Aśvaghoṣa’s poems are the oldest mahākāvyas that we still have.',
      tease: 'But wait! What about the *Rāmāyaṇa and the Mahābhārata*? Are they not mahākāvyas?',
    },
  },
  {
    day: 77, emoji: '🎭', answer: 4,
    mr: {
      label: Q_MR,
      ask: 'आपण *नवरस* म्हणतो. पण भरताच्या नाट्यशास्त्रात आधी *आठच* रस होते!\n\nनववा रस नंतर आला. तो कोणता?',
      options: ['हास्य', 'करुण', 'अद्भुत', 'शांत'],
      reveal: 'शांत हा रस मानायचा की नाही, यावर बराच वाद झाला. अभिनवगुप्तांनी त्याची बाजू घेतली, आणि तो बाकी सगळ्या रसांचा पाया आहे असं मानलं.',
      tease: 'संस्कृत नाटकांत दुःख भरपूर असतं, पण शेवट बहुधा गोडच होतो. याला एक प्रसिद्ध अपवाद आहे. कोणता?',
    },
    en: {
      label: Q_EN,
      ask: 'We speak of the *nine* rasas, the flavours of feeling. But the Nāṭyaśāstra first had only *eight*!\n\nWhich one joined later?',
      options: ['Hāsya, laughter', 'Karuṇa, sorrow', 'Adbhuta, wonder', 'Śānta, peace'],
      reveal: 'People argued for a long time over whether peace is a rasa at all. Abhinavagupta defended it, and saw it as the base of all the others.',
      tease: 'Sanskrit plays are full of sorrow, but they nearly always end happily. There is one famous exception. Which?',
    },
  },
  {
    day: 78, emoji: '☁️', answer: 2,
    mr: {
      label: Q_MR,
      ask: '*मेघदूतातला* यक्ष ढगाला वाट समजावून सांगतो. एका शहराबद्दल तो म्हणतो, "थोडी वाट वाकडी होईल, पण ते चुकवू नकोस!"\n\nकोणतं शहर?',
      options: ['काशी', 'उज्जयिनी', 'मथुरा', 'पाटलिपुत्र'],
      reveal: 'उज्जयिनीवर कालिदासांचं इतकं प्रेम, की ती त्यांचीच नगरी असावी, असं अनेकांना वाटतं.',
      tease: 'ढगाचा प्रवास सुरू होतो *रामगिरीवरून*. ते नागपूरजवळचं आपलं रामटेकच का? की दुसरं कुठलं ठिकाण?',
    },
    en: {
      label: Q_EN,
      ask: 'In Kālidāsa’s *Meghadūta* a lonely husband gives a cloud directions. Of one city he says: it is a little out of your way, but do not miss it!\n\nWhich city?',
      options: ['Kāśī', 'Ujjayinī', 'Mathurā', 'Pāṭaliputra'],
      reveal: 'Kālidāsa writes of Ujjayinī with such love that many people believe it was his own city.',
      tease: 'The cloud sets out from *Rāmagiri*. Is that Ramtek near Nagpur, or somewhere else altogether?',
    },
  },
  {
    day: 79, emoji: '🦁', answer: 1,
    mr: {
      label: Q_MR,
      ask: '*पंचतंत्रातल्या* गोष्टी आपण लहान मुलांना सांगतो.\n\nपण परंपरेनुसार त्या मुळात कशासाठी रचल्या होत्या?',
      options: ['राजपुत्रांना राज्यकारभार शिकवायला', 'मुलांना झोपवायला', 'जंगलातल्या प्राण्यांची माहिती द्यायला', 'व्यापाऱ्यांना हिशोब शिकवायला'],
      reveal: 'विष्णुशर्मांनी तीन राजपुत्रांना या गोष्टींतून राजनीती शिकवली, असं म्हणतात. पुढे याच गोष्टी जगातल्या पन्नासहून जास्त भाषांत पोहोचल्या.',
      tease: 'पहिल्या भागात एक कपटी कोल्हा सिंह आणि बैल यांची मैत्री तोडतो. शेवटी त्याला शिक्षा होते, की तोच जिंकतो?',
    },
    en: {
      label: Q_EN,
      ask: 'We tell the tales of the *Pañcatantra* to small children.\n\nBut what were they first composed for, according to tradition?',
      options: ['To teach princes how to rule', 'To send children to sleep', 'To describe forest animals', 'To teach merchants arithmetic'],
      reveal: 'Viṣṇuśarman is said to have taught three princes statecraft with these stories. Later they travelled into more than fifty languages.',
      tease: 'In the first book a scheming jackal breaks up the friendship of a lion and a bull. Is he punished in the end, or does he win?',
    },
  },
  {
    day: 80, emoji: '🪔', answer: 3,
    mr: {
      label: Q_MR,
      ask: 'रसिकांनी संस्कृत कवींना एकेका श्लोकावरून टोपणनावं दिली.\n\n*दीपशिखा*, म्हणजे दिव्याची ज्योत, हे नाव कोणाचं?',
      options: ['भारवी', 'माघ', 'कालिदास', 'भवभूती'],
      reveal: 'स्वयंवरात राजकन्या पुढे जाते, तसे राजांचे चेहरे उजळतात आणि मागे काळोखात जातात, रात्री दिवा घेऊन जाताना घरं दिसतात तसे. या एका उपमेवरून हे नाव मिळालं.',
      tease: 'बसलेली फांदीच तोडणारा मूर्ख मुलगा पुढे महाकवी कालिदास झाला, ही गोष्ट आपण ऐकली आहे. ती खरी का?',
    },
    en: {
      label: Q_EN,
      ask: 'Lovers of Sanskrit gave their poets nicknames, each from a single verse.\n\nWho is *Dīpaśikhā*, the flame of the lamp?',
      options: ['Bhāravi', 'Māgha', 'Kālidāsa', 'Bhavabhūti'],
      reveal: 'As a princess walks past her suitors, each king’s face lights up and then falls dark, like houses when a lamp is carried by at night. That one picture gave him his name.',
      tease: 'We have all heard that Kālidāsa was once a fool who sawed off the branch he was sitting on. Is it true?',
    },
  },
  {
    day: 81, emoji: '💍', answer: 3,
    mr: {
      label: Q_MR,
      ask: 'दुष्यंत आणि शकुंतलेची गोष्ट आपल्याला पाठ आहे.\n\nपण यातली एक गोष्ट महाभारतात *नाहीच*! कोणती?',
      options: ['दुष्यंत आणि शकुंतलेचा विवाह', 'राजाने तिला भर दरबारात नाकारणं', 'हरवलेली अंगठी', 'त्यांचा मुलगा भरत'],
      reveal: 'महाभारतात अंगठी नाही, आणि दुर्वासांचा शापही नाही. अंगठीची गोष्ट प्रसिद्ध झाली ती *कालिदासांच्या* नाटकामुळे.',
      tease: 'पण शापच नव्हता, तर राजाने शकुंतलेला नाकारलं का? आणि तेव्हा ती गप्प बसली का? दोन्ही गोष्टी शेजारी शेजारी पाहा.',
    },
    en: {
      label: Q_EN,
      ask: 'We all know the story of Duṣyanta and Śakuntalā.\n\nBut one of these is *not* in the Mahābhārata. Which one?',
      options: ['Their marriage', 'The king denying her before his court', 'The lost ring', 'Their son, Bharata'],
      reveal: 'The Mahābhārata has no ring, and no curse of Durvāsas either. The ring became famous through *Kālidāsa’s* play.',
      tease: 'But if there was no curse, why did the king deny Śakuntalā? And did she stay silent? See the two stories side by side.',
    },
  },
  {
    day: 82, emoji: '🎬', answer: 2,
    mr: {
      label: Q_MR,
      ask: '*मृच्छकटिक* हे संस्कृतातलं एक गाजलेलं नाटक. त्याला नाव मिळालं ते एका लहान मुलाच्या खेळण्यावरून.\n\nकोणतं खेळणं?',
      options: ['लाकडी घोडा', 'मातीची गाडी', 'कापडाची बाहुली', 'सोन्याचा भोवरा'],
      reveal: 'शेजारच्या मुलाची गाडी सोन्याची, म्हणून तो रडत होता. वसंतसेनेने आपले दागिने काढून त्याच्या मातीच्या गाडीत भरले, आणि म्हणाली, "यातून सोन्याची करून घे."',
      tease: 'पण मायेने दिलेले हेच दागिने पुढे न्यायालयात *खुनाचा पुरावा* ठरतात! एका निरपराध माणसाला फाशी होणार... पुढे काय होतं?',
    },
    en: {
      label: Q_EN,
      ask: '*Mṛcchakaṭika* is one of the best-loved plays in Sanskrit. It takes its name from a little boy’s toy.\n\nWhich toy?',
      options: ['A wooden horse', 'A clay cart', 'A rag doll', 'A golden top'],
      reveal: 'The boy was crying because the neighbour’s child had a cart of gold. Vasantasenā took off her jewels, filled his clay cart with them and said: have a golden one made.',
      tease: 'But in court those same jewels become *evidence of murder*! An innocent man is about to be put to death... What happens next?',
    },
  },
  {
    day: 83, emoji: '📖', answer: 4,
    mr: {
      label: Q_MR,
      ask: 'Novel ला आपण मराठीत *कादंबरी* म्हणतो.\n\nहा शब्द आला कुठून?',
      options: ['एका फुलाच्या नावावरून', 'पर्शियन भाषेतून', 'एका मराठी मासिकाच्या नावावरून', 'तेराशे वर्षांपूर्वीच्या एका संस्कृत पुस्तकावरून'],
      reveal: '*बाणभट्टांच्या* पुस्तकाचं नाव होतं कादंबरी, आणि ते त्याच्या नायिकेचं नाव. ते अर्धवट असतानाच बाणभट्ट गेले, आणि त्यांच्या मुलाने ते पूर्ण केलं.',
      tease: 'मग ही जगातली *पहिली* कादंबरी म्हणायची का?',
    },
    en: {
      label: Q_EN,
      ask: 'In Marathi, every novel is called a *kādambarī*.\n\nWhere does the word come from?',
      options: ['The name of a flower', 'The Persian language', 'An old Marathi magazine', 'A Sanskrit book, thirteen centuries old'],
      reveal: 'Kādambarī is the heroine of a book by *Bāṇabhaṭṭa*, and its title. He died before it was finished, and his son completed it.',
      tease: 'So was this the *first* novel in the world?',
    },
  },
  {
    day: 84, emoji: '🔄', answer: 1,
    mr: {
      label: 'आजचा खेळ',
      ask: 'यातलं कोणतं वाक्य *उलट वाचलं तरी तेच* राहतं? एकेक अक्षर मागून वाचून पाहा!',
      options: ['रामाला भाला मारा', 'आई बाजारात गेली', 'नदी सागराला मिळाली', 'राजा रथात बसला'],
      close: 'उत्तर आकड्याने कळवा. तुम्हाला असं दुसरं वाक्य माहीत असेल, तर तेही लिहा! 😊',
      reveal: 'रा-मा-ला-भा-ला-मा-रा. दोन्हीकडून सारखंच!',
      tease: 'आपलं वाक्य दोन दिशांनी वाचता येतं. चौदाशे वर्षांपूर्वी *भारवींनी* असा श्लोक लिहिला, जो *डावीकडून, उजवीकडून, वरून आणि खालून* सारखाच वाचता येतो. खोटं वाटतं? स्वतः वाचून पाहा.',
      cta: 'श्लोक इथे पाहा',
    },
    en: {
      label: 'Today’s game',
      ask: 'Which of these reads *the same backwards*? Try it letter by letter!',
      options: ['Never odd or even', 'A stitch in time', 'Once upon a time', 'Better late than never'],
      close: 'Reply with a number. And if you know another one, share it! 😊',
      reveal: 'Ignore the spaces, and it is the same from both ends.',
      tease: 'Ours works in two directions. Fourteen centuries ago *Bhāravi* wrote a verse that reads the same from *left, right, top and bottom*. Hard to believe? Try it yourself.',
      cta: 'See the verse here',
    },
  },
  {
    day: 85, emoji: '👄', answer: 2,
    mr: {
      label: 'आजचा खेळ',
      ask: 'यातलं कोणतं वाक्य *ओठ एकमेकांना न लावता* बोलता येतं? मोठ्याने म्हणून पाहा!',
      options: ['मला पाणी पाहिजे', 'आई, जरा चहा दे ना', 'बाबा कुठे गेले?', 'आज खूप पाऊस आहे'],
      close: 'उत्तर आकड्याने कळवा. आणि जमलं, तर असंच एक वाक्य तुम्हीही तयार करा! 😊',
      reveal: 'प, फ, ब, भ, म म्हणताना ओठ मिटतातच. बाकीच्या तिन्ही वाक्यांत यांतलं एखादं अक्षर आहे.',
      tease: 'तुम्ही एक वाक्य बोललात. तेराशे वर्षांपूर्वी *दंडी* या कवीने अशी *एक अख्खी गोष्ट* लिहिली! कारण ती सांगणाऱ्या तरुणाला ओठ मिटले की दुखायचं. काय झालं होतं त्याच्या ओठांना?',
    },
    en: {
      label: 'Today’s game',
      ask: 'Which of these can you say *without your lips touching*? Try them aloud!',
      options: ['My mother bought apples', 'The night is cold', 'Please come home', 'Bring me water'],
      close: 'Reply with a number. Then make up a sentence of your own! 😊',
      reveal: 'You cannot say p, b or m without closing your lips, and each of the others has at least one.',
      tease: 'You managed one sentence. Thirteen hundred years ago the poet *Daṇḍin* wrote *a whole story* that way, because it hurt the young man telling it to close his lips. What had happened to them?',
    },
  },
  {
    day: 86, emoji: '🪈', answer: 4,
    mr: {
      label: Q_MR,
      ask: 'आख्यायिका सांगते, *गीतगोविंद* लिहिताना जयदेवांचा हात एका ओळीपाशी थांबला. ती लिहायला मन धजेना. ते अंघोळीला गेले. परत येऊन पाहतात तर ओळ लिहिलेली!\n\nकोणी लिहिली होती?',
      options: ['त्यांच्या पत्नीने', 'त्यांच्या शिष्याने', 'राजाने', 'साक्षात कृष्णाने'],
      reveal: 'जी ओळ लिहायला कवीला संकोच वाटला, ती देवाने स्वतःच येऊन लिहिली, अशी ही गोड गोष्ट आहे.',
      tease: 'पण असं काय होतं त्या ओळीत, की जयदेवांना ती लिहायचं धाडस होईना?',
    },
    en: {
      label: Q_EN,
      ask: 'Legend says that while writing the *Gītagovinda*, Jayadeva stopped at one line. He did not dare to write it, and went to bathe. When he came back, the line was there!\n\nWho had written it?',
      options: ['His wife', 'His pupil', 'The king', 'Kṛṣṇa himself'],
      reveal: 'The line that the poet was too shy to write, God came and wrote himself. So the loving story goes.',
      tease: 'But what was in that line, that Jayadeva did not dare to write it?',
    },
  },
  {
    day: 87, emoji: '🧅', answer: 3,
    mr: {
      label: Q_MR,
      ask: '*"कांदा मुळा भाजी, अवघी विठाई माझी."*\n\nभाजीच्या मळ्यातच विठ्ठल पाहणारे हे संत कोण?',
      options: ['संत तुकाराम', 'संत नामदेव', 'संत सावता माळी', 'संत चोखामेळा'],
      reveal: 'मळा हेच त्यांचं पंढरपूर. नामदेवांना शिवणकामात, जनाबाईंना दळणात, आणि कबीरांना विणकामात देव भेटला.',
      tease: 'सगळे देवाची लेकरं, असं या संतांनी गायलं. मग त्यामुळे समाजातला *जातिभेद* संपला का?',
    },
    en: {
      label: Q_EN,
      ask: '*“Onions, radishes, greens: all of it is my Viṭhāī.”*\n\nWhich saint saw God in his vegetable patch?',
      options: ['Tukārām', 'Nāmdev', 'Sāvatā Māḷī', 'Cokhāmeḷā'],
      reveal: 'Sāvatā was a gardener, and the garden was his temple. Nāmdev found God in his sewing, Janābāī at the grindstone and Kabīr at the loom.',
      tease: 'All are equal before God, these saints sang. Did that put an end to *caste*?',
    },
  },
  {
    day: 88, emoji: '🌧️', answer: 1,
    mr: {
      label: Q_MR,
      ask: 'धो धो पाऊस. काळोखात एका अरुंद ओसरीवर तीन अनोळखी कवी कसेबसे उभे आहेत. एकदम दाटी वाटू लागते. *चौथं कोणीतरी आलंय,* पण दिसत नाही!\n\nतमिळ परंपरेतल्या या गोष्टीत तो चौथा कोण?',
      options: ['साक्षात विष्णू', 'वेश बदललेला राजा', 'लपलेला चोर', 'वाट चुकलेलं मूल'],
      reveal: 'हे तिघे म्हणजे पहिले तीन *आळवार*. तमिळ प्रदेशातले बारा विष्णुभक्त संतकवी आळवार म्हणून ओळखले जातात.',
      tease: 'पण ओसरीवर दिवाच नव्हता. मग इतक्या काळोखात त्यांना तो *दिसला* कसा?',
    },
    en: {
      label: Q_EN,
      ask: 'Pouring rain. In the dark, three poets who have never met stand squeezed into one narrow porch. Suddenly it feels crowded. *A fourth has come in,* but they cannot see him!\n\nWho is he, in this old Tamil story?',
      options: ['Viṣṇu himself', 'A king in disguise', 'A thief in hiding', 'A lost child'],
      reveal: 'The three were the first *Āḻvārs*, the twelve Tamil poet-saints who sang to Viṣṇu.',
      tease: 'But there was no lamp on that porch. So how did they manage to *see* him in the dark?',
    },
  },
  {
    day: 89, emoji: '🛕', answer: 2,
    mr: {
      label: Q_MR,
      ask: '*पूसलार* नावाच्या गरीब भक्ताला शिवाचं मंदिर बांधायचं होतं. जवळ पैसे नव्हते, आणि कोणी दिलेही नाहीत. तरी त्यांनी मंदिर पूर्ण केलं! पाया, खांब, कळस, सगळं.\n\nकसलं होतं ते मंदिर?',
      options: ['मातीचं', 'मनातलं', 'लाकडाचं', 'फुलांचं'],
      reveal: 'रोज डोळे मिटून त्यांनी दगडावर दगड चढवला, आणि प्रतिष्ठेचा दिवसही ठरवला. त्रेसष्ट शिवभक्त *नायनारांपैकी* हे एक.',
      tease: 'त्याच दिवशी राजाच्या भव्य दगडी मंदिराचीही प्रतिष्ठा होती. मग शिव कोणाकडे गेले? आणि राजाला ते कळलं कसं?',
    },
    en: {
      label: Q_EN,
      ask: 'A poor man called *Pūcalār* longed to build a temple for Śiva. He had no money, and nobody gave him any. Yet he finished it: foundation, pillars, spire and all!\n\nWhere was this temple?',
      options: ['On a sandbank in the river', 'In his mind', 'In a cave', 'In the king’s garden'],
      reveal: 'Every day he closed his eyes and laid stone upon stone, and then he fixed a day for the consecration. He is one of the sixty-three *Nāyaṉārs*, the Tamil devotees of Śiva.',
      tease: 'The king’s great stone temple was to be consecrated on that very day. Which one did Śiva visit? And how did the king find out?',
    },
  },
  {
    day: 90, emoji: '🏙️', answer: 3,
    mr: {
      label: Q_MR,
      ask: 'पाचशे वर्षांपूर्वी काशीच्या संत रोहिदासांनी आपल्या स्वप्नातल्या शहराचं वर्णन केलं. त्याचं नाव *बेगमपुरा.*\n\nया नावाचा अर्थ काय?',
      options: ['राणीचं शहर', 'सोन्याचं शहर', 'दुःख नसलेलं शहर', 'नदीकाठचं शहर'],
      reveal: 'फसलात का? 😄 हे *बेगम* नाही, *बे-गम* आहे. गम म्हणजे दुःख, आणि बे-गम म्हणजे जिथे दुःख नाही.',
      tease: 'त्या शहराचं वर्णन म्हणजे तिथे काय काय *नाही*, याची यादीच आहे. दुःखाशिवाय आणखी काय नव्हतं तिथे?',
    },
    en: {
      label: Q_EN,
      ask: 'Five hundred years ago the saint Ravidās of Banaras described the city of his dreams. He called it *Begampurā*.\n\nWhat does the name mean?',
      options: ['City of the queen', 'City of gold', 'City without sorrow', 'City by the river'],
      reveal: 'Did you think of a begum? 😄 It is *be-gam*: gam is sorrow, and be-gam is “without sorrow”.',
      tease: 'He describes the city mostly by what is *not* there. Besides sorrow, what else was missing?',
    },
  },
  {
    day: 91, emoji: '🐎', answer: 1,
    mr: {
      label: Q_MR,
      ask: 'आळंदीहून निघालेल्या वारीत *रिंगण* होतं. एक घोडा दौडतो, पण त्यावर कोणीच बसलेलं नसतं.\n\nत्यावर कोण स्वार आहे, अशी वारकऱ्यांची श्रद्धा आहे?',
      options: ['ज्ञानेश्वर माउली', 'विठ्ठल', 'संत नामदेव', 'पुंडलिक'],
      reveal: 'तो *माउलींचा अश्व*. तो धावून गेला, की त्याच्या टापांखालची माती कपाळाला लावायला वारकरी धाव घेतात.',
      tease: 'आपल्याला वाटतं, वारी ज्ञानेश्वरांनी सुरू केली. खरंच का?',
    },
    en: {
      label: Q_EN,
      ask: 'On the great walk from Āḷandī to Paṇḍharpūr there is a ceremony called *riṅgaṇ*. A horse gallops round a circle with nobody on its back.\n\nWho do the walkers believe is riding it?',
      options: ['Jñāneśvar', 'Viṭṭhal', 'Nāmdev', 'Puṇḍalīk'],
      reveal: 'It is *Māulī’s horse*, Māulī being the loving name, “mother”, for Jñāneśvar. When it has passed, people rush to touch the earth under its hooves.',
      tease: 'Many of us think that Jñāneśvar began this walk. Did he?',
    },
  },
  {
    day: 92, emoji: '👁️', answer: 4,
    mr: {
      label: Q_MR,
      ask: 'नवी मूर्ती घडते, पण डोळे कोरेच ठेवतात. शेवटी ते सोन्याच्या सुईने उघडतात. ती पहिली नजर फार प्रखर मानतात, म्हणून समोर माणूस उभा राहत नाही.\n\nमग समोर काय धरतात?',
      options: ['दिवा', 'फुलं', 'शंख', 'आरसा'],
      reveal: 'देवाची पहिली नजर स्वतःवरच पडते! दगडाचा देव होईपर्यंतचे असे सगळे टप्पे *आगम* ग्रंथांत सांगितले आहेत.',
      tease: 'पण पुढे कधी मूर्ती भंगली, तर? तिच्यातल्या देवाचं काय करायचं, याचंही उत्तर या ग्रंथांत आहे.',
    },
    en: {
      label: Q_EN,
      ask: 'When a new temple image is carved, its eyes are left blank. At the end they are opened with a golden needle. That first gaze is thought to be so fierce that nobody stands before it.\n\nWhat is held up instead?',
      options: ['A lamp', 'Flowers', 'A conch', 'A mirror'],
      reveal: 'The deity’s first glance falls on itself! The *Āgamas* describe each step by which a stone becomes a god.',
      tease: 'And if the image is badly broken one day? The texts also say what must happen to the god who lives in it.',
    },
  },
  {
    day: 93, emoji: '🐄', answer: 2,
    mr: {
      label: Q_MR,
      ask: 'शिवभक्तांचा एक जुना पंथ होता, *पाशुपत.* आपलं पाप घालवायची त्यांची युक्ती अजब होती!\n\nते लोकांसमोर मुद्दाम काय करायचे?',
      options: ['उलटे चालायचे', 'लंगडत चालायचे', 'झाडावर राहायचे', 'राजाशी भांडायचे'],
      reveal: 'का? म्हणजे लोक हसतील आणि अपमान करतील. विनाकारण अपमान करणारा आपलं पापही घेऊन जातो, असं ते मानत.',
      tease: 'शैव म्हणतात, आपण सगळे दावणीला बांधलेल्या गाईसारखे आहोत. पण ती *दोरी सोडवतो कोण?* यावर ते हजार वर्षं वाद घालत राहिले. पाच उत्तरं ऐका.',
    },
    en: {
      label: Q_EN,
      ask: 'The *Pāśupatas* were an old order of Śiva’s devotees. They had a very odd way of getting rid of their sins!\n\nWhat did they do on purpose, in front of people?',
      options: ['Walk backwards', 'Limp', 'Live in trees', 'Quarrel with kings'],
      reveal: 'Why? So that people would laugh and insult them. Whoever insults you without cause, they believed, carries your sins away.',
      tease: 'We are all like a cow tied to a post, say the Śaivas. But *who unties the rope?* They argued over that for a thousand years. Hear five answers.',
    },
  },
  {
    day: 94, emoji: '🦅', answer: 1,
    mr: {
      label: Q_MR,
      ask: 'मध्य प्रदेशात विदिशाजवळ दोन हजार वर्षांहून जुना *गरुडस्तंभ* उभा आहे. वासुदेवासाठी उभारलेला.\n\nतो कोणी उभारला?',
      options: ['एका ग्रीक राजदूताने', 'सम्राट अशोकाने', 'एका चिनी यात्रेकरूने', 'चोळ राजाने'],
      reveal: 'त्याचं नाव हेलिओडोरस. स्तंभावरच्या लेखात तो स्वतःला *भागवत*, म्हणजे वासुदेवाचा भक्त म्हणवतो!',
      tease: 'देव वैकुंठात आहे, हृदयातही आहे. मग तो *मूर्तीत* कशाला येतो? एका तमिळ आचार्यांनी याचं उत्तर तहानेच्या गोष्टीने दिलं.',
    },
    en: {
      label: Q_EN,
      ask: 'Near Vidisha in Madhya Pradesh stands a *Garuḍa pillar*, more than two thousand years old, raised in honour of Vāsudeva.\n\nWho put it up?',
      options: ['A Greek ambassador', 'Emperor Aśoka', 'A Chinese pilgrim', 'A Cōḻa king'],
      reveal: 'His name was Heliodorus. In the inscription he calls himself a *bhāgavata*, a devotee of Vāsudeva!',
      tease: 'God is in heaven, and also in the heart. Then why would he live in an *image*? A Tamil teacher answered with a story about thirst.',
    },
  },
  {
    day: 95, emoji: '🌺', answer: 3,
    mr: {
      label: Q_MR,
      ask: 'कालीच्या गळ्यात *पन्नास मुंडक्यांची माळ* असते. पाहून भीती वाटते ना?\n\nपण तंत्रग्रंथांनुसार ती पन्नास मुंडकी म्हणजे काय?',
      options: ['पन्नास राक्षस', 'पन्नास राजे', 'वर्णमालेची पन्नास अक्षरं', 'पन्नास गावं'],
      reveal: 'सगळे शब्द अक्षरांतून येतात, आणि सगळं जग शब्दांतून. तेच जग तिच्या गळ्यात!',
      tease: 'म्हणजे हे चित्र घाबरवण्यासाठी नाही, वाचण्यासाठी आहे. मग तिची *बाहेर आलेली जीभ* काय सांगते?',
    },
    en: {
      label: Q_EN,
      ask: 'Kālī wears a *garland of fifty heads*. It is a frightening sight.\n\nBut what do the fifty heads stand for in the Tantric texts?',
      options: ['Fifty demons', 'Fifty kings', 'Fifty letters of the alphabet', 'Fifty villages'],
      reveal: 'All words are made of letters, and the whole world is spoken in words. She wears that world around her neck!',
      tease: 'So the picture is not there to scare us. It is there to be read. Then what does her *tongue* say?',
    },
  },
  {
    day: 96, emoji: '🚪', answer: 2,
    mr: {
      label: Q_MR,
      ask: 'अनेक तंत्रग्रंथ म्हणजे दोघांमधल्या गप्पा आहेत. ती विचारते, तो सांगतो. आणि सगळं ऐकून ती म्हणते, *"माझी शंका अजून आहेच!"*\n\nहे दोघे कोण?',
      options: ['राम आणि सीता', 'शिव आणि पार्वती', 'सत्यवान आणि सावित्री', 'नल आणि दमयंती'],
      reveal: 'देवीने शंका विचारली, म्हणून हे ज्ञान आपल्यापर्यंत आलं, असं हे ग्रंथ सांगतात. प्रश्न विचारणं इथे कमीपणाचं नाही!',
      tease: '"हे गुप्त ठेवा," असं हे ग्रंथ सारखं बजावतात. मग आज ते सगळे *इंटरनेटवर* कसे? गुपित फुटलं का?',
    },
    en: {
      label: Q_EN,
      ask: 'Many Tantras are written as a conversation between two people. She asks and he explains. And after hearing it all she says: *“I still have my doubts!”*\n\nWho are they?',
      options: ['Rāma and Sītā', 'Śiva and Pārvatī', 'Satyavān and Sāvitrī', 'Nala and Damayantī'],
      reveal: 'We have this knowledge because the Goddess asked, the texts say. There is no shame in asking questions here!',
      tease: '“Keep this secret,” the books warn again and again. Then why are they all on the *internet* today? Is the secret out?',
    },
  },
  {
    day: 97, emoji: '🪨', answer: 3,
    mr: {
      label: Q_MR,
      ask: 'काश्मीरच्या *शिवसूत्रांत* काही वाक्यं फक्त दोन शब्दांची आहेत. त्यातलंच एक:\n\n*"आत्मा हा ______ आहे."*\n\nरिकामी जागा भरा!',
      options: ['राजा', 'प्रवासी', 'नर्तक', 'पक्षी'],
      reveal: '*नर्तक आत्मा.* मूल, आई, बाप, जिंकणारा, हरणारा, या सगळ्या भूमिका तोच करतो. आणि डोळे, कान म्हणजे त्याचे प्रेक्षक!',
      tease: 'ही सूत्रं श्रीनगरजवळच्या एका मोठ्या *खडकावर* कोरलेली सापडली, असं सांगतात. खरंच का?',
    },
    en: {
      label: Q_EN,
      ask: 'Some of the *Śiva-sūtras* of Kashmir are only two words long. Here is one:\n\n*“The self is a ______.”*\n\nFill in the blank!',
      options: ['king', 'traveller', 'dancer', 'bird'],
      reveal: '*Nartaka ātmā.* Child, parent, winner, loser: it plays every part. And the eyes and ears are its audience!',
      tease: 'People say these sūtras were found carved on a great *rock* near Srinagar. Were they really?',
    },
  },
  {
    day: 98, emoji: '⚡', answer: 4,
    mr: {
      label: Q_MR,
      ask: 'डोक्यातले विचार क्षणभर *एकदम थांबतात.* असं कधी झालंय?\n\nकाश्मीरच्या *स्पन्दकारिकेनुसार* हे कधी घडतं?',
      options: ['खूप राग आला की', 'अचानक खूप आनंद झाला की', '"आता काय करू?" असं झालं की', 'या तिन्ही वेळी'],
      reveal: 'त्या क्षणी विचारांखालची जिवंत थरथर जाणवते, असं हा ग्रंथ म्हणतो. तिलाच नाव आहे *स्पन्द*.',
      tease: 'म्हणजे ध्यान करायचं, तर आधी *रागवायला* हवं का? 😄',
    },
    en: {
      label: Q_EN,
      ask: 'For a moment, every thought in your head *stops*. Has that ever happened to you?\n\nWhen does it happen, according to the *Spanda-kārikā* of Kashmir?',
      options: ['When you are furious', 'When sudden joy strikes', 'When you have no idea what to do', 'At all three'],
      reveal: 'In that instant, the text says, you can feel the living pulse beneath your thoughts. It calls this *spanda*.',
      tease: 'So must we get *angry* before we can meditate? 😄',
    },
  },
  {
    day: 99, emoji: '🤧', answer: 1,
    mr: {
      label: Q_MR,
      ask: '*विज्ञानभैरव* या ग्रंथात मन शांत करण्याच्या *११२ वाटा* सांगितल्या आहेत.\n\nयातली एक वाट खरंच त्यात आहे. कोणती?',
      options: ['शिंक येण्याचा क्षण', 'घरातली भांडी मोजणं', 'नदीत नाणं टाकणं', 'दिवसभर न बोलणं'],
      reveal: 'शिंकताना दुसरा कुठला विचार येतो का? नाही ना! तोच क्षण पकडा, असं हा ग्रंथ म्हणतो.',
      tease: 'यासाठी आसन नको, मंदिर नको. सकाळी जाग येण्यापासून रात्री झोप लागेपर्यंत अशी आणखी कोणती दारं आपल्या *साध्या दिवसात* आहेत?',
    },
    en: {
      label: Q_EN,
      ask: 'The *Vijñāna Bhairava* gives *112 ways* to quieten the mind.\n\nOne of these really is among them. Which?',
      options: ['The moment of a sneeze', 'Counting the pots in your kitchen', 'Dropping a coin in a river', 'Not speaking all day'],
      reveal: 'Can you think of anything else while you sneeze? No! Catch that very moment, says the book.',
      tease: 'No cushion needed, and no temple. From waking up to falling asleep, what other doors are hidden in an *ordinary day*?',
    },
  },
  {
    day: 100, emoji: '🎉', answer: 2,
    mr: {
      label: 'शंभरावा दिवस! आजचा प्रश्न',
      ask: 'मोक्ष मिळतो, म्हणजे नेमकं काय होतं? दहाव्या शतकातले काश्मीरचे *उत्पलदेव* यांचं मत वेगळंच होतं.\n\nत्यांच्या मते मोक्ष कशासारखा?',
      options: ['उंच डोंगर चढण्यासारखा', 'हरवलेला चष्मा नाकावरच सापडण्यासारखा', 'मोठी परीक्षा पास होण्यासारखा', 'दूरचा प्रवास संपण्यासारखा'],
      reveal: 'चष्म्याचं उदाहरण आपलं, पण विचार त्यांचा. मोक्ष मिळवायचा नसतो, *ओळखायचा* असतो. जे आधीपासून आहे, त्याचीच ओळख पटते. म्हणून नाव *प्रत्यभिज्ञा.*',
      tease: 'याच परंपरेतले महान *अभिनवगुप्त* बाराशे शिष्यांसह एका गुहेत गेले, आणि परत आलेच नाहीत, असं काश्मीरमध्ये सांगतात. खरं काय?',
    },
    en: {
      label: 'Day one hundred! Today’s question',
      ask: 'What happens when someone is liberated? *Utpaladeva* of Kashmir, in the tenth century, had an unusual answer.\n\nIn his view, what is liberation like?',
      options: ['Climbing a high mountain', 'Finding your lost glasses on your own nose', 'Passing a great examination', 'Coming to the end of a long journey'],
      reveal: 'The glasses are our example, but the thought is his. Liberation is not something you gain. You *recognise* what was there all along. Hence the name *Pratyabhijñā*, recognition.',
      tease: 'People in Kashmir say that the great *Abhinavagupta*, of this same school, walked into a cave with 1,200 pupils and never came out. Is it true?',
    },
  },
];

export const BANK_FIRST = QUESTION_BANK[0].day;
export const BANK_LAST = QUESTION_BANK[QUESTION_BANK.length - 1].day;

const STEPS = JOURNEYS.find((j) => j.id === COMPLETE_PATH_ID)!.steps;
export const bankStep = (day: number) => STEPS[day - 1];
export const bankPath = (day: number) => `${bankStep(day).path}?j=${COMPLETE_PATH_ID}&s=${day - 1}`;

const toDeva = (n: number) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[+d]);
const KEYCAPS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣'];

export function buildBankMessage(d: BankDay, slot: BankSlot, lang: BankLang, siteUrl: string): string {
  const t = d[lang];
  const mr = lang === 'mr';
  if (slot === 'morning') {
    return [
      `${d.emoji} *${t.label} · ${mr ? `दिवस ${toDeva(d.day)}` : `Day ${d.day}`}*`,
      '',
      t.ask,
      '',
      ...t.options.map((o, i) => `${KEYCAPS[i]} ${o}`),
      '',
      t.close ?? (mr ? 'तुमचा अंदाज आकड्याने कळवा. गूगल न करता! 😊\nउत्तर आज संध्याकाळी.' : 'Reply with a number. No Googling! 😊\nAnswer this evening.'),
    ].join('\n');
  }
  const minutes = bankStep(d.day).minutes;
  return [
    `✅ *${mr ? 'उत्तर' : 'Answer'}: ${KEYCAPS[d.answer - 1]} ${t.options[d.answer - 1]}*`,
    '',
    t.reveal,
    '',
    t.tease,
    '',
    mr ? `👉 ${t.cta ?? 'उत्तर इथे वाचा'} (${toDeva(minutes)} मिनिटं):` : `👉 ${t.cta ?? 'Find out here'} (${minutes} min read):`,
    `${siteUrl}${bankPath(d.day)}`,
  ].join('\n');
}
