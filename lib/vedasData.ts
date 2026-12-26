export interface VedicText {
  name: string;
  deva: string;
  category?: string;
  categoryDeva?: string;
  status: string;
  statusDeva: string;
  role?: string;
  roleDeva?: string;
  structure: string;
  structureDeva: string;
  region?: string;
  regionDeva?: string;
  desc: string;
  descDeva: string;
}

export interface VedicTeaching {
  name: string;
  nameDeva: string;
  citation: string;
  citationDeva: string;
  summary: string;
  summaryDeva: string;
  verse?: {
    deva: string;
    trans: string;
    cite: string;
  };
}

export const SHAKHAS_DATA: Record<string, VedicText[]> = {
  rig: [
    {
      name: 'Śākala Saṃhitā',
      deva: 'शाकल संहिता',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '10 Maṇḍalas, 1,028 Sūktas, 10,552 verses',
      structureDeva: '१० मंडळे, १,०२८ सूक्ते, १०,५५२ ऋचा',
      region: 'Prevalent throughout India',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'The standard, widely chanted recension of the Rigveda. Features the unique oral preservation with exact pitch accents (Udātta, Anudātta, Svarita).',
      descDeva: 'आज ऋग्वेदाची हीच शाखा जवळजवळ सर्वत्र शिकतात आणि म्हणतात. उदात्त, अनुदात्त आणि स्वरित हे स्वर सांभाळून ती तोंडपाठ जपली गेली आहे.'
    },
    {
      name: 'Bāṣkala Saṃhitā',
      deva: 'बाष्कल संहिता',
      status: 'Partially Extant',
      statusDeva: 'अंशतः उपलब्ध',
      structure: '10 Maṇḍalas, 1,025 Sūktas, includes Khilani/Valakhilya',
      structureDeva: '१० मंडळे, १,०२५ सूक्ते, शिवाय खिलसूक्ते',
      region: 'Historically North & West India',
      regionDeva: 'पूर्वी उत्तर व पश्चिम भारतात',
      desc: 'Preserves 8 additional hymns (Vālakhilya) and other supplementary texts. Closely related to the Shakala tradition but with small textual differences.',
      descDeva: 'ही शाखा शाकल शाखेसारखीच आहे, पण शब्दांत थोडा फरक आहे. तिच्यात ८ वालखिल्य सूक्ते आणि खिले, म्हणजे पुरवणीची सूक्ते जास्त आहेत. तिचा काही भागच आज टिकून आहे.'
    },
    {
      name: 'Āśvalāyana Saṃhitā',
      deva: 'आश्वलायन संहिता',
      status: 'Rare Saṃhitā (Ritual texts extant)',
      statusDeva: 'दुर्मिळ संहिता (विधिग्रंथ उपलब्ध)',
      structure: 'Shrauta & Grihya Sutras survive; Saṃhitā published from manuscripts',
      structureDeva: 'श्रौतसूत्र आणि गृह्यसूत्र उपलब्ध, संहिता हस्तलिखितांवरून प्रकाशित',
      region: 'Historically popular in Maharashtra & South India',
      regionDeva: 'पूर्वी महाराष्ट्र व दक्षिण भारतात',
      desc: 'The Samhita is no longer recited as a separate branch, though an edition from manuscripts appeared in 2009. The Shrauta and Grihya Sutras of Ashvalayana, traditionally a disciple of Shaunaka, remain a main authority for Rigvedic rites in many parts of India.',
      descDeva: 'या शाखेची संहिता आता वेगळी म्हटली जात नाही, पण २००९ मध्ये ती हस्तलिखितांवरून प्रकाशित झाली. आश्वलायन हे शौनकांचे शिष्य होते, असे परंपरा सांगते. महाराष्ट्रातले अनेक ऋग्वेदी विधी त्यांच्या सूत्रांप्रमाणे होतात.'
    },
    {
      name: 'Śāṅkhāyana / Kauṣītaki',
      deva: 'शाङ्खायन / कौषीतकी',
      status: 'Rare Saṃhitā (Brahmana & Upanishad extant)',
      statusDeva: 'दुर्मिळ संहिता (ब्राह्मण व उपनिषद उपलब्ध)',
      structure: 'Shrauta/Grihya Sutras, Brahmana, Aranyaka, and Upanishad survive',
      structureDeva: 'ब्राह्मण, आरण्यक, उपनिषद आणि सूत्रे उपलब्ध',
      region: 'Historically Gujarat & Rajasthan',
      regionDeva: 'पूर्वी गुजरात व राजस्थानात',
      desc: 'Its Saṃhitā is rare and has been published from manuscripts. Its Brahmana, Aranyaka, and Upanishad are fully preserved and form an important lineage of Rigvedic ritual and thought.',
      descDeva: 'या शाखेची संहिता दुर्मिळ आहे, आणि ती हस्तलिखितांवरून प्रकाशित झाली आहे. कौषीतकी ब्राह्मण, आरण्यक, उपनिषद आणि शांखायन सूत्रे मात्र पूर्ण उपलब्ध आहेत.'
    },
    {
      name: 'Māṇḍukāyana',
      deva: 'माण्डूकायन',
      status: 'Lost',
      statusDeva: 'पूर्णपणे लुप्त',
      structure: 'None surviving',
      structureDeva: 'एकही ग्रंथ उपलब्ध नाही',
      region: 'Region uncertain',
      regionDeva: 'प्रदेश निश्चित माहीत नाही',
      desc: 'Named in the Caraṇavyūha as one of the five branches of the Rigveda, but no text or oral tradition survives today.',
      descDeva: 'चरणव्यूह या जुन्या ग्रंथात ऋग्वेदाच्या पाच शाखांमध्ये हिचे नाव येते. आज मात्र तिचा ग्रंथही उपलब्ध नाही आणि पठणाची परंपराही उरलेली नाही.'
    }
  ],
  yajur: [
    {
      name: 'Vājasaneyi Mādhyandina',
      deva: 'वाजसनेयी माध्यन्दिन',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '40 Adhyāyas (chapters), 1,975 Kandikās (verses)',
      structureDeva: '४० अध्याय, १,९७५ कंडिका (मंत्रगट)',
      region: 'Dominant in North and Central India',
      regionDeva: 'उत्तर व मध्य भारत',
      desc: 'Traditionally traced to Yajnavalkya (Vajasaneya) and his pupil Madhyandina. It is the most popular Shukla Yajurveda recension, recited with a distinctive pronunciation where ‘ya’ becomes ‘ja’ and ‘ṣa’ becomes ‘kha’ in specific contexts.',
      descDeva: 'याज्ञवल्क्यांना हे मंत्र सूर्याकडून मिळाले, असे परंपरा सांगते. उत्तर आणि मध्य भारतात ही शाखा सर्वाधिक प्रचलित आहे. काही ठिकाणी ‘य’चा उच्चार ‘ज’ आणि ‘ष’चा उच्चार ‘ख’ करतात, ही तिची खूण आहे.'
    },
    {
      name: 'Vājasaneyi Kāṇva',
      deva: 'वाजसनेयी काण्व',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '40 Adhyāyas, 328 Anuvākas, 2,086 verses',
      structureDeva: '४० अध्याय, ३२८ अनुवाक, २,०८६ मंत्र',
      region: 'Popular in South India, Maharashtra, and Odisha',
      regionDeva: 'दक्षिण भारत, महाराष्ट्र व ओडिशा',
      desc: 'Prevalent in South India. It is textually very close to Madhyandina but features minor word order variations and contains 111 additional verses. It serves as the basis for the Kanva Shatapatha Brahmana.',
      descDeva: 'ही शाखा कण्व ऋषींच्या परंपरेतली मानतात. ती दक्षिण भारत, महाराष्ट्र आणि ओडिशात प्रचलित आहे. तिचा पाठ माध्यंदिन शाखेच्या अगदी जवळचा आहे, पण तिच्यात १११ मंत्र जास्त आहेत.'
    },
    {
      name: 'Taittirīya Saṃhitā',
      deva: 'तैत्तिरीय संहिता',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '7 Kāṇḍas, 44 Prapāṭhakas, 651 Anuvākas',
      structureDeva: '७ कांडे, ४४ प्रपाठक, ६५१ अनुवाक',
      region: 'Dominant across South India',
      regionDeva: 'संपूर्ण दक्षिण भारत',
      desc: 'Named after sage Tittiri. The most widely chanted and preserved Black Yajurveda school, containing both mantras and prose commentary integrated together. Famous for its beautiful, resonant chanting flow.',
      descDeva: 'ही शाखा तित्तिरी ऋषींच्या परंपरेतली मानतात. कृष्ण यजुर्वेदाची हीच शाखा सर्वाधिक म्हटली जाते, विशेषतः दक्षिण भारतात. तिच्यात मंत्र आणि गद्य स्पष्टीकरण एकमेकांत गुंफलेले आहे.'
    },
    {
      name: 'Maitrāyaṇī Saṃhitā',
      deva: 'मैत्रायणी संहिता',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '4 Kāṇḍas, 54 Prapāṭhakas, 3,144 mantras',
      structureDeva: '४ कांडे, ५४ प्रपाठक, ३,१४४ मंत्र',
      region: 'Preserved in Western Maharashtra and Gujarat',
      regionDeva: 'पश्चिम महाराष्ट्र व गुजरात',
      desc: 'Traditionally linked with sage Maitri. It preserves archaic linguistic features and unique ritual details. A small number of families in Maharashtra and Gujarat, including around Nashik and Nandurbar, have kept up its oral chanting.',
      descDeva: 'ही कृष्ण यजुर्वेदाची जुनी शाखा आहे. तिच्यात भाषेची जुनी रूपे आणि काही वेगळे विधी टिकून आहेत. नाशिक, नंदुरबार आणि गुजरातमधल्या मोजक्या घराण्यांनी तिचे पठण जपले आहे.'
    },
    {
      name: 'Kāṭhaka / Kaṭha Saṃhitā',
      deva: 'काठक / कठ संहिता',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '5 Books, 40 Chapters',
      structureDeva: '५ भाग, ४० अध्याय',
      region: 'Historically from Kashmir & Punjab',
      regionDeva: 'पूर्वी काश्मीर व पंजाबात',
      desc: 'Originally flourished in Kashmir. It preserves old forms of prose commentary, and Pāṇini’s grammar mentions the Kaṭha school by name.',
      descDeva: 'ही शाखा पूर्वी काश्मीरमध्ये प्रचलित होती. यज्ञाविषयीचे जुने गद्य तिच्यात टिकून आहे. कठ शाखेचा उल्लेख पाणिनींच्या व्याकरणातही आहे.'
    },
    {
      name: 'Kapiṣṭhala-Kaṭha',
      deva: 'कपिष्ठल-कठ संहिता',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Partially Extant',
      statusDeva: 'अंशतः उपलब्ध',
      structure: 'Fragmentary books',
      structureDeva: 'काही भाग आणि सुटे अध्याय',
      region: 'Historically Punjab region',
      regionDeva: 'पूर्वी पंजाबात',
      desc: 'A closely related branch to the Katha school, surviving only in fragmented manuscripts.',
      descDeva: 'ही दुर्मिळ शाखा कठ शाखेच्या अगदी जवळची आहे. तिचे काही भागच हस्तलिखितांत टिकून आहेत.'
    }
  ],
  sama: [
    {
      name: 'Kauthuma Saṃhitā',
      deva: 'कौथुम संहिता',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: 'Divided into Pūrvārcika (6 Prapathakas) & Uttarārcika (9 Prapathakas)',
      structureDeva: 'पूर्वार्चिक (६ प्रपाठक) आणि उत्तरार्चिक (९ प्रपाठक)',
      region: 'Gujarat, Maharashtra, and parts of Tamil Nadu',
      regionDeva: 'गुजरात, महाराष्ट्र व तमिळनाडू',
      desc: 'The most popular and widely studied recension of the Sāmaveda, dividing chants into Purvarcika and Uttararcika.',
      descDeva: 'सामवेदाची हीच शाखा सर्वाधिक प्रचलित आहे. गुजरात, महाराष्ट्र आणि दक्षिण भारतात ती गातात. तिचे पूर्वार्चिक आणि उत्तरार्चिक असे दोन भाग आहेत.'
    },
    {
      name: 'Rāṇāyanīya Saṃhitā',
      deva: 'राणायनीय संहिता',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: 'Divided into Purvarcika & Uttararcika, similar to Kauthuma',
      structureDeva: 'कौथुम शाखेप्रमाणेच दोन भाग',
      region: 'Karnataka, Maharashtra, and Odisha',
      regionDeva: 'कर्नाटक, महाराष्ट्र व ओडिशा',
      desc: 'Prevalent in Karnataka, Maharashtra, and Odisha. It is textually very close to the Kauthuma branch but differs slightly in chanting style and pronunciation.',
      descDeva: 'ही शाखा कौथुम शाखेच्या अगदी जवळची आहे. गाण्याची पद्धत आणि काही उच्चार मात्र वेगळे आहेत. कर्नाटक, महाराष्ट्र आणि ओडिशात ती आढळते.'
    },
    {
      name: 'Jaiminīya / Talavakāra',
      deva: 'जैमिनीय / तलवकार',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: 'Distinct musical notation system',
      structureDeva: 'स्वर लिहिण्याची स्वतंत्र पद्धत',
      region: 'Kerala and Tamil Nadu',
      regionDeva: 'केरळ आणि तमिळनाडू',
      desc: 'A distinct recension, preserved primarily in Kerala and Tamil Nadu. Its musical notation and chanting differ significantly from the Kauthuma branch, and many scholars consider them older.',
      descDeva: 'ही शाखा मुख्यतः केरळ आणि तमिळनाडूत जपली गेली आहे. तिचे गायन आणि स्वरलेखन कौथुम शाखेपेक्षा बरेच वेगळे आहे. अनेक अभ्यासक ती पद्धत अधिक जुनी मानतात.'
    }
  ],
  atharva: [
    {
      name: 'Śaunakīya Saṃhitā',
      deva: 'शौनकीय संहिता',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '20 Kāṇḍas (books), 730 Hymns, ~6,000 verses',
      structureDeva: '२० कांडे, ७३० सूक्ते, सुमारे ६,००० मंत्र',
      region: 'Prevalent across India',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'The standard, most popular, and fully preserved recension of the Atharvaveda, comprising 20 books (kāṇḍas) containing 730 hymns.',
      descDeva: 'अथर्ववेदाची हीच शाखा सर्वाधिक प्रचलित आहे. तिच्या २० कांडांत ७३० सूक्ते आहेत.'
    },
    {
      name: 'Paippalāda Saṃhitā',
      deva: 'पैप्पलाद संहिता',
      status: 'Fully Extant (from manuscripts)',
      statusDeva: 'पूर्णपणे उपलब्ध (हस्तलिखितांवरून)',
      structure: '20 Kāṇḍas, different order and additional hymns',
      structureDeva: '२० कांडे, सूक्तांचा वेगळा क्रम, काही जादा सूक्ते',
      region: 'Odisha and parts of Kashmir',
      regionDeva: 'ओडिशा व काश्मीर',
      desc: 'A recension many scholars consider older, with a different arrangement and additional hymns. A manuscript came to light in Kashmir, and the tradition is still kept up in Odisha.',
      descDeva: 'अनेक अभ्यासक ही शाखा शौनकीय शाखेपेक्षा जुनी मानतात. तिचे एक हस्तलिखित काश्मीरमध्ये सापडले, आणि ओडिशात ही परंपरा आजही जपली जाते.'
    }
  ]
};

