// Small "try it" figures for Living Knowledge pages. `show` is drawn large; long strings get a smaller size.
export type TryWords = { ask: string; caption: string; items: { key: string; show: string; title: string; body: string }[] };

export const LIVING_TRY: Record<string, { en: TryWords; mr: TryWords }> = {
  'decimal-system': {
    en: {
      ask: 'The same 5 stands in a different place each time. What is it worth?',
      caption: 'The sign never changes. Only its place does.',
      items: [
        { key: 'Last place', show: '5', title: 'Five', body: 'Standing at the end, the 5 simply means five things.' },
        { key: 'One to the left', show: '50', title: 'Fifty', body: 'It has moved one place, and it is now worth ten times as much. The zero keeps the last place open.' },
        { key: 'Two to the left', show: '500', title: 'Five hundred', body: 'One more step, and again ten times as much. We did not have to learn any new sign.' },
        { key: 'In Roman', show: 'V  L  D', title: 'Three different letters', body: 'Rome needed V for five, L for fifty and D for five hundred. For every larger size one had to learn another letter.' },
      ],
    },
    mr: {
      ask: 'तोच ५ दर वेळी वेगळ्या जागी उभा आहे. त्याची किंमत किती?',
      caption: 'अंक तोच राहतो. बदलते ती फक्त जागा.',
      items: [
        { key: 'शेवटची जागा', show: '५', title: 'पाच', body: 'शेवटी उभा असलेला ५ म्हणजे साधे पाच.' },
        { key: 'एक घर डावीकडे', show: '५०', title: 'पन्नास', body: 'तो एकच घर सरकला, आणि त्याची किंमत दहापट झाली. शेवटची जागा शून्य राखून ठेवते.' },
        { key: 'दोन घरे डावीकडे', show: '५००', title: 'पाचशे', body: 'आणखी एक घर, आणि पुन्हा दहापट. नवे चिन्ह मात्र एकही शिकावे लागले नाही.' },
        { key: 'रोमन पद्धतीत', show: 'V  L  D', title: 'तीन वेगळी अक्षरे', body: 'रोममध्ये पाचाला V, पन्नासाला L आणि पाचशेला D. आकडा मोठा झाला, की नवे अक्षर शिकायचे.' },
      ],
    },
  },
  'negative-numbers': {
    en: {
      ask: 'Two kinds of number meet: a fortune and a debt. What comes out?',
      caption: 'These are Brahmagupta’s rules of 628, told with rupees.',
      items: [
        { key: 'Fortune + debt', show: '5 − 5 = 0', title: 'They cancel each other', body: 'You have five rupees and you owe five. When you have paid, nothing is left, but you also owe nothing.' },
        { key: 'Two debts', show: '−2 − 3 = −5', title: 'The debt grows', body: 'You owe one friend two rupees and another three. Together that is a debt of five.' },
        { key: 'Debt from zero', show: '0 − (−4) = 4', title: 'Freed from a debt', body: 'Somebody takes a debt of four rupees away from you. You are now four rupees better off.' },
        { key: 'Debt × debt', show: '−3 × −2 = 6', title: 'And now a fortune!', body: 'Three debts of two rupees each are taken away from you. You are six rupees better off.' },
      ],
    },
    mr: {
      ask: 'धन आणि ऋण संख्या एकत्र आल्या, तर काय होते?',
      caption: 'ब्रह्मगुप्तांचे ६२८ चे नियम, रुपयांच्या भाषेत.',
      items: [
        { key: 'धन + ऋण', show: '५ − ५ = ०', title: 'हिशेब मिटला', body: 'तुमच्याकडे पाच रुपये आहेत, आणि पाचच द्यायचे आहेत. दिले, की हातात काही उरत नाही, पण डोक्यावर कर्जही उरत नाही.' },
        { key: 'दोन ऋणे', show: '−२ − ३ = −५', title: 'कर्ज वाढले', body: 'एका मित्राचे दोन रुपये द्यायचे आहेत, दुसऱ्याचे तीन. मिळून पाच रुपयांचे कर्ज झाले.' },
        { key: 'शून्यातून ऋण वजा', show: '० − (−४) = ४', title: 'कर्जमाफी', body: 'कोणी तुमचे चार रुपयांचे कर्ज माफ केले, म्हणजे तुम्हाला चार रुपयांचा फायदाच झाला.' },
        { key: 'ऋण × ऋण', show: '−३ × −२ = ६', title: 'आणि चक्क धन!', body: 'दोन-दोन रुपयांची तीन कर्जे माफ झाली. तुम्ही सहा रुपयांनी श्रीमंत झालात.' },
      ],
    },
  },
  algebra: {
    en: {
      ask: 'What does a horse cost? Follow Bhāskara’s problem step by step.',
      caption: 'Whatever is done to one side is also done to the other.',
      items: [
        { key: '1. Write it down', show: '300 + 6x = 10x − 100', title: 'Both are equally rich', body: 'One has 300 rupees and six horses. The other has ten horses and a debt of 100. We call the price of a horse x.' },
        { key: '2. Pay the debt', show: '400 + 6x = 10x', title: 'Give each of them 100', body: 'The second man can now pay his debt. The first man gets 100 as well, and so they remain equally rich.' },
        { key: '3. Lead horses away', show: '400 = 4x', title: 'Take six horses from each', body: 'The first man has only money now, and the second has only four horses. They are still equally rich.' },
        { key: '4. Divide', show: 'x = 100', title: 'The unknown shows itself', body: 'Four horses cost 400 rupees, and so one horse costs 100. Put it into the first line and check it.' },
      ],
    },
    mr: {
      ask: 'एका घोड्याची किंमत किती? भास्कराचार्यांचे कोडे पायरीपायरीने सोडवा.',
      caption: 'एका बाजूला जे केले, तेच दुसऱ्या बाजूलाही केले.',
      items: [
        { key: '१. मांडणी', show: '३०० + ६x = १०x − १००', title: 'दोघेही सारखेच श्रीमंत', body: 'एकाकडे ३०० रुपये आणि सहा घोडे. दुसऱ्याकडे दहा घोडे आणि १०० रुपयांचे कर्ज. घोड्याच्या किमतीला x म्हणू या.' },
        { key: '२. कर्ज फेडा', show: '४०० + ६x = १०x', title: 'दोघांना शंभर-शंभर द्या', body: 'दुसऱ्याचे कर्ज फिटले. पहिल्यालाही शंभर मिळाले, म्हणून दोघे अजूनही सारखेच श्रीमंत आहेत.' },
        { key: '३. घोडे बाजूला करा', show: '४०० = ४x', title: 'दोघांकडून सहा-सहा घोडे घ्या', body: 'पहिल्याकडे आता फक्त पैसे उरले, आणि दुसऱ्याकडे फक्त चार घोडे. तरीही दोघे सारखेच.' },
        { key: '४. भागाकार', show: 'x = १००', title: 'अज्ञात संख्या सापडली', body: 'चार घोडे ४०० रुपयांचे, म्हणजे एक घोडा १०० रुपयांचा. पहिल्या ओळीत ठेवून पडताळून पाहा.' },
      ],
    },
  },
  trigonometry: {
    en: {
      ask: 'One word goes on a journey. Follow it from country to country.',
      caption: 'The mathematics stayed the same. Only the word changed its meaning.',
      items: [
        { key: 'Sanskrit', show: 'jyā', title: 'A bowstring', body: 'The line across a piece of a circle looks like the string of a bow. Jīvā is another word for it.' },
        { key: 'Arabic', show: 'jība → jayb', title: 'A slip in reading', body: 'Jība had no meaning of its own in Arabic. The same letters can be read as jayb, and this is a real word: fold, bay.' },
        { key: 'Latin', show: 'sinus', title: 'A bay', body: 'The translators in Spain looked for the Latin word for a bay or a fold and wrote sinus.' },
        { key: 'Today', show: 'sin', title: 'Three letters on a key', body: 'On a calculator only three letters are left. The bow and its string are still hidden in them.' },
      ],
    },
    mr: {
      ask: 'एक शब्द प्रवासाला निघाला. देशोदेशी तो कसा बदलला, ते पाहा.',
      caption: 'गणित तेच राहिले. शब्दाचा अर्थ मात्र बदलत गेला.',
      items: [
        { key: 'संस्कृत', show: 'ज्या', title: 'धनुष्याची दोरी', body: 'वर्तुळाच्या तुकड्यावरची आडवी रेषा धनुष्याच्या दोरीसारखी दिसते. तिला जीवा असेही म्हणतात.' },
        { key: 'अरबी', show: 'जीबा → जैब', title: 'वाचताना झालेली चूक', body: 'अरबीत जीबा या शब्दाला स्वतःचा अर्थ नव्हता. तीच अक्षरे जैब अशी वाचता येतात, आणि तो खरा शब्द आहे: घडी, खाडी.' },
        { key: 'लॅटिन', show: 'sinus', title: 'खाडी', body: 'स्पेनमधल्या भाषांतरकारांनी खाडीसाठी असलेला लॅटिन शब्द शोधला, आणि लिहिले सायनस.' },
        { key: 'आज', show: 'sin', title: 'बटणावरची तीन अक्षरे', body: 'कॅल्क्युलेटरवर तीनच अक्षरे उरली. पण त्यांत अजूनही धनुष्याची दोरी लपलेली आहे.' },
      ],
    },
  },
  pi: {
    en: {
      ask: 'How close do we come to the circle? Compare each value with 3.14159265…',
      caption: 'The true number begins 3.14159265… and never ends.',
      items: [
        { key: 'Three times', show: '3', title: 'Good enough for a cartwheel', body: 'A bangle of 7 centimetres would have a circumference of 21. In fact it is almost 22.' },
        { key: '√10', show: '3.162', title: 'Easy to remember', body: 'Jain scholars and Brahmagupta used the square root of ten. It is a little too large.' },
        { key: 'Āryabhaṭa', show: '3.1416', title: '“Near”', body: 'For a circle with a diameter of one kilometre the mistake is less than one centimetre.' },
        { key: 'Mādhava', show: '3.1415926536', title: 'Ten places', body: 'For a circle as large as the earth the mistake would be about a millimetre or less.' },
      ],
    },
    mr: {
      ask: 'π च्या खऱ्या किमतीच्या किती जवळ पोहोचता आले? प्रत्येक किंमत ३.१४१५९२६५… शी ताडून पाहा.',
      caption: 'खरी संख्या ३.१४१५९२६५… अशी सुरू होते, आणि कधीच संपत नाही.',
      items: [
        { key: 'तीनपट', show: '३', title: 'बैलगाडीच्या चाकापुरते ठीक', body: '७ सेंटिमीटर व्यासाच्या बांगडीचा परीघ २१ येईल. खरा जवळजवळ २२ असतो.' },
        { key: '√१०', show: '३.१६२', title: 'लक्षात ठेवायला सोपे', body: 'जैन विद्वान आणि ब्रह्मगुप्त दहाचे वर्गमूळ वापरत. ते थोडे जास्त होते.' },
        { key: 'आर्यभट', show: '३.१४१६', title: '‘आसन्न’', body: 'एक किलोमीटर व्यासाच्या वर्तुळातही चूक एका सेंटिमीटरहून कमी येते.' },
        { key: 'माधव', show: '३.१४१५९२६५३६', title: 'दहा दशांश स्थळांपर्यंत बरोबर', body: 'पृथ्वीएवढ्या वर्तुळातही चूक सुमारे मिलिमीटरभर, किंवा त्याहूनही कमी येईल.' },
      ],
    },
  },
  'binary-combinatorics': {
    en: {
      ask: '| is a short syllable and S is a long one. How many rhythms are there?',
      caption: 'These are the signs of the Indian tradition: | for laghu and S for guru.',
      items: [
        { key: '1 syllable', show: 'S\n|', title: 'Two rhythms', body: 'A single syllable is long or short. There is nothing else.' },
        { key: '2 syllables', show: 'SS  |S\nS|  ||', title: 'Four rhythms', body: 'To each of the two we add once a long and once a short syllable. The number doubles.' },
        { key: '3 syllables', show: 'SSS |SS\nS|S ||S\nSS| |S|\nS|| |||', title: 'Eight rhythms', body: 'It has doubled again. Each new syllable doubles the number.' },
        { key: '8 syllables', show: '256', title: 'Too many to draw', body: 'Doubling eight times gives 256. One line of the Gāyatrī has eight syllables.' },
      ],
    },
    mr: {
      ask: '| म्हणजे लघु, ऽ म्हणजे गुरु. एकूण किती प्रकार होतात?',
      caption: 'लघु आणि गुरु यांच्या या पारंपरिक खुणा आहेत.',
      items: [
        { key: '१ अक्षर', show: 'ऽ\n|', title: 'दोन प्रकार', body: 'एकच अक्षर असेल, तर ते गुरु किंवा लघु. तिसरे काही नाही.' },
        { key: '२ अक्षरे', show: 'ऽऽ  |ऽ\nऽ|  ||', title: 'चार प्रकार', body: 'आधीच्या दोन्हींना एकदा गुरु जोडला, एकदा लघु. संख्या दुप्पट झाली.' },
        { key: '३ अक्षरे', show: 'ऽऽऽ |ऽऽ\nऽ|ऽ ||ऽ\nऽऽ| |ऽ|\nऽ|| |||', title: 'आठ प्रकार', body: 'पुन्हा दुप्पट! प्रत्येक नवे अक्षर संख्या दुप्पट करते.' },
        { key: '८ अक्षरे', show: '२५६', title: 'लिहून संपणार नाहीत', body: 'आठ वेळा दुप्पट केले, की २५६ होतात. गायत्रीच्या एका ओळीत आठ अक्षरे असतात.' },
      ],
    },
  },
  'sushruta-surgery': {
    en: {
      ask: 'Which object trains which skill of the hand?',
      caption: 'The list of practice objects is in the ninth chapter of the Sūtrasthāna.',
      items: [
        { key: 'Cutting', show: 'gourd, cucumber', title: 'First of all, fruit', body: 'A gourd or a cucumber shows whether a cut is straight and equally deep everywhere.' },
        { key: 'Opening', show: 'leather bag', title: 'A bag full of water', body: 'If one cuts too deep, the water runs out at once. One learns to stop in time.' },
        { key: 'Scraping', show: 'hide with hair', title: 'A piece of skin', body: 'The hair has to come off while the skin remains whole. This needs a light hand.' },
        { key: 'Sewing', show: 'cloth, soft skin', title: 'Two edges meet', body: 'The stitches should be neither too close nor too far apart, nor too near the edge.' },
      ],
    },
    mr: {
      ask: 'हाताचे कोणते कौशल्य कशावर शिकायचे?',
      caption: 'सरावाच्या वस्तूंची यादी सुश्रुतसंहितेच्या सूत्रस्थानाच्या नवव्या अध्यायात आहे.',
      items: [
        { key: 'कापणे', show: 'भोपळा, काकडी', title: 'सुरुवात फळांपासून', body: 'काप सरळ आहे का, आणि सगळीकडे सारखाच खोल आहे का, हे भोपळा किंवा काकडी लगेच दाखवते.' },
        { key: 'उघडणे', show: 'पाण्याची पिशवी', title: 'पाण्याने भरलेली कातडी पिशवी', body: 'जास्त खोल कापले, की पाणी लगेच वाहू लागते. वेळेवर थांबायला शिकता येते.' },
        { key: 'खरवडणे', show: 'केसाळ चामडे', title: 'चामड्याचा तुकडा', body: 'केस निघायला हवेत, आणि कातडे मात्र फाटायला नको. त्यासाठी हलका हात लागतो.' },
        { key: 'शिवणे', show: 'कापड, मऊ कातडे', title: 'दोन कडा जोडणे', body: 'टाके फार जवळ नकोत, फार लांबही नकोत, आणि अगदी कडेलाही नकोत.' },
      ],
    },
  },
  'wootz-steel': {
    en: {
      ask: 'How much carbon is in the iron? A tiny difference changes everything.',
      caption: 'The figures are approximate.',
      items: [
        { key: 'Almost none', show: '0.1 %', title: 'Soft wrought iron', body: 'It can be bent and forged easily. But a blade made of it soon becomes blunt.' },
        { key: 'A little', show: '0.5 %', title: 'Tool steel', body: 'It is tough and fairly hard. Hammers and rails are made of steel like this.' },
        { key: 'Wootz', show: '1.5 %', title: 'Hard, sharp and patterned', body: 'A great deal of carbon for steel. The smith may heat it only gently, otherwise it breaks under the hammer.' },
        { key: 'Too much', show: '4 %', title: 'Cast iron', body: 'It melts easily and can be poured into moulds. But a blow makes it crack.' },
      ],
    },
    mr: {
      ask: 'लोखंडात कार्बन किती? थोड्याशा फरकानेही सगळे गुण बदलतात.',
      caption: 'आकडे अंदाजे आहेत.',
      items: [
        { key: 'जवळजवळ नाहीच', show: '०.१ %', title: 'मऊ लोखंड', body: 'ते सहज वाकते आणि घडवता येते. पण त्याच्या पात्याची धार लवकर जाते.' },
        { key: 'थोडा', show: '०.५ %', title: 'हत्यारांचे पोलाद', body: 'ते चिवट आणि बऱ्यापैकी कठीण असते. हातोडे आणि रेल्वेचे रूळ अशा पोलादाचे असतात.' },
        { key: 'वूट्झ', show: '१.५ %', title: 'कठीण, धारदार आणि नक्षीदार', body: 'पोलादासाठी हा कार्बन बराच जास्त आहे. लोहाराने ते बेतानेच तापवायचे, नाही तर घणाखाली तुटते.' },
        { key: 'फार जास्त', show: '४ %', title: 'ओतीव लोखंड', body: 'ते लवकर वितळते, आणि साच्यात ओतता येते. पण जोरात घाव बसला की तडकते.' },
      ],
    },
  },
  sugar: {
    en: {
      ask: 'One Sanskrit word travels west. What do people call it on the way?',
      caption: 'The first word is śarkarā, which also means gravel.',
      items: [
        { key: 'India', show: 'śarkarā', title: 'Like small stones', body: 'The grains looked like gravel, and so they received the same name. In Marathi it became sākhar.' },
        { key: 'Persia', show: 'shakar', title: 'Shorter on the road', body: 'The word lost a syllable on its way. In Hindi and Urdu, too, people say shakkar.' },
        { key: 'Arabia', show: 'sukkar', title: 'Across the Mediterranean', body: 'With Arabic-speaking merchants and farmers sugar cane came to Sicily and Spain.' },
        { key: 'Europe', show: 'sugar', title: 'On every table', body: 'Italian zucchero, French sucre, German Zucker and English sugar are all children of the same word.' },
      ],
    },
    mr: {
      ask: 'एक संस्कृत शब्द पश्चिमेला निघाला. वाटेत त्याला काय काय नावे मिळाली?',
      caption: 'मूळ शब्द शर्करा. त्याचा अर्थ बारीक खडे असाही होतो.',
      items: [
        { key: 'भारत', show: 'शर्करा', title: 'बारीक खड्यांसारखी', body: 'कण खड्यांसारखे दिसले, म्हणून तेच नाव मिळाले. मराठीत त्याची झाली साखर.' },
        { key: 'इराण', show: 'शकर', title: 'वाटेत आखूड झाला', body: 'प्रवासात एक अक्षर गळाले. हिंदी आणि उर्दूतही शक्कर म्हणतात.' },
        { key: 'अरबस्तान', show: 'सुक्कर', title: 'भूमध्य समुद्रापार', body: 'अरबी बोलणाऱ्या व्यापाऱ्यांसोबत आणि शेतकऱ्यांसोबत ऊस सिसिली आणि स्पेनला पोहोचला.' },
        { key: 'युरोप', show: 'sugar', title: 'प्रत्येक घरात', body: 'इटालियन त्सुकेरो, फ्रेंच स्युक्र, जर्मन त्सुकर आणि इंग्रजी शुगर, ही सगळी एकाच शब्दाची लेकरे.' },
      ],
    },
  },
  'cotton-indigo': {
    en: {
      ask: 'Which English word came from which place in India?',
      caption: 'These words travelled with bales of cloth.',
      items: [
        { key: 'Kozhikode', show: 'calico', title: 'The port of Calicut', body: 'The English named the plain cotton cloth after the port, although much of it was woven elsewhere.' },
        { key: 'A splash of colour', show: 'chintz', title: 'From chīnṭ', body: 'Chīnṭ means a drop or a spot. Cloth with a colourful print received this name.' },
        { key: 'Mumbai', show: 'dungaree', title: 'From Ḍoṅgrī', body: 'Strong, coarse cloth was sold near the hill of Ḍoṅgrī. Work trousers were made from it later.' },
        { key: 'From the leg', show: 'pyjama', title: 'pāy and jāma', body: 'In Persian and Hindi this is simply a garment for the legs. The English turned it into clothes for sleeping.' },
      ],
    },
    mr: {
      ask: 'कोणता इंग्रजी शब्द भारतात कुठून निघाला?',
      caption: 'हे शब्द कापडाच्या गाठोड्यांसोबतच परदेशी गेले.',
      items: [
        { key: 'कोळीकोड', show: 'calico', title: 'कालिकत बंदरावरून', body: 'साध्या सुती कापडाला इंग्रजांनी या बंदराचे नाव दिले. खरे तर त्यातले बरेचसे दुसरीकडे विणलेले असे.' },
        { key: 'रंगाचे शिंतोडे', show: 'chintz', title: 'छींट या शब्दावरून', body: 'छींट म्हणजे थेंब किंवा ठिपका. रंगीत छापील कापडाला हेच नाव पडले.' },
        { key: 'मुंबई', show: 'dungaree', title: 'डोंगरीवरून', body: 'डोंगरी भागात जाडेभरडे, टिकाऊ कापड विकले जाई. पुढे त्या कापडापासून कामावर घालायच्या विजारी शिवू लागले.' },
        { key: 'पायाचे वस्त्र', show: 'pyjama', title: 'पाय आणि जामा', body: 'मुळात अर्थ साधा आहे, पायांत घालायचे वस्त्र. इंग्रजांनी त्याचे झोपायचे कपडे केले!' },
      ],
    },
  },
  'jantar-mantar': {
    en: {
      ask: 'How far does the shadow move in one minute? It depends on the size of the sundial.',
      caption: 'The figures are rounded.',
      items: [
        { key: 'In the garden', show: '0.4 mm', title: 'A disc as wide as a plate', body: 'With a radius of ten centimetres nobody can see the shadow moving.' },
        { key: 'On a wall', show: '4 mm', title: 'A radius of one metre', body: 'If we look carefully and wait a little, we notice the movement.' },
        { key: 'In Jaipur', show: '6 cm', title: 'A radius of about fifteen metres', body: 'The shadow moves about one millimetre in a second. We can really watch it walk.' },
        { key: 'For comparison', show: '1 minute', title: 'A quarter of a degree', body: 'The earth turns by the same angle everywhere. Only the size of the instrument makes it visible.' },
      ],
    },
    mr: {
      ask: 'एका मिनिटात सावली किती सरकते? ते घड्याळाच्या आकारावर अवलंबून आहे.',
      caption: 'आकडे पूर्णांकात दिले आहेत.',
      items: [
        { key: 'बागेत', show: '०.४ मिमी', title: 'ताटलीएवढी तबकडी', body: 'त्रिज्या दहा सेंटिमीटर असेल, तर सावली हललेली कोणालाच दिसत नाही.' },
        { key: 'भिंतीवर', show: '४ मिमी', title: 'एक मीटर त्रिज्या', body: 'नीट पाहिले आणि थोडे थांबले, की ती सरकल्याचे कळते.' },
        { key: 'जयपूरला', show: '६ सेंमी', title: 'सुमारे पंधरा मीटर त्रिज्या', body: 'सावली सेकंदाला सुमारे एक मिलिमीटर सरकते. ती खरोखर चालताना दिसते!' },
        { key: 'तुलनेसाठी', show: '१ मिनिट', title: 'पाव अंश', body: 'पृथ्वी सगळीकडे तेवढ्याच कोनातून फिरते. उपकरण मोठे असले, की हे फिरणे डोळ्यांना दिसते, एवढेच.' },
      ],
    },
  },
  'zinc-distillation': {
    en: {
      ask: 'Follow the metal through the upside-down pot, from top to bottom.',
      caption: 'Fire above and coolness below. This was the whole secret.',
      items: [
        { key: '1. The fire', show: '1100 °C', title: 'Far above the boiling point', body: 'Ore and charcoal glow in the closed pot. The zinc is set free and is at once a vapour.' },
        { key: '2. The way', show: '↓', title: 'Only downwards', body: 'The pot is closed at the top. The vapour has to go down through the neck, and no air can come in.' },
        { key: '3. The cool', show: 'below 907 °C', title: 'Vapour becomes liquid', body: 'The neck reaches down through the floor of the furnace into a cooler chamber.' },
        { key: '4. The drops', show: 'Zn', title: 'Bright metal at last', body: 'It drips into a small vessel and becomes solid. The metal has been caught.' },
      ],
    },
    mr: {
      ask: 'उलट्या भांड्यातून धातू वरून खाली कसा येतो, ते पाहा.',
      caption: 'वर आग, आणि खाली थंडावा. सगळे गुपित एवढेच होते.',
      items: [
        { key: '१. आग', show: '११०० °से', title: 'उत्कलनबिंदूच्या कितीतरी वर', body: 'बंद भांड्यात खनिज आणि कोळसा धगधगतात. जस्त सुटते, आणि सुटताच त्याची वाफ होते.' },
        { key: '२. वाट', show: '↓', title: 'फक्त खालीच', body: 'भांडे वरून बंद आहे. वाफेला नळीतून खालीच जावे लागते, आणि हवा आत येऊ शकत नाही.' },
        { key: '३. थंडावा', show: '९०७ °से च्या खाली', title: 'वाफेचा द्रव होतो', body: 'नळी भट्टीच्या तळातून खालच्या थंड खोलीत उतरते.' },
        { key: '४. थेंब', show: 'Zn', title: 'शेवटी चमकता धातू', body: 'तो छोट्या भांड्यात ठिबकतो आणि घट्ट होतो. धातू हाती आला!' },
      ],
    },
  },
  variolation: {
    en: {
      ask: 'Three ways through smallpox. How risky was each?',
      caption: 'The figures are rough averages from several reports.',
      items: [
        { key: 'To catch it', show: '30 of 100', title: 'The disease itself', body: 'About thirty of every hundred people who caught severe smallpox died of it.' },
        { key: 'To be scratched', show: '1–2 of 100', title: 'The ṭīkādār’s method', body: 'Far fewer died. But the person could infect others during those days.' },
        { key: 'To be vaccinated', show: 'about 1 in a million', title: 'Jenner’s way', body: 'Serious cases were extremely rare, and nobody could catch smallpox from it.' },
      ],
    },
    mr: {
      ask: 'देवीच्या रोगाशी माणसाची गाठ तीन प्रकारे पडे. कोणता प्रकार किती धोक्याचा?',
      caption: 'आकडे अनेक अहवालांवरून काढलेले ढोबळ अंदाज आहेत.',
      items: [
        { key: 'देवी झाली', show: '१०० पैकी ३०', title: 'रोगाची थेट लागण', body: 'तीव्र देवी झालेल्या शंभरांपैकी साधारण तीस जण दगावत.' },
        { key: 'देवी टोचून घेतली', show: '१०० पैकी १–२', title: 'बंगालमधली टोचण्याची रीत', body: 'मृत्यू खूपच कमी. पण त्या दिवसांत त्या माणसाकडून इतरांना देवी होऊ शकत असे.' },
        { key: 'लस घेतली', show: 'दहा लाखांत सुमारे १', title: 'जेन्नर यांची पद्धत', body: 'गंभीर त्रास फारच क्वचित, आणि लशीमुळे कोणाला देवी होण्याचा प्रश्नच नव्हता.' },
      ],
    },
  },
  'sacred-groves': {
    en: {
      ask: 'You are walking through the grove. What may you take home?',
      caption: 'The rules differ from village to village. This is how they often are.',
      items: [
        { key: 'Living wood', show: 'No', title: 'Not a single twig', body: 'Whoever cuts something takes it from the deity. In many villages a fine or an offering is due.' },
        { key: 'A dead branch', show: 'Rarely', title: 'It stays where it is', body: 'It rots, feeds beetles and mushrooms, and becomes soil. In some places it may be used for a temple festival.' },
        { key: 'Medicine', show: 'A little', title: 'With permission', body: 'For a sick person one may often pluck a few leaves, after a word to the deity or to the village.' },
        { key: 'Water', show: 'Yes', title: 'The gift of the grove', body: 'The spring belongs to everyone. This is perhaps the greatest thing that the forest gives back.' },
      ],
    },
    mr: {
      ask: 'तुम्ही देवराईतून चालला आहात. घरी काय नेता येईल?',
      caption: 'नियम गावागणिक वेगळे असतात. अनेक ठिकाणी ते असे आहेत.',
      items: [
        { key: 'ओले लाकूड', show: 'नाही', title: 'एक काडीही नाही', body: 'तोडले, तर ते देवाचे घेतले असे होते. अनेक गावांत दंड किंवा नैवेद्य द्यावा लागतो.' },
        { key: 'वाळकी फांदी', show: 'क्वचित', title: 'जिथे आहे तिथेच', body: 'ती कुजते, किडे आणि अळंब्या तिच्यावर जगतात, आणि शेवटी तिची माती होते. काही गावांत ती देवाच्या उत्सवाला वापरतात.' },
        { key: 'औषध', show: 'थोडेसे', title: 'परवानगी घेऊन', body: 'आजाऱ्यासाठी चार पाने बहुधा घेता येतात, पण आधी देवाला किंवा गावाला विचारून.' },
        { key: 'पाणी', show: 'हो', title: 'देवराईची देणगी', body: 'झरा सगळ्यांचाच. रान आपल्याला जे जे देते, त्यात कदाचित पाणीच सर्वांत मोठे.' },
      ],
    },
  },
  'water-harvesting': {
    en: {
      ask: 'Which landscape needs which answer?',
      caption: 'Each of these was worked out by the people who lived there.',
      items: [
        { key: 'Dry hills', show: 'Johad', title: 'A low wall of earth', body: 'It holds up the water on the slope for a few weeks. The water sinks in, and the wells below fill up.' },
        { key: 'Flat dry land', show: 'Vāv, baoli', title: 'Steps down to the water', body: 'The ground water lies deep, and its level changes. On the steps one can always reach it.' },
        { key: 'The desert', show: 'Kuṇḍ', title: 'A covered cistern', body: 'A round area slopes towards the middle. Every drop of the few showers runs into the closed tank.' },
        { key: 'The southern plain', show: 'Eri', title: 'A chain of tanks', body: 'When the upper tank is full, the water flows into the next. Fields lie in between.' },
      ],
    },
    mr: {
      ask: 'कोणत्या भागात पाणी साठवण्याची कोणती पद्धत?',
      caption: 'प्रत्येक पद्धत तिथेच राहणाऱ्या लोकांनी शोधलेली आहे.',
      items: [
        { key: 'कोरड्या टेकड्या', show: 'जोहड', title: 'मातीचा बुटका बांध', body: 'उतारावरचे पाणी काही आठवडे अडते. ते जमिनीत मुरते, आणि खालच्या विहिरी भरतात.' },
        { key: 'कोरडे सपाट प्रदेश', show: 'वाव, बावडी', title: 'पाण्यापर्यंतच्या पायऱ्या', body: 'जमिनीतले पाणी खोल असते, आणि त्याची पातळी बदलते. पायऱ्या असल्या, की तिथे केव्हाही पोहोचता येते.' },
        { key: 'वाळवंट', show: 'कुंड', title: 'झाकलेली टाकी', body: 'गोल अंगणाचा उतार मध्याकडे असतो. मोजक्या सरींचा प्रत्येक थेंब बंद टाकीत जातो.' },
        { key: 'दक्षिणेतली मैदाने', show: 'एरी', title: 'तळ्यांची साखळी', body: 'वरचे तळे भरले, की पाणी खालच्या तळ्यात जाते. मधल्या जागेत शेते असतात.' },
      ],
    },
  },
  diamonds: {
    en: {
      ask: 'The Koh-i-Noor changes hands. Who had it, and how did they get it?',
      caption: 'The history before 1739 is uncertain. The later stages are well documented.',
      items: [
        { key: 'Until 1739', show: 'Delhi', title: 'With the Mughals', body: 'It was probably one of the stones in Shah Jahan’s Peacock Throne.' },
        { key: '1739', show: 'Persia', title: 'Loot of Nādir Shah', body: 'He plundered Delhi and took the throne with him. The name Koh-i-Noor, mountain of light, dates from this time.' },
        { key: '1813', show: 'Lahore', title: 'To Ranjit Singh', body: 'The Afghan ruler Shah Shujā had fled, and he had to hand it over in return for help.' },
        { key: '1849', show: 'London', title: 'From a child', body: 'After the defeat of the Sikhs the young Duleep Singh had to give it up. It was later recut and became much smaller.' },
      ],
    },
    mr: {
      ask: 'कोहिनूर एका राजाकडून दुसऱ्याकडे जात राहिला. तो कोणाकडे होता, आणि कसा गेला?',
      caption: '१७३९ च्या आधीचा इतिहास अनिश्चित आहे. नंतरच्या घटनांच्या चांगल्या नोंदी आहेत.',
      items: [
        { key: '१७३९ पर्यंत', show: 'दिल्ली', title: 'मुघलांकडे', body: 'शाहजहानच्या मयूरासनातल्या रत्नांपैकी तो एक असावा.' },
        { key: '१७३९', show: 'इराण', title: 'नादिरशहाची लूट', body: 'त्याने दिल्ली लुटली आणि मयूरासनही नेले. कोहिनूर, म्हणजे प्रकाशाचा पर्वत, हे नाव तेव्हापासूनचे.' },
        { key: '१८१३', show: 'लाहोर', title: 'रणजितसिंहांकडे', body: 'अफगाण राजा शाह शुजा पळून आला होता. मदतीच्या बदल्यात त्याला हिरा द्यावा लागला.' },
        { key: '१८४९', show: 'लंडन', title: 'एका मुलाकडून', body: 'शिखांच्या पराभवानंतर लहानग्या दलीप सिंहाला तो सोडावा लागला. पुढे त्याला नवे पैलू पाडले, आणि तो बराच लहान झाला.' },
      ],
    },
  },
  'surya-namaskar': {
    en: {
      ask: 'Do you breathe in or out? Follow half a round.',
      caption: 'Schools differ in details. The rule of thumb is: open and breathe in, fold and breathe out.',
      items: [
        { key: 'Hands folded', show: 'breathe out', title: 'Stand quietly', body: 'Feet together, palms together. Arrive before you begin.' },
        { key: 'Stretch up', show: 'breathe in', title: 'The front opens', body: 'The arms rise, the chest widens, and the body becomes long.' },
        { key: 'Bend forward', show: 'breathe out', title: 'The back is stretched', body: 'Go only as far as it feels good. You may bend your knees.' },
        { key: 'Raise the chest', show: 'breathe in', title: 'The cobra', body: 'From the floor the chest rises, and the shoulders stay low.' },
      ],
    },
    mr: {
      ask: 'श्वास घ्यायचा की सोडायचा? अर्धा नमस्कार करून पाहा.',
      caption: 'शाळेशाळेत थोडा फरक असतो. सोपा नियम असा: उघडताना श्वास घ्या, मिटताना सोडा.',
      items: [
        { key: 'हात जोडा', show: 'श्वास सोडा', title: 'शांत उभे राहा', body: 'पाय जुळलेले, तळवे जुळलेले. सुरू करण्याआधी मन शांत करा.' },
        { key: 'वर ताणा', show: 'श्वास घ्या', title: 'छाती उघडते', body: 'हात वर जातात, छाती रुंदावते, आणि शरीर लांब होते.' },
        { key: 'पुढे वाका', show: 'श्वास सोडा', title: 'पाठ ताणली जाते', body: 'बरे वाटेल तेवढेच वाका. गुडघे वाकवले तरी चालते.' },
        { key: 'छाती उचला', show: 'श्वास घ्या', title: 'भुजंगासन', body: 'जमिनीवरून छाती वर येते, आणि खांदे मात्र खालीच राहतात.' },
      ],
    },
  },
  kalaripayattu: {
    en: {
      ask: 'A pupil’s way takes years. What comes first and what comes last?',
      caption: 'This is the usual order in the northern style.',
      items: [
        { key: '1. The body', show: 'Meyttāri', title: 'Leaps and low stances', body: 'Kicks, jumps, turns and the postures of eight animals. The body becomes supple and strong.' },
        { key: '2. The wood', show: 'Kōlttāri', title: 'Sticks, long and short', body: 'Now there is somebody opposite. One learns distance and rhythm without getting badly hurt.' },
        { key: '3. The metal', show: 'Aṅkattāri', title: 'Dagger, sword, shield, urumi', body: 'Only those who can stay calm are given sharp weapons.' },
        { key: '4. The hand', show: 'Veṟumkai', title: 'Empty-handed and healing', body: 'Right at the end come the vital points, for defending and for treating.' },
      ],
    },
    mr: {
      ask: 'कळरीचे शिक्षण काही वर्षे चालते. आधी काय शिकवतात, आणि शेवटी काय?',
      caption: 'उत्तरेकडच्या शैलीत साधारण असा क्रम असतो.',
      items: [
        { key: '१. शरीर', show: 'मेय्त्तारी', title: 'झेपा आणि खोल बैठका', body: 'लाथा, उड्या, गिरक्या आणि आठ प्राण्यांच्या स्थिती. अंग लवचिक आणि बळकट होते.' },
        { key: '२. लाकूड', show: 'कोल्त्तारी', title: 'लांब आणि आखूड काठ्या', body: 'आता समोर कोणीतरी आहे. फार इजा न होता अंतर आणि लय शिकता येते.' },
        { key: '३. धातू', show: 'अंकत्तारी', title: 'खंजीर, तलवार, ढाल, उरुमी', body: 'ज्याला डोके शांत ठेवता येते, त्यालाच धारदार शस्त्र मिळते.' },
        { key: '४. हात', show: 'वेरुंकै', title: 'निःशस्त्र लढणे, आणि उपचार', body: 'अगदी शेवटी मर्मे. बचावासाठी, आणि बरे करण्यासाठीही.' },
      ],
    },
  },
  'vasudhaiva-kutumbakam': {
    en: {
      ask: 'The same sentence is spoken by three different people. Whom would you believe?',
      caption: 'Beautiful words are only half of it. The other half is what somebody does.',
      items: [
        { key: 'The sage', show: 'Freedom', title: 'Mahā Upaniṣad', body: 'He wants nothing from anybody. The sentence describes how the world looks to him.' },
        { key: 'The jackal', show: 'Hunger', title: 'Hitopadeśa', body: 'He says it to move in with the deer, and he hopes that the deer will soon be caught in a net. The crow sees through him.' },
        { key: 'The kind friend', show: 'Affection', title: 'Pañcatantra', body: 'He says it so that the fourth friend, who has no learning, may come along. In the end that friend is the only sensible one.' },
        { key: 'You', show: '?', title: 'Today', body: 'When did you last count somebody as family who is not in any family tree of yours?' },
      ],
    },
    mr: {
      ask: 'एकच वाक्य तीन वेगळे जण म्हणतात. तुम्ही कोणावर विश्वास ठेवाल?',
      caption: 'नुसत्या गोड शब्दांवर जाऊ नये. माणूस प्रत्यक्षात काय करतो, तेही पाहावे.',
      items: [
        { key: 'ज्ञानी', show: 'मुक्ती', title: 'महोपनिषद', body: 'त्याला कोणाकडून काहीच नको आहे. त्याला जग कसे दिसते, तेच तो सांगतो.' },
        { key: 'कोल्हा', show: 'भूक', title: 'हितोपदेश', body: 'हरणाच्या घरात शिरायला तो हे म्हणतो. हरीण लवकरच जाळ्यात सापडेल, अशी त्याला आशा असते. कावळा मात्र त्याला ओळखतो.' },
        { key: 'दयाळू मित्र', show: 'माया', title: 'पंचतंत्र', body: 'अडाणी असलेल्या चौथ्या मित्रालाही सोबत घ्यावे, म्हणून तो हे म्हणतो. आणि शेवटी तो चौथाच सर्वांत शहाणा ठरतो!' },
        { key: 'तुम्ही', show: '?', title: 'आज', body: 'नात्यात नसलेल्या कोणाला तुम्ही शेवटचे केव्हा घरचे मानले होते?' },
      ],
    },
  },
  fasting: {
    en: {
      ask: 'What do people leave out, and what do they gain?',
      caption: 'The customs differ from family to family.',
      items: [
        { key: 'Ekādaśī', show: 'Grain', title: 'And a night of singing', body: 'Many eat fruit, sago or nothing at all. The evening belongs to Viṭṭhal.' },
        { key: 'Ramzān', show: 'Food and water', title: 'And sunset together', body: 'From dawn to sunset nothing passes the lips. Then people break the fast together and share.' },
        { key: 'Paryuṣaṇ', show: 'Food, and grudges', title: 'And forgiveness', body: 'At the end people say micchāmi dukkaḍaṁ: may the wrong that I have done be forgiven.' },
        { key: 'Your own', show: '?', title: 'What could it be?', body: 'The telephone after nine o’clock, sugar in the tea or the last word in every quarrel.' },
      ],
    },
    mr: {
      ask: 'लोक काय सोडतात, आणि त्यांना काय मिळते?',
      caption: 'रीती घराघरांत वेगळ्या असतात.',
      items: [
        { key: 'एकादशी', show: 'धान्य', title: 'आणि रात्रभर भजन', body: 'कोणी फळे खातो, कोणी साबुदाणा, कोणी काहीच नाही. संध्याकाळ मात्र विठ्ठलाची.' },
        { key: 'रमझान', show: 'अन्न आणि पाणी', title: 'आणि सूर्यास्तानंतर सगळ्यांसोबत जेवण', body: 'पहाटेपासून सूर्यास्तापर्यंत घोटभर पाणीही नाही. मग सगळे मिळून रोजा सोडतात, आणि वाटून खातात.' },
        { key: 'पर्युषण', show: 'अन्न, आणि राग', title: 'आणि क्षमा', body: 'शेवटी सगळे एकमेकांना म्हणतात, मिच्छामि दुक्कडम्. माझ्या हातून झालेल्या चुकांची क्षमा असावी.' },
        { key: 'तुमचा उपवास', show: '?', title: 'कशाचा करता येईल?', body: 'नऊनंतर मोबाइलचा, चहातल्या साखरेचा, किंवा भांडणात आपलेच खरे करण्याच्या सवयीचा.' },
      ],
    },
  },
  nakshatras: {
    en: {
      ask: 'Which star does the full moon visit? It gives the month its name.',
      caption: 'The full moon is near the star of the same name, not always exactly beside it.',
      items: [
        { key: 'Caitra', show: 'Citrā', title: 'Spica, white and bright', body: 'In spring the full moon stands near this star, and the month is called after it.' },
        { key: 'Vaiśākha', show: 'Viśākhā', title: 'Two stars in the Scales', body: 'The full moon of this month is also Buddha Pūrṇimā.' },
        { key: 'Kārtika', show: 'Kṛttikā', title: 'The Pleiades', body: 'A small cluster, of which most people can see six stars. The lamps are lit under this moon.' },
        { key: 'Māgha', show: 'Maghā', title: 'Regulus, the heart of the Lion', body: 'In winter the full moon stands here, high in the clear sky.' },
      ],
    },
    mr: {
      ask: 'पौर्णिमेचा चंद्र कोणत्या नक्षत्राजवळ? महिन्याला त्याच नक्षत्राचे नाव मिळते.',
      caption: 'पौर्णिमेचा चंद्र त्या नक्षत्राच्या आसपास असतो, अगदी त्याला लागूनच असतो असे नाही.',
      items: [
        { key: 'चैत्र', show: 'चित्रा', title: 'पांढरा तेजस्वी तारा', body: 'वसंतात पौर्णिमेचा चंद्र या ताऱ्याजवळ असतो, म्हणून महिन्याचे नाव चैत्र.' },
        { key: 'वैशाख', show: 'विशाखा', title: 'तूळ राशीतले दोन तारे', body: 'या महिन्यातली पौर्णिमा म्हणजे बुद्धपौर्णिमाही.' },
        { key: 'कार्तिक', show: 'कृत्तिका', title: 'ताऱ्यांचा छोटा पुंजका', body: 'बहुतेकांना त्यातले सहा तारे दिसतात. याच पौर्णिमेला दीप लावतात.' },
        { key: 'माघ', show: 'मघा', title: 'सिंह राशीच्या हृदयातला तारा', body: 'थंडीत पौर्णिमेचा चंद्र इथे असतो, निरभ्र आकाशात अगदी उंच.' },
      ],
    },
  },
  'cosmic-time': {
    en: {
      ask: 'Suppose the day of Brahmā lasted only 24 hours. How long would these take?',
      caption: 'Calculated with 4.32 billion years as one day.',
      items: [
        { key: 'A human life', show: '0.002 seconds', title: 'A hundred years', body: 'Far less than a blink. Brahmā would not notice it.' },
        { key: 'The Kaliyuga so far', show: '0.1 seconds', title: 'A little over 5,000 years', body: 'All the empires and all the books that we know fit into this blink.' },
        { key: 'A mahāyuga', show: '86 seconds', title: '4,320,000 years', body: 'All four ages together take about as long as brushing your teeth in a hurry.' },
        { key: 'Since the dinosaurs', show: '22 minutes', title: '66 million years', body: 'They died out not even half an hour before midnight.' },
      ],
    },
    mr: {
      ask: 'ब्रह्मदेवाचा दिवस चोवीसच तासांचा धरू. मग या गोष्टींना किती वेळ लागेल?',
      caption: '४३२ कोटी वर्षे म्हणजे एक दिवस, असे धरून केलेले गणित.',
      items: [
        { key: 'माणसाचे आयुष्य', show: '०.००२ सेकंद', title: 'शंभर वर्षे', body: 'पापणी लवायच्या कितीतरी आत संपते. ब्रह्मदेवाला ते कळणारही नाही.' },
        { key: 'आजपर्यंतचे कलियुग', show: '०.१ सेकंद', title: 'पाच हजारांहून थोडी जास्त वर्षे', body: 'आपल्याला माहीत असलेली सगळी साम्राज्ये आणि सगळी पुस्तके एवढ्यात मावतात.' },
        { key: 'एक महायुग', show: '८६ सेकंद', title: '४३,२०,००० वर्षे', body: 'चारही युगे मिळून घाईघाईत दात घासण्याएवढा वेळ.' },
        { key: 'डायनोसॉर गेल्यापासून', show: '२२ मिनिटे', title: '६ कोटी ६० लाख वर्षे', body: 'दिवस संपायला अर्धा तास उरला होता, तेव्हाही डायनोसॉर होते!' },
      ],
    },
  },
  'solar-year': {
    en: {
      ask: 'How far out is each year? A few minutes tell the story.',
      caption: 'The first two aim at the stars, the last two at the seasons.',
      items: [
        { key: 'Vedāṅga Jyotiṣa', show: '+17¾ hours', title: 'A year of 366 days', body: 'Good enough for a five-year cycle, but the error soon had to be corrected.' },
        { key: 'Āryabhaṭa, 499', show: '+3 min 20 s', title: '365 d 6 h 12 min 30 s', body: 'Against the stars this is off by only one day in more than four hundred years.' },
        { key: 'Julian, 45 BCE', show: '+11 min', title: '365 d 6 h', body: 'Measured by the seasons it had moved by ten days in the sixteenth century.' },
        { key: 'Gregorian, 1582', show: '+27 s', title: '365 d 5 h 49 min 12 s', body: 'This is the calendar on your telephone. It is out by one day in about three thousand years.' },
      ],
    },
    mr: {
      ask: 'कोणाचे वर्ष किती चुकले? फरक मोजक्या मिनिटांचा, पण महत्त्वाचा.',
      caption: 'पहिली दोन वर्षे ताऱ्यांप्रमाणे मोजलेली आहेत, आणि शेवटची दोन ऋतूंप्रमाणे.',
      items: [
        { key: 'वेदांग ज्योतिष', show: '+१७¾ तास', title: '३६६ दिवसांचे वर्ष', body: 'पाच वर्षांच्या चक्रापुरते ठीक, पण चूक लवकरच दुरुस्त करावी लागे.' },
        { key: 'आर्यभट, ४९९', show: '+३ मि. २० से.', title: '३६५ दि. ६ ता. १२ मि. ३० से.', body: 'ताऱ्यांच्या तुलनेत चारशेहून जास्त वर्षांत एका दिवसाची चूक.' },
        { key: 'ज्युलियन, इ.स.पू. ४५', show: '+११ मि.', title: '३६५ दि. ६ ता.', body: 'ऋतूंच्या तुलनेत सोळाव्या शतकापर्यंत ते दहा दिवस सरकले होते.' },
        { key: 'ग्रेगरियन, १५८२', show: '+२७ से.', title: '३६५ दि. ५ ता. ४९ मि. १२ से.', body: 'तुमच्या मोबाइलवरचे कॅलेंडर हेच. साधारण तीन हजार वर्षांत एक दिवस चुकते.' },
      ],
    },
  },
  'circumference-planets': {
    en: {
      ask: 'Travel north. How high does the pole star stand?',
      caption: 'Its height above the horizon is almost exactly your latitude.',
      items: [
        { key: 'Kanyakumari', show: '8°', title: 'Just above the sea', body: 'You need a very clear horizon to see it at all.' },
        { key: 'Pune', show: '18½°', title: 'About two fists high', body: 'Hold your fist out at arm’s length. One fist is roughly ten degrees.' },
        { key: 'Ujjain', show: '23°', title: 'The old prime meridian', body: 'Here Indian astronomers began to count east and west.' },
        { key: 'Srinagar', show: '34°', title: 'High above the mountains', body: 'You have travelled 26 degrees, about 2,900 kilometres. Now you can calculate the whole Earth.' },
      ],
    },
    mr: {
      ask: 'उत्तरेला प्रवास करा. ध्रुवतारा किती उंच दिसतो?',
      caption: 'क्षितिजापासून त्याची उंची म्हणजे जवळजवळ तुमचे अक्षांश.',
      items: [
        { key: 'कन्याकुमारी', show: '८°', title: 'समुद्राच्या जरासा वर', body: 'तो दिसायलाही क्षितिज अगदी स्वच्छ असावे लागते.' },
        { key: 'पुणे', show: '१८½°', title: 'साधारण दोन मुठी उंच', body: 'हात लांब करून मूठ धरा. एक मूठ म्हणजे साधारण दहा अंश.' },
        { key: 'उज्जैन', show: '२३°', title: 'जुनी मध्यरेषा', body: 'भारतीय ज्योतिर्विद पूर्व आणि पश्चिम इथूनच मोजत.' },
        { key: 'श्रीनगर', show: '३४°', title: 'पर्वतांच्याही वर', body: 'तुम्ही २६ अंश, म्हणजे साधारण २,९०० किलोमीटर आलात. आता सगळ्या पृथ्वीचे गणित करता येईल!' },
      ],
    },
  },
  asanas: {
    en: {
      ask: 'How many postures does a book on yoga need?',
      caption: 'The number grew as the centuries passed.',
      items: [
        { key: 'Yogasūtras', show: '0', title: 'Only a rule', body: 'Firm and pleasant. The text does not name a single posture.' },
        { key: 'Haṭhapradīpikā', show: '15', title: 'Most of them seated', body: 'The four seats for meditation are regarded as the most important.' },
        { key: 'Gheraṇḍasaṁhitā', show: '32', title: 'Locust, camel, cobra', body: 'These thirty-two, it says, are useful for people in this world.' },
        { key: 'Iyengar, 1966', show: 'c. 200', title: 'Photographs and exact instructions', body: 'Each posture is graded by difficulty, so that beginners know where to start.' },
      ],
    },
    mr: {
      ask: 'योगावरच्या पुस्तकात किती आसने असावीत?',
      caption: 'शतके गेली, तसा आकडा वाढत गेला.',
      items: [
        { key: 'योगसूत्रे', show: '०', title: 'फक्त एक नियम', body: 'आसन स्थिर आणि सुखाचे असावे, एवढेच सांगितले आहे. एकाही आसनाचे नाव नाही.' },
        { key: 'हठप्रदीपिका', show: '१५', title: 'बहुतेक बसून करायची', body: 'ध्यानासाठीच्या चार बैठका सर्वांत महत्त्वाच्या मानल्या आहेत.' },
        { key: 'घेरंडसंहिता', show: '३२', title: 'शलभ, उष्ट्र, भुजंग', body: 'या जगातल्या माणसांना उपयोगी अशी ही बत्तीस, असे ती म्हणते.' },
        { key: 'अय्यंगार, १९६६', show: 'सु. २००', title: 'छायाचित्रे आणि नेमक्या सूचना', body: 'प्रत्येक आसन किती अवघड आहे तेही दिले आहे, म्हणजे नवशिक्याला सुरुवात कुठून करायची ते कळते.' },
      ],
    },
  },
  'yoga-nidra': {
    en: {
      ask: 'A short journey while lying down. What comes after what?',
      caption: 'This is roughly the order in Satyānanda’s form.',
      items: [
        { key: '1. Arrive', show: 'Lie still', title: 'On your back, eyes closed', body: 'You hear the sounds outside and gradually let them go.' },
        { key: '2. Resolve', show: 'One sentence', title: 'Short and positive', body: 'You say it to yourself three times. It is called saṅkalpa.' },
        { key: '3. Travel', show: 'Thumb, finger, palm', title: 'Through the whole body', body: 'The voice moves on quickly. You only follow and do not move anything.' },
        { key: '4. Return', show: 'Fingers, toes', title: 'Slowly', body: 'You move a little, turn onto your side and sit up when you are ready.' },
      ],
    },
    mr: {
      ask: 'योगनिद्रेत पडल्या पडल्या काय काय करतात? कशानंतर काय येते?',
      caption: 'सत्यानंदांच्या पद्धतीत साधारण असा क्रम असतो.',
      items: [
        { key: '१. तयारी', show: 'शांत पडा', title: 'पाठीवर, डोळे मिटून', body: 'बाहेरचे आवाज ऐका, आणि हळूहळू त्यांच्यावरचे लक्ष काढून घ्या.' },
        { key: '२. संकल्प', show: 'एक वाक्य', title: 'छोटे आणि चांगले', body: 'ते मनातल्या मनात तीनदा म्हणायचे.' },
        { key: '३. प्रवास', show: 'अंगठा, बोट, तळवा', title: 'सगळ्या शरीरभर', body: 'सूचना भराभर पुढे सरकतात. आपण फक्त लक्ष त्यांच्याबरोबर न्यायचे, काही हलवायचे नाही.' },
        { key: '४. परत या', show: 'हाताची, पायाची बोटे', title: 'सावकाश', body: 'थोडी हालचाल करा, कुशीवर वळा, आणि वाटेल तेव्हा उठून बसा.' },
      ],
    },
  },
  'marma-points': {
    en: {
      ask: 'Where does an injury lead? Suśruta’s five groups add up to 107.',
      caption: 'These were the warnings of a surgeon. Do not press hard on such places.',
      items: [
        { key: 'Kills at once', show: '19', title: 'Temple, heart, navel', body: 'He names these first. There is hardly time for help.' },
        { key: 'Kills later', show: '33', title: 'Within weeks', body: 'The wounded person seems safe but still has to be watched.' },
        { key: 'Do not pull it out!', show: '3', title: 'Death when the arrow is removed', body: 'A strange and clever rule. Even today a foreign object is left in the wound until the hospital.' },
        { key: 'Cripples or hurts', show: '44 + 8', title: 'The person survives', body: 'Forty-four can leave a lasting disability, and eight are above all very painful.' },
      ],
    },
    mr: {
      ask: 'इजा झाली, तर पुढे काय? सुश्रुतांचे पाच गट मिळून १०७ होतात.',
      caption: 'शस्त्रक्रिया करताना काय काळजी घ्यायची, यासाठी सुश्रुतांनी या सूचना दिल्या आहेत. अशा जागी जोरात दाबू नका.',
      items: [
        { key: 'लगेच मृत्यू', show: '१९', title: 'कानशील, हृदय, नाभी', body: 'यांची नावे सुश्रुत सर्वांत आधी घेतात. मदतीला वेळच उरत नाही.' },
        { key: 'काही काळाने मृत्यू', show: '३३', title: 'काही आठवड्यांत', body: 'जखमी वाचला असे वाटते, पण त्याच्यावर लक्ष ठेवावे लागते.' },
        { key: 'काढू नका!', show: '३', title: 'बाण काढताच मृत्यू', body: 'हा नियम विलक्षण आणि शहाणपणाचा आहे. आजही जखमेत घुसलेली वस्तू रुग्णालयात पोहोचेपर्यंत काढत नाहीत.' },
        { key: 'अपंगत्व किंवा वेदना', show: '४४ + ८', title: 'माणूस वाचतो', body: 'चव्वेचाळीस मर्मांमुळे कायमचे अपंगत्व येऊ शकते, आणि आठ मुख्यतः फार दुखतात.' },
      ],
    },
  },
  rasashastra: {
    en: {
      ask: 'A look into the laboratory. What was each device for?',
      caption: 'The names come from the handbooks. Please do not copy any of this at home.',
      items: [
        { key: 'Mortar', show: 'Khalva', title: 'Grinding for hours', body: 'Mercury and sulphur were rubbed together until no bead shone any longer.' },
        { key: 'Two pots', show: 'Ḍamaru yantra', title: 'Mouth to mouth, like a drum', body: 'Below it is heated and above it is cooled. The vapour settles in the upper pot.' },
        { key: 'Crucible', show: 'Mūṣā', title: 'Of clay that withstands fire', body: 'The texts name many kinds, depending on the metal and the heat.' },
        { key: 'Pit of dung cakes', show: 'Puṭa', title: 'Heat in measured amounts', body: 'The number and size of the dried cakes determined how hot it became and for how long.' },
      ],
    },
    mr: {
      ask: 'प्रयोगशाळेत डोकावू या. कोणते साधन कशासाठी?',
      caption: 'नावे ग्रंथांतली आहेत. यांतले काहीही घरी करून पाहू नका.',
      items: [
        { key: 'खल', show: 'खल्व', title: 'तासन्‌तास घोटणे', body: 'पाऱ्याचा एकही चमकता थेंब दिसेनासा होईपर्यंत पारा आणि गंधक एकत्र घोटत.' },
        { key: 'दोन मडकी', show: 'डमरू यंत्र', title: 'तोंडाला तोंड लावलेली', body: 'खाली तापवायचे, वर थंड ठेवायचे. वाफ वरच्या मडक्यात जाऊन बसते.' },
        { key: 'मूस', show: 'मूषा', title: 'आग सोसणाऱ्या मातीची', body: 'धातू आणि उष्णता यांप्रमाणे तिचे अनेक प्रकार सांगितले आहेत.' },
        { key: 'गोवऱ्यांचा खड्डा', show: 'पुट', title: 'मोजून दिलेली आच', body: 'किती गोवऱ्या आणि केवढा खड्डा, यावर किती आणि किती वेळ तापेल ते ठरे.' },
      ],
    },
  },
  vrikshayurveda: {
    en: {
      ask: 'The tree doctor is on his round. What does he prescribe?',
      caption: 'Advice from the old texts, retold in simple words.',
      items: [
        { key: 'The seed', show: 'Milk and dung', title: 'Before sowing', body: 'Seeds were soaked, coated and dried. A layer of this kind can protect and feed a young plant.' },
        { key: 'Weak growth', show: 'Kuṇapajala', title: 'A strong soup for the soil', body: 'Remains of animals and plants ferment in water. It feeds, but it stinks for days.' },
        { key: 'Wounded bark', show: 'A paste', title: 'Like a bandage', body: 'The rotten part is cut away and the place is covered. Gardeners still do this in a similar way.' },
        { key: 'Insects', show: 'Smoke and washing', title: 'A steam bath for the tree', body: 'Smoke of mustard, neem or viḍaṅga was meant to drive them away.' },
      ],
    },
    mr: {
      ask: 'झाडांचे वैद्य फेरीवर निघाले आहेत. ते काय सुचवतात?',
      caption: 'जुन्या ग्रंथांतला सल्ला, सोप्या शब्दांत.',
      items: [
        { key: 'बी', show: 'दूध आणि शेण', title: 'पेरणीआधी', body: 'बिया भिजवत, त्यांना लेप देत आणि वाळवत. असा थर कोवळ्या रोपाचे रक्षण आणि पोषण करू शकतो.' },
        { key: 'वाढ खुंटली', show: 'कुणपजल', title: 'झाडांसाठी पातळ खत', body: 'प्राण्यांचे आणि वनस्पतींचे अवशेष पाण्यात कुजवतात. पोषण होते, पण कितीतरी दिवस वास येतो!' },
        { key: 'साल फाटली', show: 'लेप', title: 'जखमेवरची पट्टी', body: 'कुजलेला भाग काढतात, आणि जागा झाकतात. माळी आजही साधारण असेच करतात.' },
        { key: 'किडी', show: 'धुरी आणि धुणे', title: 'झाडाला औषधी धूर', body: 'मोहरी, कडुनिंब किंवा वावडिंग यांच्या धुराने किडी पळतात असे मानत.' },
      ],
    },
  },
  'organic-farming': {
    en: {
      ask: 'What becomes of the waste? Follow four things on the farm.',
      caption: 'Nothing leaves the circle, or at least very little.',
      items: [
        { key: 'Cow dung', show: 'Fuel or manure', title: 'A difficult choice', body: 'Dried it cooks the meal, and in the field it feeds the earth. A biogas plant can do both.' },
        { key: 'Straw', show: 'Fodder', title: 'And then dung', body: 'The oxen eat it and give it back. If it is burnt, all that remains is smoke.' },
        { key: 'Lentils', show: 'Nitrogen', title: 'From the air for nothing', body: 'Bacteria live in small nodules on the roots. The next crop profits from this.' },
        { key: 'Kitchen scraps', show: 'Compost', title: 'In two to three months', body: 'Layered with dry leaves, kept moist and turned now and then.' },
      ],
    },
    mr: {
      ask: 'टाकाऊचे पुढे काय होते? शेतातल्या चार गोष्टींचा माग काढू या.',
      caption: 'या चक्रातून बाहेर काहीच जात नाही, निदान फारच थोडे जाते.',
      items: [
        { key: 'शेण', show: 'जळण की खत?', title: 'अवघड निवड', body: 'गोवरी झाली तर जेवण शिजते, शेतात गेले तर मातीला खत मिळते. गोबरगॅस असेल तर दोन्ही जमते.' },
        { key: 'कडबा', show: 'चारा', title: 'आणि मग शेण', body: 'बैल तो खातात, आणि शेणाच्या रूपाने तो शेताला परत मिळतो. जाळला, तर उरतो फक्त धूर.' },
        { key: 'डाळी', show: 'नत्र', title: 'हवेतून, फुकट!', body: 'मुळांवरच्या गाठींत जिवाणू राहतात. पुढच्या पिकाला त्याचा फायदा होतो.' },
        { key: 'स्वयंपाकघरातला ओला कचरा', show: 'कंपोस्ट', title: 'दोन-तीन महिन्यांत', body: 'वाळक्या पानांसोबत थर द्या, ओलावा ठेवा, आणि अधूनमधून हलवा.' },
      ],
    },
  },
  'vegetarian-living': {
    en: {
      ask: 'Who eats what, and why? Four plates from one country.',
      caption: 'Every plate has its own history. None stands for everybody.',
      items: [
        { key: 'Jain, Gujarat', show: 'No roots', title: 'Not even onions or potatoes', body: 'Whoever pulls up a root kills the whole plant and many tiny creatures with it.' },
        { key: 'Vārkarī, Maharashtra', show: 'No meat', title: 'With the tulsī necklace', body: 'Whoever puts on the necklace usually promises to give up meat and alcohol.' },
        { key: 'Brahmin, Bengal', show: 'Fish', title: 'The fruit of the river', body: 'Many priests’ families there eat fish quite naturally and also offer it on feast days.' },
        { key: 'Fisher family, Konkan', show: 'Bāṅgaḍā', title: 'And none on fast days', body: 'On certain days they too leave it out. 81 per cent of Indians have some such rule.' },
      ],
    },
    mr: {
      ask: 'कोण काय खाते, आणि का? एकाच देशातली चार ताटे.',
      caption: 'प्रत्येक ताटाचा आपला इतिहास आहे. कोणतेही एक ताट सगळ्यांचे नाही.',
      items: [
        { key: 'जैन, गुजरात', show: 'कंदमुळे नाहीत', title: 'कांदा-बटाटाही नाही', body: 'मूळ उपटले, की सगळे झाड मरते, आणि सोबत असंख्य बारीक जीवही.' },
        { key: 'वारकरी, महाराष्ट्र', show: 'मांस नाही', title: 'गळ्यात तुळशीची माळ', body: 'माळ घातली, की मांस आणि दारू सोडण्याचे वचन बहुधा देतात.' },
        { key: 'ब्राह्मण, बंगाल', show: 'मासे', title: 'नदीचे फळ', body: 'तिथली अनेक पुरोहित घराणी सहज मासे खातात, आणि सणाला नैवेद्यही दाखवतात.' },
        { key: 'कोळी, कोकण', show: 'बांगडा', title: 'उपवासाला मात्र नाही', body: 'काही वारी तेही सोडतात. ८१ टक्के भारतीय असा एखादा नियम पाळतात.' },
      ],
    },
  },
  'ahimsa-ecology': {
    en: {
      ask: 'How far does your circle reach? Everyone draws it differently.',
      caption: 'The widest circle is the hardest one to live in.',
      items: [
        { key: 'I', show: 'Myself', title: 'That counts too', body: 'Whoever constantly torments themselves will hardly be gentle to others for long.' },
        { key: 'We', show: 'People', title: 'Known and unknown', body: 'Words can hurt just like stones. Ahiṁsā in speech is part of it.' },
        { key: 'Animals', show: 'All who can suffer', title: 'The question of the plate', body: 'Here the paths separate. Everyone has to find their own answer.' },
        { key: 'Everything', show: 'Rivers, forests, soil', title: 'And those not yet born', body: 'Our grandchildren cannot protest today. Somebody has to think of them.' },
      ],
    },
    mr: {
      ask: 'तुमची अहिंसा कोणाकोणापर्यंत पोहोचते? प्रत्येकाचे वर्तुळ वेगळे असते.',
      caption: 'सर्वांत मोठ्या वर्तुळात राहणे सर्वांत अवघड.',
      items: [
        { key: 'मी', show: 'मी स्वतः', title: 'स्वतःलाही दुखवायचे नाही', body: 'जो स्वतःलाच सतत छळतो, तो इतरांशी फार काळ हळुवार राहू शकत नाही.' },
        { key: 'आपण', show: 'माणसे', title: 'ओळखीची, अनोळखी', body: 'शब्दही दगडासारखे लागतात. बोलण्यातली अहिंसाही यातच येते.' },
        { key: 'प्राणी', show: 'ज्यांना दुखते ते सगळे', title: 'काय खावे, हा प्रश्न', body: 'इथे लोकांची मते वेगळी होतात. प्रत्येकाला आपले उत्तर शोधावे लागते.' },
        { key: 'सगळे', show: 'नद्या, राने, माती', title: 'आणि अजून न जन्मलेले', body: 'आपली नातवंडे आज निषेध करू शकत नाहीत. त्यांचा विचार कोणीतरी करायला हवा.' },
      ],
    },
  },
  infinity: {
    en: {
      ask: 'A hotel with infinitely many rooms is full. Can another guest still come?',
      caption: 'Hilbert’s hotel shows how strangely the infinite behaves.',
      items: [
        { key: 'One guest', show: 'Yes', title: 'Everyone moves up by one', body: 'The guest from 1 goes to 2, from 2 to 3, and so on. Room 1 is free.' },
        { key: 'Ten guests', show: 'Yes', title: 'Everyone moves up by ten', body: 'The same trick, only a little more carrying of suitcases.' },
        { key: 'Infinitely many', show: 'Yes', title: 'Everyone doubles their number', body: 'From 1 to 2, from 2 to 4, from 3 to 6. All the odd rooms become free.' },
        { key: 'All points on a line', show: 'No', title: 'Here it ends', body: 'Cantor proved that there are too many of them. This infinity is larger.' },
      ],
    },
    mr: {
      ask: 'अनंत खोल्यांचे हॉटेल भरलेले आहे. आणखी एक पाहुणा मावेल का?',
      caption: 'अनंत किती विचित्र वागते, हे हिल्बर्टचे हॉटेल दाखवते.',
      items: [
        { key: 'एक पाहुणा', show: 'हो', title: 'सगळे एक खोली पुढे', body: '१ मधला २ मध्ये जातो, २ मधला ३ मध्ये, असेच पुढे. खोली १ रिकामी!' },
        { key: 'दहा पाहुणे', show: 'हो', title: 'सगळे दहा खोल्या पुढे', body: 'तीच युक्ती, फक्त सामान जरा जास्त उचलावे लागते.' },
        { key: 'अनंत पाहुणे', show: 'हो', title: 'सगळे दुप्पट क्रमांकावर', body: '१ मधला २ मध्ये, २ मधला ४ मध्ये, ३ मधला ६ मध्ये. सगळ्या विषम खोल्या रिकाम्या!' },
        { key: 'रेषेवरचे सगळे बिंदू', show: 'नाही', title: 'इथे मात्र जागा संपली', body: 'ते फारच जास्त असतात, हे कँटर यांनी सिद्ध केले. हे अनंत मोठे आहे.' },
      ],
    },
  },
  pranayama: {
    en: {
      ask: 'Four ways of breathing. What is each of them good for?',
      caption: 'Practise gently, and stop at once if you feel dizzy.',
      items: [
        { key: 'Long out', show: '4 : 6', title: 'For every day', body: 'Breathe in while counting to four and out while counting to six. No holding, no effort.' },
        { key: 'Alternate', show: 'left, right', title: 'Nāḍīśodhana', body: 'Through one nostril in, through the other out. The hand helps, and the thoughts become quieter.' },
        { key: 'The bee', show: 'mmmmm', title: 'Bhrāmarī', body: 'Hum softly while breathing out. The outward breath becomes long by itself.' },
        { key: 'Fast', show: 'Take care!', title: 'Kapālabhāti', body: 'Short pushes of the belly. Not for high blood pressure, heart trouble, epilepsy or pregnancy.' },
      ],
    },
    mr: {
      ask: 'श्वासाच्या चार रीती. कोणती कशासाठी?',
      caption: 'हळुवार करा, आणि गरगरले तर लगेच थांबा.',
      items: [
        { key: 'लांब सोडा', show: '४ : ६', title: 'रोजच्यासाठी', body: 'चार मोजेपर्यंत घ्या, सहा मोजेपर्यंत सोडा. रोखायचे नाही, जोर लावायचा नाही.' },
        { key: 'आलटून पालटून', show: 'डावी, उजवी', title: 'नाडीशोधन', body: 'एका नाकपुडीने घ्यायचा, दुसरीने सोडायचा. हात मदत करतो, आणि विचार शांत होतात.' },
        { key: 'भुंगा', show: 'म्‌म्‌म्‌म्‌', title: 'भ्रामरी', body: 'श्वास सोडताना हलकेच गुणगुणा. त्यामुळे श्वास सोडायला आपोआप जास्त वेळ लागतो.' },
        { key: 'जलद', show: 'जपून!', title: 'कपालभाती', body: 'पोटाचे छोटे धक्के. रक्तदाब, हृदयविकार, अपस्मार किंवा गरोदरपण असेल तर नको.' },
      ],
    },
  },
  shatkarma: {
    en: {
      ask: 'What would a doctor say today?',
      caption: 'The old name, and a careful judgement of our time.',
      items: [
        { key: 'Jalaneti', show: 'Yes, but…', title: 'Rinsing the nose', body: 'Only with boiled and cooled or sterile water, with salt and a clean pot.' },
        { key: 'Trāṭaka', show: 'Harmless', title: 'Looking at a flame', body: 'It calms many people. Stop when the eyes hurt, and never look into the sun.' },
        { key: 'Kapālabhāti', show: 'With care', title: 'Fast breathing', body: 'Not for heart trouble, high blood pressure, epilepsy or pregnancy.' },
        { key: 'Vastradhauti', show: 'No', title: 'Swallowing cloth', body: 'There is a danger of choking and of injury. It has no place at home.' },
      ],
    },
    mr: {
      ask: 'आजचे डॉक्टर काय म्हणतील?',
      caption: 'जुने नाव, आणि आजचे काळजीपूर्वक मत.',
      items: [
        { key: 'जलनेती', show: 'हो, पण…', title: 'नाक धुणे', body: 'पाणी उकळून थंड केलेले किंवा निर्जंतुकच हवे. मीठ हवे, आणि भांडे स्वच्छ.' },
        { key: 'त्राटक', show: 'निरुपद्रवी', title: 'ज्योतीकडे पाहणे', body: 'अनेकांना शांत वाटते. डोळे दुखले की थांबा, आणि सूर्याकडे कधीच पाहू नका.' },
        { key: 'कपालभाती', show: 'जपून', title: 'जलद श्वास', body: 'हृदयविकार, रक्तदाब, अपस्मार किंवा गरोदरपण असेल तर नको.' },
        { key: 'वस्त्रधौती', show: 'नको', title: 'कापड गिळणे', body: 'गुदमरण्याचा आणि इजेचा धोका. घरी मुळीच करू नका.' },
      ],
    },
  },
  mindfulness: {
    en: {
      ask: 'Look through the four windows of the Buddha. What do you notice right now?',
      caption: 'Take ten seconds for each. You need not change anything.',
      items: [
        { key: 'Body', show: 'The feet', title: 'Where do they touch the ground?', body: 'Warm or cold, heavy or light. Only notice it.' },
        { key: 'Feeling', show: 'Pleasant?', title: 'Unpleasant or neither', body: 'Behind every moment there is such a small colouring. We usually act on it at once.' },
        { key: 'Mind', show: 'What weather?', title: 'Clear, cloudy, stormy', body: 'You are not the weather. You are looking at it.' },
        { key: 'What appears', show: 'A thought', title: 'It comes and it goes', body: 'Where was it before? You can wait for the next one as for a bus.' },
      ],
    },
    mr: {
      ask: 'बुद्धांनी सांगितलेल्या चार बाजूंनी स्वतःकडे पाहा. आत्ता काय जाणवते?',
      caption: 'प्रत्येकीला दहा सेकंद द्या. काहीही बदलायचे नाही.',
      items: [
        { key: 'शरीर', show: 'पाय', title: 'ते जमिनीला कुठे टेकले आहेत?', body: 'गरम की गार, जड की हलके. फक्त लक्षात घ्या.' },
        { key: 'संवेदना', show: 'छान वाटते?', title: 'नकोसे, की दोन्ही नाही', body: 'प्रत्येक क्षणी यांतले काहीतरी हलकेच जाणवत असते. आपण बहुधा लगेच त्याप्रमाणे वागतो.' },
        { key: 'मन', show: 'मनातली हवा कशी आहे?', title: 'स्वच्छ, ढगाळ, वादळी', body: 'ही हवा म्हणजे तुम्ही नाही. तुम्ही ती फक्त पाहत आहात.' },
        { key: 'मनात येणारे', show: 'एक विचार', title: 'येतो, आणि जातो', body: 'याआधी हा विचार कुठे होता? बसची वाट पाहावी, तशी पुढच्या विचाराची वाट पाहा.' },
      ],
    },
  },
  'herbal-pharmacopoeia': {
    en: {
      ask: 'Open the spice box. What is known about each of them today?',
      caption: 'Kitchen amounts are harmless for most people. Extracts and tablets are something else.',
      items: [
        { key: 'Ginger', show: 'Helps', title: 'Against nausea', body: 'This has been well studied, for example in pregnancy. Ask your doctor about the amount.' },
        { key: 'Clove', show: 'Numbs', title: 'The aching tooth', body: 'Eugenol dulls the pain for a while. The dentist is still needed.' },
        { key: 'Turmeric', show: 'Open', title: 'Much hope, little proof', body: 'A splendid spice. The great promises about cancer and memory have not been confirmed.' },
        { key: 'Ashwagandha', show: 'Be careful', title: 'A little for stress and sleep', body: 'Small studies are encouraging. But rare cases of liver damage are known.' },
      ],
    },
    mr: {
      ask: 'मसाल्याचा डबा उघडा. कोणत्या मसाल्याबद्दल आज काय माहीत आहे?',
      caption: 'स्वयंपाकात वापरतो तेवढे मसाले बहुतेकांना निर्धोक असतात. अर्क किंवा गोळ्या घेण्याआधी मात्र डॉक्टरांना विचारावे.',
      items: [
        { key: 'आले', show: 'मदत करते', title: 'मळमळीवर', body: 'आल्याने मळमळ कमी होते, असे अनेक अभ्यासांत दिसले आहे. गरोदरपणातल्या मळमळीवरही त्याचा उपयोग होतो, पण ते किती घ्यावे हे डॉक्टरांना विचारा.' },
        { key: 'लवंग', show: 'बधिर करते', title: 'दुखरा दात', body: 'लवंगेतल्या युजेनॉलमुळे दाताचे दुखणे थोडा वेळ कमी होते. दात बरा करण्यासाठी मात्र दंतवैद्याकडे जावेच लागते.' },
        { key: 'हळद', show: 'अजून नक्की नाही', title: 'आशा मोठी, पुरावा थोडा', body: 'हळदीने जेवणाला रंग आणि चव येते. पण तिच्यामुळे कर्करोग बरा होतो किंवा स्मरणशक्ती वाढते, हे दावे सिद्ध झालेले नाहीत.' },
        { key: 'अश्वगंधा', show: 'जपून', title: 'ताण आणि झोप यांवर थोडा उपयोग', body: 'ताण कमी होतो आणि झोप सुधारते, असे काही लहान अभ्यासांत दिसले आहे. पण अश्वगंधेमुळे यकृताला इजा झाल्याचीही काही उदाहरणे आहेत.' },
      ],
    },
  },
  'agni-digestion': {
    en: {
      ask: 'How is your fire burning today? Caraka names four states.',
      caption: 'This is a picture for watching yourself and not a diagnosis.',
      items: [
        { key: 'Even', show: 'Sama', title: 'Hungry at the right time', body: 'You eat, become satisfied and forget your belly. This is how it should be.' },
        { key: 'Irregular', show: 'Viṣama', title: 'Now like this, now like that', body: 'Sometimes ravenous, sometimes no appetite. Regular mealtimes are said to help.' },
        { key: 'Fierce', show: 'Tīkṣṇa', title: 'Hungry again at once', body: 'The food is gone quickly, and often it burns. Frequent heartburn belongs before a doctor.' },
        { key: 'Weak', show: 'Manda', title: 'Even a little is too much', body: 'The belly is heavy, and one is tired. The old advice is to eat less, warm and light.' },
      ],
    },
    mr: {
      ask: 'आज तुमचा अग्नी कसा आहे? चरक चार अवस्था सांगतात.',
      caption: 'हे फक्त स्वतःकडे लक्ष देण्यासाठी आहे, रोगनिदानासाठी नव्हे.',
      items: [
        { key: 'सम', show: 'नेमका', title: 'वेळेवर भूक', body: 'खाता, समाधान होते, आणि पोटाची आठवणही राहत नाही. असेच असावे.' },
        { key: 'विषम', show: 'लहरी', title: 'कधी असा, कधी तसा', body: 'कधी कडकडून भूक, कधी इच्छाच नाही. वेळेवर जेवल्याने बरे वाटते असे म्हणतात.' },
        { key: 'तीक्ष्ण', show: 'प्रखर', title: 'लगेच पुन्हा भूक', body: 'अन्न पटकन पचते, आणि अनेकदा जळजळते. वारंवार जळजळ होत असेल, तर डॉक्टरांना दाखवा.' },
        { key: 'मंद', show: 'मंदावलेला', title: 'थोडेही जास्त होते', body: 'पोट जड आणि अंगात सुस्ती. कमी, गरम आणि हलके खा, असा जुना सल्ला.' },
      ],
    },
  },
  equanimity: {
    en: {
      ask: 'Which part lies in your hands?',
      caption: 'A small sorting exercise that Kṛṣṇa and Epictetus might both have liked.',
      items: [
        { key: 'An exam', show: 'Learning, sleep', title: 'Not: the questions', body: 'You can prepare and arrive on time. Which question comes is not yours to decide.' },
        { key: 'An interview', show: 'Being honest', title: 'Not: the decision', body: 'Perhaps somebody else fits better. That is not a verdict on your life.' },
        { key: 'A quarrel', show: 'Your next sentence', title: 'Not: the other person’s mood', body: 'One sentence less is sometimes the best contribution.' },
        { key: 'The harvest', show: 'Seed, care, insurance', title: 'Not: the rain', body: 'And demanding fair prices together with others also lies in human hands.' },
      ],
    },
    mr: {
      ask: 'यांतले तुमच्या हातात काय आहे?',
      caption: 'श्रीकृष्णांनाही आणि ग्रीक विचारवंत एपिक्टेटस यांनाही आवडला असता, असा छोटा अभ्यास.',
      items: [
        { key: 'परीक्षा', show: 'अभ्यास, झोप', title: 'प्रश्नपत्रिका मात्र नाही', body: 'तयारी करता येते, आणि वेळेवर पोहोचता येते. कोणता प्रश्न येईल, हे तुम्ही ठरवत नाही.' },
        { key: 'मुलाखत', show: 'प्रामाणिक असणे', title: 'निर्णय मात्र नाही', body: 'कदाचित दुसरे कोणी जास्त योग्य असेल. नोकरी मिळाली नाही, तरी तो तुमच्या आयुष्याचा निकाल नव्हे.' },
        { key: 'भांडण', show: 'तुमचे पुढचे वाक्य', title: 'समोरच्याचा राग मात्र नाही', body: 'कधीकधी एक वाक्य कमी बोलणे, हीच सर्वांत मोठी मदत असते.' },
        { key: 'पीक', show: 'बी, निगा, विमा', title: 'पाऊस मात्र नाही', body: 'आणि योग्य भावासाठी एकत्र येणे, हेही माणसांच्याच हातात असते.' },
      ],
    },
  },
  'five-elements': {
    en: {
      ask: 'Which senses can reach which element?',
      caption: 'The coarser the element, the more ways there are to notice it.',
      items: [
        { key: 'Space', show: 'Hear', title: 'Only sound', body: 'It gives everything room. One cannot grasp it, but one can call out in it.' },
        { key: 'Wind', show: '+ feel', title: 'You cannot see it', body: 'But the leaves give it away, and the skin notices it at once.' },
        { key: 'Fire', show: '+ see', title: 'It gives form its light', body: 'You see it, feel it and hear it crackle.' },
        { key: 'Water', show: '+ taste', title: 'It takes every shape', body: 'The old texts say that pure water has a sweet taste.' },
        { key: 'Earth', show: '+ smell', title: 'All five senses', body: 'You know this smell from the first rain on dry ground.' },
      ],
    },
    mr: {
      ask: 'कोणते भूत कोणत्या इंद्रियांना कळते?',
      caption: 'भूत जितके स्थूल, तितक्या जास्त वाटांनी ते जाणवते.',
      items: [
        { key: 'आकाश', show: 'ऐकू येते', title: 'फक्त शब्द', body: 'ते सगळ्यांना जागा देते. ते धरता येत नाही, पण त्यातूनच आवाज आपल्यापर्यंत पोहोचतो.' },
        { key: 'वायू', show: '+ स्पर्श', title: 'दिसत मात्र नाही', body: 'पण पाने हलली की तो आहे हे कळते, आणि त्वचेलाही तो लगेच जाणवतो.' },
        { key: 'तेज', show: '+ रूप', title: 'वस्तूंचे रूप दाखवते', body: 'ते दिसते, त्याची ऊब लागते, आणि तडतड ऐकूही येते.' },
        { key: 'आप', show: '+ रस', title: 'प्रत्येक आकार घेते', body: 'शुद्ध पाण्याची चव गोड असते, असे जुने ग्रंथ सांगतात.' },
        { key: 'पृथ्वी', show: '+ गंध', title: 'पाचही इंद्रिये', body: 'हा वास तुम्हाला माहीत आहे. कोरड्या जमिनीवर पहिला पाऊस पडतो, तेव्हाचा!' },
      ],
    },
  },
  'cyclical-time': {
    en: {
      ask: 'Wheel or line? Look at four things from your own life.',
      caption: 'Most things are both at once, like a wheel that rolls along a road.',
      items: [
        { key: 'The monsoon', show: 'Wheel', title: 'It comes back every year', body: 'But no two are alike, and the climate is changing the rhythm.' },
        { key: 'Your birthday', show: 'Both', title: 'The date returns', body: 'And the number of candles grows. Here one can see the rolling wheel best.' },
        { key: 'Compound interest', show: 'Line', title: 'It only goes up', body: 'The moneylender does not know any winter.' },
        { key: 'A broken cup', show: 'Line', title: 'It does not mend itself', body: 'Physicists call this the arrow of time. Glue helps a little.' },
      ],
    },
    mr: {
      ask: 'काळ चाकासारखा फिरतो, की रेघेसारखा पुढे जातो? आपल्याच आयुष्यातल्या चार गोष्टी पाहा.',
      caption: 'बहुतेक गोष्टी दोन्ही असतात, रस्त्यावरून जाणाऱ्या चाकासारख्या.',
      items: [
        { key: 'पावसाळा', show: 'चाक', title: 'दरवर्षी परत येतो', body: 'पण कोणतेच दोन सारखे नसतात, आणि हवामानबदलाने त्याची लयही बदलते आहे.' },
        { key: 'वाढदिवस', show: 'दोन्ही', title: 'तारीख परत येते', body: 'केकवरच्या मेणबत्त्या मात्र दरवर्षी वाढत जातात. तारीख चाकासारखी फिरून येते, पण वय पुढेच जाते.' },
        { key: 'चक्रवाढ व्याज', show: 'रेघ', title: 'नावात चक्र, पण वरच जाते', body: 'ऋतू येतात आणि जातात, व्याज मात्र वाढतच राहते!' },
        { key: 'फुटलेला कप', show: 'रेघ', title: 'स्वतःहून जुळत नाही', body: 'भौतिकशास्त्रज्ञ याला काळाचा बाण म्हणतात. डिंकाने चिकटवला, तरी तो पहिल्यासारखा होत नाही.' },
      ],
    },
  },
};
