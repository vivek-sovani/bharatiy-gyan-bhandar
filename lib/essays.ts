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
  {
    id: 'women-who-asked',
    en: {
      title: 'Who asked the questions? Gārgī, Maitreyī and Draupadī',
      dek: 'One woman questioned a sage in front of a king. Another questioned her husband at home. A third questioned a whole court while it was humiliating her. What did they ask, and what answers did they get?',
      opening: [
        'King Janaka of Videha is holding a great sacrifice. He has a thousand cows tied up, with gold fixed to their horns. “Let the wisest among you drive them home,” he tells the Brahmins. Nobody moves. Then the sage Yājñavalkya tells his pupil to take the cows away.',
        'The others are angry, and they begin to test him one after another. The Bṛhadāraṇyaka Upaniṣad names eight people who question him that day. Seven are men. The eighth is a woman, Gārgī Vācaknavī, and she is the only one who stands up twice.',
        'We usually remember such women with pride and stop there. It is more interesting to look at what they actually asked, because each of them asked something that was hard to answer.',
      ],
      sections: [
        { head: 'Gārgī: “And what does that rest on?”', body: [
          'Gārgī begins with something that everyone can see. All this, she says, is woven on water like cloth on a loom. Then what is water woven on? Yājñavalkya answers, and she puts the same question to his answer. Try asking it as she did.',
          { picture: 'ask-again' },
          'Children know this game well. It is also how careful thinking works: every explanation leans on something else, and sooner or later we must ask where it ends. After the last step Yājñavalkya warns her not to ask any further, or her head will fall off. The Upaniṣad says that Gārgī then fell silent.',
        ] },
        { head: 'She stood up again', body: [
          'The story could have ended there. But after another scholar has had his turn, Gārgī speaks to the assembly. She says that she will ask two more questions, and that if Yājñavalkya answers them, none of them will ever defeat him. Then she turns to him. A warrior’s son, she says, strings his bow and comes forward with two sharp arrows in his hand.',
          { deva: ['एवमेवाहं त्वा द्वाभ्यां', 'प्रश्नाभ्यामुपोदस्थाम् ।'], translit: ['evam evāhaṃ tvā dvābhyāṃ', 'praśnābhyām upodasthām'], meaning: 'In just that way I have risen to face you with two questions.', source: 'Bṛhadāraṇyaka Upaniṣad 3.8.2' },
          'This time she asks about everything at once: what is above the sky, what is below the earth, and what people call past, present and future. On what is all of that woven? “On space,” he replies. And on what is space woven?',
          'Now he does not warn her. He speaks of the imperishable, which is neither coarse nor fine, neither short nor long, and which has no eyes, no ears and no speech. It can be described only by saying what it is not. One of the most famous passages of the Upaniṣads is therefore an answer to Gārgī’s question.',
          'She then turns to the Brahmins and tells them to be glad if they can get away from him with a bow, for none of them will defeat him. One man, Śākalya, does not listen to her. He goes on arguing, cannot answer when his own turn comes, and in the story it is his head that falls off.',
        ] },
        { head: 'Maitreyī: “What should I do with it?”', body: [
          'The second conversation takes place at home. Yājñavalkya has decided to leave his household life, and he wants to divide his property between his two wives, Maitreyī and Kātyāyanī. Maitreyī asks whether she would become immortal if the whole earth with all its wealth were hers. No, he says. Her life would only be like the life of rich people.',
          { deva: ['येनाहं नामृता स्यां', 'किमहं तेन कुर्याम् ।'], translit: ['yenāhaṃ nāmṛtā syāṃ', 'kim ahaṃ tena kuryām'], meaning: 'What should I do with something that will not make me immortal?', source: 'Bṛhadāraṇyaka Upaniṣad 2.4.3' },
          'She asks him to tell her what he knows instead, and he gladly begins. But she does not simply nod. When he says that no awareness remains after death, she stops him and says that he has confused her. He has to explain himself more carefully.',
          'The Upaniṣad tells this story twice. The second time it adds that Maitreyī spoke about brahman, while Kātyāyanī knew only “what women know”. That small remark shows what the storyteller expected of most women. Nobody asks Kātyāyanī what she thought.',
        ] },
        { head: 'Draupadī: “Whom did you lose first?”', body: [
          'The third question comes from the Mahābhārata, and it is not asked in peace. Yudhiṣṭhira has gambled away his wealth, his kingdom, his brothers and himself. Last of all he stakes his wife Draupadī and loses her too. When a messenger comes to fetch her, she does not go with him. She sends him back with a question.',
          { deva: ['किं नु पूर्वं पराजैषीरात्मानं मां नु भारत ॥'], translit: ['kiṃ nu pūrvaṃ parājaiṣīr ātmānaṃ māṃ nu bhārata'], meaning: 'Whom did you lose first, yourself or me?', source: 'Mahābhārata, Sabhāparva 2.60.7' },
          'It is a lawyer’s question. If he had already lost himself, he was a slave and owned nothing. How could he then stake her? She is dragged into the hall by force, and there she puts the question to the elders.',
          'Bhīṣma, the most respected of them, says that dharma is subtle and that he cannot settle the matter. A man who owns nothing cannot stake what belongs to others, he says, but a wife is held to be under her husband’s control. Only young Vikarṇa, a brother of Duryodhana, says plainly that she has not been won.',
          'The court never gives her an answer. In the end the old king Dhṛtarāṣṭra offers her boons. With the first she frees Yudhiṣṭhira, and with the second his four brothers with their weapons. She refuses a third, because greed destroys dharma. The person who had been staked in the game sets the players free.',
        ] },
        { head: 'What was open to other women?', body: [
          'Three great women do not tell us how most women lived. The same Upaniṣad describes a rite for parents who wish for a learned daughter (6.4.17). So some people did wish for one. Many centuries later the commentator Śaṅkara explained that her learning meant only household matters, because women had no right to the Veda.',
          'The door was closing slowly, but women went on asking. In the Śāntiparva of the Mahābhārata the wandering ascetic Sulabhā debates with a king named Janaka. He finds fault with her for being a woman and alone. She replies that the self in him and the self in her are not different, and that a man who is truly free would not have asked whose she was.',
        ] },
      ],
      views: [
        ['Did Yājñavalkya silence Gārgī?', 'Some readers think so. In their view the warning about her head is a threat that puts a woman in her place. Others point out that men receive the same warning. In the very next conversation Uddālaka uses it against Yājñavalkya himself. On this reading it was part of the rules of such debates, and it meant that a person was going beyond what they knew. Both sides agree on one thing: Gārgī did not stay silent.'],
        ['Was it a golden age for women?', 'The historian A. S. Altekar wrote in 1938 that women had a high position in the Vedic period and lost it later. Uma Chakravarti questioned this picture in 1989. She argued that it was drawn from a few learned women of the upper classes, and that it left out the enslaved women, the dāsīs, who are also mentioned in the Vedas.'],
        ['Did these women really live?', 'We cannot prove it. We know them only from these texts, and the texts were composed and passed on mainly by men. But the people who passed them on kept these questions, even where the answers were weak. That is worth noticing in itself.'],
      ],
      today: { head: 'What does this tell us today?', body: [
        'The three questions are of three kinds. Gārgī asks what an explanation rests on. Maitreyī asks whether the thing offered to her is worth having. Draupadī asks who gave someone the right to decide. We still need all three, at school, at home and at work.',
        'Notice also what happened to each question. One was answered after a warning, one was answered with affection, and one was met with silence. The answer often tells us more about the listeners than about the person who asked.',
        'You can try this at home. The next time a child asks “why?”, answer, and let the child ask again. Count how many steps you can climb before you have to say, “I don’t know.” That is a good place to begin reading together.',
      ] },
      more: [
        { label: 'The Bṛhadāraṇyaka Upaniṣad', path: '/upanishads/brihad/' },
        { label: 'Not this, not this', path: '/verses/neti-neti/' },
        { label: 'Whose is wealth?', path: '/verses/whose-is-wealth/' },
        { label: 'The Mahābhārata', path: '/itihasa/mahabharata/' },
      ],
    },
    mr: {
      title: 'प्रश्न कोणी विचारले? गार्गी, मैत्रेयी आणि द्रौपदी',
      dek: 'एकीने राजासमोर एका ऋषींना प्रश्न विचारले. दुसरीने घरी आपल्या पतीला विचारले. तिसरीने तर अपमान होत असताना भरसभेला जाब विचारला. त्यांचे प्रश्न काय होते, आणि त्यांना उत्तरे मिळाली का?',
      opening: [
        'विदेहाचा राजा जनक मोठा यज्ञ करत आहे. त्याने एक हजार गाई बांधून ठेवल्या आहेत, आणि त्यांच्या शिंगांना सोने लावले आहे. ‘तुमच्यातल्या सर्वांत ज्ञानी माणसाने या गाई घेऊन जाव्यात,’ असे तो ब्राह्मणांना सांगतो. कोणीच पुढे येत नाही. तेव्हा याज्ञवल्क्य ऋषी आपल्या शिष्याला त्या गाई घरी न्यायला सांगतात.',
        'बाकीचे विद्वान चिडतात आणि एकामागून एक त्यांची परीक्षा घेऊ लागतात. त्या दिवशी आठ जणांनी त्यांना प्रश्न विचारले, असे बृहदारण्यक उपनिषदात सांगितले आहे. त्यांपैकी सात पुरुष होते. आठव्या होत्या गार्गी वाचक्नवी, आणि दोनदा उभ्या राहिलेल्या त्या एकट्याच.',
        'अशा स्त्रियांची नावे आपण अभिमानाने घेतो, पण बहुतेक वेळा तिथेच थांबतो. त्यांनी नेमके काय विचारले, हे पाहणे जास्त रंजक आहे. कारण त्या प्रत्येकीच्या प्रश्नाचे उत्तर देणे अवघड होते.',
      ],
      sections: [
        { head: 'गार्गी: ‘मग ते कशावर आधारलेले आहे?’', body: [
          'गार्गी सगळ्यांना दिसणाऱ्या गोष्टीपासून सुरुवात करतात. मागावर कापड विणावे, तसे हे सगळे पाण्यावर विणलेले आहे, असे त्या म्हणतात. मग पाणी कशावर विणलेले आहे? याज्ञवल्क्य उत्तर देतात, आणि गार्गी त्या उत्तरालाच पुन्हा तोच प्रश्न विचारतात. त्यांच्यासारखे तुम्हीही विचारून पाहा.',
          { picture: 'ask-again' },
          'हा खेळ लहान मुलांना चांगलाच माहीत असतो. नीट विचार करण्याची पद्धतही हीच आहे. प्रत्येक स्पष्टीकरण दुसऱ्या कशावर तरी आधारलेले असते, आणि हे कुठे थांबते, असा प्रश्न कधीतरी पडतोच. शेवटच्या पायरीनंतर याज्ञवल्क्य गार्गींना बजावतात, की आता याहून पुढे विचारू नकोस, नाहीतर तुझे मस्तक गळून पडेल. त्यावर गार्गी गप्प झाल्या, असे उपनिषद सांगते.',
        ] },
        { head: 'त्या पुन्हा उभ्या राहिल्या', body: [
          'गोष्ट इथेच संपली असती. पण आणखी एका विद्वानांचे प्रश्न झाल्यावर गार्गी सभेशी बोलतात. ‘मी यांना आणखी दोन प्रश्न विचारते. त्यांची उत्तरे यांनी दिली, तर तुमच्यापैकी कोणीही यांना कधीच हरवू शकणार नाही,’ असे त्या म्हणतात. मग त्या याज्ञवल्क्यांकडे वळतात. एखादा वीरपुत्र धनुष्याला दोरी चढवून, हातात दोन तीक्ष्ण बाण घेऊन समोर उभा राहतो, असे चित्र त्या उभे करतात.',
          { deva: ['एवमेवाहं त्वा द्वाभ्यां', 'प्रश्नाभ्यामुपोदस्थाम् ।'], translit: ['evam evāhaṃ tvā dvābhyāṃ', 'praśnābhyām upodasthām'], meaning: 'अगदी तशीच मी दोन प्रश्न घेऊन तुमच्यासमोर उभी राहिले आहे.', source: 'बृहदारण्यक उपनिषद ३.८.२' },
          'या वेळी त्या एकदम सगळ्याविषयीच विचारतात. आकाशाच्या वर जे आहे, पृथ्वीच्या खाली जे आहे, आणि ज्याला आपण भूत, वर्तमान आणि भविष्य म्हणतो, ते सगळे कशावर विणलेले आहे? ‘अवकाशावर,’ असे याज्ञवल्क्य सांगतात. मग अवकाश कशावर विणलेले आहे?',
          'आता ते गार्गींना थांबवत नाहीत. ते ‘अक्षर’ तत्त्वाविषयी, म्हणजे कधीही नाश न पावणाऱ्या तत्त्वाविषयी बोलतात. ते जाड नाही आणि बारीकही नाही, आखूड नाही आणि लांबही नाही. त्याला डोळे, कान किंवा वाणी नाही. ते काय नाही, एवढेच सांगता येते. म्हणजे उपनिषदांतला हा प्रसिद्ध उतारा गार्गींच्या प्रश्नाचे उत्तर आहे.',
          'मग गार्गी ब्राह्मणांना सांगतात, की यांना नमस्कार करून सुटका झाली, तरी खूप समजा. तुमच्यापैकी कोणीही यांना हरवू शकणार नाही. शाकल्य नावाचे एक विद्वान मात्र त्यांचे ऐकत नाहीत. ते वाद चालूच ठेवतात. पण याज्ञवल्क्यांनी उलट प्रश्न विचारल्यावर त्यांना उत्तर देता येत नाही, आणि या कथेत मस्तक गळून पडते ते त्यांचे.',
        ] },
        { head: 'मैत्रेयी: ‘ते घेऊन मी काय करू?’', body: [
          'दुसरा संवाद घरात होतो. याज्ञवल्क्यांनी घर सोडून जायचे ठरवले आहे. त्याआधी मैत्रेयी आणि कात्यायनी या आपल्या दोन पत्नींमध्ये संपत्ती वाटून द्यावी, असे त्यांना वाटते. मैत्रेयी विचारतात, ‘धनाने भरलेली ही सगळी पृथ्वी माझी झाली, तर मी अमर होईन का?’ ते म्हणतात, ‘नाही. श्रीमंत माणसे जगतात, तसे तुझे आयुष्य होईल, एवढेच.’',
          { deva: ['येनाहं नामृता स्यां', 'किमहं तेन कुर्याम् ।'], translit: ['yenāhaṃ nāmṛtā syāṃ', 'kim ahaṃ tena kuryām'], meaning: 'ज्याने मी अमर होणार नाही, ते घेऊन मी काय करू?', source: 'बृहदारण्यक उपनिषद २.४.३' },
          'त्यापेक्षा तुम्हाला जे कळले आहे ते मला सांगा, असे त्या म्हणतात. याज्ञवल्क्यांना आनंद होतो आणि ते सांगू लागतात. पण मैत्रेयी नुसती मान डोलावत नाहीत. मृत्यूनंतर जाणीव उरत नाही, असे ते म्हणतात, तेव्हा त्या त्यांना थांबवतात. ‘तुम्ही मला गोंधळात टाकले आहे,’ असे त्या स्पष्ट सांगतात. मग याज्ञवल्क्यांना तेच अधिक नीट समजावून सांगावे लागते.',
          'ही गोष्ट या उपनिषदात दोनदा येते. दुसऱ्या वेळी तिथे आणखी एक वाक्य आहे. मैत्रेयी ब्रह्माविषयी चर्चा करणाऱ्या होत्या, आणि कात्यायनींना मात्र ‘बायकांना असते तेवढीच समज’ होती, असे ते वाक्य सांगते. बहुतेक स्त्रियांकडून त्या काळी काय अपेक्षा होती, हे त्यातून दिसते. कात्यायनींना काय वाटले, हे कोणीच विचारत नाही.',
        ] },
        { head: 'द्रौपदी: ‘आधी कोणाला हरलात?’', body: [
          'तिसरा प्रश्न महाभारतातला आहे, आणि तो शांतपणे विचारलेला नाही. युधिष्ठिर द्यूतात संपत्ती, राज्य, भाऊ आणि शेवटी स्वतःलाही हरला आहे. त्यानंतर तो पत्नी द्रौपदीला पणाला लावतो आणि तिलाही हरतो. तिला सभेत नेण्यासाठी दूत येतो, पण ती त्याच्याबरोबर जात नाही. ती त्याला एक प्रश्न देऊन परत पाठवते.',
          { deva: ['किं नु पूर्वं पराजैषीरात्मानं मां नु भारत ॥'], translit: ['kiṃ nu pūrvaṃ parājaiṣīr ātmānaṃ māṃ nu bhārata'], meaning: 'तुम्ही आधी कोणाला हरलात, स्वतःला की मला?', source: 'महाभारत, सभापर्व २.६०.७' },
          'हा प्रश्न एखाद्या निष्णात वकिलाने विचारावा असा आहे. युधिष्ठिर आधी स्वतःला हरला असेल, तर तो दास झाला होता, आणि दासाच्या मालकीचे काहीच नसते. मग तो तिला पणाला कसा लावू शकतो? पुढे तिला सभेत बळजबरीने ओढत आणतात. तिथे ती हाच प्रश्न वडीलधाऱ्यांना विचारते.',
          'त्या सभेत भीष्मांना सर्वांत जास्त मान होता. धर्म फार सूक्ष्म आहे, आणि या प्रश्नाचा नीट उलगडा मला करता येत नाही, असे ते म्हणतात. ज्याच्याकडे स्वतःचे काहीच नाही, तो दुसऱ्याचे धन पणाला लावू शकत नाही. पण पत्नी पतीच्या अधीन असते, असेही मानले जाते. ते या पेचात अडकतात. द्रौपदी जिंकली गेलेलीच नाही, असे स्पष्ट सांगतो तो फक्त दुर्योधनाचा तरुण भाऊ विकर्ण.',
          'सभा तिला शेवटपर्यंत उत्तर देत नाही. अखेर वृद्ध राजा धृतराष्ट्र तिला वर मागायला सांगतो. पहिल्या वराने ती युधिष्ठिराला दास्यातून सोडवते. दुसऱ्या वराने ती चारही भावांना त्यांच्या शस्त्रांसह सोडवते. लोभाने धर्माचा नाश होतो, असे सांगून ती तिसरा वर नाकारते. जिला खेळात पणाला लावले होते, तिनेच खेळणाऱ्यांची सुटका केली.',
        ] },
        { head: 'इतर स्त्रियांना किती वाव होता?', body: [
          'या तिघींच्या गोष्टींवरून बाकीच्या स्त्रिया कशा जगत होत्या, हे कळत नाही. विद्वान मुलगी व्हावी, अशी इच्छा असणाऱ्या आईवडिलांसाठी याच उपनिषदात एक विधी सांगितला आहे (६.४.१७). म्हणजे अशी इच्छा असणारे लोक तेव्हा होते. कित्येक शतकांनंतर शंकराचार्यांनी त्यावर भाष्य लिहिले. इथे विद्वत्ता म्हणजे फक्त घरकामातले ज्ञान, कारण स्त्रियांना वेदांचा अधिकार नाही, असा अर्थ त्यांनी लावला.',
          'शिकण्याची संधी हळूहळू कमी होत गेली, पण स्त्रियांनी प्रश्न विचारणे थांबवले नाही. महाभारताच्या शांतिपर्वात सुलभा नावाच्या संन्यासिनी जनक नावाच्या राजाशी वाद घालतात. त्या स्त्री आहेत आणि एकट्या फिरतात, म्हणून राजा त्यांना दोष देतो. तुझ्यातला आणि माझ्यातला आत्मा वेगळा नाही, असे त्या उत्तर देतात. जो खरोखर मुक्त आहे, तो ‘तू कोणाची?’ असे विचारणारच नाही, हेही त्या त्याला सुनावतात.',
        ] },
      ],
      views: [
        ['याज्ञवल्क्यांनी गार्गींना गप्प केले का?', 'काही अभ्यासकांना तसे वाटते. त्यांच्या मते मस्तक गळून पडण्याचा इशारा ही धमकीच होती, आणि ती एका स्त्रीला गप्प बसवण्यासाठी दिली होती. इतर अभ्यासक सांगतात, की असा इशारा पुरुषांनाही दिला जात असे. लगेच पुढच्याच संवादात उद्दालक हाच इशारा याज्ञवल्क्यांना देतात. त्यामुळे ही अशा वादसभांची एक रीत होती, आणि आपल्याला माहीत असलेल्या गोष्टींच्या पलीकडे जाऊ नका, असा तिचा अर्थ होता, असे त्यांना वाटते. गार्गी गप्प राहिल्या नाहीत, हे मात्र दोन्ही बाजूंना मान्य आहे.'],
        ['तो काळ स्त्रियांसाठी सुवर्णकाळ होता का?', 'वैदिक काळात स्त्रियांना मोठा मान होता आणि तो पुढे कमी झाला, असे इतिहासकार अ. स. अळतेकर यांनी १९३८ मध्ये लिहिले. उमा चक्रवर्ती यांनी १९८९ मध्ये या मतावर प्रश्नचिन्ह उभे केले. हे चित्र वरच्या वर्गातल्या मोजक्या विदुषींवरून काढलेले आहे, असे त्यांचे म्हणणे होते. वेदांमध्ये दासींचेही उल्लेख आहेत, पण त्या चित्रात त्यांना जागाच मिळाली नाही, हे त्यांनी दाखवून दिले.'],
        ['या स्त्रिया खरोखर होऊन गेल्या का?', 'हे सिद्ध करता येत नाही. आपल्याला त्या फक्त या ग्रंथांतूनच माहीत आहेत, आणि हे ग्रंथ मुख्यतः पुरुषांनी रचले आणि पुढच्या पिढ्यांना शिकवले. तरीही त्यांनी हे प्रश्न गाळले नाहीत. जिथे उत्तरे कमी पडली, तिथेही प्रश्न तसेच ठेवले. ही गोष्टही लक्षात घेण्यासारखी आहे.'],
      ],
      today: { head: 'आज यातून काय घ्यायचे?', body: [
        'हे तीन प्रश्न तीन प्रकारचे आहेत. एखादे स्पष्टीकरण कशावर आधारलेले आहे, हे गार्गी विचारतात. आपल्याला जे देऊ केले आहे ते घेण्यासारखे आहे का, हे मैत्रेयी विचारतात. आणि निर्णय घेण्याचा अधिकार कोणी दिला, हे द्रौपदी विचारते. शाळेत, घरी आणि कामाच्या ठिकाणी आजही या तिन्ही प्रश्नांची गरज पडते.',
        'या प्रश्नांचे पुढे काय झाले, तेही पाहा. गार्गींना आधी इशारा मिळाला आणि मग उत्तर मिळाले. मैत्रेयींना प्रेमाने उत्तर मिळाले. द्रौपदीच्या प्रश्नावर मात्र सभा गप्प राहिली. प्रश्नाला कसे उत्तर मिळते, यावरून विचारणाऱ्यापेक्षा ऐकणाऱ्यांबद्दलच जास्त कळते.',
        'हा प्रयोग घरीही करता येईल. एखाद्या मुलाने ‘का?’ असे विचारले, की उत्तर द्या आणि त्याला पुन्हा विचारू द्या. ‘मला माहीत नाही’ असे म्हणण्याची वेळ येईपर्यंत किती पायऱ्या चढता येतात, ते मोजा. तिथूनच दोघांनी मिळून वाचायला सुरुवात करा.',
      ] },
      more: [
        { label: 'बृहदारण्यक उपनिषद', path: '/upanishads/brihad/' },
        { label: 'नेति नेति', path: '/verses/neti-neti/' },
        { label: 'धन कोणाचे आहे?', path: '/verses/whose-is-wealth/' },
        { label: 'महाभारत', path: '/itihasa/mahabharata/' },
      ],
    },
    sources: [
      { text: 'Bṛhadāraṇyaka Upaniṣad 2.4, 3.1–3.9, 4.5, 6.4.17 (sanskritdocuments.org)', href: 'https://sanskritdocuments.org/doc_upanishhat/brinew-proofed.html' },
      { text: 'Mahābhārata, Sabhāparva 60–63 (sanskritdocuments.org)', href: 'https://sanskritdocuments.org/mirrors/mahabharata/unic/mbh02_sa.html' },
      { text: 'Mahābhārata, Śāntiparva 308: Sulabhā and Janaka' },
      { text: 'Daniel Raveh, “Silence or Silencing? Revisiting the Gārgī–Yājñavalkya Debate” (2018)' },
      { text: 'Ruth Vanita, “The Self Is Not Gendered: Sulabha’s Debate with King Janaka” (2003)' },
      { text: 'Michael Witzel, “The Case of the Shattered Head” (1987)' },
      { text: 'Brian Black, The Character of the Self in Ancient India (2007)' },
      { text: 'A. S. Altekar, The Position of Women in Hindu Civilization (1938)' },
      { text: 'Uma Chakravarti, “Whatever Happened to the Vedic Dasi?” in Recasting Women (1989)' },
    ],
  },
];