export const SUKTAS_DATA: Record<string, VedicTeaching[]> = {
  rig: [
    {
      name: 'Puruṣa Sūkta',
      nameDeva: 'पुरुष सूक्त',
      citation: 'RV 10.90',
      citationDeva: 'ऋग्वेद १०.९०',
      summary: 'The foundational hymn on the cosmic being (Puruṣa), describing the unity of all creation and the spiritual sacrifice that generated the universe.',
      summaryDeva: 'हजार डोकी आणि हजार डोळे असलेल्या विराट पुरुषाचे हे वर्णन आहे. त्याच्या यज्ञातून सगळी सृष्टी निर्माण झाली, असे हे सूक्त सांगते.',
      verse: {
        deva: 'सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात् ।\nस भूमिं विश्वतो वृत्वात्यतिष्ठद्दशाङ्गुलम् ॥',
        trans: 'sahasraśīrṣā puruṣaḥ sahasrākṣaḥ sahasrapāt |\nsa bhūmiṃ viśvato vṛtvātyatiṣṭhaddaśāṅgulam ||',
        cite: 'RV 10.90.1'
      }
    },
    {
      name: 'Nāsadīya Sūkta',
      nameDeva: 'नासदीय सूक्त',
      citation: 'RV 10.129',
      citationDeva: 'ऋग्वेद १०.१२९',
      summary: 'The famous Hymn of Creation. A profound philosophical inquiry into what existed before creation, touching upon the limits of human knowledge.',
      summaryDeva: 'सृष्टीच्या आधी काय होते, हा प्रश्न हे सूक्त विचारते. याचे उत्तर कदाचित कोणालाच ठाऊक नसेल, असे ते शेवटी मोकळेपणाने सांगते.',
      verse: {
        deva: 'नासदासीन्नो सदासीत्तदानीं नासीद्रजो नो व्योमा परो यत् ।\nकिमावरीवः कुह कस्य शर्मन्नम्भः किमासीद्गहनं गभीरम् ॥',
        trans: 'nāsadāsīnno sadāsīttadānīṃ nāsīdrajo no vyomā paro yat |\nkimāvarīvaḥ kuha kasya śarmannambhaḥ kimāsīdgahanaṃ gabhīram ||',
        cite: 'RV 10.129.1'
      }
    },
    {
      name: 'Saṃjñāna Sūkta',
      nameDeva: 'संज्ञान सूक्त',
      citation: 'RV 10.191',
      citationDeva: 'ऋग्वेद १०.१९१',
      summary: 'The final hymn of the Rigveda. A beautiful, powerful invocation for social harmony, unified purpose, common counsel, and mutual understanding.',
      summaryDeva: 'हे ऋग्वेदाचे शेवटचे सूक्त आहे. सर्वांनी एकत्र चालावे, एकत्र बोलावे आणि मने जुळवावीत, अशी प्रार्थना त्यात आहे.',
      verse: {
        deva: 'सङ्गच्छध्वं संवदध्वं सं वो मनांसि जानताम् ।\nदेवा भागं यथा पूर्वे सञ्जानाना उपासते ॥',
        trans: 'saṅgacchadhvaṃ saṃvadadhvaṃ saṃ vo manāṃsi jānatām |\ndevā bhāgaṃ yathā pūrve sañjānānā upāsate ||',
        cite: 'RV 10.191.2'
      }
    },
    {
      name: 'Gayatri Mantra',
      nameDeva: 'गायत्री मंत्र',
      citation: 'RV 3.62.10',
      citationDeva: 'ऋग्वेद ३.६२.१०',
      summary: 'The highly revered hymn dedicated to Savitr (the sun/creative power), praying for the illumination of our intellect.',
      summaryDeva: 'सविता, म्हणजे प्रेरणा देणारा सूर्यदेव, याला उद्देशून हा मंत्र आहे. त्याने आमच्या बुद्धीला चांगली प्रेरणा द्यावी, अशी प्रार्थना त्यात आहे.',
      verse: {
        deva: 'तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥',
        trans: 'tatsaviturvareṇyaṃ bhargo devasya dhīmahi |\ndhiyo yo naḥ pracodayāt ||',
        cite: 'RV 3.62.10'
      }
    }
  ],
  yajur: [
    {
      name: 'Śrī Rudram (Namakam)',
      nameDeva: 'श्रीरुद्रम् (नमकम्)',
      citation: 'TS 4.5 / VS 16',
      citationDeva: 'तैत्तिरीय ४.५ / वाजसनेयी १६',
      summary: 'A grand Vedic hymn addressed to Rudra (the transformative cosmic aspect, Shiva), recognizing his presence in both benign and fierce forces of nature.',
      summaryDeva: 'रुद्राच्या उग्र आणि शांत अशा दोन्ही रूपांना या मंत्रांत नमस्कार केला आहे. जंगल, वाटा, नद्या आणि माणसे या सगळ्यांत तो आहे, असे सांगत त्याला अनेक नावांनी हाक मारली आहे.',
      verse: {
        deva: 'नमस्ते रुद्र मन्यव उतो त इषवे नमः ।\nनमस्ते अस्तु धन्वने बाहुभ्यामुत ते नमः ॥',
        trans: 'namaste rudra manyava uto ta iṣave namaḥ |\nnamaste astu dhanvane bāhubhyāmuta te namaḥ ||',
        cite: 'TS 4.5.1.1'
      }
    },
    {
      name: 'Śivasaiṅkalpa Sūkta',
      nameDeva: 'शिवसङ्कल्प सूक्त',
      citation: 'VS 34.1-6',
      citationDeva: 'वाजसनेयी ३४.१-६',
      summary: 'A beautiful prayer asking that the mind—which wanders far during waking and sleep, and is the source of all action—be filled with auspicious, noble thoughts.',
      summaryDeva: 'जागेपणी आणि झोपेतही मन दूर दूर भटकते, आणि प्रत्येक कामामागे तेच असते. अशा या मनात नेहमी चांगले संकल्प असोत, अशी ही प्रार्थना आहे.',
      verse: {
        deva: 'यज्जाग्रतो दूरमुदैति दैवं तदु सुप्तस्य तथैवैति ।\nदूरङ्गमं ज्योतिषां ज्योतिरेकं तन्मे मनः शिवसङ्कल्पमस्तु ॥',
        trans: 'yajjāgrato dūramudaiti daivaṃ tadu suptasya tathaivaiti |\ndūraṅgamaṃ jyotiṣāṃ jyotirekaṃ tanme manaḥ śivasaṅkalpamastu ||',
        cite: 'VS 34.1'
      }
    },
    {
      name: 'Mahāmṛtyuñjaya Mantra',
      nameDeva: 'महामृत्युंजय मंत्र',
      citation: 'TS 1.8.6 / RV 7.59.12',
      citationDeva: 'तैत्तिरीय १.८.६ / ऋग्वेद ७.५९.१२',
      summary: 'A verse to Tryambaka (Rudra, later Shiva), asking to be freed from death as a ripe cucumber comes away easily from its vine.',
      summaryDeva: 'त्र्यंबक, म्हणजे तीन डोळ्यांचा शिव, याची ही प्रार्थना आहे. पिकलेली काकडी वेलीपासून सहज सुटते, तसे मला मृत्यूपासून सोडव, असे त्यात मागितले आहे.',
      verse: {
        deva: 'त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥',
        trans: 'tryambakaṃ yajāmahe sugandhiṃ puṣṭivardhanam |\nurvārukamiva bandhanānmṛtyormukṣīya māmṛtāt ||',
        cite: 'TS 1.8.6.2'
      }
    },
    {
      name: 'Śānti Mantra (Shanti)',
      nameDeva: 'शांतिमंत्र',
      citation: 'VS 36.17',
      citationDeva: 'वाजसनेयी ३६.१७',
      summary: 'A prayer for peace in the sky, the air, the earth, waters, plants and trees, in the gods and in Brahman, and finally in oneself.',
      summaryDeva: 'आकाश, पृथ्वी, पाणी, वनस्पती, देव आणि ब्रह्म या सगळ्यांत शांती असो, अशी ही प्रार्थना आहे. ‘ती शांती मलाही मिळो,’ असे शेवटी म्हटले आहे.',
      verse: {
        deva: 'द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः ।\nवनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः सर्वं शान्तिः शान्तिरेव शान्तिः सा मा शान्तिरेधि ॥',
        trans: 'dyauḥ śāntirantarikṣaṃ śāntiḥ pṛthivī śāntirāpaḥ śāntiroṣadhayaḥ śāntiḥ |\nvanaspatayaḥ śāntirviśvedevāḥ śāntirbrahma śāntiḥ sarvaṃ śāntiḥ śāntireva śāntiḥ sā mā śāntiredhi ||',
        cite: 'VS 36.17'
      }
    }
  ],
  sama: [
    {
      name: 'Bṛhat Sāma',
      nameDeva: 'बृहत् साम',
      citation: 'SV Gāna Tradition',
      citationDeva: 'सामवेद गान परंपरा',
      summary: 'A grand melody sung in the great Soma rites and linked in the Brāhmaṇas with the sky. In the Bhagavad Gita (10.35) Krishna says: “Of sāmans I am the Bṛhat-sāman.” The verse below is Gita 10.22, where he calls himself the Sāmaveda among the Vedas.',
      summaryDeva: 'मोठ्या सोमयज्ञात हे साम गातात. ब्राह्मण ग्रंथ त्याचे नाते आकाशाशी जोडतात. ‘सामांमध्ये मी बृहत्साम आहे,’ असे श्रीकृष्ण गीतेत (१०.३५) म्हणतात. खालचा श्लोक मात्र गीता १०.२२ आहे.',
      verse: {
        deva: 'वेदानां सामवेदोऽस्मि देवानामस्मि वासवः ।\nइन्द्रियाणां मनश्चास्मि भूतानामस्मि चेतना ॥',
        trans: 'vedānāṃ sāmavedo\'smi devānāmasmi vāsavaḥ |\nindriyāṇāṃ manaścāsmi bhūtānāmasmi cetanā ||',
        cite: 'Bhagavad Gītā 10.22'
      }
    },
    {
      name: 'Rathantara Sāma',
      nameDeva: 'रथन्तर साम',
      citation: 'SV 1.233',
      citationDeva: 'सामवेद १.२३३',
      summary: 'One of the most honoured melodies of the Sāmaveda, linked in the Brāhmaṇas with the earth, as the Bṛhat is with the sky. It is sung on the verse “abhi tvā śūra nonumaḥ”. The verse shown below is the opening of the Sāmaveda.',
      summaryDeva: 'सामवेदातल्या सर्वांत मानाच्या सामांपैकी हे एक आहे. बृहत् सामाचे नाते आकाशाशी, तर याचे पृथ्वीशी मानतात. ते ‘अभि त्वा शूर नोनुमः’ या ऋचेवर गातात. खाली सामवेदाची पहिली ऋचा दिली आहे.',
      verse: {
        deva: 'अग्न आ याहि वीतये गृणानो हव्यदातये ।\nनि होता सत्सि बर्हिषि ॥',
        trans: 'agna ā yāhi vītaye gṛṇāno havyadātaye |\nni hotā satsi barhiṣi ||',
        cite: 'SV 1.1.1'
      }
    },
    {
      name: 'Vāmadevya Sāma',
      nameDeva: 'वामदेव्य साम',
      citation: 'SV 1.169',
      citationDeva: 'सामवेद १.१६९',
      summary: 'A gentle melody sung on the verse “kayā naś citra” to bring peace and to set right what may have gone wrong in a rite.',
      summaryDeva: 'हे साम ‘कया नश्चित्र’ या ऋचेवर गातात. शांती लाभावी आणि विधीत काही चुकले असल्यास ते सुधारावे, म्हणून ते म्हटले जाते.',
      verse: {
        deva: 'कया नश्चित्र आ भुवदूती सदावृधः सखा ।\nकया शचिष्ठया वृता ॥',
        trans: 'kayā naścitra ā bhuvadūtī sadāvṛdhaḥ sakhā |\nkayā śaciṣṭhayā vṛtā ||',
        cite: 'SV 1.169'
      }
    }
  ],
  atharva: [
    {
      name: 'Bhūmi Sūkta (Pṛthivī Sūkta)',
      nameDeva: 'भूमि सूक्त (पृथ्वी सूक्त)',
      citation: 'AV 12.1',
      citationDeva: 'अथर्ववेद १२.१',
      summary: 'A 63-verse hymn to the Earth as mother. It praises her mountains, rivers, plants and peoples, and asks that whatever is dug from her may quickly grow again.',
      summaryDeva: 'या सूक्तात ६३ मंत्र आहेत आणि त्यांत पृथ्वीला आई म्हटले आहे. तिचे डोंगर, नद्या, वनस्पती आणि माणसे यांची त्यात स्तुती आहे. ‘आम्ही तुझ्यातून जे खणून काढतो ते पुन्हा लवकर उगवो,’ अशी प्रार्थनाही आहे.',
      verse: {
        deva: 'शिला भूमिरश्मा पांसुः सा भूमिः संधृता धृता ।\nतस्यै हिरण्यवक्षसे पृथिव्या अकरं नमः ॥\nमाता भूमिः पुत्रो अहं पृथिव्याः ॥',
        trans: 'śilā bhūmir aśmā pāṃsuḥ sā bhūmiḥ saṃdhṛtā dhṛtā |\ntasyai hiraṇyavakṣase pṛthivyā akaraṃ namaḥ ||\nmātā bhūmiḥ putro ahaṃ pṛthivyāḥ ||',
        cite: 'AV 12.1.26 / 12.1.12'
      }
    },
    {
      name: 'Prāṇa Sūkta',
      nameDeva: 'प्राण सूक्त',
      citation: 'AV 11.4',
      citationDeva: 'अथर्ववेद ११.४',
      summary: 'A profound hymn glorifying Prāṇa (the vital breath/life-force) as the supreme ruler of all beings, which animates the universe.',
      summaryDeva: 'हे सूक्त प्राणाला, म्हणजे आपल्या श्वासातल्या जीवनशक्तीला नमस्कार करते. सगळे जग त्याच्याच ताब्यात आहे, असे ते सांगते.',
      verse: {
        deva: 'प्राणाय नमो यस्य सर्वमिदं वशे ।\nयो भूतः सर्वस्येश्वरो यस्मिन् सर्वं प्रतिष्ठितम् ॥',
        trans: 'prāṇāya namo yasya sarvamidaṃ vaśe |\nyo bhūtaḥ sarvasyeśvaro yasmin sarvaṃ pratiṣṭhitam ||',
        cite: 'AV 11.4.1'
      }
    },
    {
      name: 'Kāla Sūkta',
      nameDeva: 'काल सूक्त',
      citation: 'AV 19.53-54',
      citationDeva: 'अथर्ववेद १९.५३-५४',
      summary: 'A philosophical hymn that pictures Time (Kāla) as a horse with seven reins, the maker of heaven and earth and the ruler of all.',
      summaryDeva: 'या सूक्तात काळाला सात लगामांच्या घोड्याची उपमा दिली आहे. आकाश, पृथ्वी आणि सगळे प्राणी काळातूनच निर्माण झाले, असे ते सांगते.',
      verse: {
        deva: 'कालो अश्वो वहति सप्तरश्मिः सहस्राक्षो अजरो भूरिरेताः ।\nतमारोहन्ति कवयो विपश्चितस्तस्य चक्रा भुवनानि विश्वा ॥',
        trans: 'kālo aśvo vahati saptaraśmiḥ sahasrākṣo ajaro bhūriretāḥ |\ntamārohanti kavayo vipaścitastasya cakrā bhuvanāni viśvā ||',
        cite: 'AV 19.53.1'
      }
    }
  ]
};

