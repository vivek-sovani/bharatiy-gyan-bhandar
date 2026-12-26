export type EssayBlock = string | { picture: string } | { deva: string[]; translit: string[]; meaning: string; source: string };
type EssayText = {
  title: string;
  dek: string;
  opening: EssayBlock[];
  sections: { head: string; body: EssayBlock[] }[];
  views: [string, string][];
  today: { head: string; body: string[] };
  more: { label: string; path: string }[];
};
export type Essay = { id: string; en: EssayText; mr: EssayText; sources: { text: string; href?: string }[] };

const FROGS = { deva: ['यदेषामन्यो अन्यस्य वाचं', 'शाक्तस्येव वदति शिक्षमाणः ।'], translit: ['yad eṣām anyo anyasya vācaṃ', 'śāktasyeva vadati śikṣamāṇaḥ'] };
const WORST = { deva: ['गीती शीघ्री शिरःकम्पी तथा लिखितपाठकः ।', 'अनर्थज्ञोऽल्पकण्ठश्च षडेते पाठकाधमाः ॥'], translit: ['gītī śīghrī śiraḥkampī tathā likhitapāṭhakaḥ', 'anarthajño’lpakaṇṭhaś ca ṣaḍ ete pāṭhakādhamāḥ'] };
const POST = { deva: ['स्थाणुरयं भारहारः किलाभूद्', 'अधीत्य वेदं न विजानाति योऽर्थम् ।'], translit: ['sthāṇur ayaṃ bhārahāraḥ kilābhūd', 'adhītya vedaṃ na vijānāti yo’rtham'] };

