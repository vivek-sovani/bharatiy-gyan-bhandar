// Small "try it" figures for Living Knowledge pages. `show` is drawn large; long strings get a smaller size.
type Words = { ask: string; caption: string; items: { key: string; show: string; title: string; body: string }[] };

export const LIVING_TRY: Record<string, { en: Words; mr: Words }> = {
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
      caption: 'खूण तीच राहते. बदलते ती फक्त जागा.',
      items: [
        { key: 'शेवटची जागा', show: '५', title: 'पाच', body: 'शेवटी उभा असलेला ५ म्हणजे साधे पाच.' },
        { key: 'एक घर डावीकडे', show: '५०', title: 'पन्नास', body: 'तो एकच घर सरकला, आणि त्याची किंमत दहापट झाली. शेवटची जागा शून्य राखून ठेवते.' },
        { key: 'दोन घरे डावीकडे', show: '५००', title: 'पाचशे', body: 'आणखी एक घर, आणि पुन्हा दहापट. नवी खूण मात्र एकही शिकावी लागली नाही.' },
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
      ask: 'धन आणि ऋण अशा दोन संख्या भेटतात. मग काय होते?',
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
        { key: '४. भागाकार', show: 'x = १००', title: 'अज्ञात संख्या समोर आली', body: 'चार घोडे ४०० रुपयांचे, म्हणजे एक घोडा १०० रुपयांचा. पहिल्या ओळीत ठेवून पडताळून पाहा.' },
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
      ask: 'वर्तुळाच्या आपण किती जवळ पोहोचलो? प्रत्येक किंमत ३.१४१५९२६५… शी ताडून पाहा.',
      caption: 'खरी संख्या ३.१४१५९२६५… अशी सुरू होते, आणि कधीच संपत नाही.',
      items: [
        { key: 'तीनपट', show: '३', title: 'बैलगाडीच्या चाकापुरते ठीक', body: '७ सेंटिमीटर व्यासाच्या बांगडीचा परीघ २१ येईल. खरा जवळजवळ २२ असतो.' },
        { key: '√१०', show: '३.१६२', title: 'लक्षात ठेवायला सोपे', body: 'जैन विद्वान आणि ब्रह्मगुप्त दहाचे वर्गमूळ वापरत. ते थोडे जास्त होते.' },
        { key: 'आर्यभट', show: '३.१४१६', title: '‘आसन्न’', body: 'एक किलोमीटर व्यासाच्या वर्तुळातही चूक एका सेंटिमीटरहून कमी येते.' },
        { key: 'माधव', show: '३.१४१५९२६५३६', title: 'दहा स्थळे', body: 'पृथ्वीएवढ्या वर्तुळातही चूक सुमारे मिलिमीटरभर, किंवा त्याहूनही कमी येईल.' },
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
      ask: '| म्हणजे लघु, ऽ म्हणजे गुरु. एकूण लयी किती?',
      caption: 'लघु आणि गुरु यांच्या या पारंपरिक खुणा आहेत.',
      items: [
        { key: '१ अक्षर', show: 'ऽ\n|', title: 'दोन लयी', body: 'एकच अक्षर असेल, तर ते गुरु किंवा लघु. तिसरे काही नाही.' },
        { key: '२ अक्षरे', show: 'ऽऽ  |ऽ\nऽ|  ||', title: 'चार लयी', body: 'आधीच्या दोन्हींना एकदा गुरु जोडला, एकदा लघु. संख्या दुप्पट झाली.' },
        { key: '३ अक्षरे', show: 'ऽऽऽ |ऽऽ\nऽ|ऽ ||ऽ\nऽऽ| |ऽ|\nऽ|| |||', title: 'आठ लयी', body: 'पुन्हा दुप्पट! प्रत्येक नवे अक्षर संख्या दुप्पट करते.' },
        { key: '८ अक्षरे', show: '२५६', title: 'काढून संपणार नाहीत', body: 'आठ वेळा दुप्पट केले, की २५६ होतात. गायत्रीच्या एका ओळीत आठ अक्षरे असतात.' },
      ],
    },
  },
};