export const BRAHMANAS_DATA: Record<string, VedicText[]> = {
  rig: [
    {
      name: 'Aitareya Brāhmaṇa',
      deva: 'ऐतरेय ब्राह्मण',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Hotṛ (Recitant)',
      roleDeva: 'होता (मंत्र पठण करणारा)',
      structure: '40 Chapters, 8 Books (Pañcikās)',
      structureDeva: '४० अध्याय, ८ पंचिका',
      desc: 'Focuses heavily on the soma sacrifice, the daily fire offering, and the royal consecration (Rājasūya). Details the duties of the Hotri priest and contains the story of Sunahshepa.',
      descDeva: 'सोमयज्ञ, रोजचे अग्निहोत्र आणि राजाचा राजसूय अभिषेक यांचे वर्णन यात आहे. होता या पुरोहिताची कामे त्यात सांगितली आहेत. शुनःशेपाची प्रसिद्ध कथाही यातलीच आहे.'
    },
    {
      name: 'Kauṣītaki Brāhmaṇa (Śāṅkhāyana)',
      deva: 'कौषीतकी ब्राह्मण (शांखायन)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Hotṛ (Recitant)',
      roleDeva: 'होता (मंत्र पठण करणारा)',
      structure: '30 Chapters',
      structureDeva: '३० अध्याय',
      desc: 'Covers the daily fire ritual (Agnihotra), the seasonal sacrifices, and the soma rites. Explains the meaning behind each act.',
      descDeva: 'रोजचे अग्निहोत्र, ऋतूंप्रमाणे होणारे यज्ञ आणि सोमयज्ञ यांचे वर्णन यात आहे. प्रत्येक विधी का करायचा आणि त्याचा अर्थ काय, हेही यात सांगितले आहे.'
    }
  ],
  yajur: [
    {
      name: 'Śatapatha Brāhmaṇa',
      deva: 'शतपथ ब्राह्मण',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant (Mādhyandina & Kāṇva)',
      statusDeva: 'पूर्णपणे उपलब्ध (माध्यंदिन व काण्व)',
      role: 'Adhvaryu (Officiant)',
      roleDeva: 'अध्वर्यू (विधी करणारा)',
      structure: '100 Chapters (Mādhyandina) / 104 (Kāṇva)',
      structureDeva: '१०० अध्याय (माध्यंदिन), १०४ (काण्व)',
      desc: 'The largest prose work of the Vedic canon (meaning "One Hundred Paths"). Details the geometry of altars, agricultural rites, early astronomy, and historic legends like Manu and the Flood.',
      descDeva: 'वेदातल्या गद्याचा हा सर्वांत मोठा ग्रंथ आहे. अग्निवेदी कशी रचायची, यज्ञ कसे करायचे, हे त्यात सविस्तर आहे. मनू आणि महापूर, पुरूरवा आणि उर्वशी अशा जुन्या कथाही त्यात आहेत.'
    },
    {
      name: 'Taittirīya Brāhmaṇa',
      deva: 'तैत्तिरीय ब्राह्मण',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Adhvaryu (Officiant)',
      roleDeva: 'अध्वर्यू (विधी करणारा)',
      structure: '3 Books (Ashtakas)',
      structureDeva: '३ अष्टके',
      desc: 'Continues the Taittirīya Saṃhitā with explanations of the sacrifices. It includes offerings to the lunar constellations (Nakshatras), used to fix the times of rites, and an early version of the Nachiketas story.',
      descDeva: 'हा कृष्ण यजुर्वेदाच्या तैत्तिरीय शाखेचा ब्राह्मण आहे. यज्ञाची वेळ ठरवण्यासाठी नक्षत्रांचे महत्त्व त्यात सांगितले आहे. नचिकेताची जुनी कथाही त्यात मिळते.'
    }
  ],
  sama: [
    {
      name: 'Pañcaviṃśa Brāhmaṇa (Tāṇḍya)',
      deva: 'पंचविंश ब्राह्मण (तांड्य)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Chanter)',
      roleDeva: 'उद्गाता (गायन करणारा)',
      structure: '25 Books',
      structureDeva: '२५ अध्याय',
      desc: 'Focuses on Sāmavedic chants and the rites in which they are sung. Describes the Vrātyastoma, by which people living outside the Vedic ritual order were admitted into it.',
      descDeva: 'हा सामवेदाचा मुख्य ब्राह्मण आहे. यज्ञात सामे कशी गायची, हे तो सांगतो. परंपरेबाहेरच्या लोकांना सामावून घेणारा व्रात्यस्तोम विधीही त्यात आहे.'
    },
    {
      name: 'Ṣaḍviṃśa Brāhmaṇa',
      deva: 'षड्विंश ब्राह्मण',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Chanter)',
      roleDeva: 'उद्गाता (गायन करणारा)',
      structure: '5 Chapters (serves as 26th book)',
      structureDeva: '५ अध्याय (पंचविंश ब्राह्मणाचा सव्विसावा भाग मानतात)',
      desc: 'An appendix to the Pancavimsha. Its final part (Adbhuta Brahmana) is an early Indic text on bad omens such as earthquakes, meteors and dreams, and on the rites to counter them.',
      descDeva: 'हा पंचविंश ब्राह्मणाला जोडलेला भाग आहे. भूकंप, उल्का किंवा वाईट स्वप्ने असे अपशकुन झाले, तर कोणते शांतिविधी करायचे, हे त्याच्या शेवटच्या भागात सांगितले आहे.'
    },
    {
      name: 'Jaiminīya Brāhmaṇa',
      deva: 'जैमिनीय ब्राह्मण',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Chanter)',
      roleDeva: 'उद्गाता (गायन करणारा)',
      structure: '3 Books',
      structureDeva: '३ भाग',
      desc: 'A large store of legends about gods and sages, told to explain the origin and power of particular Sāman chants.',
      descDeva: 'यात देव आणि ऋषी यांच्या अनेक जुन्या कथा आहेत. कोणते साम कसे निर्माण झाले आणि त्याचे महत्त्व काय, हे त्या कथांतून सांगितले आहे.'
    },
    {
      name: 'Sāmavidhāna Brāhmaṇa',
      deva: 'सामविधान ब्राह्मण',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Chanter)',
      roleDeva: 'उद्गाता (गायन करणारा)',
      structure: '3 Prapathakas',
      structureDeva: '३ प्रपाठक',
      desc: 'Prescribes which Sāman chants to use for which purpose, from relief in illness to bringing rain. A practical manual of what each chant was believed to do.',
      descDeva: 'कोणत्या हेतूसाठी कोणते साम गायचे, हे हा ग्रंथ सांगतो. आजार बरा व्हावा, पाऊस पडावा, अशा इच्छांसाठी वेगवेगळी सामे दिली आहेत.'
    },
    {
      name: 'Ārṣeya Brāhmaṇa',
      deva: 'आर्षेय ब्राह्मण',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Chanter)',
      roleDeva: 'उद्गाता (गायन करणारा)',
      structure: 'Catalog text',
      structureDeva: 'सूचीग्रंथ',
      desc: 'Lists the names of the Sāman chants, many of them taken from the Ṛṣi (seer) linked with each. Serves as an index to the chants.',
      descDeva: 'सामांची नावे सांगणारा हा सूचीग्रंथ आहे. अनेक सामांना त्यांच्याशी जोडलेल्या ऋषींचीच नावे आहेत.'
    },
    {
      name: 'Devatādhyāya Brāhmaṇa',
      deva: 'देवताध्याय ब्राह्मण',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Chanter)',
      roleDeva: 'उद्गाता (गायन करणारा)',
      structure: 'Catalog text',
      structureDeva: 'सूचीग्रंथ',
      desc: 'Lists the presiding deity (Devatā) of the Sāman chants. It goes together with the Ārṣeya Brāhmaṇa: that text points to the seer, this one to the deity.',
      descDeva: 'कोणत्या सामाची देवता कोणती, हे हा ग्रंथ सांगतो. आर्षेय ब्राह्मणातून ऋषी कळतात, तर यातून देवता कळतात.'
    },
    {
      name: 'Vaṃśa Brāhmaṇa',
      deva: 'वंश ब्राह्मण',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Chanter)',
      roleDeva: 'उद्गाता (गायन करणारा)',
      structure: 'Single chapter',
      structureDeva: 'एकच अध्याय',
      desc: 'Preserves the teacher-student lineage (guru-śiṣya paramparā) of the Sāmaveda tradition, naming the teachers through whom it was handed down. The Bṛhadāraṇyaka Upaniṣad has similar lists.',
      descDeva: 'सामवेद कोणत्या गुरूंकडून कोणत्या शिष्यांकडे आला, याची यादी या ग्रंथात आहे. बृहदारण्यक उपनिषदातही अशाच याद्या मिळतात.'
    },
    {
      name: 'Mantra Brāhmaṇa (Chāndogya)',
      deva: 'मंत्र ब्राह्मण (छान्दोग्य)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Chanter)',
      roleDeva: 'उद्गाता (गायन करणारा)',
      structure: '2 Prapathakas',
      structureDeva: '२ प्रपाठक',
      desc: 'Collects the mantras used in domestic ceremonies: marriage (vivāha), the birth of a child, initiation, and other sacraments (saṃskāras). Links Vedic ritual with household life.',
      descDeva: 'लग्न, मुलाचा जन्म, मुंज अशा घरगुती संस्कारांत म्हणायचे मंत्र यात एकत्र दिले आहेत. वैदिक विधी घरातल्या जीवनाशी कसे जोडलेले होते, हे त्यातून दिसते.'
    },
    {
      name: 'Saṃhitopaniṣad Brāhmaṇa',
      deva: 'संहितोपनिषद् ब्राह्मण',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Chanter)',
      roleDeva: 'उद्गाता (गायन करणारा)',
      structure: '5 Chapters',
      structureDeva: '५ अध्याय',
      desc: 'Deals with the ways of reciting the Sāmaveda text and the results each is said to bring, and with the duties of teacher and pupil.',
      descDeva: 'सामवेदाचा पाठ कोणकोणत्या पद्धतींनी म्हणायचा आणि त्याचे फळ काय, हे यात सांगितले आहे. गुरू आणि शिष्य यांनी कसे वागावे, हेही त्यात आहे.'
    }
  ],
  atharva: [
    {
      name: 'Gopatha Brāhmaṇa',
      deva: 'गोपथ ब्राह्मण',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Brahman (Overseer)',
      roleDeva: 'ब्रह्मा (यज्ञाचा रक्षक)',
      structure: '2 Parts (Pūrva & Uttara)',
      structureDeva: '२ भाग (पूर्व व उत्तर)',
      desc: 'The only surviving Brāhmaṇa of the Atharvaveda. Focuses on the role of the supervising Brahman priest who checks and corrects ritual errors. Explains the mystical meaning of the Om syllable and the creation of speech.',
      descDeva: 'अथर्ववेदाचा हा एकच ब्राह्मण उपलब्ध आहे. यज्ञावर देखरेख करणाऱ्या आणि चुका सुधारणाऱ्या ब्रह्मा या पुरोहिताचे काम त्यात सांगितले आहे. ॐ या अक्षराचा अर्थही त्यात समजावला आहे.'
    }
  ]
};