export const ESSAY_PAGES: Essay[] = [
  {
    id: 'vedas-without-writing',
    en: {
      title: 'How did the Vedas survive without writing?',
      dek: 'For many centuries there was no book to look things up in. The Vedas lived only in people who had learnt them by heart. How did they make sure that nobody changed a word?',
      opening: [
        'After a long, hot summer the first rain falls and the pond fills. One frog croaks, and another answers with the same sound. A poet of the Ṛgveda watched this and was reminded of a classroom.',
        { ...FROGS, meaning: 'One of them repeats the words of another, as a pupil repeats the words of his teacher.', source: 'Ṛgveda 7.103.5' },
        'It is a playful line, but it also describes how people learnt in those days. One person speaks and another repeats. There is no book in the picture.',
        'The Ṛgveda alone has 1,028 hymns and more than ten thousand verses. In a whispering game a single sentence changes after ten children. So how could so many verses be passed on for more than a hundred generations?',
      ],
      sections: [
        { head: 'The teacher was the book', body: [
          'A pupil went to live with his teacher as a boy and stayed for years. The teacher recited a line, and the pupil repeated it until the sound, the length and the pitch were all right. Only then did they move to the next line.',
          'We might think that a written page would have made this easier. The teachers thought the opposite. The Pāṇinīya Śikṣā, a handbook of pronunciation, lists the six worst kinds of reciter.',
          { ...WORST, meaning: 'One who sings it, one who hurries, one who shakes his head, one who reads from a written page, one who does not know the meaning, and one with a weak voice: these six are the worst reciters.', source: 'Pāṇinīya Śikṣā 32' },
          'So the person reading from a page stands beside the one who mumbles. The reason is easy to see. If you say a word wrongly, a page stays silent, but a teacher stops you at once.',
        ] },
        { head: 'They made every mistake visible', body: [
          'Even a good teacher can forget. So the reciters also learnt the same verse in several different patterns. In some of them the words are said in pairs, and in others they go forward, backward and forward again.',
          { picture: 'count-the-word' },
          'This is the heart of the method. The patterns do not make a mistake impossible. They make sure that it is noticed. If one word is changed or left out, it no longer agrees with the same word in the other places.',
          'We do something similar when we read a phone number back to the person who gave it. Computers also send a little extra information with a file, so that the receiver can tell whether something was lost on the way.',
        ] },
        { head: 'The sound was kept, but was the meaning?', body: [
          'This care had a price. A boy could learn thousands of verses perfectly without understanding them. The old teachers knew it, and one of them said so sharply. The scholar Yāska quotes this verse in his Nirukta, a book on the meaning of difficult Vedic words.',
          { ...POST, meaning: 'One who has learnt the Veda but does not know its meaning is only a post that carries a load.', source: 'Nirukta 1.18' },
          'In the same book we meet a man called Kautsa, who claimed that the mantras have no meaning at all. Yāska did not hide this view. He wrote it down and answered it point by point.',
          'Many words had already become difficult by that time. Separate fields of study therefore grew up around the Veda: pronunciation, grammar, the origin of words, metre, ritual and the calendar. These are the six Vedāṅgas. The wish to keep one text safe gave rise to several sciences.',
        ] },
        { head: 'Who was not allowed to learn?', body: [
          'A chain of people is only as wide as the people who are let into it. The hymns of the Ṛgveda carry the names of women such as Ghoṣā and Apālā. Yet later law books closed Vedic study to Śūdras, and in the course of time to women as well.',
          'The Dharmasūtra of Gautama even lays down cruel punishments for a Śūdra who listens to the Veda. We should not leave this out when we praise the method. The same rule that every sound must be guarded was joined to another rule about who may hear it.',
          'Many of the excluded found other ways. The saints of Maharashtra put the thoughts of the Gītā and the Upaniṣads into Marathi, and everybody could sing their songs.',
        ] },
        { head: 'What happened when writing came?', body: [
          'In the third century BCE Emperor Aśoka had his messages carved on rocks and pillars across India. Writing was therefore well known by then. The reciters still went on teaching by ear.',
          'About a thousand years ago the scholar al-Bīrūnī reported that the Brahmins did not allow the Veda to be written down. He also tells of a man in Kashmir who had written it down not long before, because he was afraid that it would be forgotten.',
          'Palm leaves and birch bark do not last long in a hot, damp climate, and insects eat them. The surviving manuscripts of the Ṛgveda are therefore much younger than the hymns. Thirty of them are kept at the Bhandarkar Institute in Pune, and in 2007 they were added to UNESCO’s Memory of the World register.',
        ] },
      ],
      views: [
        ['Was it really done without writing?', 'The anthropologist Jack Goody doubted it. He thought that such a long text could not stay so exact unless people had a written copy to check against. Frits Staal, Harry Falk and Michael Witzel disagreed. They pointed to the recitation patterns, which can do the checking without a book. Most scholars of the Veda today accept that the hymns were handed down by mouth.'],
        ['Did nothing change at all?', 'Something did. The hymns were first collected and put in order, and some sounds were made to follow later pronunciation. Different schools also have slightly different texts. But after the text was fixed, schools that lived far apart kept it almost the same. That is the remarkable part.'],
      ],
      today: { head: 'What does this tell us today?', body: [
        'UNESCO says that there were once more than a thousand branches of Vedic recitation and that only thirteen survive. They were not lost because reciters made mistakes. They were lost because at some point no new pupil came.',
        'Today we keep everything on our phones, and we rarely check whether we could still find it in twenty years. The old reciters remind us that something is safe only when someone cares enough to learn it and to teach it.',
        'You can try this at home. Teach a child a four-line poem only by speaking, without showing it in writing. The next day, ask the child to teach it to someone else. Then listen to what has changed.',
      ] },
      more: [
        { label: 'Śikṣā, the science of pronunciation', path: '/vedangas/shiksha/' },
        { label: 'The frog hymn', path: '/vedas/suktas/manduka-sukta/' },
        { label: 'Nirukta, the meaning of old words', path: '/vedangas/nirukta/' },
        { label: 'The four Vedas', path: '/vedas/' },
      ],
    },
    mr: {
      title: 'लिहून न ठेवताही वेद कसे टिकले?',
      dek: 'कित्येक शतके वेदांचे पुस्तकच नव्हते. ज्यांनी ते पाठ केले होते, त्यांच्याच तोंडी ते होते. मग एखादा शब्दही बदलू नये, म्हणून या लोकांनी काय केले?',
      opening: [
        'कडक उन्हाळ्यानंतर पहिला पाऊस पडतो आणि तळे भरते. एक बेडूक ओरडतो, आणि दुसरा तसाच आवाज काढून त्याला उत्तर देतो. ऋग्वेदातल्या एका ऋषींनी हे पाहिले, आणि त्यांना पाठशाळेची आठवण झाली.',
        { ...FROGS, meaning: 'जसा शिष्य गुरूंचे शब्द पुन्हा म्हणतो, तसा यांतला एक बेडूक दुसऱ्याचे बोलणे पुन्हा म्हणतो.', source: 'ऋग्वेद ७.१०३.५' },
        'ही ओळ गमतीची आहे, पण त्या काळी शिक्षण कसे चालत असे, हेही तिच्यातून कळते. एक जण म्हणतो आणि दुसरा त्याच्यामागून म्हणतो. या चित्रात पुस्तक कुठेच नाही.',
        'एकट्या ऋग्वेदात १,०२८ सूक्ते आणि दहा हजारांहून अधिक ऋचा आहेत. कानगोष्टींच्या खेळात दहा मुलांतच एक वाक्य बदलून जाते. मग इतक्या ऋचा शंभराहून अधिक पिढ्यांपर्यंत कशा पोहोचल्या?',
      ],
      sections: [
        { head: 'गुरू हेच पुस्तक होते', body: [
          'मुलगा लहानपणीच गुरूंकडे राहायला जाई आणि कित्येक वर्षे तिथेच राही. गुरू एक ओळ म्हणत, आणि शिष्य ती पुन्हा पुन्हा म्हणे. उच्चार, ऱ्हस्व-दीर्घ आणि स्वर हे सगळे बरोबर जमले, की मगच पुढची ओळ सुरू होई.',
          'लिहिलेले पान समोर असते, तर हे काम सोपे झाले असते, असे आपल्याला वाटेल. त्या काळच्या गुरूंचे मत मात्र अगदी उलट होते. पाणिनीय शिक्षा हा उच्चारशास्त्राचा ग्रंथ आहे. त्यात सर्वांत वाईट पाठ करणाऱ्यांचे सहा प्रकार सांगितले आहेत.',
          { ...WORST, meaning: 'गाण्यासारखे म्हणणारा, घाईघाईने म्हणणारा, डोके हलवणारा, लिहिलेले पाहून वाचणारा, अर्थ न जाणणारा आणि बारीक आवाजाचा, असे हे सहा जण सर्वांत वाईट पाठक आहेत.', source: 'पाणिनीय शिक्षा ३२' },
          'म्हणजे पाहून वाचणे हा त्या काळी दोष मानला जात होता. त्याचे कारणही सोपे आहे. आपण एखादा शब्द चुकीचा म्हटला, तर पान काहीच बोलत नाही. गुरू मात्र लगेच थांबवतात.',
        ] },
        { head: 'चूक लपूच शकणार नाही, अशी पद्धत', body: [
          'गुरूंनाही कधीतरी विसर पडू शकतो. म्हणून एकच ऋचा वेगवेगळ्या पद्धतींनी पाठ करत असत. एका पद्धतीत शब्द जोडीने म्हणतात, तर दुसरीत तेच शब्द आधी सरळ, मग उलटे आणि पुन्हा सरळ म्हणतात.',
          { picture: 'count-the-word' },
          'या पद्धतीचे खरे महत्त्व इथे आहे. चूक कधी होणारच नाही, असे ती म्हणत नाही. पण झालेली चूक लगेच लक्षात येईल, याची ती काळजी घेते. एक शब्द बदलला किंवा गळला, तर इतर ठिकाणी आलेल्या त्याच शब्दाशी तो जुळत नाही.',
          'कोणी फोन नंबर सांगितला, की आपण तो पुन्हा म्हणून खात्री करतो. हीसुद्धा तशीच युक्ती आहे. संगणकही एखादी फाइल पाठवताना तिच्याबरोबर थोडी जास्तीची माहिती पाठवतो. त्यावरून वाटेत काही हरवले का, हे कळते.',
        ] },
        { head: 'उच्चार टिकला, पण अर्थाचे काय?', body: [
          'या काटेकोरपणाची एक बाजू अडचणीचीही होती. अर्थ न समजताही हजारो ऋचा अचूक पाठ करता येत होत्या. जुन्या आचार्यांना याची जाणीव होती. यास्कांनी अवघड वैदिक शब्दांचा अर्थ सांगणारा निरुक्त हा ग्रंथ लिहिला. त्यात त्यांनी एक परखड श्लोक दिला आहे.',
          { ...POST, meaning: 'जो वेद पाठ करतो, पण त्याचा अर्थ जाणत नाही, तो नुसता ओझे वाहणारा खांब आहे.', source: 'निरुक्त १.१८' },
          'याच ग्रंथात कौत्स नावाचे एक विद्वान भेटतात. मंत्रांना काही अर्थच नसतो, असे त्यांचे म्हणणे होते. यास्कांनी हे मत लपवले नाही. त्यांनी ते नोंदवले आणि त्यातल्या एकेका मुद्द्याला उत्तर दिले.',
          'तोपर्यंत वेदांतले बरेच शब्द समजायला अवघड झाले होते. म्हणून उच्चार, व्याकरण, शब्दांची व्युत्पत्ती, छंद, यज्ञविधी आणि कालगणना यांचा स्वतंत्र अभ्यास सुरू झाला. हीच सहा वेदांगे. एक ग्रंथ जपण्याच्या धडपडीतून अशी अनेक शास्त्रे उभी राहिली.',
        ] },
        { head: 'शिकण्याचा अधिकार कोणाला नव्हता?', body: [
          'ऋग्वेदातली काही सूक्ते घोषा आणि अपाला यांसारख्या स्त्रियांच्या नावावर आहेत. पुढच्या काळातल्या धर्मग्रंथांनी मात्र शूद्रांना वेद शिकण्याचा अधिकार नाकारला. काळाच्या ओघात स्त्रियांचाही हा अधिकार गेला.',
          'शूद्राने वेद ऐकले, तर त्याला क्रूर शिक्षा द्यावी, असे गौतम धर्मसूत्रात लिहिले आहे. या पद्धतीचे कौतुक करताना ही गोष्टही सांगायला हवी. प्रत्येक उच्चार जपायचा हा नियम होताच. पण तो कोणी ऐकायचा, यावरही बंधने होती.',
          'ज्यांना हा अधिकार नव्हता, त्यांच्यापैकी अनेकांनी दुसरे मार्ग शोधले. महाराष्ट्रातल्या संतांनी गीतेतले आणि उपनिषदांतले विचार मराठीत आणले. त्यांचे अभंग सगळ्यांना म्हणता येत होते.',
        ] },
        { head: 'लिहिण्याची कला आल्यावर काय झाले?', body: [
          'इसवी सनापूर्वी तिसऱ्या शतकात सम्राट अशोकांनी आपले संदेश देशभरातल्या खडकांवर आणि स्तंभांवर कोरून घेतले. म्हणजे त्या काळी लिहिण्याची कला चांगलीच माहीत होती. तरीही वेद शिकवणे ऐकूनच चालू राहिले.',
          'सुमारे हजार वर्षांपूर्वी अल-बिरुनी हे विद्वान भारतात आले होते. ब्राह्मण वेद लिहू देत नाहीत, असे त्यांनी नोंदवले आहे. काश्मीरमधल्या एका विद्वानांनी नुकतेच वेद लिहून काढले होते, असेही ते सांगतात. वेद विसरले जातील, अशी भीती त्या विद्वानांना वाटत होती.',
          'उष्ण आणि दमट हवेत ताडपत्रे आणि भूर्जपत्रे फार काळ टिकत नाहीत. त्यांना कीडही लागते. त्यामुळे ऋग्वेदाची आज मिळणारी हस्तलिखिते मूळ सूक्तांच्या मानाने खूप अलीकडची आहेत. त्यांतली तीस हस्तलिखिते पुण्याच्या भांडारकर संस्थेत आहेत. २००७ मध्ये युनेस्कोने ती ‘मेमरी ऑफ द वर्ल्ड’ या यादीत घेतली.',
        ] },
      ],
      views: [
        ['हे खरोखर न लिहिता झाले का?', 'मानवशास्त्रज्ञ जॅक गुडी यांना याबद्दल शंका होती. इतका मोठा मजकूर लिहिलेल्या प्रतीशिवाय इतका अचूक राहूच शकत नाही, असे त्यांना वाटत होते. फ्रिट्स स्टाल, हॅरी फाल्क आणि मायकेल विट्झेल यांनी हे मत मान्य केले नाही. पाठाच्या पद्धतींमुळे पुस्तकाशिवायही तपासणी होते, असे त्यांनी दाखवून दिले. सूक्ते तोंडी परंपरेने पुढे आली, हे आज वेदांचे बहुतेक अभ्यासक मान्य करतात.'],
        ['काहीच बदलले नाही का?', 'थोडे बदलले. सूक्ते आधी गोळा करून क्रमाने लावली गेली, आणि काही उच्चार पुढच्या काळातल्या पद्धतीप्रमाणे झाले. वेगवेगळ्या शाखांच्या पाठातही थोडा फरक आहे. पण पाठ एकदा ठरल्यानंतर एकमेकांपासून खूप दूर असलेल्या शाखांनीही तो जवळजवळ सारखाच जपला. यातले खरे आश्चर्य हेच आहे.'],
      ],
      today: { head: 'आज यातून काय घ्यायचे?', body: [
        'वेदपठणाच्या एकेकाळी हजाराहून अधिक शाखा होत्या, आणि त्यांपैकी फक्त तेरा उरल्या आहेत, असे युनेस्को सांगते. या शाखा चुका झाल्यामुळे संपल्या नाहीत. शिकायला नवा शिष्यच आला नाही, म्हणून त्या संपल्या.',
        'आज आपण सगळे फोनमध्ये साठवतो. वीस वर्षांनी ते सापडेल का, याचा विचार मात्र फारसा करत नाही. एखादी गोष्ट मनापासून शिकणारे आणि शिकवणारे कोणी असेल, तरच ती टिकते, याची आठवण हे जुने पाठक करून देतात.',
        'हा प्रयोग घरीही करता येईल. एखाद्या मुलाला चार ओळींची कविता लिहून न दाखवता फक्त म्हणून शिकवा. दुसऱ्या दिवशी त्याला ती दुसऱ्या कोणाला तरी शिकवायला सांगा. मग कवितेत काय काय बदलले, ते ऐका.',
      ] },
      more: [
        { label: 'शिक्षा: उच्चारांचे शास्त्र', path: '/vedangas/shiksha/' },
        { label: 'मंडूकसूक्त', path: '/vedas/suktas/manduka-sukta/' },
        { label: 'निरुक्त: जुन्या शब्दांचा अर्थ', path: '/vedangas/nirukta/' },
        { label: 'चार वेद', path: '/vedas/' },
      ],
    },
    sources: [
      { text: 'UNESCO: Tradition of Vedic chanting', href: 'https://ich.unesco.org/en/RL/tradition-of-vedic-chanting-00062' },
      { text: 'Indian Culture: Rigveda, Memory of the World', href: 'https://indianculture.gov.in/unesco/memory-world/rigveda' },
      { text: 'Pāṇinīya Śikṣā, verse 32 (sanskritdocuments.org)', href: 'https://sanskritdocuments.org/doc_z_misc_major_works/pANinIyashikShA.html' },
      { text: 'Yāska, Nirukta 1.15–18' },
      { text: 'Alberuni’s India, translated by E. C. Sachau, chapter 12' },
      { text: 'Michael Witzel, “The Development of the Vedic Canon and its Schools” (1997)', href: 'https://fid4sa-repository.ub.uni-heidelberg.de/110/1/VedicCanon_1997.pdf' },
      { text: 'Jack Goody, The Interface between the Written and the Oral (1987)' },
      { text: 'Frits Staal, The Fidelity of Oral Tradition and the Origins of Science (1986)' },
      { text: 'Harry Falk, “Goodies for India: Literacy, Orality, and Vedic Culture” (1990)' },
    ],
  },
];