export const BRAHMANAS_TEACHINGS_DATA: Record<string, VedicTeaching[]> = {
  rig: [
    {
      name: 'Legend of Śunaḥśepa',
      nameDeva: 'शुनःशेपाची कथा',
      citation: 'AB 7.13-18',
      citationDeva: 'ऐतरेय ७.१३-१८',
      summary: 'Śunaḥśepa, sold by his own father to be sacrificed, is bound to the stake. He prays to Varuṇa and other gods with verses of the Ṛgveda, and his bonds fall away.',
      summaryDeva: 'शुनःशेपाला त्याच्या वडिलांनीच बळी देण्यासाठी विकले होते. खांबाला बांधलेला असताना त्याने ऋचा म्हणत वरुण आणि इतर देवांची प्रार्थना केली, आणि त्याची बंधने गळून पडली.',
      verse: {
        deva: 'अथ ह शुनःशेप ईक्षांचक्रेऽमानुषमिव वै मा विशसिष्यन्ति ।\nहन्ताहं देवता उपधावानीति ॥',
        trans: 'atha ha śunaḥśepa īkṣāṃcakre \'mānuṣam iva vai mā viśasiṣyanti |\nhantāhaṃ devatā upadhāvānīti ||',
        cite: 'AB 7.16'
      }
    },
    {
      name: 'Royal Consecration (Rājasūya)',
      nameDeva: 'राज्याभिषेक (राजसूय)',
      citation: 'AB 7.13-8.28',
      citationDeva: 'ऐतरेय ७.१३–८.२८',
      summary: 'The elaborate ritual for consecrating a king. The Brāhmaṇa describes the sprinkling, the words spoken over the king, the oath he takes, and the powers of the gods he is said to receive.',
      summaryDeva: 'राजाला अभिषेक करण्याचा विधी इथे सविस्तर सांगितला आहे. अभिषेकाचे मंत्र, राजाने घ्यायची शपथ आणि देवांकडून त्याला मिळणारे बळ यांचे वर्णन त्यात आहे.',
      verse: {
        deva: 'याभिरिन्द्रमभ्यषिञ्चत्प्रजापतिः सोमं राजानं वरुणं यमं मनुम् ।\nताभिरद्भिरभिषिञ्चामि त्वामहं राज्ञां त्वमधिराजो भवेह ॥',
        trans: 'yābhir indram abhyaṣiñcat prajāpatiḥ somaṃ rājānaṃ varuṇaṃ yamaṃ manum |\ntābhir adbhir abhiṣiñcāmi tvām ahaṃ rājñāṃ tvam adhirājo bhaveha ||',
        cite: 'AB 8.7'
      }
    },
    {
      name: 'The Three Fires (Agnitraya)',
      nameDeva: 'तीन अग्नी (अग्नित्रय)',
      citation: 'AB 5.32',
      citationDeva: 'ऐतरेय ५.३२',
      summary: 'Prajāpati tells the gods how to mend a fault in the sacrifice: offer in the Gārhapatya (household) fire with the word bhūḥ, in the southern fire (called Anvāhāryapacana here) with bhuvaḥ, and in the Āhavanīya (offering) fire with svaḥ. The three words stand for earth, air and heaven.',
      summaryDeva: 'यज्ञात चूक झाली तर ती कशी सुधारायची, हे प्रजापती देवांना सांगतो. गार्हपत्य अग्नीत ‘भूः’ म्हणून, दक्षिण अग्नीत ‘भुवः’ म्हणून आणि आहवनीय अग्नीत ‘स्वः’ म्हणून आहुती द्यायची. हे तीन शब्द म्हणजे पृथ्वी, अंतरिक्ष आणि स्वर्ग.',
      verse: {
        deva: 'यदि वो यज्ञ ऋक्त आर्तिर्भवति भूरिति गार्हपत्ये जुहवाथ ।\nयदि यजुष्टो भुव इत्याग्नीध्रीयेऽन्वाहार्यपचने वा हविर्यज्ञेषु ।\nयदि सामतः स्वरित्याहवनीये ॥',
        trans: 'yadi vo yajña ṛkta ārtir bhavati bhūr iti gārhapatye juhavātha |\nyadi yajuṣṭo bhuva ity āgnīdhrīye \'nvāhāryapacane vā haviryajñeṣu |\nyadi sāmataḥ svar ity āhavanīye ||',
        cite: 'AB 5.32'
      }
    },
    {
      name: 'Agnihotra as Inner Worship',
      nameDeva: 'अग्निहोत्र: आतली उपासना',
      citation: 'KB 2.7',
      citationDeva: 'कौषीतकी २.७',
      summary: 'The Kauṣītaki Brāhmaṇa\'s teaching that the daily fire ritual (Agnihotra) is not merely an external act but a meditation on the vital breath (Prāṇa) and the cosmic rhythms of sunrise and sunset.',
      summaryDeva: 'रोजचे अग्निहोत्र म्हणजे फक्त अग्नीत आहुती देणे नाही. आपला श्वास आणि सूर्याचे उगवणे-मावळणे यांच्यावर मन लावणे हाही त्याचा भाग आहे, असे कौषीतकी परंपरा सांगते.',
      verse: {
        deva: 'प्राण एवापाने जुहोत्यपानः प्राणे ॥',
        trans: 'prāṇa evāpāne juhoty apānaḥ prāṇe ||',
        cite: 'KB 2.7'
      }
    }
  ],
  yajur: [
    {
      name: 'Manu and the Flood',
      nameDeva: 'मनू आणि महापूर',
      citation: 'SB 1.8.1',
      citationDeva: 'शतपथ १.८.१',
      summary: 'The earliest surviving Indic account of a great flood. Manu shelters a tiny fish that grows and later guides his ship to safety on a northern mountain.',
      summaryDeva: 'ही भारतातली महापुराची सर्वांत जुनी उपलब्ध कथा आहे. मनूने एका छोट्या माशाला वाचवले. पुढे महापूर आला, तेव्हा त्याच माशाने मनूची नाव उत्तरेच्या पर्वताकडे ओढून नेली.',
      verse: {
        deva: 'मनवे ह वै प्रातः । अवनेग्यमुदकमाजह्रुर्यथेदं पाणिभ्यामवनेजनायाहरन्ति ।\nएवं तस्यावनेनिजानस्य मत्स्यः पाणी आपेदे ॥',
        trans: 'manave ha vai prātaḥ | avanegyam udakam ājahrur yathedaṃ pāṇibhyām avanejanāyāharanti |\nevaṃ tasyāvanenijānasya matsyaḥ pāṇī āpede ||',
        cite: 'SB 1.8.1'
      }
    },
    {
      name: 'Purūravas and Urvaśī',
      nameDeva: 'पुरूरवा आणि उर्वशी',
      citation: 'SB 11.5.1 / RV 10.95',
      citationDeva: 'शतपथ ११.५.१ / ऋग्वेद १०.९५',
      summary: 'The love story of the mortal king Purūravas and the celestial nymph Urvaśī. A dialogue between them is already in the Ṛgveda (10.95); the Śatapatha tells the story around it, and Kālidāsa later made a play of it. The line below opens the Ṛgveda dialogue: the king begs her to stay and talk.',
      summaryDeva: 'राजा पुरूरवा आणि अप्सरा उर्वशी यांची ही प्रेमकथा आहे. त्यांचा संवाद ऋग्वेदातही (१०.९५) आहे. शतपथ ब्राह्मणात त्यामागची पूर्ण गोष्ट सांगितली आहे. कालिदासांनी याच कथेवर ‘विक्रमोर्वशीय’ हे नाटक लिहिले. खालची ओळ ऋग्वेदातल्या संवादाची सुरुवात आहे. राजा तिला थांबून बोलण्याची विनंती करतो.',
      verse: {
        deva: 'हये जाये मनसा तिष्ठ घोरे वचांसि मिश्रा कृणवावहै नु ।',
        trans: 'haye jāye manasā tiṣṭha ghore vacāṃsi miśrā kṛṇavāvahai nu |',
        cite: 'RV 10.95.1'
      }
    },
    {
      name: 'The Agnicayana (Fire Altar)',
      nameDeva: 'अग्निचयन (अग्निवेदी)',
      citation: 'SB 6.1-9.5',
      citationDeva: 'शतपथ ६.१–९.५',
      summary: 'A detailed description of building the great fire altar, often in the shape of a hawk (Śyena). Laying it out needed careful measuring. The geometrical rules for such altars, including the relation now called the Pythagorean theorem, are stated in the later Śulba-sūtras.',
      summaryDeva: 'मोठी अग्निवेदी कशी रचायची, हे इथे सविस्तर सांगितले आहे. ती बहुधा श्येन, म्हणजे ससाणा, या पक्ष्याच्या आकाराची असते. अशा वेदींच्या मापांचे भूमितीचे नियम पुढे शुल्बसूत्रांत दिले आहेत.',
      verse: {
        deva: 'स यः स पुरुषः प्रजापतिरभवत् ।\nअयमेव स योऽयमग्निश्चीयते ॥',
        trans: 'sa yaḥ sa puruṣaḥ prajāpatir abhavat |\nayam eva sa yo \'yam agniś cīyate ||',
        cite: 'SB 6.1.1'
      }
    },
    {
      name: 'Prajāpati\'s Self-Creation',
      nameDeva: 'प्रजापती आणि सृष्टी',
      citation: 'SB 6.1.1',
      citationDeva: 'शतपथ ६.१.१',
      summary: 'Prajāpati, the creator, brings forth the world through austerity (Tapas). Having created, he is worn out and falls apart, and the building of the fire altar puts him together again.',
      summaryDeva: 'प्रजापतीने तप करून जग निर्माण केले. त्यानंतर तो थकला आणि त्याचे शरीर विखुरले. अग्निवेदी रचणे म्हणजे त्याला पुन्हा एकत्र जोडणे, असे शतपथ सांगते.',
      verse: {
        deva: 'सोऽयं पुरुषः प्रजापतिरकामयत भूयान्त्स्यां प्रजायेयेति ।\nसोऽश्राम्यत्स तपोऽतप्यत ॥',
        trans: 'so \'yaṃ puruṣaḥ prajāpatir akāmayata bhūyānt syāṃ prajāyeyeti |\nso \'śrāmyat sa tapo \'tapyata ||',
        cite: 'SB 6.1.1'
      }
    },
    {
      name: 'Nachiketas\'s First Appearance',
      nameDeva: 'नचिकेताचा जुना उल्लेख',
      citation: 'TB 3.11.8',
      citationDeva: 'तैत्तिरीय ब्रा. ३.११.८',
      summary: 'The earliest full version of the Nachiketas legend. A boy, given to Death by his father in a moment of anger, wins three boons there. The Kaṭha Upaniṣad later retells the story at greater length.',
      summaryDeva: 'नचिकेताची कथा इथे सर्वांत आधी मिळते. वडिलांनी रागाच्या भरात त्याला मृत्यूला देऊन टाकले, आणि त्याने मृत्यूकडून तीन वर मिळवले. हीच गोष्ट पुढे कठ उपनिषदात विस्ताराने येते.',
      verse: {
        deva: 'उशन्ह वै वाजश्रवसः सर्ववेदसं ददौ ।\nतस्य ह नचिकेता नाम पुत्र आस । …\nतत कस्मै मां दास्यसीति ॥',
        trans: 'uśan ha vai vājaśravasaḥ sarvavedasaṃ dadau |\ntasya ha naciketā nāma putra āsa | …\ntata kasmai māṃ dāsyasīti ||',
        cite: 'TB 3.11.8'
      }
    }
  ],
  sama: [
    {
      name: 'Melodic Conquest',
      nameDeva: 'सामगानाने मिळवलेला विजय',
      citation: 'PB 8.3',
      citationDeva: 'पंचविंश ८.३',
      summary: 'On the power given to the Sāman chants: when the gods and the asuras were fighting over the worlds, Prajāpati gave the gods a sāman, the Kāleya, and with it they drove the asuras out.',
      summaryDeva: 'स्वर्ग, पृथ्वी अशा लोकांवर ताबा मिळवण्यासाठी देव आणि असुर यांच्यात लढा चालू होता. तेव्हा प्रजापतीने देवांना ‘कालेय’ नावाचे साम दिले, आणि ते गाऊन देवांनी असुरांना हाकलून लावले. सामगानात मोठे बळ आहे, असे त्या काळी मानत.',
      verse: {
        deva: 'देवाश्च वा असुराश्चैषु लोकेष्वस्पर्धन्त ।\nते देवाः प्रजापतिमुपाधावन् । तेभ्य एतत्साम प्रायच्छत् ॥',
        trans: 'devāś ca vā asurāś caiṣu lokeṣv aspardhanta |\nte devāḥ prajāpatim upādhāvan | tebhya etat sāma prāyacchat ||',
        cite: 'PB 8.3'
      }
    },
    {
      name: 'Vrātyastoma (Readmission Rite)',
      nameDeva: 'व्रात्यस्तोम (सामावून घेण्याचा विधी)',
      citation: 'PB 17.1-4',
      citationDeva: 'पंचविंश १७.१–४',
      summary: 'The rite for admitting Vrātyas, people living outside the Vedic ritual order, or taking them back into it.',
      summaryDeva: 'व्रात्य म्हणजे वैदिक विधींच्या चौकटीबाहेर राहणारे लोक. त्यांना त्या परंपरेत सामावून घेण्यासाठी हा विधी करत.',
      verse: {
        deva: 'हीना वा एते हीयन्ते ये व्रात्यां प्रवसन्ति । …\nषोडशो वा एतत्स्तोमः समाप्तुमर्हति ॥',
        trans: 'hīnā vā ete hīyante ye vrātyāṃ pravasanti | …\nṣoḍaśo vā etat stomaḥ samāptum arhati ||',
        cite: 'PB 17.1.2'
      }
    },
    {
      name: 'Adbhuta (Ominous Portents)',
      nameDeva: 'अद्भुत (अपशकुन आणि शांती)',
      citation: 'ṢB 6 (book 5 in some editions)',
      citationDeva: 'षड्विंश ६ (काही आवृत्त्यांत ५)',
      summary: 'The final section of the Ṣaḍviṃśa Brāhmaṇa (Adbhuta Brāhmaṇa) lists earthquakes, meteors, strange happenings and dreams as signs, with the Śānti rites to be performed for each.',
      summaryDeva: 'भूकंप, उल्का, विचित्र घटना आणि स्वप्ने यांना अपशकुन मानून त्यांची यादी इथे दिली आहे. प्रत्येकासाठी कोणता शांतिविधी करायचा, हेही सांगितले आहे.',
      verse: {
        deva: 'अथातोऽद्भुतानां कर्मणां शान्तिं व्याख्यास्यामः ॥',
        trans: 'athāto \'dbhutānāṃ karmaṇāṃ śāntiṃ vyākhyāsyāmaḥ ||',
        cite: 'ṢB 6.1.1'
      }
    },
    {
      name: 'Origin of the Sāman Chant',
      nameDeva: 'सामगानाची उत्पत्ती',
      citation: 'JB 1.321',
      citationDeva: 'जैमिनीय १.३२१',
      summary: 'The Jaiminīya Brāhmaṇa says Prajāpati created the sacrifice and gave it to the gods, the morning pressing with the Gāyatra chant and the later two with sāmans. Later works such as the Nāradīya Śikṣā name the seven notes of the chant and match them with the notes of secular music.',
      summaryDeva: 'प्रजापतीने यज्ञ निर्माण केला आणि सामगानासह तो देवांना दिला, असे जैमिनीय ब्राह्मण सांगतो. सामगानाचे सात स्वर आणि संगीतातले सात स्वर यांची जोडी नारदीय शिक्षेसारख्या नंतरच्या ग्रंथांनी लावली.',
      verse: {
        deva: 'प्रजापतिर्यज्ञमसृजत । तं देवेभ्यः प्रायच्छत् ।\nगायत्रेणैव प्रातस्सवनं प्रायच्छत् ।\nसामभिर्माध्यंदिनं सवनं तृतीयसवनं च ॥',
        trans: 'prajāpatir yajñam asṛjata | taṃ devebhyaḥ prāyacchat |\ngāyatreṇaiva prātassavanaṃ prāyacchat |\nsāmabhir mādhyaṃdinaṃ savanaṃ tṛtīyasavanaṃ ca ||',
        cite: 'JB 1.321'
      }
    }
  ],
  atharva: [
    {
      name: 'Gayatri as Vedic Mother',
      nameDeva: 'गायत्री: वेदांची माता',
      citation: 'GB 1.1.38',
      citationDeva: 'गोपथ १.१.३८',
      summary: 'Praises the Gayatri mantra as the mother of the Vedas. The Gopatha Brāhmaṇa treats it as the verse from which sacred learning begins.',
      summaryDeva: 'गायत्री मंत्राला इथे वेदांची माता म्हटले आहे. वेदांचे शिक्षण याच मंत्रापासून सुरू होते, म्हणून गोपथ ब्राह्मण त्याला मोठा मान देतो.',
      verse: {
        deva: 'अनन्तां श्रियमश्नुते य एवं वेद ।\nयश्चैवं विद्वानेवमेतां वेदानां मातरं सावित्रीं संपदमुपनिषदमुपास्त इति ब्राह्मणम् ॥',
        trans: 'anantāṃ śriyam aśnute ya evaṃ veda |\nyaś caivaṃ vidvān evam etāṃ vedānāṃ mātaraṃ sāvitrīṃ saṃpadam upaniṣadam upāsta iti brāhmaṇam ||',
        cite: 'GB 1.1.38'
      }
    },
    {
      name: 'The Brahman Priest\'s Vigil',
      nameDeva: 'ब्रह्मा पुरोहिताची शांत देखरेख',
      citation: 'GB 1.3.2',
      citationDeva: 'गोपथ १.३.२',
      summary: 'Explains the unique role of the Brahman priest — the silent fourth officiant who oversees the entire sacrifice without performing any active role, but who corrects errors through mental mantras.',
      summaryDeva: 'यज्ञात ब्रह्मा हा चौथा पुरोहित गप्प बसून सगळीकडे लक्ष ठेवतो. कोणी चुकले, तर तो मनात मंत्र म्हणून ती चूक सुधारतो. म्हणून त्याला यज्ञाचा रक्षक म्हणतात.',
      verse: {
        deva: 'मनसैव ब्रह्मा यज्ञस्यान्यतरं पक्षं संस्करोति ॥',
        trans: 'manasaiva brahmā yajñasyānyataraṃ pakṣaṃ saṃskaroti ||',
        cite: 'GB 1.3.2'
      }
    },
    {
      name: 'Praṇava (Om) as Seed of Creation',
      nameDeva: 'ॐ: सृष्टीचे बीज',
      citation: 'GB 1.1.16-22',
      citationDeva: 'गोपथ १.१.१६–२२',
      summary: 'The Gopatha Brāhmaṇa tells how Brahmā, newly created, wondered by which single syllable he could know all the worlds, gods and Vedas. He lived in restraint and saw the syllable Om, and through its parts he came to know them all.',
      summaryDeva: 'पृथ्वी, स्वर्ग असे सगळे लोक, सगळे देव आणि वेद एकाच अक्षरातून कसे अनुभवता येतील, असा प्रश्न ब्रह्मदेवाला पडला. त्याने ब्रह्मचर्य पाळले, आणि त्याला ॐ हे अक्षर दिसले. त्यातूनच त्याला हे सगळे अनुभवता आले, असे गोपथ ब्राह्मण सांगतो.',
      verse: {
        deva: 'स ब्रह्मचर्यमचरत् ।\nस ओमित्येतदक्षरमपश्यत् ॥',
        trans: 'sa brahmacaryam acarat |\nsa om ity etad akṣaram apaśyat ||',
        cite: 'GB 1.1.16'
      }
    }
  ]
};

export const ARANYAKAS_DATA: Record<string, VedicText[]> = {
  rig: [
    {
      name: 'Aitareya Āraṇyaka',
      deva: 'ऐतरेय आरण्यक',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Hotṛ (Forest Meditator)',
      roleDeva: 'होता (अरण्यात चिंतन करणारा)',
      structure: '5 Aranyakas (Books)',
      structureDeva: '५ मुख्य भाग',
      desc: 'Discusses the symbolic meaning of the Mahāvrata ritual. Transitions from external fire sacrifices to internal meditation on the vital breath (Prāṇa) as the cosmic pillar.',
      descDeva: 'महाव्रत या जुन्या विधीचा अर्थ यात समजावला आहे. पुढे बाहेरच्या यज्ञाकडून लक्ष आतल्या प्राणाकडे वळते. प्राण हाच सगळ्याचा आधार आहे, असे मानून त्याचे चिंतन करायचे असते.'
    },
    {
      name: 'Kauṣītaki Āraṇyaka (Śāṅkhāyana)',
      deva: 'कौषीतकी आरण्यक (शांखायन)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Hotṛ (Forest Meditator)',
      roleDeva: 'होता (अरण्यात चिंतन करणारा)',
      structure: '15 Chapters',
      structureDeva: '१५ अध्याय',
      desc: 'Teaches the inner fire sacrifice (Antar-Agnihotra), in which speech and breath themselves are the offerings.',
      descDeva: 'बाहेर अग्नी न पेटवता आपल्या आतच यज्ञ करता येतो, असे हे आरण्यक सांगते. त्यात बोलणे आणि श्वास हीच आहुती असते.'
    }
  ],
  yajur: [
    {
      name: 'Bṛhadāraṇyaka',
      deva: 'बृहदारण्यक',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Adhvaryu (Forest Meditator)',
      roleDeva: 'अध्वर्यू (अरण्यात चिंतन करणारा)',
      structure: '6 Chapters',
      structureDeva: '६ अध्याय',
      desc: 'The “Great Forest Text” at the close of the Satapatha Brahmana. It sees the horse sacrifice as an image of the cosmos and contains some of the early teaching on karma and rebirth.',
      descDeva: 'हा शतपथ ब्राह्मणाचा शेवटचा भाग आहे. अश्वमेधाचा घोडा म्हणजे सगळे विश्व, असे तो मांडतो. कर्म आणि पुनर्जन्म यांविषयीच्या जुन्या विचारांपैकी काही यात मिळतात.'
    },
    {
      name: 'Taittirīya Āraṇyaka',
      deva: 'तैत्तिरीय आरण्यक',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Adhvaryu (Forest Meditator)',
      roleDeva: 'अध्वर्यू (अरण्यात चिंतन करणारा)',
      structure: '10 Chapters (Prapathakas)',
      structureDeva: '१० प्रपाठक',
      desc: 'Contains mantras and explanations for several rites, rules on the sacred thread (Yajñopavīta) and daily recitation, and the famous Mahānārāyaṇa portion, a long collection of prayers.',
      descDeva: 'अनेक विधींचे मंत्र, जानवे आणि रोजच्या पठणाचे नियम यात आहेत. त्याचा शेवटचा भाग म्हणजे महानारायण उपनिषद, प्रार्थनांचा प्रसिद्ध संग्रह.'
    }
  ],
  sama: [
    {
      name: 'Chāndogya Āraṇyaka',
      deva: 'छान्दोग्य आरण्यक',
      status: 'Within the Chāndogya Upaniṣad',
      statusDeva: 'छान्दोग्य उपनिषदातच सामावलेले',
      role: 'Udgātṛ (Forest Meditator)',
      roleDeva: 'उद्गाता (अरण्यात चिंतन करणारा)',
      structure: 'Forms initial part of Chandogya Upanishad',
      structureDeva: 'छान्दोग्य उपनिषदाचा सुरुवातीचा भाग',
      desc: 'Not a separate book. The opening of the Chandogya Upanishad teaches meditation on Om (Pranava) and links the parts of the Sāman chant with the seasons, the rain and the worlds.',
      descDeva: 'हा वेगळा ग्रंथ नाही. छान्दोग्य उपनिषदाच्या सुरुवातीला ॐ चे ध्यान सांगितले आहे. सामगानाच्या भागांचे नाते ऋतू, पाऊस आणि पृथ्वी, स्वर्ग अशा लोकांशी कसे आहे, हेही तिथे सांगितले आहे.'
    },
    {
      name: 'Talavakāra Āraṇyaka (Jaiminīya Upaniṣad Brāhmaṇa)',
      deva: 'तलवकार आरण्यक (जैमिनीय उपनिषद ब्राह्मण)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Forest Meditator)',
      roleDeva: 'उद्गाता (अरण्यात चिंतन करणारा)',
      structure: '4 Chapters',
      structureDeva: '४ अध्याय',
      desc: 'Discusses the links between speech, breath, chant and the world. The famous Kena Upanishad is part of its fourth chapter.',
      descDeva: 'वाणी, श्वास आणि सामगान यांचा विश्वाशी असलेला संबंध यात सांगितला आहे. प्रसिद्ध केन उपनिषद याच्याच चौथ्या अध्यायात आहे.'
    }
  ],
  atharva: [
    {
      name: 'No Independent Āraṇyaka',
      deva: 'स्वतंत्र आरण्यक नाही',
      status: 'No Surviving Text',
      statusDeva: 'कोणताही स्वतंत्र ग्रंथ नाही',
      structure: 'N/A',
      structureDeva: 'लागू नाही',
      desc: 'The Atharvaveda has no surviving independent Āraṇyaka text. Some reflection of that kind is found in the Gopatha Brāhmaṇa.',
      descDeva: 'अथर्ववेदाचे स्वतंत्र आरण्यक उपलब्ध नाही. तसे काही चिंतन गोपथ ब्राह्मणात मिळते, आणि त्यानंतर थेट उपनिषदे येतात.'
    }
  ]
};

export const ARANYAKAS_TEACHINGS_DATA: Record<string, VedicTeaching[]> = {
  rig: [
    {
      name: 'Prāṇa as Cosmic Support',
      nameDeva: 'प्राण: सगळ्याचा आधार',
      citation: 'AA 2.1.6',
      citationDeva: 'ऐतरेय आरण्यक २.१.६',
      summary: 'The vital breath (Prāṇa) holds everything up, says the Aitareya Āraṇyaka. As it supports this wide space, so it supports all beings, down to the ants.',
      summaryDeva: 'प्राण सगळ्याला आधार देतो, असे ऐतरेय आरण्यक सांगते. हे आकाश जसे प्राणावर टिकून आहे, तसे सगळे जीवही, अगदी मुंगीपर्यंत, प्राणावरच टिकून आहेत.',
      verse: {
        deva: 'सोऽयमाकाशः प्राणेन बृहत्या विष्टब्धः ।\nतद्यथायमाकाशः प्राणेन बृहत्या विष्टब्ध एवं सर्वाणि भूतान्या पिपीलिकाभ्यः प्राणेन बृहत्या विष्टब्धानीत्येवं विद्यात् ॥',
        trans: 'so \'yam ākāśaḥ prāṇena bṛhatyā viṣṭabdhaḥ |\ntad yathāyam ākāśaḥ prāṇena bṛhatyā viṣṭabdha evaṃ sarvāṇi bhūtāny ā pipīlikābhyaḥ prāṇena bṛhatyā viṣṭabdhānīty evaṃ vidyāt ||',
        cite: 'AA 2.1.6'
      }
    }
  ],
  yajur: [
    {
      name: 'Macrocosmic Horse',
      nameDeva: 'विश्वरूपी घोडा',
      citation: 'BA 1.1',
      citationDeva: 'बृहदारण्यक १.१',
      summary: 'A meditation where the sacrificial horse is seen as the cosmos itself: dawn is its head, the sun its eye, wind its breath, and the year its body.',
      summaryDeva: 'यज्ञातला घोडा म्हणजे सगळे विश्वच आहे, असे मानून हे चिंतन करायचे असते. पहाट हे त्याचे डोके, सूर्य हा डोळा, वारा हा श्वास आणि वर्ष हे त्याचे शरीर आहे.',
      verse: {
        deva: 'उषा वा अश्वस्य मेध्यस्य शिरः ।\nसूर्यश्चक्षुर्वातः प्राणो व्यात्तमग्निर्वैश्वानरः ॥',
        trans: 'uṣā vā aśvasya medhyasya śiraḥ |\nsūryaś cakṣur vātaḥ prāṇo vyāttam agnir vaiśvānaraḥ ||',
        cite: 'BA 1.1.1'
      }
    }
  ],
  sama: [
    {
      name: 'Om as Immortal Sound',
      nameDeva: 'ॐ: न संपणारा नाद',
      citation: 'JUB 1.1',
      citationDeva: 'जैमिनीय उपनिषद ब्राह्मण १.१',
      summary: 'Prajāpati drew out the essence of the three Vedas, but there was one syllable whose essence he could not take: Om. It became speech itself.',
      summaryDeva: 'प्रजापतीने तिन्ही वेदांचे सार काढून घेतले, पण एका अक्षराचे सार त्याला काढता आले नाही. ते अक्षर म्हणजे ॐ. तेच वाणी झाले.',
      verse: {
        deva: 'अथैकस्यैवाक्षरस्य रसं नाशक्नोदादातुमोमित्येतस्यैव ।\nसेयं वागभवत् । ओमेव नामैषा ॥',
        trans: 'athaikasyaivākṣarasya rasaṃ nāśaknod ādātum om ity etasyaiva |\nseyaṃ vāg abhavat | om eva nāmaiṣā ||',
        cite: 'JUB 1.1'
      }
    }
  ],
  atharva: [
    {
      name: 'Transition to Wisdom',
      nameDeva: 'विधीकडून ज्ञानाकडे',
      citation: 'AV Tradition',
      citationDeva: 'अथर्ववेद परंपरा',
      summary: 'The Atharvaveda has no Āraṇyaka, but its Muṇḍaka Upaniṣad ranks knowledge above ritual and gives austerity (Tapas) a place in creation. The verse below is from it.',
      summaryDeva: 'अथर्ववेदाचे आरण्यक नाही, पण त्याचे मुंडक उपनिषद ज्ञानाला विधीपेक्षा वरचे स्थान देते. ब्रह्म तपाने विस्तारते आणि त्यातून अन्न, प्राण आणि मन येतात, असे खालचा मंत्र सांगतो.',
      verse: {
        deva: 'तपसा चीयते ब्रह्म ततोऽन्नमभिजायते ।\nअन्नात् प्राणो मनः सत्यं लोकाः कर्मसु चामृतम् ॥',
        trans: 'tapasā cīyate brahma tato\'nnamabhijāyate |\nannāt prāṇo manaḥ satyaṃ lokāḥ karmasu cāmṛtam ||',
        cite: 'Muṇḍaka 1.1.8'
      }
    }
  ]
};

export const UPANISHADS_DATA: Record<string, VedicText[]> = {
  rig: [
    {
      name: 'Aitareya Upaniṣad',
      deva: 'ऐतरेय उपनिषद्',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Hotṛ (Vedānta Sage)',
      roleDeva: 'होता (ऋग्वेदाचा पुरोहित)',
      structure: '3 Chapters, 33 Verses',
      structureDeva: '३ अध्याय, ३३ मंत्र',
      desc: 'Focuses on the creation of the cosmos from the absolute Self. Contains the famous Mahāvākya "Prajñānaṃ Brahma" (Consciousness is Brahman).',
      descDeva: 'आत्म्यापासून विश्व कसे निर्माण झाले, हे यात सांगितले आहे. ‘प्रज्ञानं ब्रह्म’, म्हणजे जाणीव हेच ब्रह्म, हे महावाक्य यातच आहे.'
    },
    {
      name: 'Kauṣītaki Upaniṣad',
      deva: 'कौषीतकी उपनिषद्',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Hotṛ (Vedānta Sage)',
      roleDeva: 'होता (ऋग्वेदाचा पुरोहित)',
      structure: '4 Chapters',
      structureDeva: '४ अध्याय',
      desc: 'Explores the path of the soul after death, the identity of breath (Prana) with consciousness, and the ultimate realization of unity.',
      descDeva: 'मृत्यूनंतर आत्मा कुठे जातो, हे यात सांगितले आहे. प्राण आणि जाणीव एकच आहेत, अशी त्याची शिकवण आहे.'
    }
  ],
  yajur: [
    {
      name: 'Bṛhadāraṇyaka Upaniṣad',
      deva: 'बृहदारण्यक उपनिषद्',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Adhvaryu (Vedānta Sage)',
      roleDeva: 'अध्वर्यू (यजुर्वेदाचा पुरोहित)',
      structure: '6 Chapters',
      structureDeva: '६ अध्याय',
      desc: 'The longest of the principal Upanishads and one of the oldest, famous for the dialogues of Sage Yajnavalkya with Maitreyi and Gargi on the nature of the self. Contains the Mahāvākya “Ahaṃ Brahmāsmi” (I am Brahman).',
      descDeva: 'हे सर्वांत मोठे मुख्य उपनिषद आहे, आणि सर्वांत जुन्यांपैकीही एक आहे. याज्ञवल्क्यांचे गार्गी आणि मैत्रेयी यांच्याशी झालेले संवाद यात आहेत. ‘अहं ब्रह्मास्मि’ (मी ब्रह्म आहे) हे महावाक्य यातलेच आहे.'
    },
    {
      name: 'Īśa Upaniṣad',
      deva: 'ईश उपनिषद्',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Adhvaryu (Vedānta Sage)',
      roleDeva: 'अध्वर्यू (यजुर्वेदाचा पुरोहित)',
      structure: '18 Verses',
      structureDeva: '१८ मंत्र',
      desc: 'The final chapter of Shukla Yajurveda Samhita. Teaches that the entire universe is pervaded by the Divine, and advocates selfless action.',
      descDeva: 'हा शुक्ल यजुर्वेद संहितेचा शेवटचा अध्याय आहे. सगळे जग ईश्वराने व्यापले आहे, म्हणून हाव न धरता कर्म करत जगावे, असे तो सांगतो.'
    },
    {
      name: 'Taittirīya Upaniṣad',
      deva: 'तैत्तिरीय उपनिषद्',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Adhvaryu (Vedānta Sage)',
      roleDeva: 'अध्वर्यू (यजुर्वेदाचा पुरोहित)',
      structure: '3 Parts (Śikṣā, Brahmānanda, Bhṛgu Vallī)',
      structureDeva: '३ वल्ली (शिक्षा, ब्रह्मानंद, भृगू)',
      desc: 'Contains instructions on ethics, the famous definition of Brahman as Truth-Knowledge-Infinity, and the theory of five Koshas (sheaths) of human existence.',
      descDeva: 'शिकून घरी निघालेल्या शिष्याला गुरूंनी केलेला उपदेश यात आहे. ब्रह्म म्हणजे सत्य, ज्ञान आणि अनंत, अशी व्याख्या ते करते. माणसाचे पाच थर, म्हणजे पंचकोश, यातच सांगितले आहेत.'
    },
    {
      name: 'Kaṭha Upaniṣad',
      deva: 'कठ उपनिषद्',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Adhvaryu (Vedānta Sage)',
      roleDeva: 'अध्वर्यू (यजुर्वेदाचा पुरोहित)',
      structure: '2 Chapters, 3 Vallis each',
      structureDeva: '२ अध्याय, प्रत्येकात ३ वल्ली',
      desc: 'The famous dialogue between young Naciketas and Yama (Death) on the nature of the soul and what lies beyond death.',
      descDeva: 'नचिकेत हा मुलगा आणि यम यांचा प्रसिद्ध संवाद यात आहे. माणूस मेल्यावर काय उरते, असे नचिकेत विचारतो. शरीर हा रथ आणि आत्मा हा रथात बसलेला स्वामी, असे यम समजावतो.'
    }
  ],
  sama: [
    {
      name: 'Chāndogya Upaniṣad',
      deva: 'छान्दोग्य उपनिषद्',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Vedānta Sage)',
      roleDeva: 'उद्गाता (सामवेदाचा पुरोहित)',
      structure: '8 Chapters',
      structureDeva: '८ अध्याय',
      desc: 'One of the most extensive Upanishads, containing the Mahāvākya "Tat Tvam Asi" (That thou art) and teachings on Om and sacrifice.',
      descDeva: 'हे मोठे आणि जुने उपनिषद आहे. उद्दालक आरुणी यांनी आपल्या मुलाला, श्वेतकेतूला केलेला उपदेश यात आहे. ‘तत्त्वमसि’ (ते तूच आहेस) हे महावाक्य त्यातलेच आहे.'
    },
    {
      name: 'Kena Upaniṣad',
      deva: 'केनोपनिषद्',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Udgātṛ (Vedānta Sage)',
      roleDeva: 'उद्गाता (सामवेदाचा पुरोहित)',
      structure: '4 Sections',
      structureDeva: '४ खंड',
      desc: 'Investigates the unseen power behind the mind, senses, and breath. Famous for the parable of gods\' pride broken by a Yaksha.',
      descDeva: 'मन, इंद्रिये आणि प्राण कोणाच्या शक्तीने चालतात, हे यात विचारले आहे. यक्षाच्या रूपाने आलेल्या ब्रह्माने देवांचा गर्व उतरवला, ही कथाही यात आहे.'
    }
  ],
  atharva: [
    {
      name: 'Muṇḍaka Upaniṣad',
      deva: 'मुण्डक उपनिषद्',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Brahman (Vedānta Sage)',
      roleDeva: 'ब्रह्मा (अथर्ववेदाचा पुरोहित)',
      structure: '3 Mundakas, 2 Khandas each',
      structureDeva: '३ मुंडक, प्रत्येकात २ खंड',
      desc: 'Distinguishes lower from higher knowledge. Contains the national motto "Satyameva Jayate" (Truth alone triumphs) and the metaphor of two birds.',
      descDeva: 'परा आणि अपरा, म्हणजे श्रेष्ठ आणि सामान्य विद्येतला फरक यात सांगितला आहे. ‘सत्यमेव जयते’ हे भारताचे बोधवाक्य यातूनच घेतले आहे. एकाच झाडावरच्या दोन पक्ष्यांचे चित्रही यात आहे.'
    },
    {
      name: 'Māṇḍūkya Upaniṣad',
      deva: 'माण्डूक्य उपनिषद्',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Brahman (Vedānta Sage)',
      roleDeva: 'ब्रह्मा (अथर्ववेदाचा पुरोहित)',
      structure: '12 Verses',
      structureDeva: '१२ मंत्र',
      desc: 'Shortest major Upanishad; maps out the four states of consciousness (waking, dreaming, sleeping, Turīya) to A-U-M. Contains "Ayam Ātmā Brahma".',
      descDeva: 'फक्त १२ मंत्रांचे हे सर्वांत छोटे मुख्य उपनिषद आहे. जागेपण, स्वप्न, गाढ झोप आणि तुरीय या चार अवस्था ते ॐ च्या आधारे समजावते. ‘अयमात्मा ब्रह्म’ (हा आत्मा ब्रह्म आहे) हे महावाक्य यातलेच आहे.'
    },
    {
      name: 'Praśna Upaniṣad',
      deva: 'प्रश्न उपनिषद्',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      role: 'Brahman (Vedānta Sage)',
      roleDeva: 'ब्रह्मा (अथर्ववेदाचा पुरोहित)',
      structure: '6 Questions',
      structureDeva: '६ प्रश्न',
      desc: 'Six seekers ask Sage Pippalāda six questions about the source of creatures, the powers that hold up the body, breath, sleep and dream, meditation on Om, and the person of sixteen parts.',
      descDeva: 'सहा जिज्ञासूंनी पिप्पलाद ऋषींना सहा प्रश्न विचारले. प्राणी कुठून येतात, प्राण म्हणजे काय, झोपेत काय होते, अशा प्रश्नांची उत्तरे ऋषी एकेक करून देतात.'
    }
  ]
};

export const UPANISHADS_TEACHINGS_DATA: Record<string, VedicTeaching[]> = {
  rig: [
    {
      name: 'Prajñānaṃ Brahma',
      nameDeva: 'प्रज्ञानं ब्रह्म',
      citation: 'Aitareya Upaniṣad 3.1.3',
      citationDeva: 'ऐतरेय उपनिषद ३.१.३',
      summary: 'Consciousness is Brahman. Declares that the supreme intelligence animating the universe is the ultimate reality.',
      summaryDeva: 'जाणीव हेच ब्रह्म आहे. देव, माणसे आणि प्राणी या सगळ्यांना जी जाणीव चालवते, तीच अंतिम सत्य आहे, असे हे वाक्य सांगते.',
      verse: {
        deva: 'एष ब्रह्मा एष इन्द्र एष प्रजापतिरेते सर्वे देवाः ।\nप्रज्ञाननेत्रो लोकः प्रज्ञा प्रतिष्ठा प्रज्ञानं ब्रह्म ॥',
        trans: 'eṣa brahmā eṣa indra eṣa prajāpatirete sarve devāḥ |\nprajñānetro lokaḥ prajñā pratiṣṭhā prajñānaṃ brahma ||',
        cite: 'AU 3.1.3'
      }
    }
  ],
  yajur: [
    {
      name: 'Ahaṃ Brahmāsmi',
      nameDeva: 'अहं ब्रह्मास्मि',
      citation: 'Bṛhadāraṇyaka Upaniṣad 1.4.10',
      citationDeva: 'बृहदारण्यक उपनिषद १.४.१०',
      summary: 'I am Brahman. Realization of the absolute unity between the individual self (Atman) and the universal self.',
      summaryDeva: 'मी ब्रह्म आहे. माझ्यातला आत्मा आणि सगळ्या विश्वाचे मूळ वेगळे नाहीत, अशी ओळख या वाक्यात आहे.',
      verse: {
        deva: 'ब्रह्म वा इदमग्र आसीत् तदात्मानमेवावेत् ।\nअहं ब्रह्मास्मीति तस्मात्सर्वमभवत् ॥',
        trans: 'brahma vā idamagra āsīt tadātmānamevāvet |\nahaṃ brahmāsmīti tasmātsarvamabhavat ||',
        cite: 'BU 1.4.10'
      }
    }
  ],
  sama: [
    {
      name: 'Tat Tvam Asi',
      nameDeva: 'तत्त्वमसि',
      citation: 'Chāndogya Upaniṣad 6.8.7',
      citationDeva: 'छान्दोग्य उपनिषद ६.८.७',
      summary: 'That thou art. Sage Uddālaka teaches Śvetaketu that he is identical to the subtle reality that pervades the cosmos.',
      summaryDeva: 'ते तूच आहेस. सगळ्या जगाच्या मुळाशी जे सूक्ष्म सत्य आहे तेच तू आहेस, असे उद्दालक आपल्या मुलाला, श्वेतकेतूला सांगतात.',
      verse: {
        deva: 'स य एषोऽणिमैतदात्म्यमिदं सर्वं तत्सत्यं स आत्मा ।\nतत्त्वमसि श्वेतकेतो इति ॥',
        trans: 'sa ya eṣo\'ṇimaitadātmyamidaṃ sarvaṃ tatsatyaṃ sa ātmā |\ntat tvam asi śvetaketo iti ||',
        cite: 'CU 6.8.7'
      }
    }
  ],
  atharva: [
    {
      name: 'Ayam Ātmā Brahma',
      nameDeva: 'अयमात्मा ब्रह्म',
      citation: 'Māṇḍūkya Upaniṣad 2',
      citationDeva: 'मांडूक्य उपनिषद २',
      summary: 'This Self is Brahman. Declares that the individual soul residing in all beings is identical to the infinite Brahman.',
      summaryDeva: 'हा आत्मा ब्रह्म आहे. आपल्या प्रत्येकात असलेला आत्मा आणि सगळीकडे भरलेले ब्रह्म एकच आहे, असे हे वाक्य सांगते.',
      verse: {
        deva: 'सर्वं ह्येतद् ब्रह्म अयमात्मा ब्रह्म ।\nसोऽयमात्मा चतुष्पात् ॥',
        trans: 'sarvaṃ hyetad brahma ayamātmā brahma |\nso\'yamātmā catuṣpāt ||',
        cite: 'MU 2'
      }
    }
  ]
};
